# personal-library

维护用户本人收藏、歌单、实际开播历史和推荐，在三个用户端使用同一份持久化状态。

| 字段 | 内容 |
| --- | --- |
| Component | personal-library |
| Priority | P0 |
| SRS Refs | FR-LIBR-001、FR-LIBR-002、FR-LIBR-003、FR-RECO-001、NFR-SEC-001、NFR-REL-002 |
| Tech Design | [组件概览](../my-music/tech-design.md#81-组件概览--component-overview) |
| Depends On | member-identity、catalog-import |
| Blocks | music-clients |

## 组件概述与范围 · Overview

负责持久化写入、一致性读取、资源授权与推荐选择。仅在当前会话作用域中修改个人记录，曲库歌曲和媒体授予由 catalog-import 提供。不同设备重新登录后读到最后已提交的结果。

## 接口 · Interfaces

| 签名 | 契约 |
| --- | --- |
| `Page<Song> listFavorites(MemberId actor, Cursor cursor)` | 只分页读取本人收藏及对应曲库数据 |
| `FavoriteState setFavorite(MemberId actor, UUID songId, boolean favorite)` | 返回已持久化目标状态 |
| `Page<PlaylistSummary> listPlaylists(MemberId actor, Cursor cursor)` | 按更新时间降序及 ID 升序 |
| `Playlist createPlaylist(MemberId actor, String name)` | 创建空歌单，版本 0 |
| `Playlist readPlaylist(MemberId actor, UUID id)` | 所有权校验及顺序读取 |
| `Playlist renamePlaylist(MemberId actor, UUID id, String name)` | 保留条目排序，更新变更时版本 |
| `Playlist setPlaylistSong(MemberId actor, UUID id, UUID songId, boolean present)` | 幂等追加和移除，提交后返回新顺序 |
| `Playlist reorderPlaylist(MemberId actor, UUID id, long revision, List<UUID> songIds)` | 必须是当前版本的完整排列 |
| `void deletePlaylist(MemberId actor, UUID id, boolean confirm)` | 确认并在本人范围内删除 |
| `HistoryItem recordPlayback(MemberId actor, UUID eventId, UUID playbackId)` | 验证与本人播放会话关联并去重 |
| `Page<HistoryItem> listHistory(MemberId actor, Cursor cursor)` | 按服务端确认时刻倒序，可读出对应共享曲库歌曲 |
| `List<Song> recommend(MemberId actor)` | 最多 20 首已入库歌曲，使用本人信号 |

## 数据流 · Data Flow

```mermaid
flowchart LR
    UI["客户端操作"] -->|"缓存输入、提交"| Auth["校验账号与引用"]
    Auth -->|"本人对象"| Write["H2 原子更新"]
    Write -->|"提交成功及当前 DTO"| UI
    Write -->|"换端重新登录"| Read["按账号读取"]
    Read -->|"还原顺序、历史关联"| New["另一个端显示"]
```

## 关键行为 · Key Behaviors

### 收藏

先校验歌曲引用，未入库的本人可识别候选返回 `SONG_PENDING`；不存在或不在作用域返回 `REFERENCE_MISSING`。以账号及曲目为键提交目标值。收藏存在时的重复设置和取消不存在的已登记歌曲保存为同一结果。失败保留前端最后确认的状态和重试动作。

### 歌单顺序与并发

1. 创建、重命名去除首尾空白，名称为 1–80 个 Unicode 码点。同名允许存在，资源按标识区分。空歌单版本为 0，条目数为 0。
2. 获取本人歌单行锁后处理变更。重复添加或移除保持既有版本及顺序。新增曲目最多 500 首，只追加到末尾；达上限时返回 `PLAYLIST_LIMIT_REACHED`。移除后压紧位置。
3. 排序校验 revision、完整 ID 列表及去重。版本冲突返回 `PLAYLIST_ORDER_INVALID`，客户端刷新当前列表后重新操作。一次事务清除当前条目并以校验后保存在进程内的列表重建，避免交换位置时违反唯一约束。版本在成功变更后增加 1。
4. 删除 query 仅接受字面 `true`；取消只关闭确认交互。事务删除该歌单和级联条目，保留共享歌曲和其他歌单。失败恢复显示原记录。
5. 歌单列表为空应提供创建入口；加载时使用可感知等待状态；编辑失败保留输入，提示具体可恢复动作。

### 播放历史与发现

1. 客户端在确认音频实际开播后生成一个 UUIDv4 `eventId`，补发使用同一 ID。服务端通过 playbackId 读取可信来源，保存当时的歌名、署名和服务器时间。服务端无法直接证明设备出声，实际开播由三个客户端的事件合同和端到端用例保证。
2. 同账号重复 eventId 和同一播放引用返回既有事件。若事件 ID 已绑定另一播放引用，返回 `INPUT_INVALID`，零额外写入。
3. 先播后入库的历史以 sourceKey 保存，读取通过曲库查询按来源补全 songId。未入库、外链已失效时保留历史显示，提示暂无法播放；仅支持产品定义的有效来源重新点播。
4. 首页根据本人最近 20 次历史与 50 条收藏抽取共享曲库已解析歌曲的歌手标识。按重合歌手数量、登记时间、稳定 ID 选取。无历史或无法推断歌手时回退最近入库。曲库为空时渲染无内容提示及搜索入口。
5. 账号退出或切换时，UI 缓存按会话代次清空，丢弃上一账号迟到响应。登录加载收藏、歌单、历史及推荐；个别读取失败时其余区域可使用，失败区域可单独重试。

### 字段映射

| 来源 | 输出或保存 |
| --- | --- |
| 严格会话的 memberId | 所有个人 SQL owner/member 谓词；请求无需传账号 ID |
| 已校验 songId 与 favorite 状态 | 复合主键插入或删除，FavoriteState |
| 歌单行与条目位置 | `PlaylistSummary.trackCount`、`Playlist.songs` 和字符串版 `revision` |
| 可信 playbackId、客户端 eventId | 账号作用域的事件键、来源和展示快照、服务器 UTC 记录时间 |

## 约束 · Constraints

分页游标始终绑定账号与过滤条件。所有写入由 H2 提交确认后才返回成功。个人操作响应禁止共享缓存。历史保留 365 天为设计默认，由评审确认。推荐仅访问本人的数据和公共曲库。

## 验收 · Acceptance Criteria

| AC-ID | 优先级 | 条件 | 预期结果 | 验证 |
| --- | --- | --- | --- | --- |
| AC-009 | P0 | A 端收藏、创建歌单及调整顺序，B 端重登 | 读到同一账号的已提交状态及顺序；服务重启仍可读 | 三端互操作、磁盘 H2 重启 |
| AC-010 | P0 | 甲账号访问乙账号歌单，重复上报甲的同一播放事件 | 越权读写 404 且零修改，重复事件仅有一条 | API 与数据库集成 |
| AC-501 | P0 | 重复收藏和取消已登记歌曲 | 单条结果或无记录，返回既定目标状态 | 并行 H2 更新 |
| AC-502 | P0 | 排序版本过期、ID 重复、顺序列表不完整 | 返回 409 `PLAYLIST_ORDER_INVALID`，保留原顺序和版本 | 集成边界用例 |
| AC-503 | P0 | 用户打开删除确认后取消，再次确认后提交 | 取消无 API 写入，确认删除仅清除本人歌单和条目 | 客户端 E2E |
| AC-504 | P0 | 实际开播前取消。另一个会话开播后断网重试 | 前者无事件，后者仅一条事件且读取时间固定 | 播放事件 E2E |
| AC-505 | P0 | 夸克播放作品稍后完成入库 | 已有历史显示曲库 Song ID，记录数不变 | register 后读取测试 |
| AC-506 | P0 | B 账号没有历史或任意曲库为空 | 有曲目时返回最近入库；空库为空数组。A 账号行为不影响 B | 推荐服务固定时钟与数据夹具 |
| AC-507 | P0 | 名称为空、越界或保存失败 | 保留编辑输入并显示可操作文案，零错误写入 | 表单边界与失败注入 |
| AC-508 | P0 | 首次打开本人空收藏或空歌单 | 出现可访问的空状态及对应找歌或建歌单入口 | 三类端界面测试 |

## 错误处理 · Error Handling

所有权不匹配与不存在统一显示「这条内容已不可用，请刷新列表再试」。歌单写入失败保持最后持久化状态并保留输入。数据库不可用可单独重试区域，补发同一播放事件用原 eventId。客户端只显示 §5.6 的通俗文案，技术错误码用于程序分支。歌单满时提示「这个歌单已满，请先移除一首歌或添加到其他歌单」。

## 文件结构 · File Structure

| 拟新增路径 | 用途 |
| --- | --- |
| `my-music-module-music/src/main/java/com/purple/music/module/music/service/library/MusicFavoritesService.java` | 收藏 |
| `my-music-module-music/src/main/java/com/purple/music/module/music/service/library/MusicPlaylistService.java` | 歌单与排序 |
| `my-music-module-music/src/main/java/com/purple/music/module/music/service/library/MusicHistoryService.java` | 开播去重、历史 |
| `my-music-module-music/src/main/java/com/purple/music/module/music/service/library/MusicRecommendationService.java` | 共享曲库推荐 |
| `my-music-module-music/src/main/java/com/purple/music/module/music/controller/app/library/MusicLibraryController.java` | 个人数据 REST 接口 |
| `sql/migration/V6__music_personal_library.sql` | 个人数据迁移 |

## 测试模块 · Test Module

- `my-music-module-music/src/test/java/com/purple/music/module/music/service/library/MusicPlaylistServiceTest.java` 测 `createPlaylist`、`setPlaylistSong`、`reorderPlaylist`、`deletePlaylist`。
- `my-music-module-music/src/test/java/com/purple/music/module/music/service/library/MusicPersonalLibraryIntegrationTest.java` 测 `setFavorite`、`recordPlayback`、`recommend` 和非本人请求。
- 夹具包含两个严格账号、同一共享曲目、待入库来源、已删除歌单、空历史及两个并发数据库事务。
