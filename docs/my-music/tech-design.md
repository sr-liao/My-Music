# My Music 技术设计文档

## 1. 文档信息

| 项目 | 内容 |
| --- | --- |
| 版本、状态 | 0.1 · 待评审 |
| 作者、评审 | Codex 起草，项目负责人、客户端、服务端、测试和运维评审 |
| 日期与代码基线 | 2026-12-09 · `8276ab0` |
| 上游 | [PRD v0.3](../PRD.md)、[SRS v0.1](../SRS.md) |
| 实现入口 | [组件规格和依赖顺序](../features/overview.md) |

## 2. 修订记录

| 日期 | 版本 | 内容 |
| --- | --- | --- |
| 2026-12-09 | 0.1 | 设计首版模块、接口、数据、部署及验证方案 |

## 3. 概述 · Overview

### 3.1 背景

当前 Maven 工程以 Spring Boot 单进程加载 System、Infra、Member，已配置文件式 H2、Redis 和 Quartz。管理端基于 Vue 3 并具备账号、菜单和权限能力。移动原型验证了浏览、播放和主题交互，`demo/` 验证了供应商接口的部分调用。产品仍需要邮箱认证、真实客户端播放、持久化导入、个人数据及备份。

### 3.2 目标 · Goals

复用现有服务端运行和身份基础设施，同一安装中支持桌面 Web、移动 Web、两款原生 App 和管理端。验证平台直连、Web 三种回退、共享曲库写入幂等、个人数据的跨端一致，以及数据库的隔离恢复。

### 3.3 设计边界

管理员在 Web 管理端统一授权夸克和百度。两家系统授权有效时，普通用户只需登录 My Music，即可使用首版用户端功能，包括增强搜索、播放和自动入库。供应商会话由服务端管理，客户端按需自动取得本次操作所需的地址或访问权限。供应商接口的具体实现由 §17 联调验证。

### 3.4 交付范围

首版包括桌面 Web、移动 Web、Android/iOS 原生 App、Web 管理端及服务端。三个用户端提供一致的找歌、听歌和个人音乐管理能力。P0 为交付门槛。P1 导入任务列表由项目负责人决定是否随首版交付，单次点播失败的重试入口属于 P0。

| 延后事项 | 原因及责任 |
| --- | --- |
| CarPlay、跨设备接续当前歌曲及进度 | PRD §9.1、§12.1 延后。由客户端后续版本承接 |
| 忘记密码、实时协同编辑及冲突合并 | PRD §9.1 延后。由产品与账号、个人数据模块后续评估 |
| 曲库外推荐、完整离线音频库、公开分享及社交 | PRD §9.1 延后。由产品规划后续范围 |
| 管理端编辑、下架歌曲及其他产品管理功能 | 首版管理端范围为网盘授权及重新授权。由产品与管理端后续评估 |
| 旧手机数据迁移、离线曲库浏览 | PRD §18 待定。是否纳入首版由产品在客户端设计前确认 |

### 3.5 用户场景

| 场景 | 人物 | 类型 | 操作 | 成功条件 |
| --- | --- | --- | --- | --- |
| US-01 | 换设备的用户 | Human | ① 用邮箱注册并登录。② 收藏歌曲、建歌单、播放。③ 在另一端重登。④ 切换到另一账号 | 同一账号读到全部提交，另一账号读不到该用户的个人数据 |
| US-02 | 寻找曲库外歌曲的用户 | Human | ① 搜索共享曲库。② 主动增强搜索。③ 选中候选音频并点播。④ 上传或确认中断后重试 | 夸克在百度上传完成前开播，同一来源最终只登记一首 |
| US-03 | 管理员与运维人员 | Human | ① 授权两家网盘。② 模拟授权过期并更新。③ 运行夜间备份。④ 从百度下载并独立恢复 | 两家授权各自恢复。连续有效七天每天成功备份，至少一次隔离恢复数据一致 |

### 3.6 验收条件 · Acceptance Criteria

| AC-ID | 优先级 | 预期观测结果 | 场景 | 验证 |
| --- | --- | --- | --- | --- |
| AC-001 | P0 | 邮箱注册返回账号 ID，Web 和原生登录后读到同一身份 | US-01 | 在两端使用同一邮箱调用注册和登录 |
| AC-002 | P0 | 并发注册大小写变体只提交一条身份，失败请求返回 `EMAIL_IN_USE` | US-01 | 两个并行数据库事务，检查 `member_user` 中只新增一条对应规范邮箱的会员记录 |
| AC-003 | P0 | 退出后，原令牌及该会话的媒体票据均无法访问个人数据或媒体 | US-01 | 顺序请求退出、个人数据接口和原票据 |
| AC-004 | P0 | 普通搜索请求对歌曲海调用数为 0。增强搜索失败时原结果和关键词保留 | US-02 | 上游计数及 503 注入 |
| AC-005 | P0 | 候选无唯一目标时返回选择提示。未选择前无播放、无导入 | US-02 | 使用多 MP3 来源请求播放会话 |
| AC-006 | P0 | 百度上传被阻塞时，测试音频能开始夸克播放 | US-02 | 对比播放器首帧与上传完成事件 |
| AC-007 | P0 | 并发点播及崩溃后重跑均只提交一个曲目。远端可信对象已存在时复用 | US-02 | 注入上传后、登记前中断并重试 |
| AC-008 | P0 | 五类 Web 环境的下载、上传和播放按对应失败阶段回退；两家转发的拖动请求均可读取正确字节范围 | US-02 | 强制直连失败，检查业务状态及 HTTP 206 和字节内容 |
| AC-009 | P0 | 另一端重登和服务重启后读到收藏、排序歌单和实际开播事件 | US-01 | 逐项写入并重启验证 |
| AC-010 | P0 | 越权与不存在的响应一致。重复开播事件只写入一行 | US-01 | 双账号直接调用读取/写入和事件重放 |
| AC-011 | P0 | 五种浏览器均能添加并从对应入口启动，两种原生端可锁屏续播 | US-02 | 真机和桌面系统矩阵 |
| AC-012 | P0 | 第一次使用跟随系统，手动主题重启仍生效，切换时播放状态不变 | US-02 | 三类客户端外观和播放联动测试 |
| AC-013 | P0 | 管理员授权后，无夸克或百度登录状态的普通用户仅登录 My Music 即可使用搜索、播放及自动入库。续授权只更新目标网盘 | US-03 | 在清除供应商会话的浏览器和新安装的原生 App 上验收，并验证授权失效及恢复 |
| AC-014 | P0 | 七天有效窗口内备份成功 7/7，独立恢复一份；上传或快照故障零误报 | US-03 | 真实百度网盘、隔离恢复、故障注入 |
| AC-015 | P1 | 启用任务列表后，账号仅看到自己关联的任务，并能重试失败任务 | US-02 | 列表切换账号并比较任务 ID |

### 3.7 成功指标

| 指标与基线 | 目标 | 证据 |
| --- | --- | --- |
| M1，原型本地过滤 | 10/10 组 × 三类端通过，普通搜索外部调用为 0 | 曲库 API、外部调用计数 |
| M2–M3，仅有终端下载上传路径 | 5/5 首 × 七类环境先播后入库；五类 Web 均通过三种回退 | 控制面时间线、音频请求、入库记录 |
| M4，缺少生产音乐数据 | 所有受测修改可重读，越权读写为 0 | 批量测试账号与重启快照 |
| M5，原型浏览器预览 | 5/5 目标环境完成安装与重启 | 系统入口和可安装性记录 |
| M6–M7，缺少端到端基线 | 7/7 备份、至少 1 次独立恢复，两家授权恢复均通过 | 作业状态、密封清单和管理员验收 |

## 4. 系统上下文

**C4 上下文 — 用户、运维与供应商**

```mermaid
flowchart TB
    Listener["听歌用户"] -->|"查找、播放、收藏"| Music["My Music"]
    Admin["网盘管理员"] -->|"授予和更新网盘授权"| Music
    Operator["运维人员"] -->|"查看备份、隔离恢复"| Music
    Music -->|"按用户请求进行增强搜索"| Search["歌曲海"]
    Music -->|"解析来源、读取音频"| Quark["夸克网盘"]
    Music -->|"存储、读取入库音频及备份"| Baidu["百度网盘"]
```

## 5. 方案设计 · Solution Design

| 决策 | 推荐方案 | 可行备选 | 选择依据 |
| --- | --- | --- | --- |
| 服务边界 | 将音乐域作为 Maven 模块装入现有 JVM。夸克和百度网盘的服务端授权、令牌刷新、文件读取、上传与校验均由 Java 适配器在同一 JVM 内通过 HTTPS 实现。数据库任务使用独立线程池 | — | Java 进程禁止启动或调用 Node.js 进程连接网盘，包括子进程、独立服务和旁车。Demo 仅作为协议和测试夹具参考 |
| 任务执行 | H2 状态、租约、fencing token，Quartz 扫描 | Redis Stream 消费组与 H2 状态表 | H2 同事务记录任务及参与关系，崩溃后根据租约接管。Redis 方案吞吐上限高，仍需 outbox 和幂等补投 |
| 媒体读取 | 浏览器直连优先，并以同源代理回退；原生直连；备份服务端上传 | Web 一律通过服务端读取 | 统一代理便于协议适配，需承担全部流量，无法满足 Web 直连优先的边界。平台实际受限能力由 §17 验证 |
| 邮箱身份 | 注册将规范邮箱直接写入现有 `member_user.email`，登录按该列查找会员。复用现有会员主键，在原列上建立唯一约束，保留无邮箱会员的空值 | — | 会员资料与认证共用一个邮箱来源，无需新增身份表或邮箱字段。存量清理与约束见 §10 |
| 备份 | 同版本 H2 在线快照并在隔离实例恢复 | 停机复制数据库文件 | 在线快照保证备份时点一致且不依赖停机窗口；停机复制流程较短，代价是每日 02:00 停机 |

嵌入式 H2、两款原生直连和 Web 直连优先由 SRS 决定，替代这些约束需先修订 SRS。单实例的发布与恢复允许短暂停机，容量超过 §12 工程基线后先实测，再评估独立媒体进程或多实例架构。

## 6. 架构设计 · Architecture

**C4 容器 — Web、原生、服务端和存储**

```mermaid
flowchart TB
    subgraph Clients["客户端"]
        Web["PC Web · Vue 3 / Element Plus / JavaScript；移动 H5 · uni-app x / JavaScript"]
        Native["Android 和 iOS · 与移动 H5 共用 uni-app x 工程"]
        Admin["Web 管理端 · Vue 3"]
    end
    subgraph Service["My Music 部署"]
        Edge["同源 HTTPS 反向代理"]
        Boot["Spring Boot 单实例 · Music / Member / System / Infra"]
        H2[("嵌入式 H2 · 持久卷")]
        Redis[("Redis · 令牌缓存和短时限流")]
        Key["独立凭据与加密密钥存储"]
    end
    Search["歌曲海"]
    Quark["夸克网盘"]
    Baidu["百度网盘"]
    Web -->|"JSON API、媒体回退"| Edge
    Admin -->|"系统会话、授权"| Edge
    Native -->|"JSON API"| Edge
    Edge -->|"控制请求、流式响应"| Boot
    Boot -->|"事务、持久化任务"| H2
    Boot -->|"框架缓存和短期限流"| Redis
    Boot -->|"按引用解密"| Key
    Boot -->|"增强查询"| Search
    Boot -->|"授权、受控请求"| Quark
    Boot -->|"授权、确认、代传及备份"| Baidu
    Web -->|"受限授权条件下直连"| Quark
    Web -->|"受限授权条件下直连"| Baidu
    Native -->|"受限读取"| Quark
    Native -->|"受限直传和读取"| Baidu
```

新 Maven 模块 `my-music-module-music` 由 `my-music-server` 加载。新模块按 controller/service/dal 组织，借用框架 API 分类和 Member/System 服务。Quartz 的周期触发线程只分配任务，媒体回退及网盘上传各用限额执行器。H2 是曲库和作业最终状态来源。Redis 清空可导致短期功能退化或要求重登，已提交的曲库和个人数据仍保留。

## 7. 技术栈与约定

### 7.1 技术栈

| 层 | 选择 | 依据 |
| --- | --- | --- |
| 服务端 | Java 17、Spring Boot 3.5.16、Maven 3.9 作为 CI 基线 | 复用根 POM、模块化装配、Temurin 17 镜像 |
| 数据、作业 | MyBatis-Plus 3.5.18.1、H2 2.3.232、Quartz 2.5.2、Flyway 11.x 作为拟固定工具链，实际补丁版本见 §17 | 已有 BOM 和迁移配置。租约使用事务 SQL。无需外部消息队列和独立搜索引擎 |
| 缓存 | Redis 7.4、Redisson 4.8.0 | 复用现有运行依赖，替换缓存不影响业务状态 |
| PC Web | Vue 3、Element Plus、JavaScript，使用 Vite 构建 | 正式应用位于 `my-music-ui/my-music-ui-web/`，以 `prototype/pc/` 为界面和交互基准 |
| 管理端 | 沿用 `my-music-ui/my-music-ui-admin-vue3/` 的 Vue 3 与现有工具链 | 网盘授权界面复用现有后台能力 |
| 移动 H5 / 原生 | uni-app x 蒸汽模式、JavaScript、HBuilderX 5.34 | `my-music-ui/my-music-ui-app/` 共用页面与业务逻辑，分别构建 H5、Android 和 iOS。H5 使用 Web 媒体与回退协议，原生音频会话和后台行为由平台插件适配 |
| 测试与部署 | JUnit Jupiter 5.12.2、Playwright 1.61.1、Temurin 17 JRE、Nginx 1.28、OCI 镜像 | 网盘 Java 适配器使用 JUnit 和 HTTP 夹具验证。Demo 的 `node:test` 仅用于独立验证协议参考。部署与网盘连接均不依赖 Node.js。原生以真实机验收 |

### 7.2 命名

Java 类用 PascalCase，接口如 `CloudDocumentGateway`，方法、变量和 JSON 字段用 camelCase，枚举值和错误码用 UPPER_SNAKE_CASE。HTTP 路径使用 kebab-case 资源名，控制操作使用资源下的动作路径。追踪头统一 `X-Request-ID`。表使用现有单数 snake_case 风格，音乐域加 `music_`，约束名用 `pk_`、`fk_`、`uq_`、`ck_`，次索引用 `idx_`。时间字段用 `_at`，数据库保存 UTC。

### 7.3 输入校验

以下边界是建议默认值。URI 参数统一按一次 URL 解码处理。JSON 拒绝重复键、额外字段、字符串数值/布尔自动转型及显式 null，只有标注可空的响应字段允许 null。SQL 参数绑定，LIKE 特殊字符转义，页面按纯文本渲染第三方文字。字段问题通过 §7.7 映射提示。

| 参数 | 类型与范围 | 必填及默认 | 处理／错误 |
| --- | --- | --- | --- |
| `email` | ASCII 3–254。local-part 1–64，由非空 dot-atom 组成。域标签 1–63，以字母数字开头和结尾，标签之间以点分隔，至少两段 | 注册、登录必填 | 去首尾空白，小写后唯一。无效 `EMAIL_INVALID`；重复 `EMAIL_IN_USE` |
| `password` | 注册 12–64 Unicode 码点，UTF-8 最多 72 字节；登录 1–64 码点且最多 72 字节 | 认证必填 | 保留原字节，拒绝 NUL 和畸形代理项，注册额外拒绝全空白，违规 `PASSWORD_INVALID` |
| `platform` | `WEB`、`NATIVE` | 登录、创建播放会话必填 | 其他 `INPUT_INVALID`；刷新或退出由会话边界决定 |
| `refreshToken` | 32 位无填充 base64url | 原生刷新或退出必填；Web 由 Cookie 提供 | 过期或无效 `AUTH_REQUIRED` |
| `q`、`query` | 1–100 Unicode 码点，去首尾 Unicode 空白后计数 | 增强必填；浏览列表缺省无筛选 | 空值 `QUERY_EMPTY`，过长 `QUERY_TOO_LONG` |
| `artistId`、`songId`、`resultId`、`candidateId`、`playbackId`、`playlistId`、`taskId`、`backupId`、`attemptId`、`eventId` | 36 字符小写 UUIDv4。账号 ID 为十进制字符串 | 各路由所列；播放二选一，候选按需 | 无效或超授权范围 `REFERENCE_MISSING`；缺失与冲突字段 `INPUT_INVALID` |
| `cursor`、`limit` | 游标 1–512 位 base64url，带签名；数量 1–100 整数 | 可选；默认首屏、20 条 | 游标绑定查询与用户，超限、签名或范围错误 `INPUT_INVALID` |
| `filter` | `ALL`、`FAVORITES`、`RECENT` | 可选，`ALL` | 按登录账号选择集合。违规 `FILTER_INVALID` |
| `name`、`favorite`、`confirm` | 歌单名 1–80 Unicode 码点；收藏为 JSON 布尔值；删除确认为 query 的字面 true 或 false | 歌单创建、重命名、收藏更新、确认删除各自必填 | 歌单名 trim 后计数，违规 `PLAYLIST_NAME_INVALID`；收藏无效 `INPUT_INVALID`；仅 `confirm=true` 删除 |
| `songIds`、`revision` | 0–500 个唯一曲目 UUID；十进制字符串表示 INT64 中 0–9223372036854775807 的版本 | 排序必填 | 全排列，版本同时匹配。过时或列表不符 `PLAYLIST_ORDER_INVALID` |
| `cloudProvider` | `QUARK`、`BAIDU` | 授权时必填 | 无默认。供应商输入无效 `INPUT_INVALID` |
| `action`、`leaseToken`、`objectRef` | `START`、`WEB_DOWNLOAD`、`WEB_UPLOAD`、`COMPLETE`；租约随机值 43 位 base64url；对象引用 1–256 可见 ASCII 字符 | 带动作，首次 START 无租约，重复 START 续租可带现有租约。其他动作必填。COMPLETE 还需对象引用 | 对象引用仅作核对提示。过期、错阶段 `IMPORT_STATE_INVALID` |
| `mediaTicket`、`Range` | 43 位 base64url；可选单段 `bytes=start-end`、开放尾或字节后缀，0–19 个十进制位按成员规则校验 | 票据必填，缺省返回完整响应 | 未授权票据返回 404。范围无效 `RANGE_INVALID`。长度范围见 §8.4 |

### 7.4 默认上限与边界

| 项目 | 建议默认或处理 |
| --- | --- |
| JSON / 请求限额 | JSON 64 KiB、最大深度 12；超限 `REQUEST_TOO_LARGE`。每账号 120 API 请求/分钟、增强搜索 10/分钟；登录按 IP 限制 20 次/分钟，按规范邮箱摘要限制 5 次失败/10 分钟；注册按 IP 限制 5 次/10 分钟，返回 `RATE_LIMITED`。 |
| 媒体 / 导入 | 导入支持 MP3，单文件上限 128 MiB，只接受 HTTPS 授予。每用户 3 条 Web 并发流、服务端全局 24 条；单账号活跃入库最多 3 个，同一任务参与复用除外。工作池并行传输 4，同源对象仅一个租约。全局缓存目录 2 GiB，预留不足时暂停新转发或代传，返回 `CAPACITY_BUSY`。 |
| 引用寿命 | 游标 15 分钟，增强结果/候选 15 分钟；播放会话 idle 2 小时、绝对 12 小时；媒体票据 15 分钟并可同一会话刷新。租约最长 120 秒，可信传输期间每 30 秒续租，过期用新 token 接管。 |
| 空值与 Unicode | 不可空 JSON 字段显式 null 报错。Unicode 搜索和歌单名按码点计数。0 进度合法，未知总时长保持 null。SQL 储存长度为最多两个 UTF-16 代码单元/码点的设计上界。 |
| 并发与删除 | 相同邮箱 INSERT 由唯一约束判定；同一目标收藏重复设置幂等；同一歌单串行行锁，排序检查版本；删除歌单原子级联条目。 |
| 时区与整数 | 02:00 作业以 `Asia/Shanghai` 日期唯一；UTC 存储事件时刻；账号 ID 和版本以字符串避免 JS 精度丢失。溢出输入在接触数据库前拒绝。 |
| 迁移和超时 | 迁移时拒绝活动写请求并返回可重试维护响应；耗时音频使用流式超时。上游边界超时按 §7.6 分类，已提交写入按幂等键核对。 |

### 7.5 业务规则

- 来源键为夸克提供方、规范分享 ID、原始文件 ID 的按长度编码 UTF-8 串的 SHA-256，小写 64 位十六进制。刷新短时地址保持来源键。已登记后新会话用百度。已开始的夸克会话固定源，刷新保持位置及播放意图。
- 播放时间前端使用十进制秒或毫秒统一转换。有效区间为 `0 ≤ position ≤ duration`。例如 90.125 秒显示 01:30，拖动存 90125 毫秒，四舍五入到最近毫秒。显示向下取整，向播放器恢复用毫秒值。
- 推荐只查询共享曲库。优先取和本人近 20 次历史或最近 50 条收藏共享至少一名署名歌手的歌曲，按重合歌手数降序、登记时间降序、ID 升序选 20 首。无历史时按最新登记降序选取。示例，候选 A 重合两人、B 一人时 A 在前，同分按登记时间排序。
- 网盘授权尝试以供应商、管理员和 attemptId 锁定。新授权确认成功原子切换版本。失败/取消保留有效旧授权。导入合法状态见 §8.3、备份合法状态见备份规格。

### 7.6 错误处理策略 · Error Handling

首次校验失败使用稳定的 4xx 业务码。外部系统故障使用可区分的 502/503。500 代表未归类程序异常，响应对外仅携带追踪 ID 与通用提示。相同的私人对象越权和不存在返回相同结果。框架旧路由继续现有 HTTP/JSON 映射，Music v1 单独封装响应，实际 HTTP 状态与 §7.7 一致。

| 数据约束／故障 | 转译 |
| --- | --- |
| `member_user.email` 规范值唯一 | 409 `EMAIL_IN_USE`，回滚新会员 |
| 曲目来源唯一、导入来源唯一、任务参与、收藏复合主键、事件重复 | 在原短事务重读或新事务重试，返回既有对象；重复事件改换播放身份或越状态写入为 409 `IMPORT_STATE_INVALID` 或 `INPUT_INVALID` |
| 作者署名、收藏、歌单条目的歌曲/账号/清单外键 | 404 `REFERENCE_MISSING`，已经确认在入库的自身候选可映射 409 `SONG_PENDING` |
| 歌单名称空值或长度、条目正序、曲目/位置唯一、版本 | 名称为 400 `PLAYLIST_NAME_INVALID`；非法顺序或版本为 409 `PLAYLIST_ORDER_INVALID` |
| 导入对象确认、授权尝试、备份阶段条件 | 409 `IMPORT_STATE_INVALID`／`CLOUD_AUTH_INVALID` 或内部作业阶段错误。无法提交曲库登记对应 `IMPORT_REGISTER_FAILED` |
| 其余输入可达的 NOT NULL / CHECK | 请求缺字段、非法枚举或负数为 400 `INPUT_INVALID`。仅内部构造能触发的约束保留故障告警 |
| 数据库不可用或锁超时 | 503 `DATABASE_UNAVAILABLE`，避免未确认写入状态。使用幂等规则或读回核对 |

| 外部依赖 | 超时、重试与降级（建议默认） |
| --- | --- |
| 歌曲海 | 建连 2 s、单次 4 s，读请求瞬态故障重试 1 次且总预算 8 s。连续 5 次传输故障打开 30 s，下一请求做单一探测。保留曲库结果 |
| 夸克／百度控制 API | 建连 2 s、单次 5 s；安全读重试 1 次，随机 150–350 ms。授权失效按版本单飞尝试刷新一次；授权撤销、错误地址和权限不足直接对应错误。各提供方和读写组独立熔断，连续 5 个瞬态故障开启 30 s。 |
| 夸克／百度音频体 | 首字节 10 s，空闲 15 s，传播取消。响应已发出后结束流，播放器可刷新票据从原位置请求。上传部件可按同一上传事务 ID 重送一次，最终提交结果先查询确定。 |
| Redis | 连接、读写超时各 500 ms，控制面请求不做重试。会话以严格校验后端记录为准，关键限流/会话暂时不可判定时拒绝新认证或媒体授权。 |
| H2 | 应用事务目标默认 3 s 锁等待。幂等更新才允许一次事务重试。迁移失败时保持维护状态。 |
| 备份供应商传输 | 作业默认初始 1 次，失败后延迟 5/15/45 分钟至多重试 3 次；租约模型与媒体导入分开。超出限额保留失败阶段供运维。 |

### 7.7 错误目录 · Error Catalog

以下为 Music v1 的稳定符号。框架 `code` 是数字。成功用 0，新增失败用 `2017100000 + 目录编号`，例如 `EMAIL_INVALID` 为 `2017100003`。客户端依据 `errorCode` 选文案和后续动作。非 API 的本地错误和作业状态同样使用对应符号。接口适用范围见 §9.1。

| 编号 | 错误码 | HTTP／位置 | 触发与界面提示 |
| --- | --- | --- | --- |
| 01 | AUTH_REQUIRED | 401 | 会话无效，请登录后继续 |
| 02 | FORBIDDEN | 403 | 缺少后台角色或权限，请联系管理员 |
| 03 | EMAIL_INVALID | 400 | 请输入有效的邮箱地址 |
| 04 | EMAIL_IN_USE | 409 | 这个邮箱已注册，请登录或换一个邮箱 |
| 05 | PASSWORD_INVALID | 400 | 请按页面提示修改密码 |
| 06 | LOGIN_REJECTED | 401 | 邮箱或密码有误，请核对后重试 |
| 07 | INPUT_INVALID | 400 | 请检查提示的项目后重试 |
| 08 | QUERY_EMPTY | 400 | 输入歌名或歌手后再搜 |
| 09 | QUERY_TOO_LONG | 400 | 关键词太长，请缩短后重试 |
| 10 | FILTER_INVALID | 400 | 请从筛选列表中重新选择 |
| 11 | REFERENCE_MISSING | 404 | 这条内容已不可用，请刷新列表再试。用于缺失、过期或越权引用 |
| 12 | DATABASE_UNAVAILABLE | 503 | 暂时无法读取或保存，请稍后重试 |
| 13 | SEARCH_UPSTREAM_UNAVAILABLE | 503 | 增强搜索暂不可用，请稍后重试。保留现有结果 |
| 14 | SOURCE_CHOICE_REQUIRED | 409 | 找到多个文件，请选择要播放的文件 |
| 15 | SOURCE_AUDIO_MISSING | 404 | 这个来源已找不到音频，请另选结果 |
| 16 | FORMAT_UNSUPPORTED | 422 | 暂不支持这个格式，请另选文件 |
| 17 | QUARK_LINK_UNAVAILABLE | 502 | 暂时无法从夸克播放，请重试或换一首 |
| 18 | BAIDU_OBJECT_UNAVAILABLE | 502 | 暂时无法从百度网盘读取，请稍后重试 |
| 19 | BAIDU_UPLOAD_FAILED | 502／作业 | 歌曲暂未存入曲库，可以重试入库 |
| 20 | IMPORT_REGISTER_FAILED | 503／作业 | 文件已保存，暂未显示在曲库，请重试入库 |
| 21 | IMPORT_STATE_INVALID | 409 | 任务状态已变化，请刷新后再试 |
| 22 | WEB_DOWNLOAD_FAILED | 502 | 暂时无法下载音频，请重试入库 |
| 23 | WEB_PLAYBACK_FAILED | 502 | 暂时无法播放这首歌，请重试或换一首 |
| 24 | SEEK_INVALID | 客户端 | 请选择进度条内的位置 |
| 25 | RANGE_INVALID | 416 | 暂时不能跳到这个位置，请重试 |
| 26 | PLAY_STATE_INVALID | 客户端 | 请先选择一首歌曲 |
| 27 | SONG_PENDING | 409 | 歌曲正在准备入库，完成后可再添加。失败时可重试 |
| 28 | PLAYLIST_NAME_INVALID | 400 | 请输入歌单名称，或缩短后重试 |
| 29 | PLAYLIST_ORDER_INVALID | 409 | 歌单内容已变化，请刷新后再排序 |
| 30 | THEME_INVALID | 客户端 | 请选择页面中的外观 |
| 31 | THEME_SAVE_FAILED | 客户端 | 已应用当前外观，重新打开时可能需要再选一次 |
| 32 | CLOUD_AUTH_REQUIRED | 409 | 网盘暂时不可用，请稍后重试；管理端提示重新授权 |
| 33 | CLOUD_AUTH_INVALID | 409 | 授权未完成，请重新发起并确认访问权限 |
| 34 | BACKUP_SNAPSHOT_FAILED | 作业 | 生成一致快照失败，检查可用磁盘和数据库 |
| 35 | BACKUP_UPLOAD_FAILED | 作业 | 备份未上传，请检查百度连接、授权及容量 |
| 36 | BACKUP_RESTORE_FAILED | 受控恢复 | 恢复验证未通过，请停止切换并核查备份 |
| 37 | REQUEST_TOO_LARGE | 413 | 文件或提交内容太大，请缩小后再试 |
| 38 | RATE_LIMITED | 429 | 操作太频繁，请按提示时间稍后重试 |
| 39 | CAPACITY_BUSY | 503 | 当前请求较多，请稍后重试 |
| 40 | FEATURE_DISABLED | 404 | 此入口暂未开放，请返回当前页面 |
| 41 | PLAYLIST_LIMIT_REACHED | 409 | 这个歌单已满，请先移除一首歌或添加到其他歌单 |

代理授权失败统一返回 404。流式 HTTP 416 带准确的 `Content-Range: bytes */<size>`；数据面在已发送字节后不能再返回 JSON 错误，客户端按播放器网络异常处理。

## 8. 详细设计 · Detailed Design

### 8.1 组件概览 · Component Overview

| Component | 主要责任 | Depends On | SRS Refs |
| --- | --- | --- | --- |
| member-identity | 复用 Member 的邮箱身份、注册、严格会员会话生命周期 | Member | FR-ACCT-001、NFR-SEC-001、NFR-SEC-002 |
| cloud-integration | JVM 内 Java 供应商适配、授权与媒体流 | — | FR-ACCT-002、FR-WEB-002、NFR-SEC-002、NFR-AVL-001 |
| catalog-import | 共享曲库、增强搜索、播放会话、导入协调 | member-identity、cloud-integration | FR-FIND-001、FR-FIND-002、FR-FIND-003、FR-PLAY-001、FR-IMPT-001、FR-IMPT-002、FR-IMPT-003、NFR-PERF-001、NFR-REL-001、NFR-MNT-001 |
| personal-library | 收藏、歌单、播放历史和推荐 | member-identity、catalog-import | FR-LIBR-001、FR-LIBR-002、FR-LIBR-003、FR-RECO-001、NFR-SEC-001、NFR-REL-002 |
| music-clients | 桌面及移动 Web、Android/iOS 的产品交互与播放器 | member-identity、catalog-import、personal-library | FR-PLAY-001、FR-THEME-001、FR-WEB-001、FR-WEB-002、NFR-PRT-001、NFR-USB-001 |
| backup-restore | H2 一致快照、百度备份上传、隔离恢复 | cloud-integration | FR-BAK-001、NFR-AVL-001、NFR-MNT-001 |

### 8.2 组件交互

**C4 组件 — 服务组件及调用方向**

```mermaid
flowchart LR
    UI["music-clients"] -->|"会话"| Identity["member-identity"]
    UI -->|"搜索、播放、入库"| Catalog["catalog-import"]
    UI -->|"收藏、歌单、历史"| Personal["personal-library"]
    Personal -->|"共享歌曲和播放记录引用"| Catalog
    Catalog -->|"会员和会话范围"| Identity
    Personal -->|"会员和会话范围"| Identity
    Catalog -->|"搜索、媒体授权、对象确认"| Cloud["cloud-integration"]
    Operator["网盘授权管理员"] -->|"后台授权权限"| Cloud
    Backup["backup-restore"] -->|"上传和下载备份对象"| Cloud
```

控制面权限由服务层执行。对播放会话和媒体票据，Cloud 使用由调用方传入的已验证票据范围与抽象的会话有效性查询接口。依赖注入在组装层实现该接口，避免 Cloud 直接依赖会员业务实现。

### 8.3 先播后入库

```mermaid
sequenceDiagram
    participant Client as music-clients
    participant Catalog as catalog-import
    participant Cloud as cloud-integration
    participant DB as 持久化 H2
    participant Worker as 导入工作器
    Client->>Catalog: POST 播放会话（来源与候选）
    Catalog->>DB: 检查共享源和引用边界
    Catalog->>Cloud: 请求夸克读取权限
    Cloud-->>Catalog: 返回对象限定的权限或转发凭据
    Catalog->>DB: 原子登记会话、来源任务、参与关系
    Catalog-->>Client: 返回音频与任务引用
    par 播放
        Client->>Cloud: 直连或代理请求首批音频
        Cloud-->>Client: 音频字节
    and 传输与登记
        Client->>Catalog: START 争用传输租约
        Catalog-->>Client: 传输描述
        Client->>Catalog: COMPLETE 或独立 Web 回退
        Worker->>Cloud: 确认远端目标可用
        Worker->>DB: 原子登记歌曲并标记已入库
    end
```

**命令与状态转换**

```mermaid
stateDiagram-v2
    [*] --> TRANSFERRING: 来源可读且已有参与者
    TRANSFERRING --> TRANSFERRING: 租约延期或接管
    TRANSFERRING --> REGISTERING: 对象确认
    TRANSFERRING --> FAILED: 已知失败或租约放弃
    REGISTERING --> AVAILABLE: 数据库提交
    REGISTERING --> FAILED: 登记可恢复失败
    FAILED --> TRANSFERRING: 重试且无法复用对象
    FAILED --> REGISTERING: 重试且对象可验证
```

预先生成的远端键由服务端按来源键派生。首次写入及接管前按记录对象或确定性键重查。仅在供应商提供经过验证的同对象核对与写入保护时发放直传。登记事务在同一 commit 中写入歌曲、署名和任务状态。历史读取通过来源键查找已入库歌曲。过期 worker 的所有写入按任务状态、版本及 fencing token 条件拒绝。上传重试不得改变当前播放来源。

### 8.4 音频数据面

- 供应商直连地址和写入授予必须限定对象、动作和时间、支持目标端所需请求方式。不能提供受控 write grant 时此次验证视为不可用。Web 允许逐阶段回退；原生受限能力需要在设计冻结前证明。
- WEB HTML 媒体直连使用无需自定义认证头的地址。媒体代理用同源短时票据，绑定会话族、提供方、对象、播放或下载动作、到期时间。只存票据摘要，重复 Range 读取合法，退出后拒绝。
- 服务端验证 Range 与确切长度。无 Range 返回 HTTP 200，单段有效返回 206 + 对应 Content-Range，越界/不支持多段返回 416。若上游不支持 Range，使用有资源上限的私有临时文件：无 Range 的首播可边写边出，目标范围已落盘即输出，未落盘先等待当前填充预算，不将错误上游 200 当作 206。M3 要验证拖动成功与资源上限同时满足。
- 生成地址后先让客户端控制面返回，上传及校验使用独立池。请求取消及时释放网络和临时文件。封面等不可信地址解析、图片代理与协议限制沿用网盘适配的域名校验。

## 9. 接口设计 · API Design

### 9.1 API Overview

下表业务错误码列举按路由预期。所有受保护 JSON 接口共同适用 `AUTH_REQUIRED`、`DATABASE_UNAVAILABLE`、`RATE_LIMITED`；管理接口另有 `FORBIDDEN`；存在 JSON 请求体时适用 `INPUT_INVALID`、`REQUEST_TOO_LARGE`。共性解析错误统一使用 §7.3。用户路径以 `/app-api/music/v1` 开头，管理路径以 `/admin-api/music/v1` 开头。未注明时成功 HTTP 200。分页响应为 `Page<T>`，含数组 `items` 和可空 `nextCursor`。

| 方法与路径 | 输入与成功响应 | Possible Error Codes |
| --- | --- | --- |
| `POST /auth/register` | {email,password} → 201 {accountId} | EMAIL_INVALID、EMAIL_IN_USE、PASSWORD_INVALID、INPUT_INVALID、REQUEST_TOO_LARGE、RATE_LIMITED、DATABASE_UNAVAILABLE、CAPACITY_BUSY |
| `POST /auth/login` | {email,password,platform} → Session | EMAIL_INVALID、PASSWORD_INVALID、LOGIN_REJECTED、INPUT_INVALID、REQUEST_TOO_LARGE、RATE_LIMITED、DATABASE_UNAVAILABLE、CAPACITY_BUSY |
| `POST /auth/refresh` | Web 刷新 Cookie / 原生 {refreshToken} → Session | AUTH_REQUIRED、FORBIDDEN、DATABASE_UNAVAILABLE、RATE_LIMITED |
| `POST /auth/logout` | Web Cookie / 原生 {refreshToken} → {revoked:true} | AUTH_REQUIRED、FORBIDDEN、DATABASE_UNAVAILABLE |
| `GET /songs` | q, artistId, cursor, limit → `Page<Song>` | QUERY_EMPTY、QUERY_TOO_LONG、REFERENCE_MISSING、INPUT_INVALID |
| `GET /artists` | q, filter, cursor, limit → `Page<Artist>` | QUERY_EMPTY、QUERY_TOO_LONG、FILTER_INVALID、INPUT_INVALID |
| `POST /enhanced-searches` | {query:string} → {items:ExternalResult[]} | QUERY_EMPTY、QUERY_TOO_LONG、SEARCH_UPSTREAM_UNAVAILABLE |
| `GET /enhanced-searches/{resultId}/candidates` | resultId → {items:Candidate[]} | REFERENCE_MISSING、SOURCE_AUDIO_MISSING、FORMAT_UNSUPPORTED、QUARK_LINK_UNAVAILABLE、CLOUD_AUTH_REQUIRED |
| `POST /playback-sessions` | {songId 或 resultId,candidateId?,platform} → 201 Playback | REFERENCE_MISSING、SOURCE_CHOICE_REQUIRED、SOURCE_AUDIO_MISSING、FORMAT_UNSUPPORTED、QUARK_LINK_UNAVAILABLE、BAIDU_OBJECT_UNAVAILABLE、CLOUD_AUTH_REQUIRED、CAPACITY_BUSY |
| `POST /playback-sessions/{playbackId}/refresh` | playbackId → Playback | REFERENCE_MISSING、QUARK_LINK_UNAVAILABLE、BAIDU_OBJECT_UNAVAILABLE、CLOUD_AUTH_REQUIRED |
| `GET /media/{mediaTicket}` | mediaTicket, Range? → 200/206 二进制 | REFERENCE_MISSING、RANGE_INVALID、WEB_DOWNLOAD_FAILED、WEB_PLAYBACK_FAILED、CAPACITY_BUSY |
| `GET /imports/{taskId}` | taskId → ImportTask | REFERENCE_MISSING |
| `POST /imports/{taskId}/retry` | taskId → ImportTask | REFERENCE_MISSING、IMPORT_STATE_INVALID、CLOUD_AUTH_REQUIRED、CAPACITY_BUSY |
| `POST /imports/{taskId}/transfer` | {action,leaseToken?,objectRef?} → Transfer | REFERENCE_MISSING、IMPORT_STATE_INVALID、CLOUD_AUTH_REQUIRED、WEB_DOWNLOAD_FAILED、BAIDU_UPLOAD_FAILED、CAPACITY_BUSY |
| `GET /imports` | cursor, limit → `Page<ImportTask>`，按最近/未完成统一查询；P1 | FEATURE_DISABLED、INPUT_INVALID |
| `GET /favorites` | cursor, limit → `Page<Song>` | INPUT_INVALID |
| `PUT /favorites/{songId}` | {favorite:boolean} → {songId,favorite} | REFERENCE_MISSING、SONG_PENDING |
| `GET /playlists` | cursor, limit → `Page<PlaylistSummary>` | INPUT_INVALID |
| `POST /playlists` | {name:string} → 201 Playlist | PLAYLIST_NAME_INVALID |
| `GET /playlists/{playlistId}` | playlistId → Playlist | REFERENCE_MISSING |
| `PATCH /playlists/{playlistId}` | {name:string} → Playlist | REFERENCE_MISSING、PLAYLIST_NAME_INVALID |
| `DELETE /playlists/{playlistId}` | query confirm → {deleted:true} | REFERENCE_MISSING、INPUT_INVALID |
| `PUT /playlists/{playlistId}/songs/{songId}` | 路径参数 → Playlist | REFERENCE_MISSING、SONG_PENDING、PLAYLIST_LIMIT_REACHED |
| `DELETE /playlists/{playlistId}/songs/{songId}` | 路径参数 → Playlist | REFERENCE_MISSING |
| `PUT /playlists/{playlistId}/order` | {songIds,revision} → Playlist | REFERENCE_MISSING、PLAYLIST_ORDER_INVALID |
| `GET /history` | cursor, limit → `Page<HistoryItem>` | INPUT_INVALID |
| `POST /history` | {eventId,playbackId} → HistoryItem（首次 201，重放 200） | REFERENCE_MISSING、INPUT_INVALID |
| `GET /recommendations` | 无 → {items:Song[]} | DATABASE_UNAVAILABLE |
| `GET /cloud-authorizations` | 管理端，无 → {items:Authorization[]} | DATABASE_UNAVAILABLE |
| `POST /cloud-authorizations/{cloudProvider}/attempts` | 管理端，cloudProvider → 201 AuthorizationAttempt | CLOUD_AUTH_INVALID、CAPACITY_BUSY |
| `GET /cloud-authorizations/{cloudProvider}/attempts/{attemptId}` | 管理端 → AuthorizationAttempt | REFERENCE_MISSING、CLOUD_AUTH_INVALID |
| `DELETE /cloud-authorizations/{cloudProvider}/attempts/{attemptId}` | 管理端 → {canceled:true} | REFERENCE_MISSING、CLOUD_AUTH_INVALID |
| `GET /backups` | 管理端，cursor, limit → `Page<Backup>` | INPUT_INVALID |
| `GET /backups/{backupId}` | 管理端，backupId → Backup | REFERENCE_MISSING |

### 9.2 响应模型及行为

- `Session {accessToken:string,expiresIn:int,accountId:string,refreshToken?:string}`。Web 使用 HttpOnly Cookie，因此响应不含 refreshToken。原生刷新和退出使用体内 refreshToken。过期 access token 可以通过唯一受控的刷新或吊销入口处理。
- `Song {id,title,artists:ArtistRef[],album:string|null,artworkUrl:string|null,durationMs:int|null}`；`ArtistRef {id,name}`；`Artist {id,name,artworkUrl:string|null}`。`ExternalResult {id,title,artistDisplay:string|null}`；`Candidate {id,displayName,format,sizeBytes:int|null}`。增强条目最多 50，候选最多 100，使用供应商排序，响应中不回传来源 URI。
- `Playback {playbackId,source:QUARK|BAIDU,direct:Grant|null,proxy:Grant|null,importTaskId:string|null,importState:string|null}`；`Grant {url,expiresAt,headers?:Record<string,string>}`。日期 ISO 8601 UTC。刷新维持播放身份与原来源。SRS 的候选提示通过结构化 `details.candidates` 描述。
- `ImportTask {taskId,state,failureCode:string|null,songId:string|null,updatedAt,retryAllowed:boolean}`。依 §8.3 状态；`Transfer {state,leaseToken?,read?:Grant|null,write?:Grant|null}`。START 只有持有有效传输租约者拿到读写授予，其他参与者得到当前状态。WEB_DOWNLOAD 返回受限同源下载。WEB_UPLOAD 排队服务端代传并回收客户端写租约。COMPLETE 是通知，服务器独立核对。
- `PlaylistSummary {id,name,revision:string,trackCount:int}`；`Playlist {id,name,revision:string,songs:Song[]}`；`HistoryItem {eventId,songId:string|null,title,artistDisplay:string|null,playedAt,playbackId}`。最近入库列表与推荐都使用 Song DTO。DELETE 的 query `confirm=true` 由 UI 确认后提交。
- `Authorization {provider,status:UNLINKED|PENDING|LINKED|EXPIRED,updatedAt,expiresAt:string|null}`；`AuthorizationAttempt {attemptId,provider,state:PENDING|SUCCEEDED|FAILED|CANCELED|EXPIRED,startUrl:string|null,userCode:string|null,expiresAt,pollAfterSeconds:int}`。服务端轮询完成授权并报告同一尝试的状态，具体节奏由供应商码窗口约束。新 attempt 默认最久 180 秒。
- `Backup {backupId,businessDate,snapshotAt:string|null,stage:SCHEDULED|SNAPSHOTTING|UPLOADING|WAITING_RETRY|STORED|FAILED,failureCode:string|null,confirmedAt:string|null,restoreVerifiedAt:string|null}`。只有运维角色可读取作业。上传标识、密钥和远端下载授权由受控恢复入口使用。

接口采用框架 `CommonResult` 的基础字段，Music v1 扩展采用独立响应类型。拒绝时 `data:null`，可选 `details` 只提供经过脱敏的字段、约束和业务引用。以下示例可作为消费方快照测试夹具。

```json
{
  "code": 0,
  "msg": "",
  "requestId": "m-7fcbc1",
  "data": {"items": [], "nextCursor": null}
}
```

```json
{
  "code": 2017100029,
  "msg": "歌单内容已变化，请刷新后再排序",
  "errorCode": "PLAYLIST_ORDER_INVALID",
  "requestId": "m-7fcbc2",
  "data": null,
  "details": {"field": "revision", "rule": "currentPlaylistRevision"}
}
```

## 10. 数据库设计

### 10.1 表结构

表采用现有 H2 MySQL 兼容模式。未标注可空的字段为 NOT NULL。业务 UUID 使用 `UUID`，已有会员外键为 `BIGINT`。时间字段为 `TIMESTAMP WITH TIME ZONE`。主键、外键和检查约束具备明确名称，映射见 §7.6。密封凭据及运行密钥存储在 H2 外部。

| 表 | 字段及约束 |
| --- | --- |
| `member_user`（现有） | `id BIGINT` PK。将现有 `email` 列从 `VARCHAR(50)` 扩为 `VARCHAR(254)`，允许 `NULL`，对非空规范邮箱施加唯一约束。注册与会员资料更新统一规范化写入，登录复用同一列和会员主键 |
| `music_song` | `id UUID` PK，`source_key CHAR(64)` UNIQUE，`title VARCHAR(400)`，`title_search VARCHAR(800)`，`album VARCHAR(400)` nullable，`artwork_ref VARCHAR(256)` nullable，`duration_ms INT` nullable CHECK ≥0，`baidu_object_ref VARCHAR(256)`，`bytes BIGINT CHECK >0`，`registered_at TIMESTAMP` |
| `music_artist` / `music_song_credit` | 歌手 `id UUID` PK，`name VARCHAR(240)`，`name_search VARCHAR(480)` UNIQUE，`artwork_ref VARCHAR(256)` nullable。署名 `song_id,artist_id` 均 FK、组合 PK，`position SMALLINT CHECK >=0`、同歌曲内位置唯一 |
| `music_search_result` / `music_source_candidate` | 结果 `id UUID` PK，`owner_id BIGINT` FK，`external_ref VARCHAR(1024)`，`title VARCHAR(400)`，`artist_display VARCHAR(480)` nullable，`expires_at TIMESTAMP`。候选 `id UUID` PK，`result_id UUID` FK cascade，`provider_file_id VARCHAR(256)`，`source_key CHAR(64)`，`display_name VARCHAR(510)`，`format VARCHAR(12)`，`bytes BIGINT` nullable CHECK >0，同结果内文件唯一 |
| `music_import_task` / `music_import_participant` | 任务 `id UUID` PK，`source_key CHAR(64)` UNIQUE，`source_ref VARCHAR(1024)` 密封元数据引用，`song_id UUID` nullable FK，`state VARCHAR(16)` CHECK 枚举，`stage VARCHAR(24)`，`failure_code VARCHAR(40)` nullable，`upload_mode VARCHAR(16)` nullable，`remote_key VARCHAR(256)` UNIQUE，`remote_object_ref VARCHAR(256)` nullable，`lease_token_hash CHAR(64)` nullable，`lease_owner_id BIGINT` nullable FK，`lease_until TIMESTAMP` nullable，`version BIGINT DEFAULT 0 CHECK >=0`，`updated_at,created_at TIMESTAMP`。参与表 `task_id UUID,member_id BIGINT` FK、组合 PK，`joined_at TIMESTAMP` |
| `music_playback` / `music_media_ticket` | 会话 `id UUID` PK，`member_id BIGINT` FK，`session_family_id BIGINT`，`song_id UUID` nullable FK，`source_key CHAR(64)` nullable，`title VARCHAR(400)`，`artist_display VARCHAR(480)` nullable，`provider VARCHAR(8)` CHECK，`provider_object_ref VARCHAR(256)`，`platform VARCHAR(8)` CHECK，`import_task_id UUID` nullable FK，`expires_at,absolute_expires_at,created_at TIMESTAMP`，歌曲和来源至少一项。票据 `hash CHAR(64)` PK，`playback_id UUID` FK，`action VARCHAR(16)` CHECK，`expires_at TIMESTAMP` |
| `music_favorite` | `member_id BIGINT,song_id UUID` FK、组合 PK，`created_at TIMESTAMP` |
| `music_playlist` / `music_playlist_item` | 清单 `id UUID` PK，`owner_id BIGINT` FK，`name VARCHAR(160)` CHECK 非空，`revision BIGINT DEFAULT 0 CHECK >=0`，`created_at,updated_at TIMESTAMP`。条目 `playlist_id UUID,song_id UUID` FK、组合 PK，`position SMALLINT` CHECK 0–499，同歌单内位置唯一，删除清单级联 |
| `music_play_event` | `member_id BIGINT` FK 与 `event_id UUID` 组合 PK，`playback_id UUID`，`song_id UUID` nullable FK 或 `source_key CHAR(64)` nullable，`title VARCHAR(400)`，`artist_display VARCHAR(480)` nullable，`played_at TIMESTAMP`。播放 ID 供审计与幂等比较，保留事件时允许清理临时播放会话 |
| `music_cloud_authorization` / `music_cloud_attempt` | 授权 `provider VARCHAR(8)` PK CHECK，`state VARCHAR(16)` CHECK，`credential_ref VARCHAR(128)` nullable，`version BIGINT CHECK >=0`，`expires_at TIMESTAMP` nullable，`updated_at TIMESTAMP`。尝试 `id UUID` PK，`provider` FK，`admin_id BIGINT` FK `system_users`，`attempt_state VARCHAR(12)` CHECK，`challenge_ref VARCHAR(128)` nullable，`expires_at,updated_at TIMESTAMP` |
| `music_backup_run` | `id UUID` PK，`business_date DATE` UNIQUE，`stage VARCHAR(20)` CHECK，`attempt_count SMALLINT DEFAULT 0 CHECK 0..4`，`version BIGINT CHECK >=0`，`snapshot_at,confirmed_at,restore_verified_at,next_attempt_at,started_at,lease_until TIMESTAMP` nullable，`updated_at TIMESTAMP`，`artifact_ref VARCHAR(256)` nullable，`key_id VARCHAR(128)` nullable，`remote_ref VARCHAR(256)` nullable，`sealed_sha256 CHAR(64)` nullable，`failure_code VARCHAR(40)` nullable |

建议初版按源元数据最多 200 个歌名码点及 120 歌手码点裁定来源质量，超长来源清洗后提示或以可识别文件名回退。权限校验远早于外键报错。数据库恢复后，临时播放、票据、搜索结果、授权尝试与过期租约按 §14 清理。

### 10.2 ER 关系

```mermaid
erDiagram
    MEMBER {
        BIGINT id PK
        VARCHAR email UK "可空，存储规范邮箱"
    }
    MEMBER ||--o{ SEARCH_RESULT : "发起查询"
    SEARCH_RESULT ||--o{ SOURCE_CANDIDATE : "包含"
    MEMBER ||--o{ IMPORT_PARTICIPANT : "参与"
    IMPORT_TASK ||--o{ IMPORT_PARTICIPANT : "关联"
    IMPORT_TASK o|--o| SONG : "可登记"
    SONG ||--o{ SONG_CREDIT : "有署名"
    ARTIST ||--o{ SONG_CREDIT : "参与"
    MEMBER ||--o{ PLAYBACK : "请求"
    PLAYBACK ||--o{ MEDIA_TICKET : "签发"
    MEMBER ||--o{ FAVORITE : "收藏"
    SONG ||--o{ FAVORITE : "被个人收藏"
    MEMBER ||--o{ PLAYLIST : "拥有"
    PLAYLIST ||--o{ PLAYLIST_ITEM : "有序包含"
    SONG ||--o{ PLAYLIST_ITEM : "出现在"
    MEMBER ||--o{ PLAY_EVENT : "实际播放"
    SONG o|--o{ PLAY_EVENT : "可关联"
    CLOUD_AUTHORIZATION ||--o{ CLOUD_ATTEMPT : "授权尝试"
```

### 10.3 索引策略

用曲目 `(registered_at,id)` 支持最近入库分页，署名反向索引 `(artist_id,song_id)`。首版的字面子串匹配允许有界扫描，`title_search` 用于归一化比较。账号页使用 `(member_id,created_at,song_id)`、`(owner_id,updated_at,id)`、`(member_id,played_at,event_id)` 和 `(member_id,joined_at,task_id)`。歌单位置唯一索引用于有序读取。作业扫描走 `(state,lease_until,updated_at)` 以及备份 `(stage,next_attempt_at)`。临时引用与票据按 `expires_at` 清理，事件按 `source_key` 关联入库。

### 10.4 迁移

从 V1–V3 基线向后顺序增加 V4 会员邮箱列调整、V5 曲库及入库、V6 个人音乐数据、V7 授权和备份状态，DDL 执行者为 Flyway。V4 迁移前在数据库副本上盘点现有邮箱、确认身份归属，并处理规范化后的冲突及不合法值。存在未解决问题时暂停上线。V4 将空白邮箱归为 `NULL`，在原列保存规范邮箱，再建立唯一约束。现有手机号注册和登录继续可用。V5 只引用已有 `member_user`，V7 音乐模块组装负责供应商初始状态。生产上线前以副本验证全量建库、V3 升级和多条 `NULL` 邮箱记录。由于 H2 DDL 可能先提交，失败后切回旧程序并保留兼容的数据库变更。只有确认可恢复且已评估写入损失时才用部署前快照替换数据库，禁止临时修订已成功迁移脚本。

## 11. 安全设计

### 11.1 身份

框架管理员会话和 `music-user` 客户端会员会话分离。管理员令牌调用会员路由返回 401，会员令牌调用管理路由同样因身份不匹配返回 401。已通过管理员身份认证但无功能权限返回 403。新客户端路由只接受令牌表中实际存在、未过期且 `clientId=music-user` 的 access token，避开现有将 refresh token 回退为访问令牌的分支。为新发行的 clientId 禁用通用令牌发行路径，旧鉴权过滤入口拒绝该 clientId 的访问和刷新令牌。建议 access 15 分钟、refresh 14 天，用 24 字节安全随机数生成适配 32 字符字段的 URL-safe token。Web access token 驻内存，refresh 用 HttpOnly Secure SameSite=Strict Cookie，POST 使用同源 Origin 校验；原生 refresh 进入系统安全存储。会话族用框架 refresh token 行 ID 标记。刷新、退出按会话族串行，退出后移除所有匹配 access token 并撤销票据。兼容既有密码编码验证，新增邮箱会员注册使用 BCrypt cost 12，登录哈希采用原样输入，保持旧账号策略。

### 11.2 授权

使用框架 UserType 区分 Admin/Member。授权列表和操作分别使用 `music:cloud:query`、`music:cloud:authorize`；运维备份读取用 `music:backup:query`。个人表 SQL 采取 `owner_id/member_id = currentPrincipal` 限定。入库任务按参与关系授权。前端菜单与按钮权限呈现由后台 RBAC 服务提供，后端再检查身份与权限。安装入口和静态资源只缓存应用代码。

### 11.3 加密与外部访问

生产 HTTPS 采用 TLS 1.2+，优先 1.3。数据库和临时媒体存专用加密卷，凭据和备份密钥以独立文件权限或密钥服务存储。供应商凭据以 AES-256-GCM 按版本加密，独立 nonce 和密钥 ID，轮换时在短事务提交新引用并保持恢复窗口。备份对象加密并与密钥、授权位置分开管理。网络访问仅限配置中的 HTTPS 提供方及批准的媒体域，服务端构造请求、逐跳核对重定向，把内部/本地地址排除于出站路由，严格清理代理请求和响应头。用户提供的是服务端签发引用。

### 11.4 审计

登录结果、授权尝试和绑定更新、后台调查读、备份恢复、入库状态转换记结构化审计事件。仅记录请求 ID、内部 actor ID、匿名会话关联码、对象或任务 ID、结果、时间与阶段。日志禁录密码、令牌、媒体 URL、网盘授权页参数、邮箱原值和 Cookie。管理日志建议保留 90 天，应用诊断 30 天，后续经评审调整。日志写入服务专用文件和只追加的归集管道。

## 12. 性能设计

- SRS 验收以 M1–M7 为准。建议工程目标在预发布单实例、4 vCPU/8 GiB、50,000 曲目和 20 并发用户条件下，常用 JSON 读取 p50≤100 ms、p95≤300 ms、p99≤800 ms，稳定 20 req/s 持续 10 分钟；应用 5xx ≤1%，上游故障独立统计。首开播顺序按 M2 确认，不用外部上传时间作应用延迟上限。
- 分页提供经过签名的稳定游标，避免大 OFFSET。一次批量获取署名。推荐使用个人索引取固定样本。代理和任务有独立池及配额，阻塞 I/O 放在有界执行器，短事务只写状态。
- 静态指纹资源缓存一年，入口文件走 revalidation。私有 API 和能力 URL 使用 `no-store`。曲库同期增强结果只在本会话及持久短期引用中保留，失效后需重新获取。个人数据基础版直接读库，避免跨账号陈旧缓存。供应商刷新任务按授权版本合并。

## 13. 可观测性

| 观测 | 指标与处理 |
| --- | --- |
| 控制面 | 请求数、错误率、耗时按 route/status/errorCode 汇总。日志以 requestId 关联 JSON 接口、作业及媒体请求 |
| 媒体 | 开播和首字节时长、首次/后续 Range、直连与回退次数、并发、代理、临时目录使用率。供应商标签限定到 provider/action，避免高基数 |
| 入库 | 队列年龄、租约接管、失败阶段、存量任务、重复复用。告警起点为最旧待处理任务超过 10 分钟或近 10 分钟失败超过 5 个，查供应商授权与租约 |
| 备份 | 展示当天阶段、上次成功时间、重试计数和最近独立恢复。北京时间 04:00 无当日成功时告警到项目已有运维渠道，先查磁盘、百度授权和远端对象 |
| 资源 | Actuator / Micrometer 记录进程、线程池、数据库和 Redis 状态。暂用仓库既有监控设施，运行检查连接池和临时文件，并在 80% 磁盘水位提前报警 |

## 14. 部署计划

| 环境 | 部署与验证 |
| --- | --- |
| 开发 | Maven + 本地 H2/Redis，使用供应商 stub、独立虚拟任务。复用本地配置和迁移脚本 |
| 预发布 | 使用接近生产的容器、TLS、持久卷和隔离密钥，使用授权测试账号与样本；演练权限、故障恢复及原生签名发布 |
| 生产 | 每个数据库目录仅一个写入实例，关闭 H2 AUTO_SERVER。迁移 CLI、应用与恢复工具交替独占各自数据库文件。发布服务端镜像、独立用户和管理静态站点、原生签名包，挂载 H2、临时数据与密钥存储。现有 Compose 的 MySQL 示例需改成 Music 部署清单 |

流水线拟执行 Maven 构建与单元测试、锁文件安装和 Web 检查、H2 迁移验证与集成测试、镜像及依赖检查、预发布烟测、签名包真机试用。发布前检查各项 P0 门槛。先停止新写入和队列领取、生成部署前一致备份，应用向后兼容迁移。应用故障先切回上一镜像并保持新表，回退目标在预发布演练测量。仅在旧镜像无法读取已迁移数据时评估恢复独立快照，保全现有数据库并记录恢复点后丢失的写入。恢复环境启动前清除框架账号 access/refresh token、外部授权尝试、临时媒体票据，禁用自动备份及消费；Redis 使用独立空库，验证数据后按授权流程重新授权。

## 15. 测试策略

当前验证证据为 Demo 的 28/28 条 mock／fixture 测试通过，以及本地 H2 2.3.232 的隔离快照试验。远端供应商地址、上传及恢复链路仍需预发布联调。本地试验在源数据库内同时存在已提交记录 1 和未提交记录 2 时执行 `BACKUP TO`，隔离恢复仅含记录 1。执行器内关闭 AUTO_SERVER 后，H2 2.3.232 的独立文件库顺序执行现有 V1–V3 SQL 通过。本环境拦截 AUTO_SERVER=TRUE 的本地监听。该验证针对 SQL，本身无需生产 Flyway 或供应商网络。H2 备份应使用匹配版本验证。 [H2 备份与恢复说明](https://www.h2database.com/html/tutorial.html#upgrade_backup_restore)

- 单元测试覆盖字段边界、Unicode、候选选择、分段范围计算、来源键稳定、版本冲突、票据过期和文件封测。
- H2 集成测试从 V3 与空库执行迁移，覆盖双请求事务竞争、已确认对象后的进程中断、会话类型检查、账号归属和删除级联。供应商协议使用受控 HTTP fixtures，Demo 录制结果去除凭据后转为适配契约用例。
- E2E 逐项执行 §3.6，实际目标机型、浏览器版本和票据有效期入报告。对所有涉及首播、直连、安装、锁屏、真实授权与独立恢复的断言运行真实集成。组件规格提供详细用例。

## 16. 里程碑

| 顺序 | 交付 | 退出条件 |
| --- | --- | --- |
| 可行性验证 | 原生受限授权、Web 直回退、五类安装、H2 快照 | §17 的 O2/O3/O6 有真实底层证据 |
| 业务主链路 | 邮箱身份、网盘管理、找歌、播放、可恢复入库 | 并发收敛、权限、先播后入库通过 |
| 客户端与数据 | 双 Web 形态与两种原生，共享和个人音乐数据 | 端间一致、主题、播放范围和启动矩阵通过 |
| 备份与首版 | 备份、独立恢复及发布检查 | 七日备份窗口通过，运行指标和权责得到确认 |

实际工期由可行性验证、供应商配额和可用设备确定。

## 17. 待决定事项与验证

| SRS 项 | 实现初版口径 | 冻结前证据或决定 |
| --- | --- | --- |
| O1 | 邮箱身份复用 `member_user.email`，校验、存储及会话按 §7、§10、§11 | 产品确认误填和注册争议处理，工程用真实框架会话实现验证刷新、隔离和退出 |
| O2 | MP3、直连优先、按阶段回退 | 工程使用管理员授权验证原生夸克读取、百度上传及播放所需的接口，并验证 Web CORS/Range 和任务续作。接口能力不足时记录受影响的传输步骤与可行方案。普通用户仅登录 My Music 的产品流程已由 PRD §11、§17 确定 |
| O3 | 每日 02:00、14 天且至少保留一份、3 次重试、独立密钥和恢复 | 同版本 H2 验证一致性，运维确认保留范围、账号资料和备份运行责任 |
| O4 | 单安装外观保存，旧数据和浏览缓存由产品评审 | 用户端设计冻结前确认 |
| O5 | §12 工程目标，正式 SLO 使用实测 | 确定负载基线、RPO/RTO 和无障碍目标 |
| O6 | 五种目标浏览器与两个原生系统 | 逐项记录具体设备、版本、可安装路径和锁屏验证时长 |
| O7 | 按 §7、近期任务 7 天、失败或进行中始终可见、历史建议保留 365 天 | 评审数据生命周期及兼容保留策略，核对未知歌手与缺失封面 |
| O8 | 错误代码按 §7.7，播放器循环和视觉是否进验收由产品评审 | 与既有模块校验数字段冲突，确定 Flyway 精确补丁版本和部署镜像 |

## 18. 附录

### A. 术语

租约用于限定一个执行者在时间窗口内推进任务；fencing token 使过时执行不能再改写已接管的记录。控制面返回状态与权限，数据面传输媒体字节。其余业务术语见 SRS §3.3。

### B. 仓库依据

| 文件 | 可复用约定 |
| --- | --- |
| [根 POM](../../pom.xml)、[服务端 POM](../../my-music-server/pom.xml)、[本地配置](../../my-music-server/src/main/resources/application-local.yaml) | 单进程模块、H2、Redis、Quartz |
| [Flyway](../../sql/flyway.toml)、[会员表](../../sql/migration/V2__member_schema.sql) | 现行迁移与会员资料字段 |
| [后端手册](../../my-music-cloud-docs/02-%E5%90%8E%E7%AB%AF%E6%89%8B%E5%86%8C.md)、[Vue 3 手册](../../my-music-cloud-docs/20-%E5%89%8D%E7%AB%AF%E6%89%8B%E5%86%8C%20Vue%203.x.md) | 后端 §6–7 Token/RBAC 与数据权限，Vue §4 权限控制 |
| [移动原型](../../prototype/app/src/Prototype.tsx)、[原型验证](../../prototype/app/design-qa.md) | 播放体验、浏览入口和外观交互 |
| [网盘 Demo](../../demo/README.md)、[夸克适配](../../demo/quark.js)、[百度上传](../../demo/baidu.js) | 授权、来源识别、下载与上传的协议参考 |
| [服务端镜像](../../my-music-server/Dockerfile)、[Compose](../../script/docker-compose/docker-compose.yml) | Java 17 运行与反向代理参考 |

### C. 关联文档

上游范围和验收指标见 [PRD](../PRD.md) 与 [SRS](../SRS.md)，组件执行入口见 [组件规格索引](../features/overview.md)。后续设计或测试更改沿用现有需求 ID。

### D. 需求追溯

| 需求 | 实现或验证 |
| --- | --- |
| FR-ACCT-001、NFR-SEC-001、NFR-SEC-002 | member-identity，个人数据和网盘再做对象权限校验；AC-001–003、AC-010 |
| FR-ACCT-002、FR-WEB-002、NFR-AVL-001 | cloud-integration 供应商授权和独立回退；AC-008、AC-013 |
| FR-FIND-001、FR-FIND-002、FR-FIND-003 | catalog-import 浏览、搜索、候选选择；AC-004–005 |
| FR-PLAY-001、FR-IMPT-001、FR-IMPT-002、FR-IMPT-003、NFR-PERF-001、NFR-REL-001、NFR-MNT-001 | catalog-import 与 music-clients，§8.3 播放流程及事务、§13 观测；AC-006–008、AC-015 |
| FR-LIBR-001、FR-LIBR-002、FR-LIBR-003、FR-RECO-001、NFR-REL-002 | personal-library 持久化与三端加载；AC-009–010 |
| FR-THEME-001、FR-WEB-001、NFR-PRT-001、NFR-USB-001 | music-clients 用户反馈、主题、真实安装与音频验证；AC-008、AC-011–012 |
| FR-BAK-001、NFR-AVL-001、NFR-MNT-001 | backup-restore 快照、备份阶段、隔离恢复；AC-014 |
