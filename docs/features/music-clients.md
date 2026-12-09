# 用户端界面、播放与传输

> My Music 技术设计 §8 的组件规格。

| 项目 | 内容 |
| --- | --- |
| Component | music-clients |
| Priority | P0 |
| SRS Refs | FR-PLAY-001、FR-THEME-001、FR-WEB-001、FR-WEB-002、NFR-PRT-001、NFR-USB-001 |
| Tech Design | [技术设计 §8](../my-music/tech-design.md#8-详细设计--detailed-design) |
| Depends On | member-identity、catalog-import、personal-library |
| Blocks | 无 |

## 概述 · Overview

在桌面浏览器、移动浏览器和原生 App 提供一致的账号与听歌能力。用同一播放状态模型协调迷你播放器、全屏播放、历史回执及网盘来源刷新。

## Scope · 范围

覆盖注册登录、首页、曲库、增强搜索、播放、个人收藏和歌单、最近播放、外观、系统快捷入口与平台传输适配器。P1 近期任务页由能力开关驱动。界面交互参考[原型](../../prototype/app/src/Prototype.tsx)及[原型验证记录](../../prototype/app/design-qa.md)。

## Core Responsibilities · 职责

- 调用同一份音乐 API，并按会话切换清理旧账号的数据和异步请求。
- 用平台适配器完成媒体操作。增强结果开播与后台传输并发分离。
- 向用户独立呈现搜索、播放和入库的状态与恢复动作。

## Interfaces · 接口

```ts
type Platform = 'WEB' | 'NATIVE'
type MediaSource = 'QUARK' | 'BAIDU'
type Grant = { url: string; expiresAt: string; headers?: Record<string, string> }
type Playback = {
  playbackId: string
  source: MediaSource
  direct: Grant | null
  proxy: Grant | null
  importTaskId: string | null
  importState: string | null
}
type Progress = { elapsedMs: number; durationMs: number | null; paused: boolean }
interface PlayerAdapter {
  open(grant: Grant, startAtMs: number): Promise<void>
  play(): Promise<void>
  pause(): void
  seek(positionMs: number): Promise<void>
  progress(): Progress
  dispose(): void
}
```

`open` 完成仅表示已可尝试播放。历史事件以播放器的首次实际开播通知为准。选歌、重试标识、回执和命令携带当前操作世代，在收到旧操作回调时直接丢弃。

| 数据 | 映射与依赖 |
| --- | --- |
| 共享曲目与歌手 | 服务端 songs/artists 的 ID 映射列表行与歌手筛选。外部增强结果以 resultId 引用 |
| 播放描述 | POST playback-sessions 带 `songId`，或 `resultId` 及需要时的 `candidateId`，并发送 platform。根据 direct 或 proxy 打开媒体 |
| 导入转移 | 使用 importTaskId 请求 `START`，得到租约及受限读写描述。按平台运行下载、上传或 Web 转发，并提交 `COMPLETE` hint |
| 个人数据 | 读 favorites/playlists/history/recommendations 以当前账号分区。POST history 有 eventId、playbackId |
| 外观与安装 | 本地外观模式由平台存储。Web 使用 manifest、图标和静态应用外壳。原生读取系统主题 |

## Data Flow · 数据流

```mermaid
sequenceDiagram
    participant UI as 用户端视图
    participant API as 音乐 API
    participant Audio as Web 或原生播放器
    participant Transfer as 平台传输适配器
    UI->>API: 请求播放会话
    API-->>UI: 返回来源描述和导入任务引用
    par 听歌
        UI->>Audio: 打开夸克来源
        Audio-->>UI: 通知实际开播
        UI->>API: 提交播放事件
    and 后台入库
        UI->>Transfer: 独立启动或复用传输
        Transfer->>API: 回报对象引用并查询任务状态
    end
    API-->>UI: 已入库
    Note over UI,Audio: 本次播放沿用已有来源
```

## Key Behaviors · 实现规则

### 登录、找歌与个人视图

普通用户的登录入口只有 My Music。两家系统网盘授权有效时，登录后即可使用全部首版用户端功能。遇到网盘授权失效，在受影响操作中显示暂时不可用并提供重试。重新授权由管理员在后台完成。

1. `changeAccount(session)` 递增客户端会话世代，终止旧 fetch/播放、清空所有账号态及历史补发队列，再并行读取新账号的收藏、歌单、历史及推荐。每次渲染前校验响应世代。无有效会话停留在登录，表单保留可修改的邮箱并显示提交或错误。
2. 搜索输入去首尾空白，空值恢复页面默认内容。移动端沿用原型固定输入框，回车结束输入。仅在用户点击增强搜索时发请求。针对查询变更取消旧请求，已有共享结果及关键词在增强失败时继续可见。多候选展示文件名和已知格式，取消选择清除候选状态。
3. 收藏以目标状态提交，保存失败时恢复最后确认状态。歌单名去除首尾空白。排序失败按当前响应刷新再调整。删除对话框写明歌单名称，取消时保持当前内容并把焦点返还入口。空曲库保留搜索入口，空收藏、历史或歌单给出对应空状态。
4. 外观枚举保存为 `system/light/dark`。首次、模式损坏或清除本地设置时使用 system。系统变化只在 system 模式下触发重绘。播放适配器的实例独立于主题渲染，重绘不重新挂载媒体。

### 播放和历史

1. `startPlayback(selection)` 分配新的客户端播放世代，停止前一选择并向服务端请求播放描述。保留用户点击触发的播放授权，复用同一 Web 音频元素。按目标浏览器核验异步取得地址后的首次开播。浏览器拦截时提供「点此播放」作为恢复入口。需要额外点击的样本在 M2 中记为未通过。
2. 夸克链接可用时开始加载播放器，同时异步请求导入，播放 Promise 不与上传 Promise 串联。已入库引用使用百度。播放来源由会话锁定，入库状态变化只更新曲目的入库提示。用户稍后从共享曲库发起新会话时使用百度。
3. 以客户端整数毫秒保存位置。进度条将拖动手势映射到 `[0,durationMs]`，适配器拒绝越界值并保持当前播放位置。已知时长才启用拖动，进度为 0 是合法值。切源或短时地址刷新保留当前位置和原播放/暂停状态。浏览器以 `<audio>` 驱动，原生适配接入系统支持的后台音频和锁屏控制。
4. 第一次收到当前世代真实开播通知时生成 UUIDv4 事件 ID 并上报。暂停、拖动、续播及源更新沿用该事件。网络失败使用短期内存队列补发原事件 ID，账号切换销毁队列。失败尝试无事件。
5. Web 直接播放需要无自定义标头且浏览器能解码的直连描述。原生使用允许的直连描述。地址过期时只刷新一次同源描述，状态保留。Web 遇到直连不具备能力、明确网络错误或在配置的初始读取窗口持续停滞时，可转为同源转发 URL。替换 URL 后在媒体时长已知时恢复到原位置。验证 `Range` 206/416，以及真实拖动。原生直连恢复失败时提示重试。

### 浏览器转发与原生后台传输

1. `runImportTransfer(taskId, platform)` 对每个本地任务合并并发调用。START 取得当前租约的读取、写入描述。响应只有任务状态时表示已有执行者，客户端退回读任务状态。按声明的请求标头和对象范围使用。下载和上传各自记录进展，停止某个传输不停止正在播放的媒体。
2. Web 下载遇到浏览器访问限制时用 `WEB_DOWNLOAD` 获取同源读取描述。直传失败时用 `WEB_UPLOAD` 交由服务端处理，并展示后台状态。两类回退与当前播放器的直连/转发选择互相独立。直接上传成功时携带本次租约和对象引用回报 COMPLETE。界面的「已入库」只根据服务端已登记状态显示。
3. 原生通过平台直接下载夸克文件并传给百度。音频和导入临时文件按应用私有目录生命周期管理，后台继续由系统提供的传输能力验证。系统挂起期间保存允许恢复的任务标识，在回前台或重启时先向服务端确认状态及租约，再接续可恢复阶段。两种系统的锁屏续播和后台传输分别用真机核验。用户授权范围内的直连读写须实际联调，缺少有效受限描述时保留可恢复任务并报告集成失败。

### 桌面或主屏幕启动

在 Web 的应用范围下提供 HTTPS、稳定 `start_url`、`display: standalone`、安装图标及 iOS 主屏幕图标。使用 Service Worker 缓存带版本的静态资源。个人 API、播放 URL、网盘文件和认证响应直接走网络。启动后尝试使用当前会话并加载视图，独立容器没有可续期会话时显示登录。确保新版本 Worker 更新不影响当前播放。

| 环境 | 安装与启动步骤 |
| --- | --- |
| Chrome 桌面 | 通过浏览器安装应用或等效快捷方式。关闭原站标签，从系统桌面或应用入口启动并核对加载页面。 [Chrome 桌面说明](https://support.google.com/chrome/answer/9658361?hl=en-EN) |
| Edge 桌面 | 将站点作为应用安装，从应用详细设置建立桌面入口并启动。 [Edge 安装说明](https://support.microsoft.com/en-US/edge/install-manage-or-uninstall-apps-in-microsoft-edge) |
| Safari macOS | 支持添加到程序坞的 macOS 版本上，将页面添加到程序坞并由系统入口启动。官方支持起点为 macOS Sonoma 14。 [Safari Mac 说明](https://support.apple.com/en-gb/104996) |
| Android Chrome | 从浏览器添加到主屏幕或安装应用，返回桌面图标后启动。 [Chrome Android 说明](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en-001) |
| iOS Safari | 从分享入口添加到主屏幕，再点击图标启动。 [Safari iPhone 说明](https://support.apple.com/guide/iphone/bookmark-a-website-iph42ab2f3a7/ios) |

## Constraints · 约束

- 正式前端统一置于 `my-music-ui/`。PC Web 在 `my-music-ui/my-music-ui-web/` 使用 Vue 3、Element Plus 和 JavaScript 开发，以 `prototype/pc/` 为基准。移动 H5、Android 和 iOS 共用 `my-music-ui/my-music-ui-app/`，采用 uni-app x 蒸汽模式与 HBuilderX 5.34，以 `prototype/app/` 为基准。页面使用 `.uvue` 的 `<script lang="js">`，业务模块使用 `.js`。
- 可共享接口描述、请求夹具和页面验收规则，各端按运行时适配组件和媒体能力。
- Web 的三类回退和两种 App 的直连是发布验收条件。原型设备壳和模拟播放器用于交互参考。

## Acceptance Criteria · 验收

| AC-ID | Priority | Criterion | Expected Result | Verification Method |
| --- | --- | --- | --- | --- |
| AC-008 | P0 | 五种 Web 环境的播放直连不可用时，分别从夸克、百度转发并拖动到音频中段 | 两家来源均返回有效的字节区间，实际播放到达目标附近 | 五类浏览器 E2E `seekBothRelaysAtNonZeroPosition` |
| AC-011 | P0 | 在五种浏览器使用系统或浏览器提供的入口添加并独立启动 | 5/5 成功，回到相应的音乐页面或登录入口 | 真实设备及桌面浏览器 `launchFromInstalledEntry` |
| AC-012 | P0 | 切换浅深色、刷新或重启，再切跟随系统 | 手动值保存，跟随系统即时更新，切换期间播放进度连续 | 三类端 `persistThemeWithoutResettingPlayback` |
| AC-403 | P0 | Web 夸克直连被限制，同时百度上传可控延迟 | Web 转发开播早于上传完成 | E2E `fallbackQuarkBeforeUploadFinishes` |
| AC-405 | P0 | Web 源文件直下不可用但可直传 | 只调用下载转发，上传代传次数为 0 | E2E `fallbackDownloadIndependently` |
| AC-406 | P0 | Web 下载正常而直传失败 | 调用一次代传并按任务更新状态，现有播放保持 | E2E `fallbackUploadIndependently` |
| AC-407 | P0 | 原生播放时锁屏 | 测试音频持续播放，可在支持的系统控制入口继续操作 | Android/iOS 真机 `playThroughDeviceLock` |
| AC-408 | P0 | 百度上传返回失败 | 正在播放的夸克音轨继续，界面展示「重试入库」 | E2E `keepPlayingDuringImportFailure` |
| AC-409 | P0 | 音频尚未发出声音就失败 | history POST 次数为 0 | 单元 `recordHistoryOnlyOnActualStart` |
| AC-410 | P0 | A 的数据加载中切换到 B | B 界面无 A 的任何迟到记录 | 集成 `ignoreResponsesFromPreviousAccount` |
| AC-411 | P0 | 原结果可见时增强搜索失败 | 关键词及原曲库结果保留，显示可重试提示 | E2E `preserveCatalogResultsOnEnhancedFailure` |
| AC-412 | P0 | 打开空歌单列表，再创建歌单并取消删除 | 空视图显示创建入口，取消后列表完整且 DELETE 请求为 0 | E2E `showEmptyPlaylistAndCancelDelete` |
| AC-413 | P0 | 切歌后旧媒体回调迟到 | 新曲及进度保持，旧回调未触发历史提交 | 单元 `ignoreOldPlaybackGeneration` |
| AC-414 | P0 | 管理员已授权两家网盘，用户在无网盘登录状态的端上仅登录 My Music | 可增强搜索、从夸克开播、自动入库，并从共享曲库以百度来源复播。用户侧供应商登录或授权提示为 0 次 | 三类用户端 `playAndImportWithMusicLoginOnly` |

## Error Handling · 错误处理

搜索失败给出重试并保留原内容，多候选提示先选文件。来源不可用提示「这首歌暂时无法播放，请重试或换一首」。任务单独展示「歌曲还没有存入曲库，可以重试」，播放器继续工作。刚开始加载或回退时保留上一已确认界面并显示操作进展。过期会话提示重新登录，外观保存失败提示本次已应用。界面从约定业务错误映射可读文案，并将诊断码留在开发诊断信息中。

## File Structure · 文件位置

- `my-music-ui/my-music-ui-web/src/features/playback/player.js`，新增 Web 播放适配和播放状态。
- `my-music-ui/my-music-ui-web/src/features/imports/transfer.js`，新增浏览器传输和回退调度。
- `my-music-ui/my-music-ui-web/src/features/library/LibraryPage.vue`，新增曲库与个人入口。
- `my-music-ui/my-music-ui-web/public/manifest.webmanifest` 和 `my-music-ui/my-music-ui-web/src/sw.js`，新增安装入口及静态缓存策略。
- `my-music-ui/my-music-ui-app/src/features/playback/player.js` 和 `my-music-ui/my-music-ui-app/src/features/imports/transfer.js`，新增移动端共用的播放及传输逻辑。H5 使用浏览器适配器，Android 和 iOS 使用原生适配器。
- `my-music-ui/my-music-ui-app/src/pages/index/index.uvue`，新增首屏与导航。

## Test Module · 测试位置

拟新增 `my-music-ui/my-music-ui-web/tests/music-flow.spec.ts`，通过 Playwright 和可控媒体桩覆盖账号切换、快速切歌、Web 回退、主题及歌单确认。`my-music-ui/my-music-ui-app/uni_modules/music-platform/utssdk/app-android/index.uts` 和对应 iOS 适配需用两端原生构建验证。真机用例拟保存至 `my-music-ui/my-music-ui-app/tests/device-acceptance.md`，包括安装入口、锁屏续播、原生直连、进程挂起后的任务恢复。
