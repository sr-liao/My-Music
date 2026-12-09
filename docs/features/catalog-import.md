# catalog-import

实现共享曲库查询、用户主动增强搜索、来源选择、播放会话和可恢复入库。

| 字段 | 内容 |
| --- | --- |
| Component | catalog-import |
| Priority | P0；导入任务总览为 P1 |
| SRS Refs | FR-FIND-001、FR-FIND-002、FR-FIND-003、FR-PLAY-001、FR-IMPT-001、FR-IMPT-002、FR-IMPT-003、NFR-PERF-001、NFR-REL-001、NFR-MNT-001 |
| Tech Design | [组件概览](../my-music/tech-design.md#81-组件概览--component-overview) |
| Depends On | member-identity、cloud-integration |
| Blocks | personal-library、music-clients |

## 组件概述与范围 · Overview

创建可查询的歌曲和演唱署名。从服务端获得增强结果，检查文件候选，选择单一播放来源。管理持久化后台入库及个人参与关系。外部授权、媒体字节传输、播放器 UI 和账号数据各由相应组件提供。

## 接口 · Interfaces

| 方法 | 参数与返回 |
| --- | --- |
| `Page<Song> listSongs(MemberId actor, SongQuery query, Cursor cursor)` | 在已提交曲库上过滤，最多一页并批量附加署名 |
| `Page<Artist> listArtists(MemberId actor, ArtistQuery query, Cursor cursor)` | 根据歌手名和当前账号的条件选择署名 |
| `List<ExternalResult> enhance(MemberId actor, String query)` | 请求歌曲海并写入账号关联、短时结果引用 |
| `List<Candidate> listCandidates(MemberId actor, UUID resultId)` | 验证搜索结果的账号与有效期，再解析 MP3 |
| `Playback createPlayback(SessionPrincipal actor, PlaybackInput input)` | 从歌曲 ID 或增强结果及候选中建立会话和相关任务 |
| `Playback refreshPlayback(SessionPrincipal actor, UUID playbackId)` | 校验会话族并刷新当前提供方权限 |
| `Transfer actOnImport(SessionPrincipal actor, UUID taskId, TransferCommand command)` | 按动作管理任务传输租约、发票据、回退或触发核对 |
| `ImportTask retry(MemberId actor, UUID taskId)` | 给参与账号返回现状，失败任务按已有对象分支重试 |
| `PlaybackEventReference resolvePlaybackForHistory(MemberId actor, UUID playbackId)` | 向 personal-library 提供本人可写的可信播放元数据 |
| `Optional<Song> resolveRegisteredSource(String sourceKey)` | 命中已入库歌曲时用于历史读取与推荐 |

## 数据流 · Data Flow

```mermaid
flowchart LR
    Query["搜索请求"] -->|"普通搜索"| Library["共享曲库"]
    Query -->|"点击增强"| External["短时外部结果"]
    External -->|"解析并选择"| File["夸克候选"]
    File -->|"授予成功"| Session["播放会话"]
    Session -->|"客户端优先播放"| Playback["原来源持续出声"]
    Session -->|"开始传输"| Task["共享导入任务"]
    Task -->|"校验百度对象"| Commit["原子登记"]
    Commit -->|"后续曲库点播"| Library
```

## 关键行为 · Key Behaviors

### 查询与候选

- 输入去首尾 Unicode 空白，使用固定 `Locale.ROOT` 大小写归一化和字面子串查询。过滤歌手以任一署名关联匹配，`EXISTS` 防合唱重复。浏览歌手可用本人收藏或最近历史来源关联做过滤。查询结果携带歌名和所有署名，采用登记时间和标识稳定排序。零匹配正常返回空页。
- 增强搜索一次显式动作调用一次歌曲海查询管道。服务端不接受客户端粘贴的开放 URL。成功后保存结果 ID 与账号、供应商引用、到期时间，默认 15 分钟。失败返回专用错误，不改变本地曲库和已提交页面输入。
- 查询候选时从确认来源明确音频身份。一个 MP3 自动选择，多首候选且无法确定时返回 `SOURCE_CHOICE_REQUIRED` 和候选。无候选、仅不支持格式分别说明。选中候选必须属于当前结果和账号。

### 播放与导入

1. 已登记歌曲或能映射到已登记来源的外部结果，使用百度读取。否则先请求适用于端的平台夸克读取权限，未得到有效路径时不创建传输任务。
2. 同一短事务建立播放会话、来源任务及参与关系。来源键采用规范分享 ID 和原始文件 ID。数据库唯一约束竞争失败时重读已有任务，新参与者加入。按此次状态只发合适来源的媒体能力。
3. 播放会话送达后，客户端将播放与 START 分支并行。传输直接读夸克/直传百度。提供方授予受限时，Web 用 WEB_DOWNLOAD 取同源票据；直传无法按请求执行时用 WEB_UPLOAD 接管，服务端确认客户端写入能力停止或失效，随后按原远端键尝试传输。
4. START 通过 DB 条件更新取得租约，无租约时只看状态，默认 120 秒并有版本 fencing。任务放到 4 个工位的专用工作器。仍在上传的客户端每 30 秒以同一 START 动作和 leaseToken 续租，服务端工作器同样每 30 秒续租。实际能力到期不晚于租约。后台等待时允许正在播放的客户端独立刷新当前媒体票据。
5. COMPLETE 校验当前租约并触发服务器核对，只有已可用百度文件可进入 `REGISTERING`。登记写入歌曲、演唱署名及任务状态，一次 commit 后才可被其他账号查询。授权失效、上传失败或登记失败保留阶段和确定性远端键。
6. 重试优先核对已提交的同名远端对象；可信时直接登记，来源、大小、摘要或供应商确认信息不符则保持失败供重试。过期客户端通知无业务写入。已登记时重新点播走百度，进行中的夸克会话不换源。
7. 账号关联用于管理任务读取和重试。P1 总览使用「进行中/未完成 + 最近 7 天」的稳定游标。开关关闭时返回 `FEATURE_DISABLED`，单个任务状态和重试仍可用。

### 元数据转换

| 输入 | 持久化及输出 |
| --- | --- |
| 歌曲海标题、署名 | `music_song.title` 和 `music_song_credit`。保留合作署名顺序，展示文字缺失时用文件名及「未知歌手」，未知显示不生成特定歌手推断 |
| 夸克分享标识和选定文件 ID | 稳定来源键，写入任务与歌曲。临时 URL、token、转存临时路径均不进入曲库 |
| 百度持久对象 | 写入完整可用对象引用、长度和登记时刻。未核实对象只作为待核对信息 |
| 播放事件引用 | 保存当前播放、身份、来源键/歌曲、标题快照，供历史读取时解析到最终歌曲 |

## 约束 · Constraints

数据库和供应商 I/O 分开，事务中不等待 HTTP。所有租约写入以任务版本、当前租约身份和状态作为条件。一次任务失败必须可定位到读取、上传、确认或登记。客户端取用任务和会话只从本人 scope 查询。

## 验收 · Acceptance Criteria

| AC-ID | 优先级 | 条件 | 预期 | 验证 |
| --- | --- | --- | --- | --- |
| AC-004 | P0 | 普通曲库 10 组样本查询后再发增强 | 普通阶段歌曲海调用为 0 | 控制器测试 + 外部计数 |
| AC-005 | P0 | 多个 MP3 且无已选候选 | 409，候选数组完整，播放及任务计数不增加 | HTTP 集成，检查任务和会话数据 |
| AC-006 | P0 | 上传故意阻塞，来源可用 | 播放会话先正常返回并开播 | 真实端到端时间线 |
| AC-007 | P0 | 两账号争用一个来源，已上传后进程异常 | 两个参与账号、一个任务、一个歌曲；核对成功时不再上传 | H2 竞争和重启测试 |
| AC-301 | P0 | 第三账号访问他人结果和任务 | 统一 404，无外部读取或任务变更 | 权限负向测试 |
| AC-302 | P0 | 合唱作品 A、B 署名 | 分别按 A、B 查找均有且各只显示一条 | H2 搜索测试 |
| AC-303 | P0 | 上游、目标文件或格式不满足 | 对应专用错误码，普通结果仍然可用 | 路由与 stub 故障注入 |
| AC-304 | P0 | 旧 worker 在第二次领取后上报成功 | 条件更新影响 0 行，无第二份登记 | 固定时钟 lease fencing 集成测试 |
| AC-305 | P0 | 原先夸克开播，稍后登记成功并刷新会话 | 原会话仍用夸克，新曲库会话用百度 | 播放状态集成测试 |
| AC-015 | P1 | 开启任务列表且两个账号参与任务不同 | 列表只显示账号范围内的近期及未完成任务 | API 双账号分页测试 |

## 错误处理 · Error Handling

关键词无效为 `QUERY_EMPTY`、`QUERY_TOO_LONG`，候选不唯一为 `SOURCE_CHOICE_REQUIRED`。范围越权或不存在均为 `REFERENCE_MISSING`。上传故障、确认对象失败及登记失败分别反馈「歌曲暂未存入曲库，可以重试入库」「暂时无法从百度网盘读取，请稍后重试」「文件已保存，暂未显示，请重试入库」。日志记录任务 ID 与阶段，客户端能保持当前播放及输入。

## 文件结构 · File Structure

| 拟新增路径 | 用途 |
| --- | --- |
| `my-music-module-music/src/main/java/com/purple/music/module/music/service/catalog/CatalogQueryService.java` | 搜索与列表 |
| `my-music-module-music/src/main/java/com/purple/music/module/music/service/catalog/EnhancedSearchService.java` | 外部结果与候选 |
| `my-music-module-music/src/main/java/com/purple/music/module/music/service/playback/MusicPlaybackService.java` | 播放会话和媒体读取能力 |
| `my-music-module-music/src/main/java/com/purple/music/module/music/service/importing/MusicImportService.java` | 任务命令、租约、重试 |
| `my-music-module-music/src/main/java/com/purple/music/module/music/job/MusicImportJob.java` | 可恢复工作器 |
| `sql/migration/V5__music_catalog_import.sql` | 曲库和导入迁移 |

## 测试模块 · Test Module

- `my-music-module-music/src/test/java/com/purple/music/module/music/service/catalog/CatalogQueryServiceTest.java`：`listSongs`、`listArtists`，合唱、转义、空输入、游标。
- `my-music-module-music/src/test/java/com/purple/music/module/music/service/playback/MusicPlaybackServiceTest.java`：`createPlayback`、`refreshPlayback`、候选边界、先播时间窗和续签。
- `my-music-module-music/src/test/java/com/purple/music/module/music/service/importing/MusicImportServiceTest.java`：`actOnImport`、`retry`、竞争、过期接管、上传后崩溃。H2 使用独立磁盘目录，供应商用固定对象夹具。
