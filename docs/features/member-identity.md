# 邮箱账号与会话

> My Music 技术设计 §8 的组件规格。

| 项目 | 内容 |
| --- | --- |
| Component | member-identity |
| Priority | P0 |
| SRS Refs | FR-ACCT-001、NFR-SEC-001、NFR-SEC-002 |
| Tech Design | [技术设计 §8](../my-music/tech-design.md#8-详细设计--detailed-design) |
| Depends On | 现有 Member 模块 |
| Blocks | catalog-import、personal-library、music-clients |

## 概述 · Overview

为桌面 Web、移动 Web 和原生 App 建立同一套邮箱身份。业务模块从服务端会话取得会员 ID，历史手机号接口的账号和会话继续沿用原有入口。

## Scope · 范围

包含邮箱密码开户、认证、续期、退出以及新端点的身份隔离。忘记密码和旧数据迁移见 SRS §3.2。

## Core Responsibilities · 职责

- 以会员主键连接既有 Member 模块、个人数据与导入参与关系。
- 将 `member_user.email` 的唯一约束作为并发开户的最终判定。
- 建立严格的音乐会话校验，并向播放、导入和个人数据服务提供当前会员身份及会话家族标识。

## Interfaces · 接口

| 入口 | 输入 | 输出及依赖 |
| --- | --- | --- |
| Register | 邮箱、密码 | 提交后 `201 {accountId}`。依赖 Member 新建会员方法、`member_user.email` 和密码编码器 |
| Login | 邮箱、密码、`platform: WEB / NATIVE` | `{accessToken,expiresIn,accountId,refreshToken?}`。Web 刷新令牌由 Set-Cookie 设置，原生通过响应取得 |
| Refresh | Web 同源 Cookie，或原生 JSON 的 `refreshToken` | 原家族的新访问令牌。响应形状沿用登录，刷新令牌仍有效至其原到期时间 |
| Logout | 当前访问令牌或用于吊销的刷新令牌。Web 读取当前 Cookie | 撤销当前会话家族并清除 Cookie。重复撤销已识别的当前会话为幂等 |
| `requirePrincipal` | Authorization Bearer 访问令牌 | `MusicPrincipal(memberId, sessionFamilyId)`，供业务服务和查询层使用 |

会员 ID 在线上 JSON 使用十进制字符串。客户端平台字段仅影响交付方式。原生响应分支拒绝携带 Web 刷新 Cookie 的混用请求。

## Data Flow · 数据流

```mermaid
sequenceDiagram
    participant Client as 用户端
    participant Auth as 邮箱会话服务
    participant Member as Member 模块
    participant Token as 系统令牌服务
    Client->>Auth: 提交邮箱与密码注册
    Auth->>Member: 创建会员并写入 member_user.email
    Member-->>Auth: 提交并返回账号 ID
    Auth-->>Client: 返回注册成功
    Client->>Auth: 使用邮箱与密码登录
    Auth->>Member: 按 member_user.email 查询会员
    Auth->>Token: 发放 music-user MEMBER 会话
    Token-->>Auth: 返回访问凭据与刷新凭据
    Auth-->>Client: 按端交付并返回账号 ID
```

## Key Behaviors · 实现规则

### 邮箱规范化、写入和兼容

1. `String normalizeEmail(String input)` 去除首尾空白，验证 ASCII 邮箱，转小写使用 `Locale.ROOT`。范围为 3–254 字符，本地部分至多 64，域名按点分段，每段 1–63 字符，字母、数字、连字符，连字符只允许在段内。本地部分采用由点分隔的非空原子，原子接受 ASCII 字母、数字和 RFC dot-atom 符号。域名须含至少一个点。加号别名原样保留，域名国际化地址可使用 ASCII Punycode 形式。
2. `long register(EmailRegistration command, ClientContext context)` 在业务事务中创建启用的会员，将规范邮箱直接写入现有 `member_user.email`，提交后再发布既有新会员事件。该列发生唯一键冲突时整笔回滚，映射为 `EMAIL_IN_USE`。存量邮箱按技术设计 §10.4 处理，会员资料的邮箱修改复用同一规范化规则和数据库约束。
3. 密码原样处理。注册暂定 12–64 Unicode 码点，登录接受 1–64 码点，两者上限均为 72 UTF-8 字节，拒绝 NUL、非法 Unicode，注册另拒绝全空白。新密码使用独立 BCrypt cost 12，现有密码比对器可读取带工作因子的散列。现有手机号注册继续使用既有参数。
4. 登录使用规范邮箱调用现有 `MemberUserMapper.selectByEmail`，保留 Member 的账号可见范围，检查会员启用状态并校验密码。未找到邮箱、密码不匹配和停用账号统一映射 `LOGIN_REJECTED`。对未知账号执行同工作因子的虚拟散列校验。失败日志只记录脱敏主体键和原因。

### 严格校验、退出与限流

1. `SessionView login(LoginCommand, ClientContext)` 通过独立 `music-user` 系统客户端发放会员凭据。拟定访问 15 分钟、刷新 14 天。音乐客户端的令牌从 `SecureRandom` 取 24 字节，以无填充 Base64url 编码为 32 字符，适配现有表宽度。
2. `MusicPrincipal requirePrincipal(String bearer)` 严格匹配实际访问凭据表、客户端 ID、会员类型、期限和家族状态。会话家族内部标识使用刷新记录主键，业务票据和日志仅使用非凭据标识。复用框架建立身份上下文的机制。音乐路由拒绝查询参数令牌，刷新令牌只允许用于新端点的续期和吊销。旧的令牌检查会兼容用刷新令牌发起访问，须隔离音乐客户端凭据与该兼容入口及通用 OAuth 发放入口。
3. `SessionView refresh(RefreshCredential credential, ClientContext context)` 和 `void logout(SessionCredential credential)` 在服务端对同一刷新家族以数据库行锁协调。续期先验证家族与客户端，旧访问令牌自然到期。退出撤销家族的刷新令牌和所有访问令牌，清理相关缓存与媒体权限。独立设备会话维持有效。媒体网关校验家族状态，已发放的第三方受限地址依其短时有效期限收敛。
4. Web 的访问凭据仅驻留内存。刷新凭据使用同源 `HttpOnly; Secure; SameSite=Strict` Cookie，路径限制到音乐认证路由，登录、续期、退出等涉及 Cookie 的变更校验 Origin。原生使用系统安全存储。两端请求失败时保留可修改邮箱，清空密码字段并提供重试。
5. 拟以来源 IP 20 次／分钟、规范邮箱 5 次／10 分钟限制登录失败，以来源 IP 5 次／10 分钟限制注册。计数使用可信网关解析的 IP 和带密钥摘要，统一返回 `RATE_LIMITED` 及 `Retry-After`。限流不可用时暂停注册和登录并返回 `CAPACITY_BUSY`。

## Constraints · 约束

- H2 事务和约束决定开户结果。密码校验和服务端会话共同确定已认证的会员身份。
- 提交过程中界面显示状态并禁止重复点击。注册完成后引导登录。个人数据加载、外观与切换账号显示由 music-clients 负责。
- 密码参数是 SRS O1 的设计建议。上线前使用预发布环境调校 BCrypt 工作因子和限流值。

## Acceptance Criteria · 验收

| AC-ID | Priority | Criterion | Expected Result | Verification Method |
| --- | --- | --- | --- | --- |
| AC-001 | P0 | 注册含首尾空格与大写的合法邮箱后用小写登录 | 返回相同 accountId。请求不含验证码 | 集成 `registerThenLoginWithNormalizedEmail` |
| AC-002 | P0 | 同邮箱两个并发开户事务 | 一个 201、一个 `EMAIL_IN_USE`，`member_user` 中仅新增一条对应规范邮箱的会员记录 | 文件式 H2 集成 `createOneMemberOnConcurrentRegistration` |
| AC-003 | P0 | 登出时另一个标签页正续期同一会话 | 家族令牌全部失效，独立设备会话仍有效 | 集成 `revokeFamilyDuringConcurrentRefresh` |
| AC-104 | P0 | 把刷新令牌放入音乐 GET 请求的 Bearer | 401，服务不返回主体或数据 | 集成 `rejectRefreshTokenAsAccessToken` |
| AC-105 | P0 | 使用管理 Token 请求音乐会员接口 | 401 `AUTH_REQUIRED`，业务处理器调用次数为 0 | 集成 `denyAdminTokenOnMemberRoutes` |
| AC-106 | P0 | 提交 37 个双字节字符组成的密码 | 400 `PASSWORD_INVALID`，未开启开户事务 | 单元 `rejectPasswordOver72Utf8Bytes` |
| AC-107 | P0 | `email` 为空的旧会员走现有手机号登录入口 | 旧路由返回原会话结构，会员邮箱仍为空 | 兼容集成 `keepMobileLoginContract` |
| AC-108 | P0 | Web 续期请求来自不同源 | 请求拒绝、家族令牌未续期 | 集成 `denyCrossOriginRefresh` |
| AC-109 | P0 | 用户提交格式不完整的邮箱 | 页面保留邮箱、提示核对且密码字段未回显 | 验收 `retainEmailAfterFormError` |

## Error Handling · 错误处理

`EMAIL_INVALID` 显示「请检查邮箱地址后再试」。`EMAIL_IN_USE` 显示「这个邮箱已注册，可以登录或更换邮箱」。`LOGIN_REJECTED` 统一显示「邮箱或密码有误，请核对后再试」。会话失效提示重新登录。限流提示稍后重试。所有日志省略邮箱原值、密码和凭据，请求诊断仅保留请求 ID 与逻辑规则。

## File Structure · 文件位置

- `my-music-module-member/src/main/java/com/purple/music/module/member/controller/app/auth/MusicAppAuthController.java`，新增音乐先行入口。
- `my-music-module-member/src/main/java/com/purple/music/module/member/service/auth/MusicMemberAuthService.java`，新增服务。
- `my-music-module-member/src/main/java/com/purple/music/module/member/dal/mysql/user/MemberUserMapper.java`，复用现有邮箱查询与会员写入。
- `my-music-module-system/src/main/java/com/purple/music/module/system/service/oauth2/OAuth2TokenServiceImpl.java`，在现有服务接入独立音乐客户端的严格校验与家族注销。过滤器按路由选择校验策略。

## Test Module · 测试位置

拟新增 `my-music-module-member/src/test/java/com/purple/music/module/member/service/auth/MusicMemberAuthServiceTest.java`，覆盖邮箱规范化、Unicode 字节边界、未知或停用账号、重复邮箱及会话接口。拟新增 `my-music-server/src/test/java/com/purple/music/server/auth/MusicAuthIntegrationTest.java`，以隔离 H2 与 Redis 测试路由、Cookie、线程并发和老客户端回归。
