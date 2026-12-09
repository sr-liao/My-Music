# cloud-integration

网盘授权、歌曲海搜索和受限媒体操作的服务端边界。服务端兑换并保存系统授权，客户端只得到一个动作和对象范围内的短时能力。

| 字段 | 内容 |
| --- | --- |
| Component | cloud-integration |
| Priority | P0 |
| SRS Refs | FR-ACCT-002、FR-WEB-002、NFR-SEC-002、NFR-AVL-001 |
| Tech Design | [组件概览](../my-music/tech-design.md#81-组件概览--component-overview) |
| Depends On | — |
| Blocks | catalog-import、backup-restore |

## 组件概述与范围 · Overview

适配歌曲海搜索和解析、夸克音频查找与读取、百度音频及备份上传和读取。提供独立管理员授权页面、装配同源媒体 HTTP 流、对上层作业返回可诊断错误。网盘服务端连接遵循[技术设计 §5](../my-music/tech-design.md#5-方案设计--solution-design)，由同一 JVM 内的 Java 适配器发起 HTTPS 请求。`demo/gequhai.js`、`demo/quark-auth.js`、`demo/quark.js`、`demo/baidu-auth.js` 和 `demo/baidu.js` 仅作为协议与夹具参考。首版操作范围限于管理员授权的目录和受控对象。普通用户使用 My Music 会话发起业务操作。适配层以已经生效的系统授权完成供应商交互，供应商授权页只出现在管理端流程中。

## 接口 · Interfaces

| Java 服务签名 | 结果及前置条件 |
| --- | --- |
| `List<ExternalHit> search(String query, Deadline budget)` | 最多 50 条，保留供应商稳定标识和标题。正式 API 返回另发的不透明引用 |
| `List<SourceFile> listAudio(ExternalRef hit, Deadline budget)` | 至多 100 条候选，提供原始文件标识、可展示名称、MP3 资格及已知大小 |
| `Optional<Grant> issueDirectRead(MediaObject object, ClientPlatform platform, Deadline budget)` | 读取限定的官方 HTTPS 能力或空。包含到期时间，浏览器无自定义必需认证头 |
| `Optional<Grant> issueDirectWrite(RemoteKey destination, SourceIdentity source, LeaseWindow lease)` | 同目录、同对象、同上传能力，按租约约束到期。签发前检查远端写入保护资格 |
| `MediaRead open(MediaObject object, Optional<ByteInterval> interval, Cancellation cancellation)` | 返回受控流、对象大小、响应实际字节区间。上层尝试完整读取时可以边读边回发 |
| `Optional<VerifiedObject> verifyBaiduObject(RemoteKey key, SourceIdentity expected, Optional<ObjectRef> hint)` | 使用服务端查证实际对象、大小及可获得的强摘要/可靠上传证明，返回确认或空 |
| `VerifiedObject uploadVerified(RemoteKey key, UploadPayload source, Deadline budget)` | 网络写入完成后以同一键确认对象。备份和媒体使用各自的目录边界 |
| `AuthorizationAttempt begin(Principal admin, CloudProvider provider)` | 验证后台角色与权限，建立到期尝试并返回适用于页面的 URL 和设备码 |
| `AuthorizationAttempt readAttempt(Principal admin, UUID attemptId, CloudProvider provider)` | 返回尝试状态。管理员和提供方核验失败等同不存在 |
| `void cancel(Principal admin, UUID attemptId, CloudProvider provider)` | 取消仅影响活动尝试，最终旧有效授权保留 |

所需依赖为框架 RBAC、出站 HTTPS 客户端、密钥/凭据托管及用于票据验证的 `SessionValidity` 注入接口。Cloud 不持有 Member 的业务依赖。

## 数据流 · Data Flow

```mermaid
sequenceDiagram
    participant UI as Vue 3 管理端
    participant S as 授权服务
    participant G as 网盘供应商
    participant V as 独立凭据存储
    UI->>S: 发起供应商授权
    S->>G: 获取设备或 Agent 授权流程
    G-->>S: 返回本次授权挑战
    S-->>UI: 显示授权链接和可用设备码
    UI->>G: 按提示完成授权
    S->>G: 轮询、兑换并核实权限
    S->>V: 按新版本密封保存
    S-->>UI: 展示已授权及更新时间
```

## 关键行为 · Key Behaviors

### 授权版本

1. 供应商按大写枚举解析。管理员查询权限与操作权限分开。初始化状态为空时显示两张卡，分别说明如何授权。
2. 发起请求创建独立尝试并记录管理员、provider、过期时间。有效旧授权继续工作。在途期间显示「正在等待你完成授权」，可取消并返回；按供应商节奏轮询，默认总等待 180 秒，供应商返回更短时间时取较短值。重复发起采用该提供方已有仍有效尝试，仅返回给其发起人。
3. 网盘完成兑换后验证所需目录权限和账户归属。写入独立密钥存储中的版本记录，短事务以原授权版本为 guard 提交引用。已取消、过期、并发被替换或未满足目录权限的兑换结果丢弃，记录脱敏原因。
4. 控制 API 遇到一次明确令牌过期时按提供方及授权版本单飞刷新。撤销或拒绝的授权变为需要重新授权。管理员选择新的授权轮次后应显示此次结果；旧页面响应以 attemptId 丢弃。

### 外部元数据字段映射

| 来源字段 | 内部类型 | 规则 |
| --- | --- | --- |
| 歌曲海曲目引用、标题、歌手 | `ExternalHit(ref,title,artistDisplay)` | ref 只作受控解析。标题与歌手按纯文本使用 |
| 夸克分享与文件原始 ID | `SourceFile(shareId,fileId,name,format,bytes)` | 来源键采用原始身份，转存文件和短时下载 URL 从授权路径获得 |
| 百度文件元数据 | `VerifiedObject(objectRef,bytes,digest,readable)` | 以服务端读取及确定性键验证为准。客户端返回的对象引用仅作为提示 |
| 授权交换结果 | `CredentialVersion(access,refresh,expiresAt,supplierSubject)` | 仅保存在独立密封存储，数据库保留引用。短时授予和响应头按最小范围公开 |

### 安全媒体流

1. 校验登录态衍生的票据摘要及到期和撤销状态。仅允许票据中绑定的提供方、对象及动作。拒绝日志记录原票据和重定向地址。
2. 读取对象大小并按 64 位安全整数计算单段范围。例如大小 1,000，`bytes=-120` 转换为 880–999；缺省起点表示后缀字节数，超过对象长度时取全部对象。超长末尾按对象边界截断。倒序、零字节后缀、溢出和未满足区间一律返回 416，例如起点 1000。成功发送固定区间和长度。限制自定义供应商请求头。
3. 上游能正确返回区间时逐块转发。只能完整读取时使用配额内临时文件；区间尚未到达时等待读取预算，取消即释放。受支持的回退路径须用真实浏览器及目标音频样本测过拖动。
4. 写入前按来源、租约和既有对象核对。无法证明同对象、对象超限或写入期溢出时不发放新授权。调用者可选择对应 Web 代传操作。已提交上传发生网络中断时先检查目标，避免盲目覆盖。

## 约束 · Constraints

- 公开接口接受内部标识。外部请求只发往预先配置且批准的供应商和媒体域，每跳验证重定向。内网、环回和本地文件始终隔离。
- 控制面建连 2 秒；供应商操作超时后按读取幂等规则重试。媒体处理遵守首字节、空闲、并发与磁盘配额。
- 实际原生受限直连、Web 直传和拖动是可行性门槛。返回模糊授权或仅发现演示可下载时，联调用例保持未通过状态。

## 验收 · Acceptance Criteria

| AC-ID | 优先级 | 条件 | 预期 | 验证 |
| --- | --- | --- | --- | --- |
| AC-013 | P0 | 真实授权成功，之后模拟失效并续授权 | 对应网盘恢复且另一网盘版本不变 | 真实账号端到端测试，查看两家版本和读取结果 |
| AC-201 | P0 | 以 Member 或无 `music:cloud:authorize` Admin 发起授权 | 分别返回 401 和 403，授权挑战请求数为 0 | 双身份 API 测试 |
| AC-202 | P0 | 已有有效授权，发起新授权再取消或等待过期 | 页面出现重试入口，旧凭据引用仍有效 | 供应商 stub 及管理端 E2E |
| AC-203 | P0 | 提交不同管理员的 attemptId | 404，响应与不存在尝试一致 | 管理端隔离集成测试 |
| AC-204 | P0 | 同一个短时票据请求已知字节对象的合法后缀 | HTTP 206，返回精确字节及 Content-Range | 模拟 1,000 字节对象及 Range 检查 |
| AC-205 | P0 | 票据过期、退出或目标被替换 | 返回 404，供应商零请求 | 固定时钟和无效会话测试 |
| AC-206 | P0 | 供应商仅返回非官方或需长期凭据的客户端授权 | 不返回直接授权，Web 可转发，原生验证未通过 | 权限适配器单元与浏览器联调 |
| AC-207 | P0 | 授权页首次空状态与等待状态 | 初始说明可操作，点击后出现等待并可取消，报错文案不暴露内部码 | 管理端 E2E |
| AC-208 | P0 | 超长或越界的 Range | HTTP 416，零供应商范围请求 | 边界测试 |
| AC-209 | P0 | 两家系统授权有效，普通用户会话没有网盘登录状态 | 可读取夸克来源、完成百度入库并从百度读取。用户侧供应商授权交互为 0 次 | 在仅安装 JRE 的服务端镜像中启动应用，使用全新客户端执行真实账号集成测试 |

## 错误处理 · Error Handling

歌曲海失败为 `SEARCH_UPSTREAM_UNAVAILABLE`，保留普通搜索。网盘缺授权为 `CLOUD_AUTH_REQUIRED`，管理端显示对应服务待重新授权。失败尝试为 `CLOUD_AUTH_INVALID`，前端提示「授权未完成，请重新发起并确认访问权限」。对象不可信或失效时按 `WEB_DOWNLOAD_FAILED`、`WEB_PLAYBACK_FAILED`、`BAIDU_OBJECT_UNAVAILABLE` 和 `BAIDU_UPLOAD_FAILED` 返回阶段错误。非法区间是 `RANGE_INVALID`。在下游已发部分字节后终止连接并记录阶段，客户端刷新当前音频权限或选择其他来源。日志使用脱敏原因字段。

## 文件结构 · File Structure

| 拟新增路径 | 用途 |
| --- | --- |
| `my-music-module-music/src/main/java/com/purple/music/module/music/service/cloud/CloudGateway.java` | 供应商接口和凭据版本 |
| `my-music-module-music/src/main/java/com/purple/music/module/music/service/cloud/CloudAuthorizationService.java` | 授权状态和轮询 |
| `my-music-module-music/src/main/java/com/purple/music/module/music/controller/admin/cloud/MusicCloudAuthorizationController.java` | 管理端 API |
| `my-music-module-music/src/main/java/com/purple/music/module/music/controller/app/media/MusicMediaController.java` | 验票及媒体返回 |
| `my-music-ui/my-music-ui-admin-vue3/src/views/music/cloud/index.vue` | 两张授权卡与可访问状态 |

## 测试模块 · Test Module

- `my-music-module-music/src/test/java/com/purple/music/module/music/service/cloud/CloudGatewayTest.java` 覆盖 `listAudio`、`issueDirectRead`、`issueDirectWrite`、`open`、`verifyBaiduObject`，使用固定响应、可取消流及错误重定向夹具。
- `my-music-module-music/src/test/java/com/purple/music/module/music/service/cloud/CloudAuthorizationServiceTest.java` 覆盖 `begin`、`readAttempt`、`cancel`、单飞刷新及过期授权。
- `my-music-ui/my-music-ui-admin-vue3/tests/music/cloud-authorizations.spec.ts` 演示加载、空页面、发送、取消、成功、失效和权限不足。
