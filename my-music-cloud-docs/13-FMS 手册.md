# FMS 手册

来源：[my-music-cloud 开发指南](https://cloud.iocoder.cn/)

整理日期：2026-11-03。按原站主题内文章顺序整理；图片与附件保留原站链接，联网查看。版权归原作者所有。

[返回总目录](README.md)

## 目录

1. [FMS 演示](#article-001)
2. [功能开启](#article-002)
3. [【设置】账套管理、财务参数、财务指标](#article-003)
4. [【设置】币别、科目、辅助核算、初始余额](#article-004)
5. [【设置】凭证字、常用摘要、凭证模板](#article-005)
6. [【凭证】凭证管理](#article-006)
7. [【账簿】账簿管理](#article-007)
8. [【报表】财务报表](#article-008)
9. [【结账】期末结账](#article-009)
10. [移动端 FMS](#article-010)


---

<a id="article-001"></a>

## 1. FMS 演示

原文：[FMS 演示](https://cloud.iocoder.cn/fms-preview/)

<a id="article-001-_1-演示地址"></a>

### 1. 演示地址

FMS（Financial Management System，财务管理系统）用于维护企业从建账、凭证到账簿、报表、结账的完整财务链路，以账套为核算主体，串联设置管理、凭证管理、账簿管理、报表管理、结账管理五大业务域。

<a id="article-001-_1-1-fms-管理后台"></a>

#### 1.1 FMS 管理后台

- 演示地址：[http://dashboard-vue3.my-music.iocoder.cn/](http://dashboard-vue3.my-music.iocoder.cn/)
- 菜单："财务管理"下的「首页」「凭证管理」「账簿管理」「报表管理」「结账管理」「设置管理」
- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-vue3](https://github.com/my-musiccode/my-music-ui-admin-vue3) 的 `fms` 目录，基于 Vue3 + Element Plus 实现

同一个后台账号可以加入多个账套，通过页面顶部的账套切换器选择当前账套；凭证、账簿、报表和结账等数据，都只在当前账套下查询和维护。

![管理后台](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E9%A6%96%E9%A1%B5/%E8%B4%A2%E5%8A%A1%E9%A6%96%E9%A1%B5.png)

<a id="article-001-_1-2-fms-后端"></a>

#### 1.2 FMS 后端

支持 Spring Boot 单体、Spring Cloud 微服务架构

- 单体仓库： [https://github.com/YunaiV/ruoyi-vue-pro](https://github.com/YunaiV/ruoyi-vue-pro) 的 `my-music-module-fms` 模块
- 微服务仓库： [https://github.com/YunaiV/my-music-cloud](https://github.com/YunaiV/my-music-cloud) 的 `my-music-module-fms` 服务

<a id="article-001-_1-3-fms-移动端"></a>

#### 1.3 FMS 移动端

FMS 提供 uni-app 移动端，凭证、账簿、报表、结账和设置都可以在手机上处理，详见 [《移动端 FMS》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-010)。

- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-uniapp](https://github.com/my-musiccode/my-music-ui-admin-uniapp) 的 `pages-fms` 目录

![移动端](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-001-_2-fms-启动"></a>

### 2. FMS 启动

参见 [《FMS 手册 —— 功能开启》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-002) 文档，一般 3 分钟就可以启动完成。

<a id="article-001-_3-fms-交流"></a>

### 3. FMS 交流

专属交流社区，欢迎扫码加入。

![交流群](https://cloud.iocoder.cn/img/ad/zsxq_fms.png)

<a id="article-001-_4-功能描述"></a>

### 4. 功能描述

主要分为 5 个业务域：设置管理、凭证管理、账簿管理、报表管理、结账管理，另外提供财务首页汇总当前账套的核心指标。

业务以账套为中心：账套完成初始化后，依次维护币别、辅助核算、科目和初始余额，再录入并审核凭证；账簿实时读取初始余额和凭证分录，报表按期间保存公式快照及人工调整数据并实时计算金额，最后完成损益结转和期末结账。

![FMS 功能列表](https://cloud.iocoder.cn/img/common/fms-feature.png)

<a id="article-001-_5-表结构"></a>

### 5. 表结构

FMS 共 **30** 张表，表名统一以 `fms_` 为前缀。

![FMS 全表关系](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E6%A6%82%E8%A7%88/%E6%A8%A1%E5%9D%97%E5%85%B3%E7%B3%BB.svg)

| 模块 | 子前缀 | 表数量 | 核心职责 |
| --- | --- | --- | --- |
| 设置管理 | `fms_account_*`、`fms_finance_*`、`fms_currency`、`fms_subject*`、`fms_auxiliary_*`、`fms_assist_combination`、`fms_initial_balance`、`fms_voucher_word`、`fms_digest`、`fms_voucher_template*` | 15 | 账套、财务参数、指标、币别、科目、辅助核算、初始余额、凭证字、摘要和模板 |
| 凭证管理 | `fms_voucher`、`fms_voucher_entry` | 2 | 凭证主表和凭证分录 |
| 账簿管理 | — | 0 | 根据初始余额与凭证分录实时查询，不建独立账簿表 |
| 报表管理 | `fms_report_template`、`fms_balance_sheet_*`、`fms_income_statement_*`、`fms_cash_flow_*` | 9 | 三大财务报表的配置、期间结果和现金流辅助数据 |
| 结账管理 | `fms_closing*` | 4 | 结账方案、结账模板、结转凭证和会计期间状态 |

<a id="article-001-_5-1-设置管理"></a>

#### 5.1 设置管理

账套是 FMS 的核算主体，一个后台账号可以加入多个账套。账套初始化时确定本位币、启用期间、会计制度、科目级次和账簿余额方向；首页指标配置决定首页展示哪些指标及其取数公式。

核算基础按「**币别 → 辅助核算 → 会计科目 → 财务初始余额**」组织：币别提供本位币和外币资料，科目绑定辅助核算、外币和数量核算，初始余额保存启用期间的科目余额和辅助明细。

凭证字决定凭证编号和打印标题，常用摘要用于快速填写分录摘要，凭证模板用于保存和套用常见借贷分录。它们不参与建账，只服务于「录凭证」页面。

- [《【设置】账套管理、财务参数、财务指标》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-003)
- [《【设置】币别、科目、辅助核算、初始余额》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-004)
- [《【设置】凭证字、常用摘要、凭证模板》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-005)

<a id="article-001-_5-2-凭证管理"></a>

#### 5.2 凭证管理

围绕「**录凭证 → 查凭证 → 审核 → 凭证汇总**」形成日常账务闭环，并提供附件、导入、打印、移动和整理能力。

- [《【凭证】凭证管理》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-006)

<a id="article-001-_5-3-账簿管理"></a>

#### 5.3 账簿管理

明细账、总账、科目余额表、多栏账、核算项目账和数量金额账，均根据初始余额与凭证分录**实时查询**，不建立独立账簿表。

- [《【账簿】账簿管理》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-007)

<a id="article-001-_5-4-报表管理"></a>

#### 5.4 报表管理

资产负债表、利润表和现金流量表按期间生成，支持公式修改、勾稽检查、导出和打印；现金流量表另外提供辅助数据调整。

- [《【报表】财务报表》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-008)

<a id="article-001-_5-5-结账管理"></a>

#### 5.5 结账管理

结账前检查待审核凭证、初始余额、凭证号、损益结转和财务报表；检查通过后关闭当前期间，发现错误时按会计期间倒序反结账。

- [《【结账】期末结账》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-009)

[下一篇：功能开启](#article-002) · [返回目录](#目录)

---

<a id="article-002"></a>

## 2. 功能开启

原文：[功能开启](https://cloud.iocoder.cn/fms/build/)

进度说明：

- 管理后台，请使用 [https://gitee.com/my-musiccode/my-music-ui-admin-vue3](https://gitee.com/my-musiccode/my-music-ui-admin-vue3) 仓库的 `master` 分支
- 后端项目，请使用 [https://gitee.com/zhijiantianya/my-music-cloud](https://gitee.com/zhijiantianya/my-music-cloud) 仓库的 `master`（JDK8）、`master-jdk17`（JDK17/21）或 `master-jdk25`（JDK25）分支

FMS 系统，后端由 `my-music-module-fms` 模块实现，前端由 `my-music-ui-admin-vue3` 的 `fms` 目录实现。

只需要启动 `my-music-module-fms` 服务，就可以使用 FMS 的功能。步骤如下：

- 第一步，导入 FMS 系统的 SQL 数据库脚本
- 第二步，启动服务，确认功能是否生效

<a id="article-002-_1-1-第一步-导入-sql"></a>

### 1.1 第一步，导入 SQL

点击 [`fms.sql.zip`](https://t.zsxq.com/57irX) 下载附件，解压出 SQL 文件，然后导入到数据库中。如下图所示：

友情提示：↑↑↑ fms.sql 是可以点击下载的！ ↑↑↑

重要说明：该 SQL 仅芋道星球成员可使用和商用，否则视为侵权（索赔 100 万，永久追溯）【下载即视为同意】。

![导入数据库](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%8A%9F%E8%83%BD%E5%BC%80%E5%90%AF/%E7%AC%AC%E4%BA%8C%E6%AD%A5-01.png)

以 `fms_` 作为前缀的表，就是 FMS 模块的表，一共 **30** 张，按业务模块分为：

| 子前缀 | 模块 | 表数量 |
| --- | --- | --- |
| `fms_account_*`、`fms_finance_*`、`fms_currency`、`fms_subject*`、`fms_auxiliary_*`、`fms_assist_combination`、`fms_initial_balance`、`fms_voucher_word`、`fms_digest`、`fms_voucher_template*` | 设置管理 | 15 |
| `fms_voucher`、`fms_voucher_entry` | 凭证管理 | 2 |
| — | 账簿管理 | 0 |
| `fms_report_template`、`fms_balance_sheet_*`、`fms_income_statement_*`、`fms_cash_flow_*` | 报表管理 | 9 |
| `fms_closing*` | 结账管理 | 4 |

<a id="article-002-_1-2-第二步-启动服务"></a>

### 1.2 第二步，启动服务

① 运行该服务的 `FmsServerApplication` 启动类，看到 `"Started FmsServerApplication in 5.963 seconds (JVM running for 6.253)"` 说明开启成功。

② 然后，访问前端的 FMS 菜单，确认功能是否生效。如下图所示：

![确认功能是否生效](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E9%A6%96%E9%A1%B5/%E8%B4%A2%E5%8A%A1%E9%A6%96%E9%A1%B5.png)

至此，我们就成功开启了 FMS 的功能 🙂

[上一篇：FMS 演示](#article-001) · [下一篇：【设置】账套管理、财务参数、财务指标](#article-003) · [返回目录](#目录)

---

<a id="article-003"></a>

## 3. 【设置】账套管理、财务参数、财务指标

原文：[【设置】账套管理、财务参数、财务指标](https://cloud.iocoder.cn/fms/config/account-set/)

账套管理、财务参数和财务指标属于设置管理，由 `my-music-module-fms` 后端模块的 `config`、`home` 包实现，前端实现在 `@/views/fms/config` 和 `@/views/fms/home` 目录。

账套是 FMS 的**业务数据边界**。同一个后台账号可以加入多个账套；凭证、科目、账簿、报表、结账等数据都归属于一个账套，用户进入 FMS 后先通过页面顶部的账套切换器选择当前账套，再在该账套下开展财务工作。

- **账套管理**：维护企业资料、账套成员和权限，并完成【开始记账】初始化。
- **财务参数**：维护会计制度、科目级次、编码规则、账簿余额方向和结账前审核要求。
- **财务指标**：配置财务首页指标的名称、取数报表和公式。

本文涉及表如下图所示：

![账套、财务参数和财务指标表关系](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%B4%A6%E5%A5%97%E3%80%81%E8%B4%A2%E5%8A%A1%E5%8F%82%E6%95%B0%E5%92%8C%E8%B4%A2%E5%8A%A1%E6%8C%87%E6%A0%87%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-003-_1-账套管理"></a>

### 1. 账套管理

账套，由 FmsAccountSetController 提供接口（`/fms/config/account-set`）；账套成员和默认账套，由 FmsAccountUserController 提供接口（`/fms/config/account-user`）。

<a id="article-003-_1-1-主表表结构"></a>

#### 1.1 主表表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `fms_account_set` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `company_code` varchar(64) DEFAULT NULL COMMENT '公司编码',
  `company_name` varchar(255) DEFAULT NULL COMMENT '公司名称',
  `company_profile` varchar(500) DEFAULT NULL COMMENT '公司简介',
  `industry` varchar(255) DEFAULT NULL COMMENT '所在行业',
  `location` varchar(255) DEFAULT NULL COMMENT '所在地',
  `legal_representative` varchar(255) DEFAULT NULL COMMENT '法人代表',
  `legal_representative_id_number` varchar(255) DEFAULT NULL COMMENT '身份证号',
  `business_license_number` varchar(255) DEFAULT NULL COMMENT '营业执照号',
  `organization_code` varchar(255) DEFAULT NULL COMMENT '组织机构代码',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',

  `contact_name` varchar(255) DEFAULT NULL COMMENT '联系人',
  `office_telephone` varchar(32) DEFAULT NULL COMMENT '办公电话',
  `mobile` varchar(32) DEFAULT NULL COMMENT '手机号码',
  `fax_number` varchar(32) DEFAULT NULL COMMENT '传真号码',
  `qq_number` varchar(255) DEFAULT NULL COMMENT 'QQ 号码',
  `email` varchar(255) DEFAULT NULL COMMENT '邮箱',
  `other_contact` varchar(255) DEFAULT NULL COMMENT '其他',
  `address` varchar(255) DEFAULT NULL COMMENT '详细地址',

  `currency_id` bigint DEFAULT NULL COMMENT '币种编号',
  `start_time` datetime DEFAULT NULL COMMENT '启用期间',
  `standard` int DEFAULT NULL COMMENT '会计制度',
  `initialized` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否已初始化',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_business` (`company_code`, `deleted`, `tenant_id`)
) ENGINE=InnoDB COMMENT='FMS 账套';
```

① `company_code` 公司编码在同一租户内唯一，由 FmsAccountSetServiceImpl 的 `validateAccountSetCompanyCodeUnique` 校验。公司简介、行业、法人、证照和联系方式属于账套的企业资料，**账套不提供删除操作**，避免误删后破坏凭证、账簿和报表的归属关系。

② `currency_id` 关联 `fms_currency` 表的 `id` 字段，标识本位币；`start_time` 启用期间保存为所选月份第一天零点；`standard` 会计制度对应枚举 `FmsAccountingStandardEnum`，当前只提供 `1` 小企业会计准则（2013 年颁）。这三个字段在点击【开始记账】时写入。

③ `initialized` 标识账套是否完成初始化。详见 [§1.3 状态流转](13-FMS%20%E6%89%8B%E5%86%8C.md#article-003-_1-3-状态流转)。

---

该表包含一个子表：

- `fms_account_user`（账套用户）：在【授权】弹窗中维护，保存后台账号在该账套中的成员身份。

<a id="article-003-_1-2-子表结构"></a>

#### 1.2 子表结构

```sql
CREATE TABLE `fms_account_user` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',
  `user_id` bigint DEFAULT NULL COMMENT '后台用户编号',

  `default_status` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否默认账套',
  `founder` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否账套创建人',
  `level` int NOT NULL DEFAULT 2 COMMENT '成员权限级别',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 账套用户';
```

① `account_set_id` 关联 `fms_account_set` 表的 `id` 字段，`user_id` 关联 `system_users` 表的 `id` 字段。一条记录表示一个后台用户在一个账套中的成员身份。

② 创建账套时，系统自动把当前登录用户加入该账套，并设置 `founder = 1`、`level = 1`。如果该用户尚无默认账套，同时设置 `default_status = 1`。

③ `default_status` 是**当前用户维度**的默认账套。切换账套时，系统先清除该用户原默认账套，再将目标账套设置为默认，不影响其他用户的选择。

④ `founder` 标识账套创建人。授权时**创建人不能被移出**，避免账套失去固定负责人。

⑤ 枚举 `level` 成员权限级别（`FmsAccountUserLevelEnum`），对应字典 `fms_account_user_level`：

| 值 | 枚举 | 说明 | 账套读权限 | 账套写权限 | 管理账套及成员 |
| --- | --- | --- | --- | --- | --- |
| `1` | `OWNER` | 主管 | ✓ | ✓ | ✓ |
| `2` | `READ` | 查看者 | ✓ | — | — |
| `3` | `WRITE` | 会计 | ✓ | ✓ | — |

后端不会只依赖前端按钮隐藏：查询业务数据时校验账套读权限，维护凭证和设置时校验账套写权限，修改账套资料和成员时校验主管权限。菜单、按钮和接口的功能权限仍由 System 模块统一分配，账套成员级别不替代菜单授权。

<a id="article-003-_1-3-状态流转"></a>

#### 1.3 状态流转

账套生命周期由 FmsAccountSetServiceImpl 控制。状态字段为 `initialized`：

| 状态值 | 页面状态 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| `0` | 待初始化 | 只有企业资料和成员关系，不能进入日常财务处理 | 编辑、授权、开始记账 |
| `1` | 已启用 | 已建立本位币、科目、财务参数等基础数据 | 编辑、授权、切换使用 |

状态流转说明

```text
新增账套 ──→ 待初始化(0) ──开始记账──→ 已启用(1)（终态）
```

- **新增账套**（`createAccountSet`）：只保存企业资料，并把创建人写入账套成员表。此时账套不能录凭证。
- **开始记账**（`initializeAccountSet`）：在同一事务中依次初始化本位币、财务参数、默认凭证字、系统预置辅助核算类别、会计科目、结账模板与默认结账方案、首页财务指标，最后回写会计制度、启用期间、本位币和 `initialized = 1`。
- **已初始化的账套不能重复执行【开始记账】**；初始化过程中任一步失败，整个事务回滚。
- 账套没有停用和删除操作，`initialized = 1` 是终态。

<a id="article-003-_1-4-管理后台"></a>

#### 1.4 管理后台

对应 [财务管理 -> 设置管理 -> 账套管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/config/account-set` 目录。

<a id="article-003-列表"></a>

##### 列表

只展示当前用户已加入的账套，展示账套名称、公司编码、联系人、手机号、启用期间、账套状态和创建时间。当前用户的默认账套以「默认」标签标识，未初始化账套以「待初始化」标签标识。

主管可以【编辑】【授权】，主管或会计可以对待初始化账套执行【开始记账】；查看者只能查看账套和业务数据。

![管理后台 - 账套列表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%B4%A6%E5%A5%97%E5%88%97%E8%A1%A8.png)

<a id="article-003-新增"></a>

##### 新增

点击【新增】打开 `FmsAccountSetForm.vue`，表单分为「基本信息」和「联系方式」两组。公司编码、公司名称必填，邮箱填写时会校验格式；其余企业资料可按实际情况补充。创建成功后，系统同时把创建人写入账套成员表。

![管理后台 - 账套资料表单](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%B4%A6%E5%A5%97%E8%B5%84%E6%96%99%E8%A1%A8%E5%8D%95.png)

<a id="article-003-修改"></a>

##### 修改

主管点击【编辑】，复用同一个 `FmsAccountSetForm.vue` 回显企业资料。保存时后端再次校验主管权限和公司编码唯一，**不修改账套初始化结果及成员关系**。

<a id="article-003-删除"></a>

##### 删除

账套管理不提供删除操作。凭证、账簿、报表和结账数据都以账套为归属边界，不能通过删除账套清理业务数据。

<a id="article-003-开始记账"></a>

##### 开始记账

待初始化账套点击【开始记账】，打开 `FmsAccountSetInitializeForm.vue`，设置本位币、启用期间、会计制度、科目级次、科目编码规则和账簿余额方向。

当前提供人民币（RMB）和「小企业会计准则（2013 年颁）」；科目级次最大 8 级，各级编码长度必须为 2 至 5 位，默认规则为 `4-2-2-2`。**确认前应仔细核对启用期间，初始化后不能再次执行**。

初始化完成后，建议按「**币别 → 辅助核算 → 科目 → 初始余额 → 凭证 → 账簿 → 报表 → 结账**」继续配置和使用。凭证字、常用摘要和凭证模板不参与建账，只服务于录凭证。

![管理后台 - 开始记账](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%BC%80%E5%A7%8B%E8%AE%B0%E8%B4%A6.png)

<a id="article-003-账套授权"></a>

##### 账套授权

主管点击【授权】打开 `FmsAccountSetMemberForm.vue`。点击【添加成员】，使用 System 模块的 `UserSelectV2.vue` 选择一个或多个后台用户，并分配主管、会计或查看者权限；列表中也可调整非创建人的权限或将其移出。

保存时后端按本次完整成员列表进行差量新增、修改和移出，并再次校验用户存在。账套创建人带有「创建人」标签，不能移出。

![管理后台 - 账套授权](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%B4%A6%E5%A5%97%E6%8E%88%E6%9D%83.png)

<a id="article-003-切换账套"></a>

##### 切换账套

FMS 页面顶部的账套切换器（`FmsAccountSetSwitch.vue`）展示当前账套和当前会计期间。下拉列表中，默认账套带「默认」标签，未初始化账套带「未初始化」标签且不可选择。

首次进入 FMS 时，前端按「本地缓存账套 → 后端默认账套 → 第一条已初始化账套」的顺序选择可用账套。切换时会提示「未保存内容不会保留」；确认后调用 FmsAccountUserController 的 `updateDefaultStatus` 更新默认账套，关闭旧账套的 FMS 标签页并进入新账套首页，避免不同账套的数据同时停留在页面中。该操作**不改变账套资料**，只更新当前用户的默认账套。

![管理后台 - 切换账套](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%88%87%E6%8D%A2%E8%B4%A6%E5%A5%97.png)

<a id="article-003-账套开通引导"></a>

##### 账套开通引导

进入 FMS 时，如果当前账号没有账套，或者只有未初始化账套，`FmsAccountSetGuide.vue` 会弹出「账套开通引导」。有对应权限的用户可以直接前往账套管理；无权限用户会被提示联系管理员创建账套、加入已有账套或完成初始化。

![管理后台 - 账套开通引导](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%B4%A6%E5%A5%97%E5%BC%80%E9%80%9A%E5%BC%95%E5%AF%BC.png)

<a id="article-003-_2-财务参数"></a>

### 2. 财务参数

财务参数，由 FmsFinanceParameterController 提供接口（`/fms/config/finance-parameter`）。**每个已初始化账套只有一条财务参数记录**，在【开始记账】时由 `initializeFinanceParameter` 自动创建，不提供独立的新增和删除操作。

<a id="article-003-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `fms_finance_parameter` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint NOT NULL COMMENT '账套编号',

  `level` int NOT NULL COMMENT '科目层级',
  `subject_code_rule` varchar(64) NOT NULL COMMENT '科目编码规则',
  `ledger_balance_mode` int NOT NULL COMMENT '账簿余额方向模式',
  `deficit_check` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否检查现金及银行存款科目赤字',
  `voucher_review_required` bit(1) NOT NULL DEFAULT b'1' COMMENT '结账前是否要求凭证审核',
  `asset_period_locked` bit(1) NOT NULL DEFAULT b'0' COMMENT '生成折旧凭证后是否锁定以前期间资产卡片',
  `taxpayer_name` varchar(255) DEFAULT NULL COMMENT '纳税人名称',
  `taxpayer_number` varchar(64) DEFAULT NULL COMMENT '纳税人识别号',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_business` (`account_set_id`, `deleted`, `tenant_id`)
) ENGINE=InnoDB COMMENT='FMS 财务参数';
```

① `account_set_id` 关联 `fms_account_set` 表的 `id` 字段，并通过唯一索引保证同一账套只有一条有效财务参数。

② `level` 和 `subject_code_rule` 共同定义科目结构。例如 `level = 4`、`subject_code_rule = 4-2-2-2`，表示一级科目 4 位、后三级各 2 位。

③ 财务参数允许**增加**科目级次、扩大各级编码长度，**不允许缩小**。保存时，FmsFinanceParameterServiceImpl 调用 FmsSubjectServiceImpl 的 `expandSubjectCodes` 扩展已有科目编码，避免存量科目失效。

④ 枚举 `ledger_balance_mode` 账簿余额方向模式（`FmsLedgerBalanceModeEnum`）：`1` 与科目方向相同、`2` 与科目方向相反。它决定账簿页面余额列的显示口径，详见 [《【账簿】账簿管理》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-007)。

⑤ `voucher_review_required = 1` 时，期末结账要求该期间凭证已经审核；关闭后，未审核凭证不再作为该项结账阻断条件，详见 [《【结账】期末结账》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-009)。

⑥ `deficit_check`、`asset_period_locked` 和纳税人信息属于**领域预留参数**，当前财务参数页面不维护，保存页面可见字段时会保留原值。

<a id="article-003-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [财务管理 -> 设置管理 -> 财务参数] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/config/finance-parameter` 目录。

<a id="article-003-修改-2"></a>

##### 修改

页面分为三组：

- **基础参数**：公司名称、本位币、启用期间只读展示，会计制度可维护。
- **科目参数**：维护科目级次和每一级编码长度，只能调大不能调小。
- **账簿**：维护账簿余额方向，以及「凭证审核后才允许结账」。

查看者进入页面时整个表单只读，主管和会计可保存。未选择账套、账套未初始化或初始化数据缺失时，页面展示对应提示，不提交空参数。

![管理后台 - 财务参数](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%B4%A2%E5%8A%A1%E5%8F%82%E6%95%B0.png)

<a id="article-003-_3-财务指标"></a>

### 3. 财务指标

财务指标，由 FmsFinanceIndicatorController 提供接口（`/fms/config/finance-indicator`）。财务首页只读取当前账套中**已启用**的指标，并按 `sort` 顺序展示指标卡片和最近 12 期趋势。

<a id="article-003-_3-1-表结构"></a>

#### 3.1 表结构

```sql
CREATE TABLE `fms_finance_indicator` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint NOT NULL COMMENT '账套编号',

  `name` varchar(100) NOT NULL COMMENT '指标名称',
  `code` varchar(64) NOT NULL COMMENT '指标编码',
  `type` tinyint NOT NULL COMMENT '取数报表类型',
  `formula` varchar(2000) NOT NULL COMMENT '指标公式',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  `status` tinyint NOT NULL DEFAULT 0 COMMENT '状态',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_account_set_code` (`account_set_id`, `code`, `deleted`, `tenant_id`)
) ENGINE=InnoDB COMMENT='FMS 首页财务指标';
```

① `account_set_id` 关联 `fms_account_set` 表的 `id` 字段，`code` 在同一账套内唯一。**指标编码创建后不可修改**，避免首页标识发生无意变化。

② 枚举 `type` 取数报表类型（`FmsFinanceIndicatorTypeEnum`），对应字典 `fms_finance_indicator_type`：`1` 资产负债表、`2` 利润表。

③ `formula` 支持两种格式：报表行次公式，例如 `L1+L2-L3`；报表科目公式 JSON。保存科目公式时，后端会绑定当前账套的科目编号，无效格式不能保存。

④ `status` 使用通用状态：`0` 正常、`1` 停用。**停用指标仍保留配置**，但不参与首页指标卡和趋势计算。

⑤ 账套初始化时，FmsFinanceIndicatorServiceImpl 从 `fms/config/finance-indicator-presets.json` 加载预置指标，并绑定当前账套科目。已存在指标时不会重复初始化。

<a id="article-003-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [财务管理 -> 设置管理 -> 财务指标] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/config/finance-indicator` 目录。

<a id="article-003-列表-2"></a>

##### 列表

展示指标名称、编码、取数报表、公式、排序和状态。主管、会计可以新增、编辑、删除，查看者只能查看。

![管理后台 - 财务指标列表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%B4%A2%E5%8A%A1%E6%8C%87%E6%A0%87%E5%88%97%E8%A1%A8.png)

<a id="article-003-新增-2"></a>

##### 新增

点击【新增】打开 `FmsFinanceIndicatorForm.vue`，填写指标名称、编码、取数报表、指标公式、排序和状态。行次公式可直接填写 `L1+L2-L3`，科目公式按报表公式 JSON 填写。

![管理后台 - 新增财务指标](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E6%96%B0%E5%A2%9E%E8%B4%A2%E5%8A%A1%E6%8C%87%E6%A0%87.png)

<a id="article-003-修改-3"></a>

##### 修改

点击【编辑】回显指标，**指标编码只读**，名称、取数报表、公式、排序和状态可以调整。保存时后端重新校验指标公式和账套内编码唯一。

<a id="article-003-删除-2"></a>

##### 删除

点击【删除】并二次确认后，首页不再展示该指标。如果只需暂时隐藏，应将状态修改为停用，以便后续恢复。

<a id="article-003-_3-3-财务首页"></a>

#### 3.3 财务首页

财务指标的消费方是财务首页，由 FmsHomeController 提供接口（`/fms/home`），对应 [财务管理 -> 首页] 菜单和 `@/views/fms/home` 目录。

<a id="article-003-指标卡与趋势"></a>

##### 指标卡与趋势

`FmsHomeMetricCards.vue` 展示当前期间的指标金额，`FmsHomeMetricCharts.vue` 展示最近 12 期趋势。`getHome` 逐月计算指标，账套启用期间之前的月份返回空值，最后一期作为当前指标卡数据。

![管理后台 - 财务首页](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E9%A6%96%E9%A1%B5/%E8%B4%A2%E5%8A%A1%E9%A6%96%E9%A1%B5.png)

<a id="article-003-指标明细"></a>

##### 指标明细

点击某个指标卡，调用 `getMetricDetail` 查看该指标的最近 12 期趋势和当期科目构成。系统预置的指标口径由枚举 `FmsHomeMetricEnum` 定义：收入取利润表第 1 行，成本取第 2、3 行，费用取第 11、14、18 行，利润取第 30 行，其余归入「其他」。

![管理后台 - 首页指标明细（管理费用）](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E9%A6%96%E9%A1%B5/%E9%A6%96%E9%A1%B5%E6%94%B6%E5%85%A5%E6%98%8E%E7%BB%86.png)

<a id="article-003-常用功能"></a>

##### 常用功能

`FmsHomeShortcuts.vue` 提供【录凭证】【查凭证】【科目余额表】【明细账】四个快捷入口，点击后跳转到对应页面。

[上一篇：功能开启](#article-002) · [下一篇：【设置】币别、科目、辅助核算、初始余额](#article-004) · [返回目录](#目录)

---

<a id="article-004"></a>

## 4. 【设置】币别、科目、辅助核算、初始余额

原文：[【设置】币别、科目、辅助核算、初始余额](https://cloud.iocoder.cn/fms/config/accounting/)

币别、科目、辅助核算和财务初始余额模块，由 `my-music-module-fms` 后端模块的 `config` 包实现，前端实现在 `@/views/fms/config/currency`、`@/views/fms/config/auxiliary`、`@/views/fms/config/subject` 和 `@/views/fms/config/initial-balance` 目录。

这四类资料属于设置管理中的**核算基础**，需要按「**币别 → 辅助核算 → 会计科目 → 财务初始余额**」的顺序配置，后一步依赖前一步的结果。凭证字、常用摘要和凭证模板不参与建账，只服务于录凭证，见 [《【设置】凭证字、常用摘要、凭证模板》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-005)。

- **币别**：维护本位币和外币，供科目的外币核算使用。
- **辅助核算**：按客户、供应商、职员、项目、部门、存货等类别维护核算项目，科目绑定后形成核算维度。
- **会计科目**：账套的科目树，决定凭证可选科目、余额方向、数量核算和外币核算。
- **财务初始余额**：录入启用期间的科目期初余额、本年累计和辅助明细，试算平衡是结账的硬性前置条件。

各配置记录都通过 `account_set_id` 隔离账套，系统预置数据在账套初始化时建立；凭证分录使用末级科目和辅助项目，账簿、报表与结账服务读取本篇配置和初始余额。

本文涉及表如下图所示：

![FMS 核算基础表关系](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E6%A0%B8%E7%AE%97%E5%9F%BA%E7%A1%80%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-004-_1-币别"></a>

### 1. 币别

币别，由 FmsCurrencyController 提供接口（`/fms/config/currency`）。

<a id="article-004-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `fms_currency` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `code` varchar(64) DEFAULT NULL COMMENT '编码',
  `name` varchar(255) DEFAULT NULL COMMENT '币种名称',
  `exchange_rate` decimal(18,6) NOT NULL DEFAULT 0.000000 COMMENT '汇率',
  `standard` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否本位币',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 币种';
```

① `account_set_id` 关联 `fms_account_set` 表的 `id` 字段。同一账套下可以维护本位币和外币，**本位币由账套初始化创建**，预置内容对应枚举 `FmsCurrencyPresetEnum`：编码 `RMB`、名称人民币、汇率 1。

② `exchange_rate` 是相对本位币的汇率，精度为 6 位小数。当前凭证主表和凭证分录**没有原币金额字段**，币别由账套初始化和科目的外币核算使用。

③ `standard` 标识本位币。页面不允许把第二条币别设置为本位币，也不允许删除本位币。

<a id="article-004-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [财务管理 -> 设置管理 -> 币别] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/config/currency` 目录。

<a id="article-004-列表"></a>

##### 列表

展示币别编码、币别名称、汇率、本位币标记和创建时间。

![管理后台 - 币别列表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%B8%81%E5%88%AB%E5%88%97%E8%A1%A8.png)

<a id="article-004-新增与修改"></a>

##### 新增与修改

点击【新增】或【编辑】打开 `FmsCurrencyForm.vue`，填写币别编码、币别名称和汇率。**修改外币只影响币别主数据，不会回写历史凭证**。

打开新增表单后，维护币别编码、名称和汇率；本位币由账套初始化确定，外币在此处补充。

![管理后台 - 币别新增](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%B8%81%E5%88%AB%E6%96%B0%E5%A2%9E.png)

<a id="article-004-删除"></a>

##### 删除

前端二次确认后，后端校验该币别不是账套本位币，且没有被会计科目的 `currency_ids` 引用（`getSubjectCountByCurrencyId`），否则拒绝删除。

<a id="article-004-_2-辅助核算"></a>

### 2. 辅助核算

辅助核算类别，由 FmsAuxiliaryTypeController 提供接口（`/fms/config/auxiliary-type`）；辅助核算项目，由 FmsAuxiliaryItemController 提供接口（`/fms/config/auxiliary-item`）。

<a id="article-004-_2-1-主表表结构"></a>

#### 2.1 主表表结构

```sql
CREATE TABLE `fms_auxiliary_type` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `name` varchar(255) DEFAULT NULL COMMENT '辅助核算名称',
  `type` int DEFAULT NULL COMMENT '类型',
  `system_preset` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否系统预置',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_business` (`account_set_id`, `name`, `deleted`, `tenant_id`)
) ENGINE=InnoDB COMMENT='FMS 辅助核算类别';
```

① `account_set_id` 关联 `fms_account_set` 表的 `id` 字段，类别名称在同一账套内不能重复。

② 枚举 `type` 辅助核算类别（`FmsAuxiliaryTypeEnum`）：

| 值 | 枚举 | 说明 | 额外字段 |
| --- | --- | --- | --- |
| `1` | `CUSTOMER` | 客户 | 备注 |
| `2` | `SUPPLIER` | 供应商 | 备注 |
| `3` | `EMPLOYEE` | 职员 | — |
| `4` | `PROJECT` | 项目 | — |
| `5` | `DEPARTMENT` | 部门 | — |
| `6` | `INVENTORY` | 存货 | 规格、单位 |
| `7` | `CUSTOM` | 自定义 | — |

③ `system_preset = 1` 的类别由账套初始化建立。系统预置类别**可以维护名称和项目**，但删除前必须先解除科目和期初余额引用（`getSubjectCountByAuxiliaryTypeId`、`getInitialBalanceCountByAuxiliaryTypeId`）。

---

该表包含一个子表：

- `fms_auxiliary_item`（辅助核算项目）：在辅助核算页面右侧的项目面板中维护。

<a id="article-004-_2-2-子表结构"></a>

#### 2.2 子表结构

```sql
CREATE TABLE `fms_auxiliary_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',
  `auxiliary_type_id` bigint DEFAULT NULL COMMENT '辅助核算类别编号',

  `code` varchar(64) DEFAULT NULL COMMENT '编码',
  `name` varchar(255) DEFAULT NULL COMMENT '名称',
  `status` int DEFAULT NULL COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `specification` varchar(255) DEFAULT NULL COMMENT '规格（存货）',
  `unit` varchar(255) DEFAULT NULL COMMENT '单位（存货）',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_business` (`account_set_id`, `auxiliary_type_id`, `code`, `deleted`, `tenant_id`)
) ENGINE=InnoDB COMMENT='FMS 辅助核算项目';
```

① `auxiliary_type_id` 关联 `fms_auxiliary_type` 表的 `id` 字段。同一账套、同一类别下，项目编码必须唯一。

② `status` 使用通用状态：`0` 正常、`1` 停用。**停用项目不再出现在凭证分录的选择器中**，但历史凭证的项目名称快照不受影响。

③ 普通类别只需要编码和名称；存货类别额外维护 `specification` 规格和 `unit` 单位；客户、供应商类别额外维护 `remark` 备注。辅助项目的导出表头和导入模板会**根据类别类型动态变化**。

<a id="article-004-_2-3-辅助核算组合"></a>

#### 2.3 辅助核算组合

科目绑定多个辅助核算类别后，「科目 + 一组辅助项目」构成一个可复用的核算维度，保存在 `fms_assist_combination` 表。它**没有独立菜单**：用户在科目、凭证或初始余额页面选择项目后，由 FmsAuxiliaryCombinationService 按账套和科目复用或创建组合。

```sql
CREATE TABLE `fms_assist_combination` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',
  `subject_id` bigint DEFAULT NULL COMMENT '科目编号',

  `items` json DEFAULT NULL COMMENT '辅助核算项目数组',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_account_subject` (`account_set_id`, `subject_id`, `deleted`, `tenant_id`)
) ENGINE=InnoDB COMMENT='FMS 辅助核算组合';
```

① `subject_id` 关联 `fms_subject` 表的 `id` 字段。凭证分录通过 `assist_combination_id` 指向组合，核算项目明细账和核算项目余额表按组合聚合。

② `items` 保存这组核算维度包含的辅助项目。

items JSON 字段结构

```json
[
  {
    "type": 1,
    "typeId": 12,
    "itemId": 105,
    "name": "杭州芋道科技"
  },
  {
    "type": 4,
    "typeId": 15,
    "itemId": 208,
    "name": "ERP 实施项目"
  }
]
```

① `type` 辅助核算类别（`FmsAuxiliaryTypeEnum`）：1 客户、2 供应商、3 职员、4 项目、5 部门、6 存货、7 自定义。

② `typeId` 指向 `fms_auxiliary_type`，`itemId` 指向 `fms_auxiliary_item`；`name` 是**项目名称快照**，即使项目后续改名，历史组合仍展示当时的名称。

③ 这份数组没有独立编号和生命周期，由 `FmsAuxiliaryCombinationDO` 的内嵌对象承载，随组合整体保存。同一科目下项目集合相同的分录会复用同一条组合记录。

<a id="article-004-_2-4-管理后台"></a>

#### 2.4 管理后台

对应 [财务管理 -> 设置管理 -> 辅助核算] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/config/auxiliary` 目录。页面左侧是类别列表，右侧是当前类别的项目列表。

<a id="article-004-类别维护"></a>

##### 类别维护

`FmsAuxiliaryTypeForm.vue` 维护类别名称和类型。系统预置类别带有标识，删除前会校验科目和初始余额引用。

点击类别列表的【新增】，在弹窗中填写类别名称和类型，保存后即可在右侧维护项目。

![管理后台 - 辅助核算类别新增](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%BE%85%E5%8A%A9%E6%A0%B8%E7%AE%97%E7%B1%BB%E5%88%AB%E6%96%B0%E5%A2%9E.png)

<a id="article-004-项目维护"></a>

##### 项目维护

右侧 `FmsAuxiliaryItemPanel.vue` 按当前类别加载项目，支持关键词筛选、新增、编辑、批量删除和批量停用。项目列表按编码倒序、编号倒序查询和导出。

![管理后台 - 辅助核算类别与项目](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%BE%85%E5%8A%A9%E6%A0%B8%E7%AE%97.png)

<a id="article-004-导入与导出"></a>

##### 导入与导出

`FmsAuxiliaryItemImportForm.vue` 先下载模板再上传 Excel，**模板表头按当前类别类型生成**（存货类别包含规格、单位）。导出同样只包含当前类别的项目。

<a id="article-004-_3-会计科目"></a>

### 3. 会计科目

会计科目，由 FmsSubjectController 提供接口（`/fms/config/subject`）。

<a id="article-004-_3-1-表结构"></a>

#### 3.1 表结构

```sql
CREATE TABLE `fms_subject` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',
  `parent_id` bigint NOT NULL DEFAULT 0 COMMENT '上级科目',

  `code` varchar(64) DEFAULT NULL COMMENT '科目编码',
  `name` varchar(255) DEFAULT NULL COMMENT '科目名称',
  `type` int DEFAULT NULL COMMENT '类型',
  `category` int DEFAULT NULL COMMENT '科目类别',
  `balance_direction` int DEFAULT NULL COMMENT '余额方向',
  `level` int DEFAULT NULL COMMENT '层级',
  `status` tinyint NOT NULL DEFAULT 0 COMMENT '状态',
  `cash` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否现金科目',
  `quantity_accounting` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否启用数量核算',
  `quantity_unit` varchar(255) DEFAULT NULL COMMENT '数量核算计量单位',
  `auxiliary_type_ids` json DEFAULT NULL COMMENT '辅助核算类别编号数组',
  `currency_ids` json DEFAULT NULL COMMENT '核算币种编号数组',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 会计科目';
```

① `parent_id` 自关联 `fms_subject` 表的 `id` 字段，值为 `0` 表示根科目。科目编码按财务参数的级次和编码长度生成，新增子科目时页面会根据上级科目提示下一个编码。

② 枚举 `type` 科目类型（`FmsSubjectTypeEnum`）：`1` 资产、`2` 负债、`3` 所有者权益、`4` 成本、`5` 损益、`6` 共同。

③ 枚举 `category` 科目类别（`FmsSubjectCategoryEnum`），对应字典 `fms_subject_category`。它是 `type` 的细分，两者组合唯一：

| type | category | 枚举 | 说明 |
| --- | --- | --- | --- |
| 1 | 1 | `CURRENT_ASSET` | 流动资产 |
| 1 | 2 | `NON_CURRENT_ASSET` | 非流动资产 |
| 2 | 1 | `CURRENT_LIABILITY` | 流动负债 |
| 2 | 2 | `NON_CURRENT_LIABILITY` | 非流动负债 |
| 3 | 1 | `EQUITY` | 所有者权益 |
| 4 | 1 | `COST` | 成本 |
| 5 | 1 | `OPERATING_INCOME` | 营业收入 |
| 5 | 2 | `OTHER_INCOME` | 其他收益 |
| 5 | 3 | `PERIOD_EXPENSE` | 期间费用 |
| 5 | 4 | `OTHER_LOSS` | 其他损失 |
| 5 | 5 | `OPERATING_COST_AND_TAX` | 营业成本及税金 |
| 5 | 6 | `PRIOR_YEAR_ADJUSTMENT` | 以前年度损益调整 |
| 5 | 7 | `INCOME_TAX` | 所得税 |
| 6 | 1 | `COMMON` | 共同 |

④ 枚举 `balance_direction` 余额方向（`FmsDebitCreditDirectionEnum`），对应字典 `fms_debit_credit_direction`：`1` 借、`2` 贷。账簿页面按财务参数的账簿余额方向模式决定显示口径。

⑤ `cash = 1` 标记现金及现金等价物科目，用于现金流量口径的科目标注。**上级科目勾选后，下级科目会自动继承且不可取消**；当前该属性只在科目页面展示和维护，现金流量表的金额仍由公式取数决定。

⑥ `status` 使用通用状态：`0` 开启、`1` 关闭。批量停用不会删除历史凭证，只会阻止后续选择。

⑦ `auxiliary_type_ids` 和 `currency_ids` 都是 JSON 数组，分别保存绑定的辅助核算类别编号和可核算币别编号。启用数量核算时必须填写 `quantity_unit`；**数量金额明细账和数量金额总账只读取 `quantity_accounting = 1` 的科目**。

auxiliary_type_ids 与 currency_ids JSON 字段结构

两个字段都是简单的编号数组，没有内嵌对象：

```json
{
  "auxiliaryTypeIds": [12, 15],
  "currencyIds": [1, 3]
}
```

① `auxiliaryTypeIds` 中的编号指向 `fms_auxiliary_type`。**数组顺序即分录中辅助项目的填写顺序**，凭证保存时会按该顺序校验项目是否完整。

② `currencyIds` 中的编号指向 `fms_currency`。删除币别前会通过 `getSubjectCountByCurrencyId` 检查这里是否仍有引用。

③ 修改科目时如果去掉了某个辅助核算类别，页面会清理已不存在的项目映射；历史凭证分录中的项目快照不受影响。

---

科目还有一张**系统预置模板表** `fms_subject_template`，它不属于任何账套，只保存会计制度的预置科目：

```sql
CREATE TABLE `fms_subject_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `parent_id` bigint NOT NULL DEFAULT 0 COMMENT '上级科目',

  `code` varchar(64) DEFAULT NULL COMMENT '科目编码',
  `name` varchar(255) DEFAULT NULL COMMENT '科目名称',
  `type` int DEFAULT NULL COMMENT '类型',
  `category` int DEFAULT NULL COMMENT '科目类别',
  `balance_direction` int DEFAULT NULL COMMENT '余额方向',
  `level` int DEFAULT NULL COMMENT '层级',
  `status` int DEFAULT NULL COMMENT '状态',
  `cash` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否现金科目',
  `quantity_accounting` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否启用数量核算',
  `quantity_unit` varchar(255) DEFAULT NULL COMMENT '数量核算计量单位',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 科目模板';
```

账套初始化时，`initializeDefaultSubjects` 按会计制度把模板树复制到 `fms_subject` 并补上 `account_set_id`。**后续修改科目只影响当前账套**，不会回写模板。

<a id="article-004-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [财务管理 -> 设置管理 -> 科目设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/config/subject` 目录。

<a id="article-004-列表-2"></a>

##### 列表

按科目树展示编码、名称、类别、余额方向、辅助核算、数量、现金项和状态。顶部的「科目类别」筛选会重新加载当前账套的科目树；父科目和末级科目使用同一张表，前端按 `parentId` 组装树结构。

![管理后台 - 科目设置列表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E7%A7%91%E7%9B%AE%E8%AE%BE%E7%BD%AE.png)

<a id="article-004-新增"></a>

##### 新增

点击【新增】新建根科目，点击某一行的【新增下级】则以该行作为 `parentId`。`FmsSubjectForm.vue` 依次维护科目编码、名称、类别、余额方向、辅助核算、外币核算、数量核算、数量单位和现金项。科目编码必须符合当前财务参数的级次和编码长度。

![管理后台 - 新增会计科目](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E7%A7%91%E7%9B%AE%E6%96%B0%E5%A2%9E.png)

<a id="article-004-修改与停用"></a>

##### 修改与停用

修改已使用科目时，后端会根据使用情况限制编码、类别、余额方向等关键字段。批量停用只阻止后续选择，不影响历史凭证。

<a id="article-004-删除-2"></a>

##### 删除

删除前先调用 `getSubjectUsage` 查询使用情况（下级科目、凭证分录、初始余额、辅助组合和数量数据），**已经被业务使用的科目不能删除**。需要调整科目体系时，应新增或迁移到新的末级科目。

<a id="article-004-导入与导出-2"></a>

##### 导入与导出

点击【导入】打开 `FmsSubjectImportForm.vue`，先下载模板，再上传 Excel。`importSubjectList` 逐行校验编码、父科目、类别、余额方向、辅助核算类别和币别，返回成功编码数组和失败原因，**导入失败行不会静默写入**。点击【导出】按当前科目类别导出完整树。

![管理后台 - 科目导入](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E7%A7%91%E7%9B%AE%E5%AF%BC%E5%85%A5.png)

<a id="article-004-_4-财务初始余额"></a>

### 4. 财务初始余额

财务初始余额，由 FmsInitialBalanceController 提供接口（`/fms/config/initial-balance`）。它保存启用期间的科目余额，是账簿期初和结账检查的取数来源。

<a id="article-004-_4-1-表结构"></a>

#### 4.1 表结构

```sql
CREATE TABLE `fms_initial_balance` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',
  `subject_id` bigint DEFAULT NULL COMMENT '科目编号',

  `auxiliary_accounting` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否启用辅助核算',
  `opening_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '期初金额',
  `opening_quantity` decimal(18,4) NOT NULL DEFAULT 0.0000 COMMENT '期初数量',
  `year_debit_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '本年累计借方金额',
  `year_debit_quantity` decimal(18,4) NOT NULL DEFAULT 0.0000 COMMENT '本年累计借方数量',
  `year_credit_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '本年累计贷方金额',
  `year_credit_quantity` decimal(18,4) NOT NULL DEFAULT 0.0000 COMMENT '本年累计贷方数量',
  `year_opening_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '年初金额',
  `year_opening_quantity` decimal(18,4) NOT NULL DEFAULT 0.0000 COMMENT '年初数量',
  `profit_loss_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '实际损益发生额',
  `profit_loss_quantity` decimal(18,4) NOT NULL DEFAULT 0.0000 COMMENT '实际损益发生数量',
  `assist_balances` json DEFAULT NULL COMMENT '辅助核算余额数组',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 科目期初余额';
```

① `subject_id` 关联 `fms_subject` 表的 `id` 字段。页面**只允许对末级科目录入**，父科目金额由子级汇总，不直接编辑。

② 每个科目同时保存期初余额、本年累计借方、本年累计贷方、年初余额和实际损益发生额五组数据；数量核算科目额外保存对应的数量列，非数量科目不应填入数量。

③ `auxiliary_accounting = 1` 时，明细金额保存在 `assist_balances` 中，主行金额是各组辅助余额的合计。

assist_balances JSON 字段结构

```json
[
  {
    "assistCombinationId": 66,
    "auxiliaries": [
      {
        "type": 1,
        "typeId": 12,
        "itemId": 105,
        "name": "杭州芋道科技"
      }
    ],
    "openingAmount": 120000.00,
    "openingQuantity": 0.0000,
    "yearDebitAmount": 300000.00,
    "yearDebitQuantity": 0.0000,
    "yearCreditAmount": 180000.00,
    "yearCreditQuantity": 0.0000,
    "yearOpeningAmount": 0.00,
    "yearOpeningQuantity": 0.0000,
    "profitLossAmount": 0.00,
    "profitLossQuantity": 0.0000
  }
]
```

① 数组中每个元素是**一组辅助项目组合的余额**。`assistCombinationId` 指向 `fms_assist_combination`，`auxiliaries` 是该组合包含的项目快照，字段含义与 [§2.3 辅助核算组合](13-FMS%20%E6%89%8B%E5%86%8C.md#article-004-_2-3-辅助核算组合) 的 `items` 一致。

② 金额和数量字段与主行一一对应，可以独立录入；主行展示的是各组的合计值。

③ 这份数组由 `FmsInitialBalanceDO` 的内嵌对象承载，随科目行整体保存。删除某个辅助项目前，后端会通过 `getInitialBalanceCountByAuxiliaryItemIds` 检查这里是否仍有引用。

<a id="article-004-_4-2-管理后台"></a>

#### 4.2 管理后台

对应 [财务管理 -> 设置管理 -> 财务初始余额] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/config/initial-balance` 目录。

<a id="article-004-录入"></a>

##### 录入

① 在顶部选择科目类别，页面调用 `getInitialBalanceList` 加载对应科目行。

② 普通科目直接填写金额；启用辅助核算的科目点击【辅助明细】，在 `FmsInitialAssistForm.vue` 中按辅助类别选择项目组合并逐组录入。

启用辅助核算的科目点击【添加明细】，在弹窗中选择客户等辅助项目，再录入对应金额。

![管理后台 - 初始余额辅助明细](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%88%9D%E5%A7%8B%E4%BD%99%E9%A2%9D%E8%BE%85%E5%8A%A9%E6%98%8E%E7%BB%86.png)

③ 数量核算科目同时填写数量和金额，系统按余额方向显示借方或贷方金额。修改金额后，父科目汇总行和底部合计会实时刷新。

④ 点击【保存】调用 `saveInitialBalance`，后端按账套和科目整体保存主行及辅助余额。**页面有未保存修改时离开会提示确认**。

![管理后台 - 财务初始余额](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%B4%A2%E5%8A%A1%E5%88%9D%E5%A7%8B%E4%BD%99%E9%A2%9D.png)

<a id="article-004-导入与导出-3"></a>

##### 导入与导出

点击【导入】打开 `FmsInitialBalanceImportForm.vue`，先下载当前账套模板再上传 Excel，导入内容仍按科目、辅助核算和数量字段校验。点击【导出】导出当前账套全部初始余额。

<a id="article-004-试算平衡"></a>

##### 试算平衡

点击【试算平衡】打开 `FmsTrialBalanceDialog.vue`，由 `getTrialBalance` 比较期初借贷、本年累计借贷和差额。**`balanced = true` 时才满足结账前的初始余额检查**。

![管理后台 - 初始余额试算平衡](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E8%AF%95%E7%AE%97%E5%B9%B3%E8%A1%A1.png)

前置依赖与期间锁定

初始余额**不是【开始记账】弹窗中的一步**。必须先完成辅助类别、项目和会计科目，页面才有可录入的科目行；如果科目开启辅助核算或数量核算，还必须补齐对应明细。

结账后，当前期间的初始余额进入只读状态，不能通过页面绕过期间锁定；需要修改时先按期间倒序反结账，详见 [《【结账】期末结账》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-009)。

[上一篇：【设置】账套管理、财务参数、财务指标](#article-003) · [下一篇：【设置】凭证字、常用摘要、凭证模板](#article-005) · [返回目录](#目录)

---

<a id="article-005"></a>

## 5. 【设置】凭证字、常用摘要、凭证模板

原文：[【设置】凭证字、常用摘要、凭证模板](https://cloud.iocoder.cn/fms/config/voucher/)

凭证字、常用摘要和凭证模板属于设置管理，由 `my-music-module-fms` 后端模块的 `config` 包实现，前端实现在 `@/views/fms/config/voucher-word`、`@/views/fms/config/digest` 和 `@/views/fms/config/voucher-template` 目录。

这三类资料**不参与建账**，只服务于「录凭证」页面：

- **凭证字**：维护凭证字、打印标题和默认凭证字，参与凭证编号和打印展示。
- **常用摘要**：维护经常使用的摘要文字，在分录编辑时快速回填。
- **凭证模板**：按分类保存常用借贷分录，在录凭证时套用并重新校验。

历史凭证会保存凭证字名称、摘要、科目编码和科目名称等**展示快照**，因此后续修改预设资料不会篡改已审核凭证；模板则是可重复套用的配置数据，套用时仍以当前科目和辅助核算状态为准。账套初始化和科目基础资料详见前两篇设置文档。

本文涉及表如下图所示：

![凭证字、常用摘要和凭证模板表关系](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%87%AD%E8%AF%81%E9%A2%84%E8%AE%BE%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-005-_1-凭证字"></a>

### 1. 凭证字

凭证字，由 FmsVoucherWordController 提供接口（`/fms/config/voucher-word`）。

<a id="article-005-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `fms_voucher_word` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `name` varchar(255) DEFAULT NULL COMMENT '凭证字',
  `print_title` varchar(255) DEFAULT NULL COMMENT '打印标题',
  `default_status` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否默认凭证字',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_business` (`account_set_id`, `name`, `deleted`, `tenant_id`)
) ENGINE=InnoDB COMMENT='FMS 凭证字';
```

① `account_set_id` 关联 `fms_account_set` 表的 `id` 字段，`name` 在同一账套内唯一。

② 账套初始化时创建预置凭证字，内容对应枚举 `FmsVoucherWordPresetEnum`：

| 凭证字 | 枚举 | 打印标题 | 是否默认 | 显示顺序 |
| --- | --- | --- | --- | --- |
| 记 | `RECORD` | 记账凭证 | ✓ | 1 |
| 收 | `RECEIPT` | 收款凭证 | — | 2 |
| 转 | `TRANSFER` | 转账凭证 | — | 3 |
| 付 | `PAYMENT` | 付款凭证 | — | 4 |

③ `default_status` 标识默认凭证字，由后端按账套保证唯一。**默认凭证字不能删除**，新增凭证时页面优先选中它。

④ `print_title` 只影响 `FmsVoucherPrintForm.vue` 的打印标题，不会改变凭证字名称，也不影响凭证号连续性。

<a id="article-005-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [财务管理 -> 设置管理 -> 凭证字] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/config/voucher-word` 目录。

<a id="article-005-列表"></a>

##### 列表

展示凭证字、打印标题、默认标记和创建时间。

![管理后台 - 凭证字列表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%87%AD%E8%AF%81%E5%AD%97.png)

<a id="article-005-新增与修改"></a>

##### 新增与修改

点击【新增】或【编辑】打开 `FmsVoucherWordForm.vue`，填写凭证字、打印标题和是否默认，保存时由后端按账套校验名称唯一和默认凭证字规则。

点击【新增】按钮，弹出凭证字新增表单。主要填写凭证字、打印标题，并选择是否设为默认凭证字。

![管理后台 - 凭证字新增](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%87%AD%E8%AF%81%E5%AD%97%E6%96%B0%E5%A2%9E.png)

<a id="article-005-删除"></a>

##### 删除

默认凭证字不能删除。录凭证页面的凭证字选择器由 `FmsVoucherWordSelect.vue` 提供，只读取当前账套的凭证字。

<a id="article-005-_2-常用摘要"></a>

### 2. 常用摘要

常用摘要，由 FmsDigestController 提供接口（`/fms/config/digest`）。

<a id="article-005-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `fms_digest` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint NOT NULL COMMENT '账套编号',

  `content` varchar(500) NOT NULL COMMENT '摘要内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 常用摘要';
```

① `account_set_id` 关联 `fms_account_set` 表的 `id` 字段。摘要内容是纯文字资料，**不关联科目、金额或凭证**。

② 摘要内容**没有唯一约束**，同一账套允许维护相同摘要。

③ 删除摘要不会修改历史凭证：凭证分录保存时已经把摘要快照写入 `fms_voucher_entry.digest`。

<a id="article-005-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [财务管理 -> 设置管理 -> 常用摘要] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/config/digest` 目录。

<a id="article-005-列表-2"></a>

##### 列表

展示摘要内容和创建时间，支持新增、编辑和删除。

![管理后台 - 常用摘要](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%B8%B8%E7%94%A8%E6%91%98%E8%A6%81.png)

<a id="article-005-新增与修改-2"></a>

##### 新增与修改

点击【新增】或【编辑】打开 `FmsDigestForm.vue`，填写摘要内容。

新增表单只维护摘要内容，保存后即可在录凭证页面调用。

![管理后台 - 常用摘要新增](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%B8%B8%E7%94%A8%E6%91%98%E8%A6%81%E6%96%B0%E5%A2%9E.png)

<a id="article-005-在录凭证中使用"></a>

##### 在录凭证中使用

录凭证页面的摘要输入框可以打开 `FmsDigestLibrary.vue`，读取同一账套的摘要并回填当前分录。**选择摘要后仍允许在分录中继续修改文字**，改动不会写回摘要库。

在录凭证页面打开摘要库，可查看当前账套的摘要并直接套用到当前分录。

![管理后台 - 凭证摘要库](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E6%91%98%E8%A6%81%E5%BA%93.png)

<a id="article-005-_3-凭证模板"></a>

### 3. 凭证模板

凭证模板分类，由 FmsVoucherTemplateCategoryController 提供接口（`/fms/config/voucher-template-category`）；凭证模板，由 FmsVoucherTemplateController 提供接口（`/fms/config/voucher-template`）。两张表均以 `account_set_id` 隔离账套。

<a id="article-005-_3-1-主表表结构"></a>

#### 3.1 主表表结构

```sql
CREATE TABLE `fms_voucher_template_category` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint NOT NULL COMMENT '账套编号',

  `name` varchar(255) NOT NULL COMMENT '凭证模板分类名称',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 凭证模板分类';
```

分类只有名称，**删除分类前后端会校验分类下是否仍有模板**。

---

该表包含一个子表：

- `fms_voucher_template`（凭证模板）：保存模板名称和一组预设分录。

<a id="article-005-_3-2-子表结构"></a>

#### 3.2 子表结构

```sql
CREATE TABLE `fms_voucher_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint NOT NULL COMMENT '账套编号',
  `category_id` bigint NOT NULL COMMENT '分类编号',

  `name` varchar(255) NOT NULL COMMENT '凭证模板名称',
  `entries` json NOT NULL COMMENT '凭证模板分录数组',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 凭证模板';
```

① `category_id` 关联 `fms_voucher_template_category` 表的 `id` 字段。

② `entries` 保存模板的**录入结构**，不保存凭证编号、凭证日期、附件或审核状态。

③ 模板中的科目和辅助项目必须属于当前账套。科目被停用或辅助项目被删除后，**套用模板时会重新校验**，不能通过旧 JSON 绕过当前账套的使用约束。

entries JSON 字段结构

```json
[
  {
    "digest": "支付办公费用",
    "subjectId": 1024,
    "quantity": 0.0000,
    "unitPrice": 0.000000,
    "debitAmount": 1000.00,
    "creditAmount": 0.00,
    "auxiliaries": [
      {
        "type": 5,
        "typeId": 16,
        "itemId": 302,
        "name": "行政部"
      }
    ]
  },
  {
    "digest": "支付办公费用",
    "subjectId": 1002,
    "quantity": 0.0000,
    "unitPrice": 0.000000,
    "debitAmount": 0.00,
    "creditAmount": 1000.00,
    "auxiliaries": []
  }
]
```

① 每个元素对应一条预设分录，字段与凭证分录一一对应：`digest` 摘要、`subjectId` 科目、`quantity` 数量、`unitPrice` 单价、`debitAmount` 借方金额、`creditAmount` 贷方金额。

② `auxiliaries` 的结构与凭证分录相同，字段含义见 [《【设置】币别、科目、辅助核算、初始余额》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-004) 的辅助核算组合小节；未启用辅助核算的科目为空数组。

③ 这份数组由 `FmsVoucherTemplateDO` 的内嵌对象承载，随模板整体保存，**没有独立编号和生命周期**。套用到凭证时会复制为真实分录，再由凭证保存逻辑重新校验。

<a id="article-005-_3-3-管理后台"></a>

#### 3.3 管理后台

对应 [财务管理 -> 设置管理 -> 凭证模板] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/config/voucher-template` 目录。

<a id="article-005-列表-3"></a>

##### 列表

页面左侧是模板分类，右侧是当前分类下的模板列表，展示模板名称和分录数。

![管理后台 - 凭证模板分类与列表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%87%AD%E8%AF%81%E6%A8%A1%E6%9D%BF.png)

<a id="article-005-分类维护"></a>

##### 分类维护

`FmsVoucherTemplateCategoryForm.vue` 支持新增、编辑和删除分类。

点击分类列表【新增】，填写分类名称后保存。

![管理后台 - 凭证模板分类新增](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%AE%BE%E7%BD%AE/%E5%87%AD%E8%AF%81%E6%A8%A1%E6%9D%BF%E5%88%86%E7%B1%BB%E6%96%B0%E5%A2%9E.png)

<a id="article-005-模板维护"></a>

##### 模板维护

设置页只支持**删除**模板，模板内容的新增入口在录凭证页面的【保存为模板】。

<a id="article-005-_3-4-在录凭证页面保存与套用"></a>

#### 3.4 在录凭证页面保存与套用

凭证模板的完整使用闭环在 [财务管理 -> 凭证管理 -> 录凭证] 完成，对应 `@/views/fms/voucher/create` 目录。

① 在录凭证页面先维护至少一条借贷分录，选择末级科目、摘要、金额和辅助项目。

② 点击【更多 -> 保存为模板】，由 `FmsVoucherTemplateSaveForm.vue` 选择分类并填写模板名称后保存。

③ 点击【更多 -> 使用模板】，由 `FmsVoucherTemplateSelect.vue` 查询分类和模板，将模板分录复制到当前凭证。**套用后仍需填写凭证日期、凭证号和附单据张数**。

④ 套用模板后，前端和后端都会重新校验借贷金额平衡、科目可用状态、辅助核算完整性和数量核算字段；校验失败时保留当前凭证，不写入数据库。

![管理后台 - 录凭证套用模板后的分录](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%BD%95%E5%87%AD%E8%AF%81%E4%BD%BF%E7%94%A8%E6%A8%A1%E6%9D%BF.png)

配置与业务页面的分工

设置页负责维护资料，录凭证页面负责消费资料并保存凭证。因此模板的保存和套用入口都在录凭证页面，设置页只做分类管理和清理，详见 [《【凭证】凭证管理》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-006)。

[上一篇：【设置】币别、科目、辅助核算、初始余额](#article-004) · [下一篇：【凭证】凭证管理](#article-006) · [返回目录](#目录)

---

<a id="article-006"></a>

## 6. 【凭证】凭证管理

原文：[【凭证】凭证管理](https://cloud.iocoder.cn/fms/voucher/)

凭证管理模块，由 `my-music-module-fms` 后端模块的 `voucher` 包实现，前端实现在 `@/views/fms/voucher` 目录。

凭证是 FMS 记录经济业务的核心单据。每张凭证由一张主表和多条分录组成，分录记录摘要、会计科目、辅助核算以及借方或贷方金额；**账簿、报表和结账都以凭证分录作为期间发生额来源**。日常账务围绕「**录凭证 → 查凭证 → 审核 → 凭证汇总**」形成闭环。

- **录凭证**：填写凭证字、凭证号、日期、摘要、科目、辅助核算和借贷金额。
- **查凭证**：按期间、凭证字、凭证号、摘要、科目、金额、制单人和审核状态查询，并执行审核、反审核、删除、打印、导入导出等操作。
- **凭证汇总表**：按会计期间和科目级次汇总借方、贷方发生额，可打印、导出并跳转到科目明细账。

本文涉及表如下图所示：

![凭证和凭证分录表关系](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%87%AD%E8%AF%81%E5%92%8C%E5%87%AD%E8%AF%81%E5%88%86%E5%BD%95%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-006-_1-凭证"></a>

### 1. 凭证

凭证，由 FmsVoucherController 提供接口（`/fms/voucher`）。**凭证分录没有独立 Controller**，随凭证保存、修改和删除，由 FmsVoucherServiceImpl 在同一事务中差量维护。

<a id="article-006-_1-1-主表表结构"></a>

#### 1.1 主表表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `fms_voucher` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',
  `voucher_word_id` bigint DEFAULT NULL COMMENT '凭证字编号',
  `reviewer_user_id` bigint DEFAULT NULL COMMENT '审核人后台用户编号',

  `voucher_number` int DEFAULT NULL COMMENT '凭证号',
  `voucher_time` datetime DEFAULT NULL COMMENT '凭证日期',
  `voucher_period` int GENERATED ALWAYS AS (EXTRACT(YEAR_MONTH FROM `voucher_time`)) STORED COMMENT '凭证期间',
  `attachment_urls` json DEFAULT NULL COMMENT '附件地址数组',
  `attachment_count` int NOT NULL DEFAULT 0 COMMENT '附件数',
  `debit_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '借方金额',
  `credit_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '贷方金额',
  `total` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '合计金额',
  `status` int DEFAULT NULL COMMENT '状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 凭证';
```

① `voucher_word_id` 关联 `fms_voucher_word` 表的 `id` 字段，`reviewer_user_id` 关联 `system_users` 表的 `id` 字段，`account_set_id` 关联 `fms_account_set` 表的 `id` 字段。

② `voucher_period` 是根据 `voucher_time` 生成的 `yyyyMM` 期间字段。凭证号唯一性按「**账套 + 凭证字 + 会计月份 + 凭证号**」判断，不同月份可以重复使用同一凭证号。

③ `attachment_urls` 保存附件地址数组（最多 100 个），`attachment_count` 保存凭证上的附单据张数。附件可以在凭证保存后由 `updateVoucherAttachments` 独立维护，允许的附件类型由 `FMS_VOUCHER_ATTACHMENT_FILE_TYPES` 控制。

④ `debit_amount`、`credit_amount`、`total` 由后端根据分录汇总写入，**前端不应直接修改主表合计**。

⑤ 枚举 `status` 凭证状态（`FmsVoucherStatusEnum`）。详见 [§1.3 状态流转](13-FMS%20%E6%89%8B%E5%86%8C.md#article-006-_1-3-状态流转)。

---

该表包含一个子表：

- `fms_voucher_entry`（凭证分录）：在录凭证页面的分录表格中维护，一张凭证至少两条有效分录。

<a id="article-006-_1-2-子表结构"></a>

#### 1.2 子表结构

```sql
CREATE TABLE `fms_voucher_entry` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',
  `voucher_id` bigint DEFAULT NULL COMMENT '凭证编号',
  `subject_id` bigint DEFAULT NULL COMMENT '科目编号',
  `assist_combination_id` bigint DEFAULT NULL COMMENT '辅助核算组合编号',

  `digest` varchar(500) DEFAULT NULL COMMENT '摘要内容',
  `subject_code` varchar(64) DEFAULT NULL COMMENT '科目编码',
  `subject_name` varchar(255) DEFAULT NULL COMMENT '会计科目内容',
  `quantity` decimal(18,4) NOT NULL DEFAULT 0.0000 COMMENT '数量',
  `unit_price` decimal(18,6) NOT NULL DEFAULT 0.000000 COMMENT '单价',
  `debit_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '借方金额',
  `credit_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '贷方金额',
  `auxiliaries` json DEFAULT NULL COMMENT '辅助核算项目数组',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 凭证分录';
```

① `voucher_id` 关联 `fms_voucher` 表的 `id` 字段，`subject_id` 关联 `fms_subject` 表的 `id` 字段，`assist_combination_id` 关联 `fms_assist_combination` 表的 `id` 字段。

② `subject_code`、`subject_name` 是保存时从当前科目复制的**快照**，`digest` 是分录摘要。凭证列表直接读取分录展示摘要和科目，不需要逐行再查科目名称。

③ 每条分录只能填写借方或贷方其中一侧，不能同时填写，也不能两边都为空；**整张凭证至少两条有效分录，借方合计必须等于贷方合计**。

④ 数量核算科目可以填写数量和单价，两者必须同时大于 0，且 `数量 × 单价`（按金额精度截取）等于该行金额；未启用数量核算的科目不能填写数量或单价。

⑤ 科目配置了辅助核算类别时，分录必须**按科目配置顺序完整选择启用中的辅助项目**。保存时写入项目名称快照，并由 FmsAuxiliaryCombinationService 复用或创建辅助核算组合。

auxiliaries JSON 字段结构

```json
[
  {
    "type": 1,
    "typeId": 12,
    "itemId": 105,
    "name": "杭州芋道科技"
  }
]
```

① `type` 辅助核算类别（`FmsAuxiliaryTypeEnum`）：1 客户、2 供应商、3 职员、4 项目、5 部门、6 存货、7 自定义。

② `typeId` 指向 `fms_auxiliary_type`，`itemId` 指向 `fms_auxiliary_item`，`name` 是**项目名称快照**。项目后续改名或停用，历史分录仍展示当时的名称。

③ 这份数组与 `assist_combination_id` 描述的是同一组核算维度：数组用于凭证自身展示，组合编号用于核算项目账簿的聚合查询，详见 [《【设置】币别、科目、辅助核算、初始余额》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-004)。

<a id="article-006-_1-3-状态流转"></a>

#### 1.3 状态流转

凭证生命周期由 FmsVoucherServiceImpl 控制。状态枚举 `FmsVoucherStatusEnum` 定义了 9 个值，**当前管理后台只使用其中两个**：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| `0` | `PENDING_REVIEW` | 待审核（初始状态） | 编辑、审核、删除、维护附件、打印 |
| `1` | `APPROVED` | 已审核 | 反审核、打印、查询 |

状态流转说明

```text
新建凭证 ──→ 待审核(0) ──审核──→ 已审核(1)
               ↑                  │
               └──── 反审核 ───────┘
```

- **新建**（`createVoucher`）：Service 强制设置为待审核，创建请求**不能自行传入状态**。
- **审核 / 反审核**（`updateVoucherReviewStatus`）：待审核与已审核之间双向流转，审核时记录 `reviewer_user_id`。
- **编辑 / 删除**（`updateVoucher` / `deleteVoucherList`）：已审核凭证**必须先反审核**才能编辑或删除。删除后会产生凭证断号，可通过整理凭证补齐。
- **期间锁定**：凭证所在会计期间已结账时，新增、修改、删除、审核、反审核、移动和整理都会被 `validatePeriodOpen` 拦截。
- **结账生成的凭证**：由 `validateClosingVoucherEditable` 保护，在凭证页面只读，不能编辑、审核或删除，只能通过结账模块重新生成，详见 [《【结账】期末结账》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-009)。

代码中还保留 `REJECTED`、`REVIEWING`、`WITHDRAWN`、`UNSUBMITTED`、`CREATED`、`DELETED`、`VOIDED` 等枚举值，用于兼容更完整的审批状态模型，当前页面不会产生这些状态。

<a id="article-006-_1-4-保存校验"></a>

#### 1.4 保存校验

保存、修改和批量操作均**先校验账套成员权限，再锁定账套行**，串行生成同一账套的凭证号。主要校验如下：

| 校验项 | 规则 | 失败场景 |
| --- | --- | --- |
| 账套 | 当前用户必须拥有账套写权限 | 查看者尝试录入、审核或删除 |
| 会计期间 | 凭证日期所在期间必须开放 | 期间已结账 |
| 凭证字 | 必须属于当前账套 | 使用其他账套凭证字 |
| 凭证号 | 同账套、同凭证字、同月份不能重复，且必须为正整数 | 号段已存在或输入 0 |
| 分录数量 | 至少两条有效分录 | 只填写一行 |
| 科目 | 必须启用且为末级科目 | 选择停用科目或父级科目 |
| 金额 | 单行只能借或贷，整张凭证借贷平衡 | 同行两边都有金额或总额不平 |
| 数量和辅助 | 按科目配置满足数量金额关系和辅助项目完整性 | 缺少数量、单价或辅助项目 |

接口权限由菜单按钮控制，例如 `fms:voucher:create`、`fms:voucher:update`、`fms:voucher:review`、`fms:voucher:delete`、`fms:voucher:print`、`fms:voucher:import`、`fms:voucher:export`、`fms:voucher:move` 和 `fms:voucher:tidy`。

<a id="article-006-_2-录凭证"></a>

### 2. 录凭证

对应 [财务管理 -> 凭证管理 -> 录凭证] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/voucher/create` 目录。

<a id="article-006-_2-1-新增"></a>

#### 2.1 新增

进入页面后，系统加载当前账套的凭证字、科目、辅助类别和当前会计期间，默认选择默认凭证字，并调用 `getNextVoucherNumber` 取得当前月份下一个凭证号。

表单包括凭证字、凭证号、凭证日期、附单据张数，以及分录表格中的摘要、会计科目、数量 / 单价、借方金额和贷方金额。**摘要输入框聚焦时会沿用上一条摘要**，也可以点击【摘要库】选择常用摘要；科目选择后，按科目配置显示辅助核算项目。

点击【保存】创建凭证，点击【保存并新增】保存后清空表单继续录入。保存前前端会检查凭证字、凭证号、日期、至少两条有效分录、每行摘要 / 科目 / 金额和借贷平衡，后端仍会再次完整校验。

![管理后台 - 录凭证](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%BD%95%E5%87%AD%E8%AF%81.png)

<a id="article-006-_2-2-辅助核算与科目余额"></a>

#### 2.2 辅助核算与科目余额

选中的末级科目配置了辅助核算类别时，分录行内会出现对应的项目下拉框。项目变更后，页面读取该辅助组合的余额并显示在分录下方；科目余额则按当前月份加载，**方便录入时确认科目当前的借贷方向和金额**。

![管理后台 - 凭证辅助核算](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%87%AD%E8%AF%81%E8%BE%85%E5%8A%A9%E6%A0%B8%E7%AE%97.png)

<a id="article-006-_2-3-摘要库与凭证模板"></a>

#### 2.3 摘要库与凭证模板

【摘要库】由 `FmsDigestLibrary.vue` 打开，读取当前账套的常用摘要并回填当前分录摘要。

【更多 -> 使用模板】由 `FmsVoucherTemplateSelect.vue` 打开模板选择；【更多 -> 保存为模板】先复用凭证分录校验，再由 `FmsVoucherTemplateSaveForm.vue` 保存模板。模板保存同样要求至少两条分录、科目可用、金额平衡、数量与辅助核算合法，详见 [《【设置】凭证字、常用摘要、凭证模板》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-005)。

![管理后台 - 录凭证摘要库与模板入口](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E6%91%98%E8%A6%81%E5%BA%93%E5%92%8C%E5%87%AD%E8%AF%81%E6%A8%A1%E6%9D%BF.png)

<a id="article-006-_2-4-审核与反审核"></a>

#### 2.4 审核与反审核

保存后页面带上凭证编号，并显示【审核】【打印】【复制】等操作。

- **审核**：待审核凭证点击【审核】，确认后状态变为已审核并记录审核人。
- **反审核**：已审核凭证点击【反审核】，状态回到待审核，之后才可以编辑或删除。
- **删除**：仅未审核、非结账生成且所在期间开放的凭证可以删除；删除会产生凭证断号，页面会二次确认。
- **复制**：点击【复制】以 `copyFrom` 打开新的录入页，**只复制分录和基础内容**，不复制凭证编号和主键，用户确认后重新保存。
- **上一张 / 下一张**：从列表打开详情时会带上当前查询结果的编号列表，可使用页面两侧按钮浏览相邻凭证。

![管理后台 - 凭证审核与反审核](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%87%AD%E8%AF%81%E5%AE%A1%E6%A0%B8%E4%B8%8E%E5%8F%8D%E5%AE%A1%E6%A0%B8.png)

<a id="article-006-_2-5-打印"></a>

#### 2.5 打印

![管理后台 - 凭证打印设置](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%87%AD%E8%AF%81%E6%89%93%E5%8D%B0.png)

点击【打印】打开 `FmsVoucherPrintForm.vue`，可设置 A4、B5 或自定义纸张、横向 / 纵向、纸张边距和字体大小，确认后通过隐藏 iframe 打印 HTML。**打印设置按账套缓存**，缓存键为 `fmsVoucherPrintSetting:{accountSetId}`，不同账套互不影响。打印在浏览器端完成，不新增持久化表。

<a id="article-006-_3-查凭证"></a>

### 3. 查凭证

对应 [财务管理 -> 凭证管理 -> 查凭证] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/voucher/list` 目录。

<a id="article-006-_3-1-列表"></a>

#### 3.1 列表

支持按会计期间、凭证字、凭证号、摘要、科目、金额范围、制单人和审核状态筛选。表格展示日期、凭证字号、附件数量、摘要、科目、借方金额、贷方金额、制单人、审核人和状态。

点击凭证字号进入录入页查看或编辑；**查看者和结账生成凭证为只读**，主管或会计在权限和状态允许时显示编辑。

![管理后台 - 凭证列表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%87%AD%E8%AF%81%E5%88%97%E8%A1%A8.png)

<a id="article-006-_3-2-附件"></a>

#### 3.2 附件

点击附件数量打开 `FmsVoucherAttachmentForm.vue`。待审核凭证且当前用户有写权限时可以上传、删除和保存附件；已审核、结账生成或查看者只显示附件，不允许修改。

![管理后台 - 凭证附件](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%87%AD%E8%AF%81%E9%99%84%E4%BB%B6.png)

<a id="article-006-_3-3-批量操作"></a>

#### 3.3 批量操作

行操作支持审核、反审核、打印和删除；勾选多张凭证后支持批量审核、批量反审核和批量删除。**批量审核会先过滤不符合当前状态的凭证**，批量删除包含已审核凭证时前端直接提示，后端仍会校验凭证状态、期间和结账生成标记。

<a id="article-006-_3-4-打印与导出"></a>

#### 3.4 打印与导出

【更多 -> 打印凭证】读取当前选中凭证，未选择时读取当前筛选条件下全部数据，由 `FmsVoucherPrintForm.vue` 生成打印 HTML。

【更多 -> 打印列表】在新窗口预览当前筛选范围的列表；【更多 -> 导出】下载 `凭证列表.xls`，**选中凭证时导出只包含选中数据**。

![管理后台 - 查凭证列表打印入口](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%87%AD%E8%AF%81%E6%89%93%E5%8D%B0%E5%88%97%E8%A1%A8.png)

<a id="article-006-_3-5-导入"></a>

#### 3.5 导入

点击【更多 -> 导入凭证】打开 `FmsVoucherImportForm.vue`，按「上传文件 → 导入数据 → 导入完成」三步操作：

① 点击【下载《凭证导入模板》】，模板由 `getVoucherImportTemplateData` 按当前账套的科目和辅助核算生成。

② 按模板填写凭证日期、凭证字、凭证号、摘要、科目、金额、数量和辅助项目，上传一个 Excel 文件。

③ 点击【开始导入】，`importVoucher` 按**日期 + 凭证字 + 凭证号**分组，先校验每行科目、金额、辅助核算，再校验同组的分录数量、摘要和借贷平衡。

④ 导入完成后展示总分录数、成功 / 失败分录数、总凭证数和成功 / 失败凭证数；存在错误行时可下载错误数据文件，修正后继续导入。

![管理后台 - 导入凭证](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%AF%BC%E5%85%A5%E5%87%AD%E8%AF%81.png)

<a id="article-006-_3-6-移动与整理"></a>

#### 3.6 移动与整理

![管理后台 - 移动凭证](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E7%A7%BB%E5%8A%A8%E5%87%AD%E8%AF%81.png)

【更多 -> 移动凭证】打开 `FmsVoucherMoveForm.vue`，选择期间、凭证字、原凭证号和目标号，把目标凭证移动到目标号之前，并将中间凭证号顺延。**目标号必须小于原凭证号**，期间必须开放，原凭证必须存在。

【更多 -> 整理凭证】打开 `FmsVoucherTidyForm.vue`，选择期间、凭证字（为空表示全部凭证字）、起始编号和整理方式。枚举 `FmsVoucherTidyTypeEnum`：

| 值 | 枚举 | 说明 |
| --- | --- | --- |
| `1` | `FILL_GAPS` | 按凭证号顺次前移，补齐断号 |
| `2` | `REORDER_BY_TIME` | 按凭证日期重新顺次编号 |

两项操作都先锁定账套，**使用临时负号批量更新再写入最终号码**，避免唯一键冲突；操作只改变凭证号，不改变分录内容。

![管理后台 - 整理凭证](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E6%95%B4%E7%90%86%E5%87%AD%E8%AF%81.png)

<a id="article-006-_4-凭证汇总表"></a>

### 4. 凭证汇总表

对应 [财务管理 -> 凭证管理 -> 凭证汇总表] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/voucher/statistics` 目录。

<a id="article-006-_4-1-查询与汇总"></a>

#### 4.1 查询与汇总

按会计期间范围、凭证字、凭证号范围和科目级次范围查询。`getVoucherStatisticsList` 先按凭证分录聚合末级科目的直接发生额，**再沿科目树向上累加下级科目**，返回科目编码、科目名称、级次、借方金额和贷方金额；页面底部按最小科目级次展示合计行。

查询校验包括：开始期间不能晚于结束期间；最小级次不能大于最大级次；最小凭证号不能大于最大凭证号；凭证字必须属于当前账套。

![管理后台 - 凭证汇总表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%87%AD%E8%AF%81%E6%B1%87%E6%80%BB%E8%A1%A8.png)

<a id="article-006-_4-2-打印、导出与钻取"></a>

#### 4.2 打印、导出与钻取

点击科目编码，在有 `fms:ledger:detail:query` 权限时**跳转到科目明细账**，并携带当前科目和期间范围，详见 [《【账簿】账簿管理》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-007)。

点击【打印】由 `FmsPrintPreview.vue` 将当前表格渲染为打印预览；点击【导出】下载以期间命名的 Excel 文件。

![管理后台 - 凭证汇总打印入口](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E5%87%AD%E8%AF%81/%E5%87%AD%E8%AF%81%E6%B1%87%E6%80%BB%E6%89%93%E5%8D%B0%E9%A2%84%E8%A7%88.png)

[上一篇：【设置】凭证字、常用摘要、凭证模板](#article-005) · [下一篇：【账簿】账簿管理](#article-007) · [返回目录](#目录)

---

<a id="article-007"></a>

## 7. 【账簿】账簿管理

原文：[【账簿】账簿管理](https://cloud.iocoder.cn/fms/ledger/)

账簿管理模块，由 `my-music-module-fms` 后端模块的 `ledger` 包实现，前端实现在 `@/views/fms/ledger` 目录。

账簿是对当前账套**初始余额和凭证分录的实时查询结果**，不单独保存账簿业务表。明细账、总账、科目余额表、多栏账、核算项目账和数量金额账共八张账簿，共用同一套取数逻辑和会计期间。

- **取数来源**：期初余额来自 `fms_initial_balance`，发生额来自 `fms_voucher` 和 `fms_voucher_entry`，科目与辅助核算来自设置管理。
- **查询方式**：八类账簿都由 FmsLedgerController 提供接口（`/fms/ledger`），FmsLedgerService 按账套、期间、科目和辅助项目实时计算。
- **页面能力**：查询结果支持 Excel 导出和浏览器打印；明细账、总账、科目余额表和多栏账支持按凭证字号或科目编码钻取。

本文涉及表如下图所示：

![账簿表关系](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A6%E7%B0%BF/%E8%B4%A6%E7%B0%BF%E5%8F%96%E6%95%B0%E5%85%B3%E7%B3%BB.svg)

<a id="article-007-_1-取数来源"></a>

### 1. 取数来源

账簿**没有独立的 `fms_ledger` 表**，涉及的数据表如下：

| 表 | 关系与用途 |
| --- | --- |
| `fms_initial_balance` | 按账套和科目保存期初金额、数量、本年累计和辅助余额，提供账簿的期初数 |
| `fms_voucher` | 保存凭证日期、凭证字号、凭证期间、借贷合计和审核状态 |
| `fms_voucher_entry` | 通过 `voucher_id` 关联凭证，保存摘要、科目、借贷金额、数量、单价及辅助项目 |
| `fms_subject` | 保存科目树、余额方向、层级和数量核算标识 |
| `fms_assist_combination` | 保存账套下科目与辅助项目的组合，核算项目账按它聚合 |

① 完整建表语句见 [《【设置】币别、科目、辅助核算、初始余额》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-004) 和 [《【凭证】凭证管理》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-006)，本篇不重复展开。

② 分录同时保留 `subject_id`、`subject_code` 和 `subject_name`。**账簿按 `subject_id` 关联现行科目读取编码和名称**，分录中的编码、名称快照主要用于凭证自身展示。

③ 账簿余额列的显示口径由财务参数的 `ledger_balance_mode` 决定，枚举 `FmsLedgerBalanceModeEnum`：

| 值 | 枚举 | 说明 |
| --- | --- | --- |
| `1` | `SAME_AS_SUBJECT` | 与科目方向相同 |
| `2` | `OPPOSITE_TO_SUBJECT` | 与科目方向相反 |

余额方向本身由枚举 `FmsBalanceDirectionEnum` 表示：借、贷、平（余额为 0 时显示「平」）。

<a id="article-007-_2-管理后台"></a>

### 2. 管理后台

对应 [财务管理 -> 账簿管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/ledger` 目录。八张账簿共用 `FmsLedgerSearchBar.vue` 查询条、`FmsLedgerMonthRangePicker.vue` 期间选择器和 `FmsLedgerPrintButton.vue` 打印按钮。

<a id="article-007-_2-1-明细账"></a>

#### 2.1 明细账

对应 [财务管理 -> 账簿管理 -> 明细账] 菜单，对应 `@/views/fms/ledger/detail` 目录。页面先由 `getDetailSubjectList` 加载**期间内有发生额的科目**，再由 `getDetailList` 查询该科目的逐笔明细。点击凭证字号跳转到录凭证页面查看原始凭证。

![管理后台 - 明细账](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A6%E7%B0%BF/%E6%98%8E%E7%BB%86%E8%B4%A6.png)

<a id="article-007-_2-2-总账"></a>

#### 2.2 总账

对应 [财务管理 -> 账簿管理 -> 总账] 菜单，对应 `@/views/fms/ledger/general` 目录。`getGeneralList` 按科目和期间汇总期初、本期发生额和期末余额，点击科目编码进入明细账。

![管理后台 - 总账](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A6%E7%B0%BF/%E6%80%BB%E8%B4%A6.png)

<a id="article-007-_2-3-科目余额表"></a>

#### 2.3 科目余额表

对应 [财务管理 -> 账簿管理 -> 科目余额表] 菜单，对应 `@/views/fms/ledger/subject-balance` 目录。`getSubjectBalanceList` 返回**树形结果**，页面按科目树展示各级余额，点击科目进入明细账；导出时后端会先把树展平。

![管理后台 - 科目余额表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A6%E7%B0%BF/%E7%A7%91%E7%9B%AE%E4%BD%99%E9%A2%9D%E8%A1%A8.png)

<a id="article-007-_2-4-多栏账"></a>

#### 2.4 多栏账

对应 [财务管理 -> 账簿管理 -> 多栏账] 菜单，对应 `@/views/fms/ledger/multi-column` 目录。`getMultiColumn` 返回**动态科目列和账簿行**，把下级科目横向展开成栏；凭证字号同样可以钻取，导出使用动态表头。

![管理后台 - 多栏账](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A6%E7%B0%BF/%E5%A4%9A%E6%A0%8F%E8%B4%A6.png)

<a id="article-007-_2-5-核算项目明细账"></a>

#### 2.5 核算项目明细账

对应 [财务管理 -> 账簿管理 -> 核算项目明细账] 菜单，对应 `@/views/fms/ledger/auxiliary-detail` 目录。页面使用 `FmsAuxiliaryTypeSelect.vue` 和 `FmsAuxiliaryItemSelect.vue` 选择辅助类别与项目，`getAuxiliaryDetailList` 按辅助项目、科目和期间查询逐笔明细。

![管理后台 - 核算项目明细账](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A6%E7%B0%BF/%E6%A0%B8%E7%AE%97%E9%A1%B9%E7%9B%AE%E6%98%8E%E7%BB%86%E8%B4%A6.png)

<a id="article-007-_2-6-核算项目余额表"></a>

#### 2.6 核算项目余额表

对应 [财务管理 -> 账簿管理 -> 核算项目余额表] 菜单，对应 `@/views/fms/ledger/auxiliary-balance` 目录。`getAuxiliaryBalanceList` 按辅助项目汇总期初、发生额和期末余额，用于核对某个客户、供应商或项目的往来余额。

![管理后台 - 核算项目余额表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A6%E7%B0%BF/%E6%A0%B8%E7%AE%97%E9%A1%B9%E7%9B%AE%E4%BD%99%E9%A2%9D%E8%A1%A8.png)

<a id="article-007-_2-7-数量金额明细账"></a>

#### 2.7 数量金额明细账

对应 [财务管理 -> 账簿管理 -> 数量金额明细账] 菜单，对应 `@/views/fms/ledger/quantity-detail` 目录。`getQuantityDetailList` 在明细账基础上增加数量、单价列。**只有启用数量核算的科目才有数量和单价**。

![管理后台 - 数量金额明细账](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A6%E7%B0%BF/%E6%95%B0%E9%87%8F%E9%87%91%E9%A2%9D%E6%98%8E%E7%BB%86%E8%B4%A6.png)

<a id="article-007-_2-8-数量金额总账"></a>

#### 2.8 数量金额总账

对应 [财务管理 -> 账簿管理 -> 数量金额总账] 菜单，对应 `@/views/fms/ledger/quantity-general` 目录。`getQuantityGeneralList` 按科目树汇总数量和金额，导出时同样展平科目树。

![管理后台 - 数量金额总账](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A6%E7%B0%BF/%E6%95%B0%E9%87%8F%E9%87%91%E9%A2%9D%E6%80%BB%E8%B4%A6.png)

<a id="article-007-_2-9-打印"></a>

#### 2.9 打印

八张账簿的打印都由 `FmsLedgerPrintButton.vue` 打开 `FmsPrintPreview.vue`，在浏览器端渲染当前表格，**不调用后端打印接口**。

![管理后台 - 明细账打印入口](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A6%E7%B0%BF/%E8%B4%A6%E7%B0%BF%E6%89%93%E5%8D%B0%E9%A2%84%E8%A7%88.png)

查询说明

账套未初始化或没有当前账套时，页面不发起查询。会计期间由 `FmsLedgerMonthRangePicker.vue` 选择，点击【重置】会回到账套的当前会计期间。

账簿是**只读**的，不提供新增、修改和删除；数据不对时应回到凭证或初始余额修正，账簿会在下一次查询时立即反映。

[上一篇：【凭证】凭证管理](#article-006) · [下一篇：【报表】财务报表](#article-008) · [返回目录](#目录)

---

<a id="article-008"></a>

## 8. 【报表】财务报表

原文：[【报表】财务报表](https://cloud.iocoder.cn/fms/report/)

报表管理模块，由 `my-music-module-fms` 后端模块的 `report` 包实现，前端实现在 `@/views/fms/report` 目录。

资产负债表、利润表和现金流量表按当前账套和会计期间生成，支持公式修改、勾稽检查、导出和打印。模块采用「**配置 + 期间快照**」的设计：配置表保存报表项目和公式，期间表保存查询该期间时使用的公式快照及人工调整数据，**金额仍根据当前账套的期初余额和凭证实时计算**。

- **资产负债表**：展示资产、负债和所有者权益的期末余额、年初余额，并支持勾稽检查。
- **利润表**：展示本期金额、本年累计金额，并检查净利润与未分配利润变动。
- **现金流量表**：按资产负债表、利润表和现金流量辅助数据计算，额外提供辅助数据和非公式项目的人工调整。

本文涉及表如下图所示：

![财务报表表关系](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E6%8A%A5%E8%A1%A8/%E8%B4%A2%E5%8A%A1%E6%8A%A5%E8%A1%A8%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-008-_1-报表模板与公式"></a>

### 1. 报表模板与公式

三张报表共用一张**系统预置模板表** `fms_report_template`，以及一套公式取数规则。

<a id="article-008-_1-1-模板表结构"></a>

#### 1.1 模板表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `fms_report_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `type` int DEFAULT NULL COMMENT '类型',
  `category` int DEFAULT NULL COMMENT '类别',
  `row_id` int DEFAULT NULL COMMENT '行编号',
  `row_no` int DEFAULT NULL COMMENT '行次',
  `name` varchar(255) DEFAULT NULL COMMENT '配置名称',
  `formula` text COMMENT '公式',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `editable` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否可编辑',
  `level` int DEFAULT NULL COMMENT '层级',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 报表模板';
```

① 模板表**不带 `account_set_id`**，不对应任何菜单。首次查询某张报表时，服务把对应模板复制到该账套的配置表（`fms_balance_sheet_config`、`fms_income_statement_config`、`fms_cash_flow_statement_config`、`fms_cash_flow_extend_config`）。

② 枚举 `type` 报表类型（`FmsReportTypeEnum`）：

| 值 | 枚举 | 说明 |
| --- | --- | --- |
| `1` | `BALANCE_SHEET` | 资产负债表 |
| `2` | `INCOME_STATEMENT` | 利润表 |
| `3` | `CASH_FLOW_STATEMENT` | 现金流量表 |
| `4` | `CASH_FLOW_ADJUSTMENT` | 现金流量辅助数据 |

③ `row_no` 是打印在报表上的行次，`row_id` 是行的稳定编号：资产负债表用它把左右两侧的资产项目和负债权益项目**配对到同一行**。

④ `editable` 决定该行公式和金额是否允许用户修改。合计行、小计行通常不可编辑。

<a id="article-008-_1-2-公式取数规则"></a>

#### 1.2 公式取数规则

`formula` 支持两类写法：**行次公式**（例如 `L1+L2-L3`，引用同表其它行次）和**科目公式**（按科目编码取数）。科目公式的取数规则由枚举 `FmsFormulaRuleEnum` 定义：

| 值 | 枚举 | 说明 |
| --- | --- | --- |
| `0` | `BALANCE` | 余额 |
| `1` | `DEBIT_BALANCE` | 借方余额 |
| `2` | `CREDIT_BALANCE` | 贷方余额 |
| `3` | `SUBJECT_DEBIT_BALANCE` | 科目借方余额 |
| `4` | `SUBJECT_CREDIT_BALANCE` | 科目贷方余额 |
| `5` | `DEBIT_AMOUNT` | 借方发生额 |
| `6` | `CREDIT_AMOUNT` | 贷方发生额 |
| `7` | `PROFIT_LOSS_AMOUNT` | 损益发生额 |

资产负债表主要使用余额类规则，利润表主要使用发生额类规则（借方发生额、贷方发生额、损益发生额）。公式表达式由 Aviator 求值。

现金流量表的公式还可以引用其它报表的取数，前缀由枚举 `FmsCashFlowParamTypeEnum` 定义：

| 前缀 | 枚举 | 说明 |
| --- | --- | --- |
| `BA` | `BALANCE` | 资产负债取数 |
| `IN` | `INCOME` | 利润表取数 |
| `EX` | `EXTEND` | 辅助数据取数 |
| `L` | `LINE` | 行次取数 |

保存公式时，后端会校验账套和项目归属，绑定当前账套的科目编号，并更新当前期间快照及后续配置；**无效格式不能保存**。

<a id="article-008-_2-资产负债表"></a>

### 2. 资产负债表

资产负债表，由 FmsBalanceSheetController 提供接口（`/fms/report/balance-sheet`），配置和期间数据由 FmsBalanceSheetService 维护。

<a id="article-008-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `fms_balance_sheet_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `row_id` int DEFAULT NULL COMMENT '行编号',
  `row_no` int DEFAULT NULL COMMENT '行次',
  `name` varchar(255) DEFAULT NULL COMMENT '配置名称',
  `formula` text COMMENT '公式',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `editable` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否可编辑',
  `level` int DEFAULT NULL COMMENT '层级',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 资产负债表配置';

CREATE TABLE `fms_balance_sheet_report` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `type` int DEFAULT NULL COMMENT '类型',
  `from_period` int DEFAULT NULL COMMENT '开始会计期间，格式为 yyyyMM',
  `to_period` int DEFAULT NULL COMMENT '结束会计期间，格式为 yyyyMM',
  `row_id` int DEFAULT NULL COMMENT '行编号',
  `row_no` int DEFAULT NULL COMMENT '行次',
  `name` varchar(255) DEFAULT NULL COMMENT '配置名称',
  `formula` text COMMENT '公式',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `editable` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否可编辑',
  `opening_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '期初金额',
  `closing_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '期末金额',
  `settled` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否已结账',
  `level` int DEFAULT NULL COMMENT '层级',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`),
  KEY `idx_account_period` (`account_set_id`, `type`, `from_period`, `to_period`)
) ENGINE=InnoDB COMMENT='FMS 资产负债表数据';
```

① 配置表是**账套当前生效的公式**，期间表是**某个查询期间的快照**：`from_period`、`to_period` 标识期间，`opening_amount` 是年初余额，`closing_amount` 是期末余额。

② `row_id` 用于把资产项目与负债权益项目配对到同一行展示。

③ `settled` 标识该期间快照是否已随期末结账固化，详见 [《【结账】期末结账》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-009)。

<a id="article-008-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [财务管理 -> 报表管理 -> 资产负债表] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/report/balance-sheet` 目录。

<a id="article-008-列表"></a>

##### 列表

页面由 `FmsReportPeriodBar.vue`、`FmsReportCheckAlert.vue` 和 `FmsReportPrintButton.vue` 组成。选择月报或季报后调用 `getBalanceSheet` 和 `checkBalanceSheet`，表格左右两侧分别展示资产和负债、所有者权益的期末余额与年初余额。

![管理后台 - 资产负债表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E6%8A%A5%E8%A1%A8/%E8%B5%84%E4%BA%A7%E8%B4%9F%E5%80%BA%E8%A1%A8.png)

// TODO @AI：资产负债表截图仍需在有数据的会计期间重新截取，并展开「FMS 财务管理 -> 报表管理」高亮「资产负债表」。

<a id="article-008-编辑公式"></a>

##### 编辑公式

点击可编辑项目旁的编辑图标，打开 `FmsReportFormulaForm.vue`，选择科目、取数规则和运算符后由 `updateBalanceSheetFormula` 保存。保存会同时更新配置和当前期间快照。

![管理后台 - 资产负债表公式](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E6%8A%A5%E8%A1%A8/%E8%B5%84%E4%BA%A7%E8%B4%9F%E5%80%BA%E8%A1%A8-%E7%BC%96%E8%BE%91%E5%85%AC%E5%BC%8F.png)

// TODO @AI：资产负债表公式截图仍需在有数据的会计期间重新截取，并展开「FMS 财务管理 -> 报表管理」高亮「资产负债表」。

<a id="article-008-检查"></a>

##### 检查

// TODO @Codex：截图 `/img/FMS财务管理/报表/报表检查.png` —— 资产负债表检查结果（勾稽差额或未映射科目），参考 `/img/HRM人力资源/薪资/核算准备提醒.png`。

`checkBalanceSheet` 检查初始余额是否试算平衡，以及资产合计与负债所有者权益合计的差额，并返回**尚未纳入公式的一级科目**。

<a id="article-008-_3-利润表"></a>

### 3. 利润表

利润表，由 FmsIncomeStatementController 提供接口（`/fms/report/income-statement`），配置和期间数据由 FmsIncomeStatementService 维护。

<a id="article-008-_3-1-表结构"></a>

#### 3.1 表结构

```sql
CREATE TABLE `fms_income_statement_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `row_no` int DEFAULT NULL COMMENT '行次',
  `name` varchar(255) DEFAULT NULL COMMENT '配置名称',
  `formula` text COMMENT '公式',
  `editable` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否可编辑',
  `level` int DEFAULT NULL COMMENT '层级',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 利润表配置';

CREATE TABLE `fms_income_statement_report` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `type` int DEFAULT NULL COMMENT '类型',
  `from_period` int DEFAULT NULL COMMENT '开始会计期间，格式为 yyyyMM',
  `to_period` int DEFAULT NULL COMMENT '结束会计期间，格式为 yyyyMM',
  `row_no` int DEFAULT NULL COMMENT '行次',
  `name` varchar(255) DEFAULT NULL COMMENT '配置名称',
  `formula` text COMMENT '公式',
  `editable` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否可编辑',
  `current_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '本期金额',
  `year_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '本年累计金额',
  `settled` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否已结账',
  `level` int DEFAULT NULL COMMENT '层级',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`),
  KEY `idx_account_period` (`account_set_id`, `type`, `from_period`, `to_period`)
) ENGINE=InnoDB COMMENT='FMS 利润表数据';
```

① `current_amount` 是本期金额，`year_amount` 是本年累计金额。两者使用**同一条公式**，但取数区间不同：本期取查询期间的发生额，本年累计取自然年年初至查询期间的发生额。

② 利润表没有左右配对结构，因此不需要 `row_id`。

<a id="article-008-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [财务管理 -> 报表管理 -> 利润表] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/report/income-statement` 目录。

<a id="article-008-列表-2"></a>

##### 列表

选择期间后调用 `getIncomeStatement` 和 `checkIncomeStatement`，展示项目、本年累计金额和本期金额。

![管理后台 - 利润表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E6%8A%A5%E8%A1%A8/%E5%88%A9%E6%B6%A6%E8%A1%A8.png)

<a id="article-008-编辑公式-2"></a>

##### 编辑公式

点击项目旁的编辑图标打开 `FmsReportFormulaForm.vue`，利润表使用借方发生额、贷方发生额或损益发生额取数规则，由 `updateIncomeStatementFormula` 保存。

<a id="article-008-检查-2"></a>

##### 检查

`checkIncomeStatement` 检查**净利润与未分配利润变动的勾稽差额**，并返回尚未纳入公式的一级科目。

<a id="article-008-_4-现金流量表"></a>

### 4. 现金流量表

现金流量表，由 FmsCashFlowStatementController 提供接口（`/fms/report/cash-flow-statement`）。它由主表和辅助数据两部分组成，共同由 FmsCashFlowStatementService 计算。

<a id="article-008-_4-1-主表表结构"></a>

#### 4.1 主表表结构

```sql
CREATE TABLE `fms_cash_flow_statement_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `category` int DEFAULT NULL COMMENT '现金流量表分类',
  `row_no` int DEFAULT NULL COMMENT '行次',
  `name` varchar(255) DEFAULT NULL COMMENT '配置名称',
  `formula` text COMMENT '公式',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `editable` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否可编辑',
  `level` int DEFAULT NULL COMMENT '层级',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 现金流量表配置';

CREATE TABLE `fms_cash_flow_statement_report` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `type` int DEFAULT NULL COMMENT '类型',
  `category` int DEFAULT NULL COMMENT '现金流量表分类',
  `from_period` int DEFAULT NULL COMMENT '开始会计期间，格式为 yyyyMM',
  `to_period` int DEFAULT NULL COMMENT '结束会计期间，格式为 yyyyMM',
  `row_no` int DEFAULT NULL COMMENT '行次',
  `name` varchar(255) DEFAULT NULL COMMENT '配置名称',
  `formula` text COMMENT '公式',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `editable` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否可编辑',
  `current_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '本期金额',
  `year_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '本年累计金额',
  `level` int DEFAULT NULL COMMENT '层级',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`),
  KEY `idx_account_period` (`account_set_id`, `type`, `from_period`, `to_period`)
) ENGINE=InnoDB COMMENT='FMS 现金流量表数据';
```

① `category` 是现金流量表的分区标识，用于把项目归入经营活动、投资活动、筹资活动等分组展示。

② 现金流量表**自身没有平衡关系**，它的检查复用资产负债表检查，用于确认主表满足取数条件。

③ 未明确归类的经营活动现金流会被归入「其他经营活动现金」：服务按资产负债表的货币资金期末余额**倒挤差额**，差额为正时覆盖原计算值，并重算受影响的行次公式项目。

<a id="article-008-_4-2-辅助数据表结构"></a>

#### 4.2 辅助数据表结构

现金流量表的部分项目无法直接从科目取数（例如折旧、摊销、存货变动），需要人工提供**辅助数据**：

```sql
CREATE TABLE `fms_cash_flow_extend_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `type` int DEFAULT NULL COMMENT '类型',
  `category` int DEFAULT NULL COMMENT '表格标识',
  `row_no` int DEFAULT NULL COMMENT '行次',
  `name` varchar(255) DEFAULT NULL COMMENT '配置名称',
  `formula` text COMMENT '公式',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `current_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '本期金额',
  `year_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '本年累计金额',
  `editable` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否可编辑',
  `level` int DEFAULT NULL COMMENT '层级',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 现金流量辅助配置';

CREATE TABLE `fms_cash_flow_extend_data` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `type` int DEFAULT NULL COMMENT '类型',
  `category` int DEFAULT NULL COMMENT '表格标识',
  `from_period` int DEFAULT NULL COMMENT '开始会计期间，格式为 yyyyMM',
  `to_period` int DEFAULT NULL COMMENT '结束会计期间，格式为 yyyyMM',
  `row_no` int DEFAULT NULL COMMENT '行次',
  `name` varchar(255) DEFAULT NULL COMMENT '配置名称',
  `formula` text COMMENT '公式',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `current_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '本期金额',
  `year_amount` decimal(18,2) NOT NULL DEFAULT 0.00 COMMENT '本年累计金额',
  `editable` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否可编辑',
  `level` int DEFAULT NULL COMMENT '层级',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 现金流量辅助数据';
```

① 辅助配置同样在首次查询时从 `fms_report_template` 初始化（`type = 4`），辅助数据按账套、期间和类型保存**用户填写的金额**。

② 枚举 `type` 辅助数据类型（`FmsCashFlowExtendTypeEnum`）：`0` 用户配置、`1` 固定公式。**固定公式行由系统计算，用户配置行才允许直接填金额**。

③ 主表公式通过 `EX` 前缀引用辅助数据的行，因此**必须先调整辅助数据，再看主表金额**。

<a id="article-008-_4-3-管理后台"></a>

#### 4.3 管理后台

对应 [财务管理 -> 报表管理 -> 现金流量表] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/report/cash-flow-statement` 目录。三个环节共用同一个页面，通过状态切换。

<a id="article-008-列表-3"></a>

##### 列表

选择期间后调用 `getCashFlowStatement` 和 `checkCashFlowStatement`，展示本期金额和本年累计金额。

// TODO @AI：当前截图保留了有数据的现金流量表，但左侧菜单未完整展示「FMS 财务管理 -> 报表管理 -> 现金流量表」，需在有数据期间重新截取后再标记完成。 ![管理后台 - 现金流量表](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E6%8A%A5%E8%A1%A8/%E7%8E%B0%E9%87%91%E6%B5%81%E9%87%8F%E8%A1%A8.png)

// TODO @AI：现金流量表截图仍需在有数据的会计期间重新截取，并展开「FMS 财务管理 -> 报表管理」高亮「现金流量表」。

<a id="article-008-调整辅助数据"></a>

##### 调整辅助数据

点击【调整】进入辅助数据模式，由 `getCashFlowAdjustmentList` 加载辅助数据行。允许编辑的行可以修改本期、本年金额，也可以打开 `FmsReportFormulaForm.vue` 修改公式（`updateCashFlowAdjustmentFormula`）。点击【下一步】由 `updateCashFlowAdjustment` 保存。

![管理后台 - 现金流量表辅助数据](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E6%8A%A5%E8%A1%A8/%E7%8E%B0%E9%87%91%E6%B5%81%E9%87%8F%E8%A1%A8-%E8%BE%85%E5%8A%A9%E6%95%B0%E6%8D%AE.png)

<a id="article-008-调整报表金额"></a>

##### 调整报表金额

下一步后进入人工调整模式，**只有非行次公式项目可以直接编辑**。点击【保存】由 `updateCashFlowStatement` 写入金额；把金额清零后，下一次查询会重新按公式计算。

![管理后台 - 现金流量表人工调整](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E6%8A%A5%E8%A1%A8/%E7%8E%B0%E9%87%91%E6%B5%81%E9%87%8F%E8%A1%A8-%E4%BA%BA%E5%B7%A5%E8%B0%83%E6%95%B4.png)

<a id="article-008-_5-查询、检查、导出与打印"></a>

### 5. 查询、检查、导出与打印

<a id="article-008-_5-1-查询期间"></a>

#### 5.1 查询期间

三个页面共用 `FmsReportPeriodBar.vue`，期间类型对应枚举 `FmsReportPeriodTypeEnum`：`1` 月度、`2` 季度。月报传递相同的开始、结束期间，季报按所选月份计算季度起止期间。**可选月份受账套启用期间和当前会计期间限制**。

<a id="article-008-_5-2-检查"></a>

#### 5.2 检查

`FmsReportCheckAlert.vue` 展示各报表 `check` 方法的结果：资产负债表检查初始余额和期末差额，利润表检查勾稽差额，现金流量表复用资产负债表检查。

报表检查说明

检查失败时，请按提示先处理初始余额、凭证结转或公式覆盖，再刷新当前报表。**检查结果本身不修改报表金额**；首次检查或首次查询某个期间时，服务可能初始化对应的配置和期间快照。

<a id="article-008-_5-3-导出与打印"></a>

#### 5.3 导出与打印

// TODO @Codex：截图 `/img/FMS财务管理/报表/报表打印预览.png` —— 资产负债表打印预览，参考 `/img/FMS财务管理/凭证/凭证汇总打印预览.png`。

导出由各 Controller 的 `export` 方法使用 ExcelUtils 写出 `.xls`。打印由 `FmsReportPrintButton.vue` 和 `FmsPrintPreview.vue` 在浏览器端完成，**不新增后端打印接口**。

[上一篇：【账簿】账簿管理](#article-007) · [下一篇：【结账】期末结账](#article-009) · [返回目录](#目录)

---

<a id="article-009"></a>

## 9. 【结账】期末结账

原文：[【结账】期末结账](https://cloud.iocoder.cn/fms/closing/)

结账管理模块，由 `my-music-module-fms` 后端模块的 `closing` 包实现，前端实现在 `@/views/fms/closing` 目录。

期末结账把「**结转方案 → 结转凭证 → 结账检查 → 结账 / 反结账**」放在同一条业务链路中：先按方案生成结转凭证，再检查待审核凭证、初始余额、凭证号、损益结转和财务报表；检查通过后关闭当前期间，发现错误时按会计期间倒序反结账。结账成功后，账套当前会计期间顺延，**已结账期间的凭证不能再修改**。

- **结账方案**：结转损益、专用结转（转出未交增值税、计提地税、计提所得税）和自定义的普通结转，都保存在 `fms_closing` 表。
- **结账模板**：预置的分录规则，只在结账方案弹窗中使用，选择后复制到方案表单。
- **结转凭证**：记录方案与实际凭证的关联和结转金额。
- **结账期间**：`fms_closing_period` 只记录**已经结账**的期间，没有记录即表示该期间尚未结账。

本文涉及表如下图所示：

![期末结账表关系](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%BB%93%E8%B4%A6/%E6%9C%9F%E6%9C%AB%E7%BB%93%E8%B4%A6%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-009-_1-结账方案"></a>

### 1. 结账方案

结账方案，由 FmsClosingSchemeController 提供接口（`/fms/closing/scheme`）。账套初始化时，`initializeDefaultClosingSchemes` 从 `fms/closing/closing-scheme-presets.json` 加载预置方案。

<a id="article-009-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `fms_closing` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',
  `subject_id` bigint DEFAULT NULL COMMENT '科目编号',
  `voucher_word_id` bigint DEFAULT NULL COMMENT '凭证字编号',

  `name` varchar(255) DEFAULT NULL COMMENT '结账名称',
  `type` int DEFAULT NULL COMMENT '类型',
  `period_end` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否期末结转',
  `formula_rule` int DEFAULT NULL COMMENT '取数规则',
  `time_type` int DEFAULT NULL COMMENT '取数时间类型',
  `digest` varchar(500) DEFAULT NULL COMMENT '凭证摘要',
  `subject_rules` json DEFAULT NULL COMMENT '结转科目规则数组',
  `reverse_balance` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否按余额反向结转',

  `voucher_type` int DEFAULT NULL COMMENT '结转凭证类型',
  `closing_day` int DEFAULT NULL COMMENT '结转损益日期',
  `prior_year_adjustment_subject_id` bigint DEFAULT NULL COMMENT '以前年度损益调整科目',
  `adjustment_closing_subject_id` bigint DEFAULT NULL COMMENT '以前年度损益调整结转科目',
  `other_closing_subject_id` bigint DEFAULT NULL COMMENT '其他损益科目结转科目',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 结账方案';
```

① `subject_id` 关联 `fms_subject` 表的 `id` 字段，表示**取数的来源科目**；`voucher_word_id` 关联 `fms_voucher_word` 表的 `id` 字段，决定生成凭证使用的凭证字。

② 枚举 `type` 结账类型（`FmsClosingTypeEnum`）：

| 值 | 枚举 | 说明 | 默认凭证摘要 |
| --- | --- | --- | --- |
| `1` | `REGULAR` | 常规结账 | — |
| `2` | `PROFIT_LOSS` | 结转损益 | 结转本期损益 |
| `3` | `UNPAID_VAT` | 转出未交增值税 | 转出未交增值税 |
| `4` | `LOCAL_TAX` | 计提地税 | 计提地税 |
| `5` | `INCOME_TAX` | 计提所得税 | 计提所得税 |

其中 `2~5` 是**系统预置方案**，在页面上以固定卡片展示，只能修改设置不能删除；`1` 常规结账是用户自建的普通结转方案。

③ `formula_rule` 取数规则复用枚举 `FmsFormulaRuleEnum`（余额、借方余额、贷方余额、借方发生额、贷方发生额、损益发生额等），含义见 [《【报表】财务报表》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-008) 的公式取数规则小节。

④ 枚举 `time_type` 取数时间类型（`FmsClosingTimeTypeEnum`）：`1` 期末、`2` 期初、`3` 年初。它决定从来源科目的哪个时点取数。

⑤ 枚举 `voucher_type` 结转凭证类型（`FmsClosingVoucherTypeEnum`），只在结转损益方案中使用：`1` 收益和损失分开结转、`2` 收益和损失同时结转。

⑥ `period_end` 标识「用于期末结账前生成凭证」。**常规方案生成凭证时会校验该标识为 `true`**，它不是独立的菜单或期间状态。

⑦ `subject_rules` 保存生成凭证时的借贷分录规则。

subject_rules JSON 字段结构

```json
[
  {
    "subjectId": 3103,
    "subjectCode": "3103",
    "digest": "结转本期损益",
    "direction": 1,
    "amountRatio": 100
  },
  {
    "subjectId": 5001,
    "subjectCode": "5001",
    "digest": "结转本期损益",
    "direction": 2,
    "amountRatio": 100
  }
]
```

① `subjectId` 指向 `fms_subject`，`subjectCode` 是科目编码**快照**，便于追溯规则建立时的科目体系。

② `direction` 借贷方向（`FmsDebitCreditDirectionEnum`）：`1` 借、`2` 贷。

③ `amountRatio` 是该行占结转金额的比例，取值 `0~100`。保存时后端校验**借方规则比例合计和贷方规则比例合计分别等于 100%**，且至少两条完整分录。专用结转另有约束：转出未交增值税的借方比例必须为 100%；计提地税、计提所得税要求借贷比例相等且不超过 100%，比例同时作为**计税比例**参与结转金额计算。

④ 这份数组由 `FmsClosingSchemeDO` 的内嵌对象承载，随方案整体保存，没有独立编号和生命周期。`FmsClosingTemplateDO` 使用完全相同的结构，选择模板时直接复制过来。

⑧ 结转损益方案额外维护三个科目：`prior_year_adjustment_subject_id` 以前年度损益调整科目（必须是**末级损益科目**）、`adjustment_closing_subject_id` 和 `other_closing_subject_id` 两个结转科目（必须是**末级非损益科目**）。常用科目编码由枚举 `FmsClosingPresetSubjectEnum` 预置，例如 `3103` 本年利润、`310415` 未分配利润、`6000` 以前年度损益调整、`222101` 应交增值税、`5801` 所得税费用。

<a id="article-009-_1-2-管理后台"></a>

#### 1.2 管理后台

结账方案没有独立菜单，卡片和弹窗都在 [财务管理 -> 结账管理 -> 结账] 页面内，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/closing` 目录。

<a id="article-009-方案列表"></a>

##### 方案列表

`ClosingSchemeList.vue` 和 `ClosingSchemeCard.vue` 展示结转损益和其他结转方案的**待结转余额、已生成凭证编号**及操作按钮。

![管理后台 - 期末结转方案](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%BB%93%E8%B4%A6/%E7%BB%93%E8%BD%AC%E6%96%B9%E6%A1%88.png)

<a id="article-009-结转损益设置"></a>

##### 结转损益设置

点击「结转损益」方案的设置按钮，打开 `ProfitLossSettingsForm.vue`，填写凭证字、摘要、结转凭证类型、以前年度损益调整科目、结转科目和结转日期，由 `saveProfitLossSettings` 保存。

![管理后台 - 结转损益设置](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%BB%93%E8%B4%A6/%E7%BB%93%E8%BD%AC%E6%8D%9F%E7%9B%8A%E8%AE%BE%E7%BD%AE.png)

<a id="article-009-专用结转设置"></a>

##### 专用结转设置

// TODO @Codex：截图 `/img/FMS财务管理/结账/专用结转设置.png` —— 专用结转设置弹窗（凭证字、借贷分录规则），参考 `/img/FMS财务管理/结账/结转损益设置.png`。

「转出未交增值税」「计提地税」「计提所得税」由 `SpecialClosingSettingsForm.vue` 打开设置弹窗，维护凭证字和借贷分录规则，由 `updateSpecialClosingSettings` 保存，比例约束见上文 `subject_rules` 说明。

<a id="article-009-新增与修改方案"></a>

##### 新增与修改方案

// TODO @Codex：截图 `/img/FMS财务管理/结账/结转方案表单.png` —— 期末结转凭证方案表单（来源科目、取数规则、分录规则），参考 `/img/HRM人力资源/社保/社保方案新增.png`。

点击【期末结转凭证方案】或方案卡片的设置按钮，打开 `ClosingSchemeForm.vue`，填写方案名称、来源科目、取数规则、时间类型、凭证字及凭证分录规则，由 `createClosingScheme` / `updateClosingScheme` 保存。

<a id="article-009-删除方案"></a>

##### 删除方案

`deleteClosingScheme` 会校验方案属于当前账套。系统预置的四类方案不提供删除。

<a id="article-009-_2-结账模板"></a>

### 2. 结账模板

结账模板，由 FmsClosingTemplateController 提供接口（`/fms/closing/template`）。账套初始化时，`initializeClosingTemplates` 从 `fms/closing/closing-template-presets.json` 加载预置模板。

<a id="article-009-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `fms_closing_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',
  `subject_id` bigint DEFAULT NULL COMMENT '来源科目编号',

  `preset_code` varchar(64) DEFAULT NULL COMMENT '系统预置编码',
  `name` varchar(255) DEFAULT NULL COMMENT '模板名称',
  `category` int DEFAULT NULL COMMENT '模板分类',
  `period_end` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否期末结转',
  `formula_rule` int DEFAULT NULL COMMENT '取数规则',
  `time_type` int DEFAULT NULL COMMENT '取数时间类型',
  `subject_rules` json DEFAULT NULL COMMENT '结转科目规则数组',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 结账模板';
```

① 模板字段是结账方案的**子集**：来源科目、取数规则、时间类型和 `subject_rules` 分录规则，不含凭证字、摘要和损益结转专用科目。选择模板后，这些字段会复制到方案表单，再由用户补齐剩余内容。

② `preset_code` 不为空表示系统预置模板；用户模板按账套和模板分类保存。同一账套、同一预置编码只保留一条未删除的模板。

③ 枚举 `category` 模板分类（`FmsClosingTemplateCategoryEnum`）：

| 值 | 枚举 | 说明 |
| --- | --- | --- |
| `1` | `DAILY_EXPENSE` | 日常开支 |
| `2` | `PURCHASE_SALE` | 采购销售 |
| `3` | `CURRENT_ACCOUNT` | 往来款 |
| `4` | `TRANSFER_BUSINESS` | 转账业务 |

<a id="article-009-_2-2-管理后台"></a>

#### 2.2 管理后台

![管理后台 - 结账模板](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%BB%93%E8%B4%A6/%E7%BB%93%E8%B4%A6%E6%A8%A1%E6%9D%BF.png)

结账模板**没有独立菜单**，嵌入「期末结转凭证方案」弹窗，对应 `ClosingTemplateSelect.vue` 和内嵌的 `ClosingTemplateForm.vue`。

点击【期末结转凭证方案】后打开模板选择弹窗，模板按上述四个分类分组；点击【使用】或双击模板，会把模板规则复制到方案表单。弹窗内也可以新增、编辑和删除模板。

<a id="article-009-_3-结转凭证"></a>

### 3. 结转凭证

结转凭证，由 FmsClosingVoucherController 提供接口（`/fms/closing/voucher`）。它记录结账方案与实际凭证的关联，**本身不是凭证**，真实凭证仍保存在 `fms_voucher` 和 `fms_voucher_entry`。

<a id="article-009-_3-1-表结构"></a>

#### 3.1 表结构

```sql
CREATE TABLE `fms_closing_voucher` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',
  `closing_id` bigint DEFAULT NULL COMMENT '结账方案编号',
  `voucher_id` bigint DEFAULT NULL COMMENT '凭证编号',

  `voucher_time` datetime DEFAULT NULL COMMENT '凭证日期',
  `amount` decimal(24,6) NOT NULL DEFAULT 0 COMMENT '结转金额',
  `closed` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否已结账',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 结账凭证';
```

① `closing_id` 关联 `fms_closing` 表的 `id` 字段，`voucher_id` 关联 `fms_voucher` 表的 `id` 字段。

② `closed` 随期间结账更新：结账时由 `updateClosingVoucherClosedByPeriod` 置为 `true`，反结账时回退为 `false`。

③ 凭证页面通过 `getClosingVoucherIdSet` 识别结转凭证，**这类凭证只读**，不能编辑、审核或删除，详见 [《【凭证】凭证管理》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-006)。

<a id="article-009-_3-2-生成结转凭证"></a>

#### 3.2 生成结转凭证

![管理后台 - 生成结转凭证](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%BB%93%E8%B4%A6/%E7%94%9F%E6%88%90%E7%BB%93%E8%BD%AC%E5%87%AD%E8%AF%81.png)

点击单个方案的【生成】或勾选多个方案后点击【生成凭证】，前端按方案类型调用对应方法：结转损益用 `generateProfitLossVoucher`，普通或专用方案用 `generateClosingSchemeVoucher`，批量用 `generateClosingVoucherList`。

生成时会校验**当前会计期间未结账**、凭证字存在、方案属于当前账套，并**删除同期间旧的结转凭证后重新生成**。生成成功后页面刷新方案余额和凭证编号，点击凭证编号可跳转到凭证详情。

生成前置条件

只能为**当前会计期间**生成结转凭证。如果期间已经结账、方案未配置、凭证字不存在或借贷规则不完整，后端会拒绝生成。

<a id="article-009-_4-期末结账"></a>

### 4. 期末结账

结账期间，由 FmsClosingPeriodController 提供接口（`/fms/closing/period`）。

<a id="article-009-_4-1-表结构"></a>

#### 4.1 表结构

```sql
CREATE TABLE `fms_closing_period` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `account_set_id` bigint DEFAULT NULL COMMENT '账套编号',

  `closing_time` datetime DEFAULT NULL COMMENT '结账时间（已经结账的）',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='FMS 结账期间';
```

① 该表**只记录已经结账的月份**，`closing_time` 保存被结账的那个月份。查不到记录即表示该期间尚未结账。

② 账套的**当前会计期间**由最近一条记录加一个月计算（`getCurrentMonth`）；账套尚无记录时使用账套的启用期间。

③ 上述所有关联字段都由 Service 校验账套归属，**不能仅根据前端传入的方案编号跨账套生成凭证或结账**。

<a id="article-009-_4-2-状态流转"></a>

#### 4.2 状态流转

会计期间的状态由 `fms_closing_period` 中是否存在记录决定，流转由 FmsClosingPeriodServiceImpl 控制：

| 状态 | 判断依据 | 可执行操作 |
| --- | --- | --- |
| 未结账 | `fms_closing_period` 无记录 | 录入 / 修改 / 审核凭证、生成结转凭证、结账 |
| 已结账 | `fms_closing_period` 有记录 | 反结账、只读查询 |

状态流转说明

```text
未结账期间 ──检查通过──→ 生成结转凭证 ──结账──→ 已结账期间
      ↑                                    │
      └────────────── 反结账 ───────────────┘
```

- **检查**（`getClosingOverview`）：汇总待审核凭证、初始余额试算、凭证号连续性、损益余额和财务报表检查结果，见 [§4.3 检查规则](13-FMS%20%E6%89%8B%E5%86%8C.md#article-009-_4-3-检查规则)。
- **生成凭证**：结转损益或结账方案生成凭证，并在 `fms_closing_voucher` 建立方案与凭证的关联。
- **结账**（`closePeriod`）：所有检查通过后写入 `fms_closing_period`，并把当期结转凭证的 `closed` 更新为 `true`。**结账到未来期间时，中间月份也必须逐月通过检查**。
- **反结账**（`cancelClosePeriod`）：从最近已结账期间开始**倒序**删除目标期间及之后的记录，并把关联结转凭证恢复为未结账。
- 期间锁定对凭证的影响由 `validatePeriodOpen` 落实：已结账期间的凭证不能新增、修改、删除、审核、反审核、移动和整理。

<a id="article-009-_4-3-检查规则"></a>

#### 4.3 检查规则

结账概况汇总以下检查项，全部通过后 `canClose` 才为 `true`：

| 检查项 | 通过条件 | 处理入口 |
| --- | --- | --- |
| 凭证审核 | 财务参数未要求审核，或期间没有待审核凭证 | 凭证管理 -> 查凭证 |
| 初始余额 | 试算平衡 | 设置管理 -> 财务初始余额 |
| 凭证编号 | 每个凭证字从 1 开始连续递增 | 凭证管理 -> 查凭证 -> 整理凭证 |
| 损益结转 | 有损益发生额时已生成结转损益凭证，损益余额为 0 | 结账 -> 结转损益 |
| 利润表 | 勾稽平衡且没有未映射一级科目 | 报表管理 -> 利润表 |
| 资产负债表 | 损益已结转、资产负债平衡且没有未映射科目 | 报表管理 -> 资产负债表 |

检查说明

「凭证审核」这一项受财务参数的 `voucher_review_required` 控制，关闭后未审核凭证不再阻断结账，详见 [《【设置】账套管理、财务参数、财务指标》](13-FMS%20%E6%89%8B%E5%86%8C.md#article-003)。

**结转凭证由结账流程生成，不计入待审核凭证数量**。检查失败时，先按页面提示处理对应业务，再重新刷新概况。

<a id="article-009-_4-4-管理后台"></a>

#### 4.4 管理后台

对应 [财务管理 -> 结账管理 -> 结账] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/fms/closing` 目录。

<a id="article-009-结账概况"></a>

##### 结账概况

选择会计期间后，`ClosingStatusCard.vue` 展示凭证审核、初始余额、凭证编号、损益结转、利润表检查、资产负债平衡和期间状态。**只有当前账套的可写成员**（主管、会计）才可以执行结账或反结账。

![管理后台 - 结账概况](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%BB%93%E8%B4%A6/%E7%BB%93%E8%B4%A6%E6%A6%82%E5%86%B5.png)

<a id="article-009-结账"></a>

##### 结账

// TODO @Codex：重截 `/img/FMS财务管理/结账/结账成功.png` —— 结账后概况卡全部通过、期间状态为已结账，不要截未结账页。

【结账】按钮只有在 `canClose` 为 `true` 时可用。用户确认后，服务从当前会计期间逐月执行检查并写入结账记录，页面状态从未结账切换为已结账。

<a id="article-009-反结账"></a>

##### 反结账

// TODO @Codex：截图 `/img/FMS财务管理/结账/反结账.png` —— 已结账期间可点【反结账】，或反结账确认提示，参考 `/img/FMS财务管理/结账/结账成功.png`。

选择已结账期间后点击【反结账】，删除目标期间及之后的结账记录，并把关联结转凭证恢复为未结账。**页面会提示反结账可能影响历史报表数据**，请谨慎操作。

[上一篇：【报表】财务报表](#article-008) · [下一篇：移动端 FMS](#article-010) · [返回目录](#目录)

---

<a id="article-010"></a>

## 10. 移动端 FMS

原文：[移动端 FMS](https://cloud.iocoder.cn/fms/mobile/)

友情提示

本文讲解 my-music 移动端（uni-app 版）的 FMS 系统，重点说清楚两件事：FMS 已经提供手机端、当前支持的主要功能。

- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-uniapp](https://github.com/my-musiccode/my-music-ui-admin-uniapp)，基于 `uni-app` + `Vue3` + `wot-ui` 实现，支持 H5、微信小程序等多端。
- 后端：复用 PC 端同一套 `my-music-module-fms` 模块与 `/fms/**` 接口，移动端只是换了一层 UI。

<a id="article-010-_1-移动端功能"></a>

### 1. 移动端功能

- 工作台：FMS 财务首页、账套切换和常用功能入口。
- 凭证管理：录凭证、查凭证、凭证详情、凭证汇总表，支持移动凭证和整理凭证。
- 账簿管理：明细账、总账、科目余额表、多栏账、核算项目账、数量金额账。
- 报表管理：资产负债表、利润表、现金流量表。
- 结账管理：结账概况、结账方案、结账模板和期间结账。
- 设置管理：账套管理、财务参数、财务指标、币别、科目设置、辅助核算、财务初始余额、凭证字、常用摘要、凭证模板。

![FMS 移动端工作台](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

进入工作台后，点击「FMS 财务管理」即可看到移动端 FMS 的功能分组；页面路由为 `/pages/index/index`，FMS 菜单由 `src/pages/index/menu.json` 配置。

![FMS 移动端财务首页](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E8%B4%A2%E5%8A%A1%E9%A6%96%E9%A1%B5.png)

财务首页位于 `src/pages-statistics/fms/home/index.vue`，由 `home-shortcuts.vue`、`metric-cards.vue` 和 `metric-charts.vue` 组成，调用 `src/api/fms/home/index.ts` 获取当前账套指标、快捷入口和趋势数据。

![FMS 移动端录凭证](https://cloud.iocoder.cn/img/FMS%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%BD%95%E5%87%AD%E8%AF%81.png)

录凭证页面位于 `src/pages-fms/voucher/create/index.vue`，分录使用 `voucher-entry-form.vue`，摘要库和科目选择分别调用 `src/api/fms/config/digest`、`src/api/fms/config/subject`，保存时调用 `src/api/fms/voucher`。

移动端页面统一使用 `src/pages-fms` 下的页面组件，并通过 `src/api/fms` 调用后端接口；账套切换由 `src/pages-fms/store/fms.ts` 维护，未选择账套时由 `components/account-set/guide.vue` 引导进入账套管理。

<a id="article-010-_2-启动与发布"></a>

### 2. 启动与发布

- 启动：参考 [《快速启动【前端】》](01-%E8%90%8C%E6%96%B0%E5%BF%85%E8%AF%BB.md#article-006) 文档的「1.4 Vue3 + uni-app 版本」小节，在 `my-music-ui-admin-uniapp-next-v4` 仓库执行 `pnpm dev:h5`，即可启动 H5 调试页面。
- 发布：参考 [《运行发布》](https://cloud.iocoder.cn/admin-uniapp/deploy) 文档；根据 uni-app 的目标平台执行 H5、微信小程序或 App 构建。

启动完成后，在工作台选择「FMS 财务管理」即可进入移动端 FMS；页面路由使用 `/pages-fms/**`，例如结账页为 `/pages-fms/closing/index`，录凭证页为 `/pages-fms/voucher/create/index`。

<a id="article-010-_3-代码位置"></a>

### 3. 代码位置

- 页面：`src/pages-statistics/fms/`（财务首页）、`src/pages-fms/`（凭证、账簿、报表、结账和设置）
- 接口：`src/api/fms/`
- 状态：`src/pages-fms/store/fms.ts`
- 公共组件：`src/pages-fms/components/`、`src/pages-fms/utils/`

[上一篇：【结账】期末结账](#article-009) · [返回目录](#目录)

