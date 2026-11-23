# 个人音乐 App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal** 开发 Android 和 iOS 个人音乐 App，完成本地优先搜索、增强搜索、自动入库播放、歌手筛选、收藏、歌单、端侧推荐、每日备份、浅色与深色外观和 iOS CarPlay 播放。

**Architecture** 手机直接访问歌曲海、夸克和百度网盘。SQLite 保存曲库和导入状态，百度网盘提供音频与数据库备份。搜索、导入、播放和备份各自通过接口访问外部服务，便于用可控的替身验证失败和重试。

**Tech Stack** 使用 uni-app x 蒸汽模式、HBuilderX 5.34、`.uvue` 页面、UTS 和 DCloud 官方 `uni-sqlite`（UASM）。系统安全存储和后台任务通过 UTS 原生插件接入。Android 使用 WorkManager，iOS 使用 Background Tasks，并以 Swift 接入 CarPlay、AVFoundation 与 MediaPlayer。

**Spec** [个人音乐 App 首版设计](../specs/2026-11-23-personal-music-design.md)

## Global Constraints

- 支持 Android 和 iOS。手机直接访问服务，无需自建服务器或常驻电脑。
- 运行时使用 uni-app x，百度网盘为云端存储。DCloud 的工具用于开发、测试和构建。
- 输入即查本地。只有用户点击「增强搜索」时才请求歌曲海。
- 外部音频经夸克下载，百度网盘确认上传后才写入曲库，再从百度网盘播放。
- SQLite 为设备端曲库、收藏、歌单和播放记录的数据源。跨设备通过备份恢复。
- 每天尝试备份，错过时前台补备。授权凭据保存在系统安全存储中，备份及日志排除凭据与临时授权链接。
- 真机未验证的接口能力标记为待验证。Android 和 iOS 均须通过真实网盘自动入库及播放验收，方可交付首版。

## 文件结构

| 路径 | 职责 |
| --- | --- |
| `spikes/cloud_probe/` | 真机授权、分享下载、上传与流式播放探针 |
| `app/data/library_db.uts` | SQLite 表结构、迁移、曲库与导入任务事务 |
| `app/search/` | 歌曲海适配器、查询状态和搜索页面 |
| `app/cloud/` | 夸克和百度授权、文件及传输接口 |
| `app/importing/` | 导入状态机、恢复与去重 |
| `app/playback/` | 远程播放、队列和系统媒体控制 |
| `app/library/` | 收藏、歌单与本地推荐 |
| `app/backup/` | 快照、云端版本、恢复与备份设置 |
| `app/uni_modules/uni-sqlite/` | DCloud 官方 SQLite UASM 插件 |
| `app/uni_modules/` | 系统安全存储及后台调度的 UTS 原生插件 |
| `app/uni_modules/music-player/utssdk/app-ios/` | iOS 共享播放服务及向 uni-app x 暴露的接口 |
| `app/nativeResources/ios/` 或 iOS 原生宿主 | CarPlay 场景与签名配置，路径和打包方式由任务 1 确认 |
| `app/pages/**/*.test.js` | HBuilderX 自动化测试，经页面驱动 UTS 业务及原生插件 |

## Review Focus

- 搜索请求在用户改词后晚到。保留当前关键词对应的结果。
- 夸克分享同时包含两首音频。用户选定文件后才开始下载。
- 传输完成但 App 在写库前退出。重开可认领已上传文件，并只生成一条曲库记录。
- 百度播放地址失效时，从百度重新获取一次。
- CarPlay 先启动且手机页面未加载。车机可以读取曲库，手机打开后复用原播放会话。
- 损坏或版本过新的快照。恢复失败时保留现有曲库，并显示原因。

### 1. 验证双端网盘链路

**文件** `spikes/cloud_probe/` 下的 uni-app x 工程与 `results.md`。

- [ ] 用 HBuilderX 5.34 创建 uni-app x 蒸汽模式探针，在 `manifest.json` 的 `uni-app-x` 节点设置 `vapor: true`。导入官方 `uni-sqlite` 并核对其导出声明，验证 Android 和 iOS 构建、UASM 加载、持久化路径、参数绑定、事务回滚、重启后读写及一致性快照能力。记录插件版本和两端结果。 [官方 uni-sqlite](https://ext.dcloud.net.cn/plugin?id=29856) · [DCloud UASM 文档](https://doc.dcloud.net.cn/uni-app-x/plugin/uasm-plugin.html)
- [ ] 在可访问歌曲海的手机上执行歌名和歌手各一次搜索，记录实际响应、目标结果标识与夸克分享入口。为后续解析测试保存去标识化响应样本。
- [ ] 在支持的电脑环境中，用指定的夸克网盘官方 CLI 验证授权、分享转存及下载一首有权使用的测试音频。记录文件列表、多文件分享、链接失效和授权过期的表现。 [夸克网盘官方 CLI](https://github.com/quark-clouddrive/quarkclouddrive_offical)
- [ ] 手机无法运行 CLI 时，参考官方 CLI 的正常 HTTP 流程，在 uni-app x 探针中验证手机直连。已从本机分发包确认 CLI 1.0.11 通过 HTTP 获取分享详情、转存和下载地址，并对相关请求签名。确认移动 App 自己的客户端身份如何授权、签名、续期，并在 Android、iOS 上用测试文件验证分享详情、必要时转存、获取下载地址及下载文件。若需要服务端保管的客户端密钥，记录为纯客户端待解决项。
- [ ] 验证百度个人开发者授权与续期、上传后返回的文件标识、在线首播、进度拖动、锁屏续播，以及一份数据库快照上传后能下载还原。使用 MP3 测试，记录 HTTP Range 与身份验证要求，以及内置后台音频 API 能否使用该播放地址。测试分别记录 Android 和 iOS 结果，并移除记录中的凭据。
- [ ] 验证 iOS 宿主能同时加载手机和 CarPlay 场景，检查最终 App 的 `Info.plist` 保留手机场景且包含车机场景配置。优先验证 HBuilderX 可用的 iOS 配置入口，需要控制宿主生命周期时使用 uni-app x iOS 原生工程集成。记录 App ID、CarPlay 音频权限与签名状态，使用具备权限的配置验证车机入口。
- [ ] 把每项写为已验证、失败或缺少测试条件，附响应状态及对应平台。自动获取音频、百度上传或在线播放存在失败时，将失败原因留在验证结果里，继续处理接口问题及可独立开发的功能。自动入库与播放验收通过后方可交付首版。
- [ ] 在 Git 元数据可写时提交探针与结果，提交信息使用 `chore: document mobile cloud access spike`。

### 2. 交付本地曲库和本地搜索

**文件** `app/main.uts`、`app/App.uvue`、`app/pages.json`、`app/manifest.json`、`app/data/library_db.uts`、`app/pages/search/index.uvue`、`app/pages/search/local.test.js`。

**接口** `searchLocal(query: string): Promise<Array<Track>>`。曲库项包含标题、歌手、来源文件键和百度文件引用。

- [ ] 用 HBuilderX 初始化面向 Android 与 iOS 的 uni-app x 工程 `app/` 后，写测试 `local search matches title and artist`，断言标题和歌手均可匹配、空查询不触发远程请求、重开数据库仍可找到已入库样本。
- [ ] 按下方自动化命令运行该组用例，确认缺失查询实现时为红。
- [ ] 将官方插件导入 `app/uni_modules/uni-sqlite/`，在 `app/data/library_db.uts` 统一加载 UASM、打开沙盒持久目录中的数据库。根据任务 1 验证的导出接口提供类型化结果、参数绑定和事务封装。创建曲库、导入任务、收藏、歌单、歌单顺序及播放记录的初始迁移，实现参数化本地搜索和本地结果显示。来源文件键使用唯一约束。
- [ ] 重跑用例确认通过，并检查 Android 与 iOS 的 UTS 编译日志。在 Git 元数据可写时提交 `feat: add SQLite library and local search`。

### 3. 交付按需增强搜索

**文件** `app/search/gequhai_source.uts`、`app/pages/search/index.uvue`、`app/pages/search/enhanced.test.js`。

**接口** `searchSource(query: string): Promise<Array<SourceTrack>>`。每条结果保留来源曲目标识、标题、歌手和下载入口。

- [ ] 写测试 `enhanced search waits for tap and discards stale results`，断言输入后远程调用数为 0，有本地结果时按钮仍可用，点击后调用数为 1，旧词查询的慢响应不会替换新词结果。补齐空结果和网络故障仍显示本地结果的断言。
- [ ] 按下方自动化命令运行该组用例，确认缺少远程动作时为红。
- [ ] 根据任务 1 的样本实现适配器。按钮捕获当前关键词，状态区分搜索中、无结果和访问失败，旧请求用序号失效。
- [ ] 重跑用例确认通过。在 Git 元数据可写时提交 `feat: add on-demand Gequhai search`。

### 4. 交付百度网盘播放

**文件** `app/cloud/baidu_drive.uts`、`app/playback/playback_controller.uts`、`app/pages/search/playback.test.js`。

**接口** `resolvePlaybackSource(file: CloudFileRef): Promise<PlaybackSource>` 与 `play(track: Track): Promise<void>`。百度引用包含文件标识和路径。播放来源包含 HTTPS 地址及服务要求的鉴权请求头。百度适配器还向后续任务提供 `findFile(path: string): Promise<CloudFileRef | null>`、`uploadFile(localFile: LocalFile, targetPath: string): Promise<CloudFileRef>`、`listFiles(directory: string): Promise<Array<CloudFileRef>>` 和 `downloadFile(file: CloudFileRef, targetPath: string): Promise<LocalFile>`。任务 5 与任务 7 按需实现传输操作。

- [ ] 写测试 `expired playback address resolves once again`。断言点本地歌曲时按百度文件标识获取地址，地址过期时仅刷新一次，重复失败能反馈给用户，成功播放时记录历史。
- [ ] 按下方自动化命令运行该组用例，确认缺少播放实现时为红。
- [ ] 通过任务 1 验证的接入方式实现百度授权、播放地址获取、控制器和进度拖动。用 `uni_modules/music-secure-storage` 通过 Android Keystore 保护令牌，并在 iOS 上使用 Keychain。配置两端锁屏媒体控制。Android 优先使用 `uni.getBackgroundAudioManager()`，需要它无法提供的请求头时接入原生播放器。iOS 使用 `uni_modules/music-player` 封装 Swift 播放服务。验证百度网盘鉴权与 Range 读取可以驱动原生播放。该服务持有队列、进度和音频会话，向 iPhone UI、锁屏控件和任务 8 暴露同一套播放状态及命令。
- [ ] 重跑用例确认通过。按任务 1 的真机用例再次检查暂停、恢复与拖动。在 Git 元数据可写时提交 `feat: stream tracks from Baidu Netdisk`。

### 5. 交付跨网盘自动入库

**文件** `app/cloud/quark_drive.uts`、`app/cloud/baidu_drive.uts`、`app/importing/import_service.uts`、`app/pages/search/import.test.js`。

**接口** `listSourceFiles(track: SourceTrack): Promise<Array<SourceFile>>`、`downloadSourceFile(file: SourceFile, targetPath: string): Promise<LocalFile>`、`importTrack(track: SourceTrack, selected: SourceFile): Promise<Track>`。新曲库项沿用任务 2 的模型，完成后调用任务 4 的 `play(track)`。

- [ ] 写测试 `multi-file share waits for selection` 和 `retry adopts an already uploaded file`。断言两首音频时下载调用数为 0，选择后才开始。模拟上传成功后写库失败，重试确认上传次数仍为 1、曲库行数为 1。再验证重复点击、错误音频、上传失败不写曲库、播放失败保留入库记录。
- [ ] 按下方自动化命令运行该组用例，确认缺少导入实现时为红。
- [ ] 在 `app/cloud/quark_drive.uts` 中封装任务 1 已验证的夸克 HTTP 流程。接口兼容时用 `uni.request`、`uni.downloadFile` 和 `uni.uploadFile` 处理请求及传输。百度适配器按其协议完成预上传、分片及创建文件。按选中的来源文件生成稳定键与网盘目标路径，获取并校验手机临时音频，上传后确认目标文件和标识。恢复任务时按持久化目标和音频指纹核对云文件。曲库写入与任务完成在一个 SQLite 事务中提交，之后清理文件并播放。显示下载、上传和入库阶段及可重试错误。
- [ ] 重跑用例确认通过。用一首获准使用的音频分别走通两个平台的点选到播放。在 Git 元数据可写时提交 `feat: import Quark audio to Baidu library`。

### 6. 交付歌手筛选、收藏、歌单和猜你喜欢

**文件** `app/library/library_repository.uts`、`app/pages/library/index.uvue`、`app/pages/library/library.test.js`。

**接口** `listArtists(): Promise<Array<Artist>>`、`listTracksByArtist(artistId: string): Promise<Array<Track>>`、`setFavorite(trackId: string, favorite: boolean): Promise<void>`、`createPlaylist(name: string): Promise<string>`、`recommend(limit: number): Promise<Array<Track>>`、`renamePlaylist(playlistId: string, name: string): Promise<void>`、`deletePlaylist(playlistId: string): Promise<void>`、`setPlaylistTracks(playlistId: string, trackIds: Array<string>): Promise<void>`。歌单成员和顺序在一次事务中保存。

- [ ] 写测试 `favorites and playlist order survive reopen` 和 `recommendations use recent tracks before listening`，断言重开后收藏与排序一致、删除歌单后曲库行仍在、无历史时按入库时间倒序，有历史时优先收藏和常听歌手。新增 `artist filter includes collaborations and clears to the full library`，断言合唱歌曲可由两位歌手各自筛出，选中歌手时不会显示其他歌手的独唱曲目，断网仍可筛选，清除后恢复完整列表。
- [ ] 按下方自动化命令运行该组用例，确认缺少操作实现时为红。
- [ ] 为曲库增加规范化歌手和曲目关联。迁移已有曲库时保留原始歌手显示名，从已有结构化数据建立关联。来源只给出显示名时，保留原值，按已识别的演唱者建立关联。新增歌手列表与清除筛选操作，沿用曲库的点击播放入口。
- [ ] 实现收藏开关、歌单创建和重命名、增删歌曲和排序、删除歌单、猜你喜欢入口及本地排序规则。
- [ ] 重跑用例确认通过。在 Git 元数据可写时提交 `feat: add favorites playlists and recommendations`。

### 7. 交付每日备份、手动备份和恢复

**文件** `app/backup/backup_service.uts`、`app/pages/backup/index.uvue`、`app/App.uvue`、`app/uni_modules/music-background/utssdk/`、`app/pages/backup/backup.test.js`。

**接口** `backupIfDue(): Promise<BackupResult>`、`backupNow(): Promise<BackupResult>`、`restore(version: BackupRef): Promise<void>`。百度适配器提供上传、列出备份和下载能力。

- [ ] 写测试 `foreground retries missed daily backup`、`concurrent triggers upload one snapshot` 和 `invalid backup leaves library intact`。断言离线失败不更新成功时间、恢复前台后补备、多个入口合并上传、损坏和过新快照都保留原库。用 WAL 模式下的写入验证快照包含已提交收藏。
- [ ] 按下方自动化命令运行该组用例，确认缺少备份实现时为红。
- [ ] 通过任务 1 验证的 SQLite 快照接口生成备份。优先使用插件提供的一致性快照能力。若插件提供执行 SQL 的接口，则验证 `VACUUM INTO` 会包含 WAL 中已提交的数据，再用于备份。以设备和时间区分云端版本。上传确认后更新最近成功时间。用 Kotlin WorkManager 与 Swift BGTaskScheduler 调用可独立于页面运行的原生备份路径，并在 `App.uvue` 的前台生命周期补查。分别验证两端页面未启动时，调度器能否调用 UASM。若后台无法加载 UASM，验证原生任务能否按已确认的路径为同一 SQLite 文件生成一致性快照。后台与前台共用成功时间和互斥机制，系统未启动任务时由前台补备。恢复时校验完整性及 schema，保留旧库副本并在排除并发写入后切换数据库。
- [ ] 重跑用例确认通过。两端分别验证前台补备、设置页手动操作与同账号新安装恢复。在 Git 元数据可写时提交 `feat: back up and restore the local library`。

### 8. 交付 iOS CarPlay

**文件** `app/uni_modules/music-player/utssdk/app-ios/CarPlaySceneDelegate.swift`、`app/uni_modules/music-player/utssdk/app-ios/PlaybackService.swift`，以及任务 1 验证的 iOS 宿主 `Info.plist`、签名配置和 XCTest target。

- [ ] 用 XCTest 验证同一个播放服务可从车机入口和手机入口收发状态。覆盖手机页面未创建时从收藏选歌、切歌后手机与车机显示同一曲目、断开时保留队列、断网后重试和授权失效提示。
- [ ] 在 Swift 中实现 `CPTemplateApplicationSceneDelegate`。用 `CPListTemplate` 展示收藏、歌单和最近播放，用 `CPNowPlayingTemplate` 展示正在播放。车机启动时调用任务 4 的播放服务，从任务 2 的同一份曲库取得已入库曲目。验证 UASM 读库路径可在手机页面未加载时初始化。
- [ ] 接入 `MPNowPlayingInfoCenter` 和 `MPRemoteCommandCenter`，确保车机、锁屏与手机按钮操作同一队列。手机页面挂载或车机连接变化时保持会话与进度。
- [ ] Apple 批准 `com.apple.developer.carplay-audio` 后，用包含对应能力的 App ID 和描述文件签名。在 CarPlay 模拟器及 iPhone 连接真实车机时验证入口、选歌、锁屏、系统音频中断和重连。 [Apple CarPlay 场景文档](https://developer.apple.com/documentation/carplay/building-your-apps-initial-carplay-interface) · [Apple 签名准备](https://developer.apple.com/documentation/carplay/preparing-your-ios-app-for-carplay-development)

### 9. 交付手机端外观设置

**文件** `app/manifest.json`、`app/theme.json`、`app/pages.json`、`app/App.uvue`、`app/settings/appearance.uts`、`app/pages/settings/index.uvue`、`app/pages/settings/appearance.test.js`，以及已有页面和播放器组件。

- [ ] 写用例覆盖首次启动默认跟随系统、系统切换后自动更新、手动选择后忽略系统变化、重启保留设置、恢复跟随系统后应用当前主题，以及切换期间保持播放。
- [ ] 在 HBuilderX 自动化环境运行用例，确认缺少主题设置时对应断言失败。
- [ ] 将应用默认主题设为 `auto`，设置页调用 `uni.setAppTheme` 应用 `auto`、`light` 或 `dark`。使用本地键值存储保存用户选择，启动时恢复。
- [ ] 在 `theme.json` 定义导航及系统栏配色，页面和组件用 `prefers-color-scheme` 适配背景、文字、图标及控件。修改主题时保留播放会话和当前路由。 [DCloud 主题 API](https://doc.dcloud.net.cn/uni-app-x/api/theme-change.html) · [DCloud theme.json](https://doc.dcloud.net.cn/uni-app-x/collocation/themejson.html)
- [ ] 重跑用例，在 Android 和 iOS 上检查搜索、曲库、播放器和设置页在两套主题下的可读性及播放连续性。

### 10. 验收和构建

**文件** `app/pages/search/music-flow.test.js`。

- [ ] 端到端自动化测试先用测试替身覆盖本地搜索、歌手筛选、远程搜索、重试、网盘播放请求、收藏、歌单、推荐和恢复。再用真机与真实网盘复跑设计稿中的验收场景。
- [ ] 按下方命令跑全套自动化测试，再通过 HBuilderX 分别构建可安装的 Android 与 iOS 应用。在两端真机验证百度授权回调、锁屏控制、后台备份与三种外观选项，并记录 iOS 的 CarPlay 权限、模拟器和车机验收结果。
- [ ] 记录各平台的安装、登录、播放与备份验证结果。当前工作区为 Linux，找到的 HBuilderX 5.34 是 Windows 发行包。Android 调试可用配置完成的 Windows 或 macOS HBuilderX。iOS 本地 UTS 编译、模拟器和原生调试使用 macOS 与 Xcode。在 Git 元数据可写时提交 `test: cover the mobile music flow`。

## 自动化命令

在支持的 HBuilderX 环境中安装并验证官方自动化测试插件。以下命令从 HBuilderX 安装目录执行，Windows 使用 `.\cli.exe`，项目参数指向 `app/` 的绝对路径。每组验收用例先检查对应断言失败，再实现并重跑，最后检查目标平台编译结果。

```text
cli uniapp.test app-android --project /path/to/My-Music/app
cli uniapp.test app-ios-simulator --project /path/to/My-Music/app
```

[DCloud 自动化测试 CLI](https://doc.dcloud.net.cn/uni-app-x/worktile/auto/hbuilderx-cli-uniapp-test.html) · [UTS 原生混编](https://doc.dcloud.net.cn/uni-app-x/plugin/uts-plugin-hybrid.html) · [iOS UTS 调试](https://doc.dcloud.net.cn/uni-app-x/tutorial/uni-uts-debug-ios.html)
