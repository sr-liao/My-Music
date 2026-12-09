# H2 夜间备份与恢复

> My Music 技术设计 §8 的组件规格。

| 项目 | 内容 |
| --- | --- |
| Component | backup-restore |
| Priority | P0 |
| SRS Refs | FR-BAK-001、NFR-AVL-001、NFR-MNT-001 |
| Tech Design | [技术设计 §8](../my-music/tech-design.md#8-详细设计--detailed-design) |
| Depends On | cloud-integration |
| Blocks | 无 |

## 概述 · Overview

每天北京时间 02:00 生成可恢复的 H2 一致快照，将加密制品保存到百度，保留可用于验收和排障的运行记录。恢复核对在独立环境中完成。

## Scope · 范围

包含调度、生成快照、加密、上传、确认、可观察性及隔离恢复。管理端只提供受权人员读取运行记录。共享音频由百度网盘自身保存，恢复流程核验曲库引用。

## Core Responsibilities · 职责

- 使用现有 Quartz/JDBC 作业能力触发同一业务日期的备份，保证执行可认领、可重试。
- 在不复制正在使用的 H2 数据库文件的情况下生成一致快照，写入独立备份目录和网盘路径。
- 以实读校验、加密制品和恢复报告证明成功，向运维公开失败阶段与请求关联。

## Interfaces · 接口

| 方法 | 输入 | 输出与依赖 |
| --- | --- | --- |
| `void runScheduled(Instant scheduledAt)` | Quartz 计划时间 | 计划日落入 `Asia/Shanghai` 的 ISO 日期，创建或认领当天记录 |
| `SnapshotArtifact createSnapshot(BackupRun run)` | 已认领的快照阶段和本服务受控目录 | 返回密文位置、摘要、密钥 ID、H2 与迁移版本 |
| `PublishedBackup uploadAndVerify(SnapshotArtifact snapshot)` | 已完成密文制品 | cloud-integration 提供百度文件上传与读回，成功返回远端对象标识和核验摘要 |
| `RestoreReport restoreAndVerify(BackupRef backup, Path isolatedTarget)` | 已成功的备份标识，空且隔离的目标目录 | 返回完整性、恢复数据库与采样核验结果。仅接受运维工具执行 |
| 运维只读查询 | 日期游标或备份标识 | 返回计划业务日期、时间、阶段和结果的摘要，隐藏存储凭据与本机文件路径 |

## Data Flow · 数据流

```mermaid
stateDiagram-v2
    state "待生成" as Scheduled
    state "生成快照" as Snapshotting
    state "上传与实读确认" as Uploading
    state "等待重试" as Waiting
    state "已保存" as Stored
    state "已耗尽" as Failed
    [*] --> Scheduled
    Scheduled --> Snapshotting: 计划触发并取得认领
    Snapshotting --> Uploading: 制品持久化且摘要可读取
    Snapshotting --> Waiting: 仍可重试的快照失败
    Uploading --> Waiting: 仍可重试的上传或核验失败
    Waiting --> Snapshotting: 快照不存在或无法匹配
    Waiting --> Uploading: 快照摘要一致
    Uploading --> Stored: 远端读回摘要一致
    Waiting --> Failed: 无重试预算
```

## Key Behaviors · 实现规则

### 调度与快照

任务阶段使用 `SCHEDULED`、`SNAPSHOTTING`、`UPLOADING`、`WAITING_RETRY`、`STORED`、`FAILED`，与运维查询字段一致。

1. 配置 `0 0 2 * * ?`，显式使用 `Asia/Shanghai`。Quartz 触发只登记工作并返回。持久化的任务记录以业务日期唯一。重启时扫描可认领行和过期认领，迟到补跑应记录原计划日及实际快照时间。
2. 认领时事务写入新的租约代数，长耗时工作在事务外执行。写状态时带相同租约代数，旧执行者返回结果无法覆盖当前尝试。一次只能选择一个待上传制品。
3. 通过 H2 的在线 `BACKUP TO` 生成一致 ZIP。专用连接的路径由任务目录和服务端文件名确定。该命令需要 H2 管理特权，数据库连接与恢复 CLI 的凭据由运维托管。生产应用日常连接沿用最小权限。 [H2 在线备份文档](https://www.h2database.com/html/tutorial.html#upgrade_backup_restore)
4. 使用 AES-256-GCM 加密 ZIP。每份制品使用新随机 96 位 nonce，文件头认证格式版本、密钥 ID、业务日期、H2 版本及迁移版本，密钥来自与百度不同的管理域。密文写入受限的持久化目录，原子发布后记录 SHA-256 和长度，成功后销毁本次临时明文 ZIP。恢复密钥的获取和轮换由运维演练覆盖。

### 发布、重试与保留

1. 远端对象名由日期和密文 SHA-256 生成，例如 `backups/2026-12-09/<sha256>.h2zip.aes`。重试已有相同目标时先读回校验。上传返回成功后，再通过百度对象引用读取并计算 SHA-256。确认字节长度及摘要一致才提交成功。对象确认与作业记录之间中断时，凭同一制品及目标路径重新核对。
2. 默认故障后最多重试 3 次，间隔为 5、15、45 分钟，基于上一次失败时间。授权失效记录对应错误，在预算内等待重新授权。重试前优先复用可验证密文，需要重新生成时记录新的快照时间。重启时处理未完成任务，缺失计划日只补最近一个可用日，迟到单独记账。
3. 成功版本默认保留 14 天。仅在新制品实读确认后执行到期清理。至少保留一份成功制品，且不得清理用于正在进行的恢复演练的对象。清理失败记录为独立运维事件。
4. 租约争用、快照异常、加密/写盘失败、网盘权限或网络失败、摘要不一致从失败阶段可区分。触发点与完成点分开记时，补跑记录由验收环境单独核对。

### 隔离恢复

1. 检查目标目录为空且与线上数据卷不同，禁止复用线上 Redis、网盘写权限和定时任务。记下恢复所用版本与制品标识。
2. 下载密文验证 SHA-256，读取受认证头，使用对应密钥验签解密。任何完整性失败均终止。使用相同 H2 版本的 `org.h2.tools.Restore` 解包到隔离目标目录。 [H2 Restore 工具](https://h2database.com/javadoc/org/h2/tools/Restore.html)
3. 以隔离实例清除恢复出来的访问、刷新令牌及临时授权尝试，禁用旧 Quartz 状态，启动前确认目标网盘凭据不可被恢复实例读取。账号密码散列及个人数据保留，测试账号重新登录。若是实际灾难恢复，管理员重新配置或授权网盘之后才启用网盘操作。
4. 将恢复数据与验收脚本保存的预期样本核对，包含共享曲库与多歌手关系、样本账号、收藏、歌单顺序、播放事件、账号隔离。只读抽验已入库音频对象仍可定位。记录验收脚本版本及检查项结果。

## Constraints · 约束

- 核心调度使用持久化 H2 和独立工作线程池。网盘上传或校验期间不占用 H2 业务写事务。
- 加密备份含账号资料和密码散列。供应商授权秘密保存在独立的密钥存储，仅凭据引用可出现在快照。即使快照含框架旧会话材料，恢复过程也须先失效它们。
- 重试、14 天保留和补跑窗口是 SRS O3 的建议配置。7/7 的定时验收以 02:00 触发且最终确认的运行记录为证。

## Acceptance Criteria · 验收

| AC-ID | Priority | Criterion | Expected Result | Verification Method |
| --- | --- | --- | --- | --- |
| AC-014 | P0 | 连续七天可用后下载一份备份完成隔离恢复 | 7 个业务日期的成功记录，恢复抽样与预期一致 | 预发布 E2E `verifySevenNightsAndOneIsolatedRestore` |
| AC-602 | P0 | 调度器 JVM 使用 UTC，任务显式使用中国时区 | 下一触发对应北京时间 02:00，跨 UTC 日界日期准确 | 单元 `scheduleByShanghaiLocalDate` |
| AC-603 | P0 | 上传完成与成功写库之间模拟重启 | 使用原目标文件核对，成功业务日期记录仅一条 | H2/网盘桩集成 `reconcileUploadedArtifactAfterRestart` |
| AC-604 | P0 | 云端读回内容更改一字节 | 状态未标记成功，进入重试并保留前一次成功制品 | 集成 `rejectRemoteDigestMismatch` |
| AC-605 | P0 | 以已有数据的目标卷开始恢复 | 恢复前拒绝，目标原始内容摘要一致 | 集成 `rejectLiveOrNonEmptyRestoreTarget` |
| AC-606 | P0 | 已恢复快照内原有访问令牌请求隔离实例 | 旧访问令牌失效，使用有效账号密码可重新登录 | 隔离 E2E `invalidateRestoredSessions` |
| AC-607 | P0 | H2 写入事务生成过程中未提交后回滚 | 恢复得到已提交一致视图，未提交的业务记录不存在 | H2 集成 `snapshotContainsOnlyCommittedRecords` |

## Error Handling · 错误处理

`BACKUP_SNAPSHOT_FAILED` 记录快照、加密或磁盘阶段。提示运维检查卷、剩余容量与专用权限。`BACKUP_UPLOAD_FAILED` 记录上传或远端验证阶段，按重试预算处理。授权失效另标记 `CLOUD_AUTH_REQUIRED`，提示重新授权。`BACKUP_RESTORE_FAILED` 记录摘要、解密、H2 版本、解包或核对阶段，停止恢复并保留隔离报告。运行日志包括 jobId、phase、attempt、duration、requestId 和脱敏原因。

## File Structure · 文件位置

- `my-music-module-music/src/main/java/com/purple/music/module/music/service/backup/MusicBackupService.java`，新增工作及远端确认。
- `my-music-module-music/src/main/java/com/purple/music/module/music/job/MusicBackupJob.java`，新增 Quartz 适配。
- `my-music-module-music/src/main/java/com/purple/music/module/music/service/backup/H2Snapshotter.java`，新增快照、加密及版本记录。
- `my-music-server/src/main/java/com/purple/music/server/ops/MusicRestoreCommand.java`，新增离线命令入口。

## Test Module · 测试位置

拟新增 `my-music-module-music/src/test/java/com/purple/music/module/music/service/backup/MusicBackupServiceTest.java`，使用真实 H2 文件、可控时钟、临时目录、测试密钥及 cloud-integration 桩，覆盖阶段、租约、重复调度、恢复清理与 SHA-256。拟新增 `my-music-server/src/test/java/com/purple/music/server/ops/MusicRestoreCommandTest.java`，覆盖隔离目标校验、篡改制品和会话清理。
