# HRM 手册

来源：[my-music-cloud 开发指南](https://cloud.iocoder.cn/)

整理日期：2026-11-03。按原站主题内文章顺序整理；图片与附件保留原站链接，联网查看。版权归原作者所有。

[返回总目录](README.md)

## 目录

1. [HRM 演示](#article-001)
2. [功能开启](#article-002)
3. [【组织】工作台、组织架构](#article-003)
4. [【员工】员工管理](#article-004)
5. [【招聘】招聘管理](#article-005)
6. [【考勤】考勤管理](#article-006)
7. [【社保】社保管理](#article-007)
8. [【薪资】计薪设置、薪资档案](#article-008)
9. [【薪资】月度工资、工资条](#article-009)
10. [【绩效】绩效模板、绩效计划](#article-010)
11. [【绩效】绩效考核、绩效档案](#article-011)
12. [移动端 HRM](#article-012)


---

<a id="article-001"></a>

## 1. HRM 演示

原文：[HRM 演示](https://cloud.iocoder.cn/hrm-preview/)

<a id="article-001-_1-演示地址"></a>

### 1. 演示地址

HRM（Human Resource Management，人力资源管理系统）用于维护企业从招聘、入职到考勤、社保、薪资、绩效的完整人事链路，以员工主档为中心，串联组织、招聘、考勤、社保、薪资、绩效六大业务域。

<a id="article-001-_1-1-hrm-管理后台"></a>

#### 1.1 HRM 管理后台

- 演示地址：[http://dashboard-vue3.my-music.iocoder.cn/](http://dashboard-vue3.my-music.iocoder.cn/)
- 菜单："HRM 人力资源"下的「HR 工作台」「组织管理」「招聘管理」「员工管理」「考勤管理」「社保管理」「薪资管理」「绩效管理」
- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-vue3](https://github.com/my-musiccode/my-music-ui-admin-vue3) 的 `hrm` 目录，基于 Vue3 + Element Plus 实现

![管理后台](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%84%E7%BB%87/HR%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-001-_1-2-hrm-员工端"></a>

#### 1.2 HRM 员工端

员工端不是另一套账号、前端或数据库，而是同一个管理后台下的「HRM 员工端」菜单。员工档案的 `user_id` 绑定后台账号后，该账号即可查看本人的档案、考勤、社保、工资条和绩效任务。

- 菜单："HRM 人力资源"下的「HRM 员工端」
- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-vue3](https://github.com/my-musiccode/my-music-ui-admin-vue3) 的 `hrm/portal` 目录

Portal 接口通过当前登录账号反查员工主档，只返回本人数据；未绑定员工档案时，页面展示开通引导。

![员工端](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%84%E7%BB%87/%E4%B8%AA%E4%BA%BA%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-001-_1-3-hrm-后端"></a>

#### 1.3 HRM 后端

支持 Spring Boot 单体、Spring Cloud 微服务架构

- 单体仓库： [https://github.com/YunaiV/ruoyi-vue-pro](https://github.com/YunaiV/ruoyi-vue-pro) 的 `my-music-module-hrm` 模块
- 微服务仓库： [https://github.com/YunaiV/my-music-cloud](https://github.com/YunaiV/my-music-cloud) 的 `my-music-module-hrm` 服务

<a id="article-001-_1-4-hrm-移动端"></a>

#### 1.4 HRM 移动端

HRM 提供 uni-app 移动端，管理端与员工端都可以在手机上处理，详见 [《移动端 HRM》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-012)。

- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-uniapp](https://github.com/my-musiccode/my-music-ui-admin-uniapp) 的 `pages-hrm` 目录

![移动端](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-001-_2-hrm-启动"></a>

### 2. HRM 启动

参见 [《HRM 手册 —— 功能开启》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-002) 文档，一般 3 分钟就可以启动完成。

<a id="article-001-_3-hrm-交流"></a>

### 3. HRM 交流

专属交流社区，欢迎扫码加入。

![交流群](https://cloud.iocoder.cn/img/ad/zsxq_hrm.png)

<a id="article-001-_4-功能描述"></a>

### 4. 功能描述

主要分为 6 个业务域：组织与员工、招聘管理、考勤管理、社保管理、薪资管理、绩效管理，另外提供一套面向员工的自助端。

业务以员工主档为中心：候选人办理入职后生成员工，员工再进入考勤、社保、薪资和绩效流程；员工端复用同一份员工档案，只开放本人数据和本人可办理的操作。

![HRM 功能列表](https://cloud.iocoder.cn/img/common/hrm-feature.png)

<a id="article-001-_5-表结构"></a>

### 5. 表结构

HRM 共 **50** 张表，表名统一以 `hrm_` 为前缀。部门复用 `system_dept`、后台账号复用 `system_users`，它们不计入这 50 张表。

![HRM 全表关系](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%A6%82%E8%A7%88/%E6%A8%A1%E5%9D%97%E5%85%B3%E7%B3%BB.svg)

| 模块 | 子前缀 | 表数量 | 核心职责 |
| --- | --- | --- | --- |
| 共享配置 | `hrm_config` | 1 | 员工字段设置、招聘淘汰原因等业务配置 |
| 员工管理 | `hrm_employee*` | 12 | 员工主档、经历、合同、异动、离职、附件和备忘 |
| 招聘管理 | `hrm_recruit_*` | 5 | 职位、职位类型、候选人、面试和招聘渠道 |
| 考勤管理 | `hrm_attendance_*` | 4 | 考勤组、节假日、打卡和请假 |
| 社保管理 | `hrm_insurance_*` | 5 | 方案、方案项目、员工资料、月度主表和员工明细 |
| 薪资管理 | `hrm_salary_*` | 13 | 计薪配置、薪资组、工资项、定调薪、月工资和工资条 |
| 绩效管理 | `hrm_performance_*` | 10 | 模板、计划、考核实例、阶段、维度、指标、评分和申诉 |

<a id="article-001-_5-1-组织管理"></a>

#### 5.1 组织管理

HR、团队和个人工作台提供统计、日历与个人备忘，其中只有个人备忘落到 `hrm_employee_personal_note` 表；组织架构直接复用 System 部门，不新建 HRM 表。

- [《【组织】工作台、组织架构》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-003)

<a id="article-001-_5-2-员工管理"></a>

#### 5.2 员工管理

员工主档是 HRM 的核心，覆盖档案建立、资料维护、入职、转正、异动、离职及再次入职，并按教育、工作、合同、附件等维度扩展子档案。员工字段设置与招聘淘汰原因共用 `hrm_config` 配置表。

- [《【员工】员工管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-004)

<a id="article-001-_5-3-招聘管理"></a>

#### 5.3 招聘管理

围绕「**招聘职位 → 候选人 → 面试 → Offer → 转员工**」形成招聘闭环，并通过招聘渠道与淘汰原因统一基础配置。

- [《【招聘】招聘管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-005)

<a id="article-001-_5-4-考勤管理"></a>

#### 5.4 考勤管理

考勤组定义班次、地点、WiFi、特殊日期和扣款规则；打卡记录形成日、月统计，请假由员工端发起并复用 BPM 审批。日月统计为**实时计算**，不落归档快照。

- [《【考勤】考勤管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-006)

<a id="article-001-_5-5-社保管理"></a>

#### 5.5 社保管理

采用「**当前配置 + 月度快照**」设计：参保方案定义企业与个人缴费项目，员工参保档案提供核算基础，月度社保表按月归档并保留历史。

- [《【社保】社保管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-007)

<a id="article-001-_5-6-薪资管理"></a>

#### 5.6 薪资管理

按「**计薪设置 → 薪资档案 → 月度工资 → 工资条**」四段组织：计薪周期、计税规则、薪资组和工资项组成基础配置；员工定调薪后进入月度工资核算，核算结果通过工资条发放给员工。

- [《【薪资】计薪设置、薪资档案》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008)
- [《【薪资】月度工资、工资条》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009)

<a id="article-001-_5-7-绩效管理"></a>

#### 5.7 绩效管理

指标模板和结果模板用于配置绩效计划；计划启动后，参评员工依次完成制定指标、确认目标、评分、结果审核、结果确认和申诉，最终沉淀为绩效档案。

- [《【绩效】绩效模板、绩效计划》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-010)
- [《【绩效】绩效考核、绩效档案》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-011)

<a id="article-001-_5-8-员工自助"></a>

#### 5.8 员工自助

员工端提供个人工作台、本人档案、考勤与请假、社保、工资条、绩效任务和绩效档案。

管理端负责规则配置与全员管理，员工端负责查看本人数据和完成本人流程节点，因此不单独成篇，各业务手册的「员工端」小节即对应功能。

[下一篇：功能开启](#article-002) · [返回目录](#目录)

---

<a id="article-002"></a>

## 2. 功能开启

原文：[功能开启](https://cloud.iocoder.cn/hrm/build/)

进度说明：

- 管理后台，请使用 [https://gitee.com/my-musiccode/my-music-ui-admin-vue3](https://gitee.com/my-musiccode/my-music-ui-admin-vue3) 仓库的 `master` 分支
- 后端项目，请使用 [https://gitee.com/zhijiantianya/my-music-cloud](https://gitee.com/zhijiantianya/my-music-cloud) 仓库的 `master`（JDK8）、`master-jdk17`（JDK17/21）或 `master-jdk25`（JDK25）分支

HRM 系统，后端由 `my-music-module-hrm` 模块实现，前端由 `my-music-ui-admin-vue3` 的 `hrm` 目录实现。

只需要启动 `my-music-module-hrm` 服务，就可以使用 HRM 的功能。步骤如下：

- 第一步，导入 HRM 系统的 SQL 数据库脚本
- 第二步，启动服务，确认功能是否生效

补充说明：

由于 HRM 请假使用到 BPM 的审批功能，所以你需要先看 [《工作流》](04-%E5%B7%A5%E4%BD%9C%E6%B5%81%E6%89%8B%E5%86%8C.md#article-002) 文档，开启 `my-music-module-bpm` 工作流服务！

<a id="article-002-_1-1-第一步-导入-sql"></a>

### 1.1 第一步，导入 SQL

点击 [`hrm.sql.zip`](https://t.zsxq.com/GgCN6) 下载附件，解压出 SQL 文件，然后导入到数据库中。如下图所示：

友情提示：↑↑↑ hrm.sql 是可以点击下载的！ ↑↑↑

重要说明：该 SQL 仅芋道星球成员可使用和商用，否则视为侵权（索赔 100 万，永久追溯）【下载即视为同意】。

![导入数据库](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%8A%9F%E8%83%BD%E5%BC%80%E5%90%AF/%E7%AC%AC%E4%BA%8C%E6%AD%A5-01.png)

以 `hrm_` 作为前缀的表，就是 HRM 模块的表，一共 **50** 张，按业务模块分为：

| 子前缀 | 模块 | 表数量 |
| --- | --- | --- |
| `hrm_config` | 共享配置 | 1 |
| `hrm_employee*` | 员工管理 | 12 |
| `hrm_recruit_*` | 招聘管理 | 5 |
| `hrm_attendance_*` | 考勤管理 | 4 |
| `hrm_insurance_*` | 社保管理 | 5 |
| `hrm_salary_*` | 薪资管理 | 13 |
| `hrm_performance_*` | 绩效管理 | 10 |

<a id="article-002-_1-2-第二步-启动服务"></a>

### 1.2 第二步，启动服务

① 运行该服务的 `HrmServerApplication` 启动类，看到 `"Started HrmServerApplication in 5.963 seconds (JVM running for 6.253)"` 说明开启成功。

② 然后，访问前端的 HRM 菜单，确认功能是否生效。如下图所示：

![确认功能是否生效](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%84%E7%BB%87/HR%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

至此，我们就成功开启了 HRM 的功能 🙂

<a id="article-002-_2-全局说明"></a>

### 2. 全局说明

① HRM 的**基础数据来自 System 模块**：部门复用 `system_dept`，后台账号复用 `system_users`。建议先完成组织与员工档案，再配置考勤、社保、薪资和绩效，避免月度计算缺少员工基础资料。

② HRM 区分**管理端**与**员工端**两套菜单，但共用同一个后台账号体系。SQL 导入后，需要为 HR、主管和员工角色分别分配菜单；员工端还要先在员工档案中把 `hrm_employee.user_id` 绑定到 `system_users.id`。未绑定员工档案的账号只会看到开通引导，详见 [《【组织】工作台、组织架构》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-003)。

③ **请假审批复用 BPM**：员工请假的流程定义 Key 固定为 `hrm_attendance_leave`，审批完成后由 HrmAttendanceLeaveStatusListener 回写请假状态，详见 [《【考勤】考勤管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-006)。

④ **预约生效依赖定时任务**：需要在 XXL-Job 中配置 HrmEmployeeChangeJob、HrmSalaryChangeJob 和 HrmPerformanceAppealTimeoutJob，分别处理到期的人事异动与离职、到期的调薪，以及超时的绩效申诉节点。未配置时，预约生效的记录会一直停留在待生效状态。

[上一篇：HRM 演示](#article-001) · [下一篇：【组织】工作台、组织架构](#article-003) · [返回目录](#目录)

---

<a id="article-003"></a>

## 3. 【组织】工作台、组织架构

原文：[【组织】工作台、组织架构](https://cloud.iocoder.cn/hrm/organization/)

工作台与组织架构模块，由 `my-music-module-hrm` 后端模块的 `home`、`employee`、`portal.home` 包实现，前端实现在 `@/views/hrm/home`、`@/views/hrm/dept` 和 `@/views/hrm/portal/home` 目录。

它是 HRM 的**入口页面**，把分散在各业务域的数据聚合成三类工作台，并复用 System 部门树呈现组织关系：

- **HR 工作台**：面向 HR，汇总员工、招聘、薪资、待办和日历事项。
- **团队工作台**：面向主管，按员工直属汇报线统计直属下属。
- **个人工作台**：员工端首页，只展示当前登录员工的数据。
- **组织架构**：复用 System 部门树，叠加员工人数和部门员工列表。

工作台是实时查询与聚合能力，**不建立统计快照表**，因此本文只涉及一张个人备忘表。表关系如下图所示：

![工作台与组织架构表关系](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%84%E7%BB%87/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-003-_1-工作台"></a>

### 1. 工作台

三类工作台，由 HrmHomeController 提供管理端接口（`/hrm/home`），由 HrmPortalHomeController 提供员工端接口（`/hrm/portal/home`）。它们共用 `HrmHomeCalendar.vue` 日历组件，登录员工可以在日历中维护个人备忘。

<a id="article-003-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `hrm_employee_personal_note` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '备忘编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `content` varchar(1024) NOT NULL COMMENT '备忘内容',
  `reminder_time` datetime NOT NULL COMMENT '提醒时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工个人备忘';
```

① `employee_id` 逻辑关联 `hrm_employee` 表的 `id` 字段。后端通过当前登录账号反查员工编号，**不允许请求方指定其他员工**。

② 工作台日历把个人备忘与员工生日、入职、转正、离职和候选人面试合并返回（日历事项类型见 `HrmHomeCalendarItemTypeEnum`）；备忘本身仍由 HrmEmployeePersonalNoteController 独立维护（`/hrm/employee/personal-note`）。

<a id="article-003-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [HRM 人力资源 -> HR 工作台]、[HRM 人力资源 -> 团队工作台] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/home` 目录。

<a id="article-003-hr-工作台"></a>

##### HR 工作台

页面为 `@/views/hrm/home/hr/index.vue`，由 `HrmHomeEmployeeSurvey.vue`、`HrmHomeRecruitSurvey.vue`、`HrmHomeSalarySurvey.vue`、`HrmHomeTodoSurvey.vue` 和 `HrmHomeCalendar.vue` 五个卡片组合而成：

- **员工概览**：展示当前在职、本月入职、待入职、离职、待离职、转正和调岗人数，统计口径见 `HrmEmployeeSurveyTypeEnum`。
- **招聘概览**：展示招聘中职位和候选人进度。
- **薪资概览**：读取上一自然月**已经归档**的工资表，未归档月份不参与统计。
- **待办概览**：展示待离职、合同到期、待转正、待入职、员工生日和待核算薪资六类待办；前五类员工待办类型见 `HrmEmployeeTodoTypeEnum`，待核算薪资单独读取月度工资待办统计。

工作台数据均为**实时聚合**，不写入统计快照表。

![管理后台 - HR 工作台](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%84%E7%BB%87/HR%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-003-团队工作台"></a>

##### 团队工作台

页面为 `@/views/hrm/home/team/index.vue`，展示的是「我的团队」，而不是整个部门。

后端先用当前登录 `userId` 定位员工，再查询 `leader_employee_id = 当前员工 id` 的直属下属，**不会递归包含下属的下属**。因此主管账号既要绑定员工档案，也要获得团队工作台的菜单权限。

![管理后台 - 团队工作台](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%84%E7%BB%87/%E5%9B%A2%E9%98%9F%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-003-个人工作台"></a>

##### 个人工作台

第三类工作台是个人工作台，它属于员工端菜单，只展示当前登录员工本人的数据，详见 [§3 个人工作台](12-HRM%20%E6%89%8B%E5%86%8C.md#article-003-_3-个人工作台)。

<a id="article-003-新增与删除个人备忘"></a>

##### 新增与删除个人备忘

HR 工作台、团队工作台和个人工作台共用 `HrmHomeCalendar.vue`。选中日期后点击【添加备忘录】，由 `PersonalNoteForm.vue` 创建备忘；点击备忘右侧的【删除】即可移除。

个人备忘只归属于当前登录账号绑定的员工。当前页面**没有「编辑备忘」操作**，需要调整内容时，应删除旧记录后重新新增。

![管理后台 - 新增备忘录](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%84%E7%BB%87/%E6%96%B0%E5%A2%9E%E5%A4%87%E5%BF%98%E5%BD%95.png)

<a id="article-003-_2-组织架构"></a>

### 2. 组织架构

组织架构**直接复用 System 模块的 `system_dept` 部门表**，HRM 不新建部门表。员工通过 `dept_id` 归属部门，通过 `leader_employee_id` 建立直属汇报线。

<a id="article-003-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `system_dept` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '部门编号',
  `name` varchar(30) NOT NULL DEFAULT '' COMMENT '部门名称',

  `parent_id` bigint NOT NULL DEFAULT '0' COMMENT '父部门编号',
  `sort` int NOT NULL DEFAULT '0' COMMENT '显示顺序',

  `leader_user_id` bigint DEFAULT NULL COMMENT '部门负责人后台用户编号',
  `phone` varchar(11) DEFAULT NULL COMMENT '联系电话',
  `email` varchar(50) DEFAULT NULL COMMENT '邮箱',

  `status` tinyint NOT NULL COMMENT '部门状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='部门表';
```

① `parent_id` 关联本表的 `id` 字段，值为 `0` 表示根部门，构成无限层级部门树。

② `leader_user_id` 关联 `system_users` 表的 `id` 字段，表示**部门负责人账号**；员工的直属上级则由 `hrm_employee.leader_employee_id` 关联**员工主档**。两者是不同维度的关系，不能混用：绩效流程中的「部门负责人」按前者解析，「上级」按后者解析。

③ `hrm_employee.dept_id` 逻辑关联本表的 `id` 字段。组织架构按该字段统计各部门的在职、全职和非全职人数，完整员工表见 [《【员工】员工管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-004)。

<a id="article-003-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [HRM 人力资源 -> 组织管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/dept` 目录。

<a id="article-003-列表"></a>

##### 列表

`@/views/hrm/dept/index.vue` 使用整页**树形表格**展示部门，每个节点显示直属人数与包含下级人数：部门数据来自 System 的 DeptController，人数由 HrmEmployeeController 按 `dept_id` 汇总。父节点括号内的人数包含全部子部门。

![管理后台 - 组织架构](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%84%E7%BB%87/%E7%BB%84%E7%BB%87%E6%9E%B6%E6%9E%84.png)

<a id="article-003-部门详情"></a>

##### 部门详情

点击部门名称进入 `@/views/hrm/dept/detail/index.vue`，包含「详细资料」和「员工列表」两个页签。员工页签只展示**该部门的直属员工**，不包含子部门员工。

![管理后台 - 部门详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%84%E7%BB%87/%E9%83%A8%E9%97%A8%E8%AF%A6%E6%83%85.png)

<a id="article-003-新增、修改与删除部门"></a>

##### 新增、修改与删除部门

HRM 组织架构是**只读消费页面**，不重复实现部门 CRUD。点击部门维护入口时，仍跳转 [系统管理 -> 组织管理 -> 部门管理]，由 System 模块完成新增、修改、启停和删除；HRM 只保存员工的 `dept_id` 关联。

<a id="article-003-_3-个人工作台"></a>

### 3. 个人工作台

个人工作台位于同一个 Vue3 管理后台，由 HrmPortalEmployeeController、HrmPortalHomeController 和 HrmPortalSalarySlipController 提供本人数据接口。

<a id="article-003-_3-1-员工端"></a>

#### 3.1 员工端

对应 [HRM 人力资源 -> HRM 员工端 -> 个人工作台] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/portal/home` 目录。

<a id="article-003-查看个人工作台"></a>

##### 查看个人工作台

进入页面时，先检查当前账号是否已绑定员工档案：绑定后，展示本人任职摘要、未读工资条和个人日历；未绑定时展示开通引导（`@/views/hrm/portal/opening-guide`）。

![员工端 - 个人工作台](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%84%E7%BB%87/%E4%B8%AA%E4%BA%BA%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

管理端与员工端的关系

员工端不是另一套账号、前端或数据库。Portal 接口**不接收任意 `employeeId`**，而是通过当前登录账号反查本人档案，因此拥有 HR 管理菜单也不会自动获得他人数据。

管理员在员工管理中绑定后台账号并分配员工端菜单后，该账号即可使用个人工作台。工作台除个人备忘的新增、删除外，其余信息均为只读。

![管理后台 - 员工绑定后台账号](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E7%BB%91%E5%AE%9A%E8%B4%A6%E5%8F%B7.png)

[上一篇：功能开启](#article-002) · [下一篇：【员工】员工管理](#article-004) · [返回目录](#目录)

---

<a id="article-004"></a>

## 4. 【员工】员工管理

原文：[【员工】员工管理](https://cloud.iocoder.cn/hrm/employee/)

员工管理模块，由 `my-music-module-hrm` 后端模块的 `employee` 包实现，前端实现在 `@/views/hrm/employee` 目录，员工自助页面实现在 `@/views/hrm/portal/employee` 目录。

员工主档 `hrm_employee` 是**整个 HRM 的业务主键**：招聘的候选人转员工后落在这里，考勤、社保、薪资、绩效也都通过 `employee_id` 关联到这里。员工档案通过**可空**的 `user_id` 关联后台账号，因此待入职、已离职或暂未开通账号的员工也可以正常保留档案。

- **员工档案**：主档 + 8 张子档案表，覆盖经历、证书、联系人、合同、材料附件和工资卡。
- **入转调离**：转正、调岗、晋升、降级、转全职、离职、再入职，统一沉淀为异动记录。
- **员工字段设置**：配置新建表单与档案页展示哪些字段、员工能改哪些字段。

本文涉及表如下图所示：

![员工管理表关系](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-004-_1-员工档案"></a>

### 1. 员工档案

员工档案，由 HrmEmployeeController 提供接口（`/hrm/employee`）；个人经历、联系人、合同、材料附件等子档案，分别由 `employee` 包下的子 Controller 提供接口。

<a id="article-004-_1-1-主表表结构"></a>

#### 1.1 主表表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `hrm_employee` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '员工编号',

  `name` varchar(255) NOT NULL COMMENT '员工姓名',
  `job_number` varchar(64) DEFAULT NULL COMMENT '工号',
  `user_id` bigint DEFAULT NULL COMMENT '后台用户编号',

  `mobile` varchar(255) DEFAULT NULL COMMENT '手机号',
  `email` varchar(255) DEFAULT NULL COMMENT '邮箱',
  `country` varchar(64) DEFAULT NULL COMMENT '国家或地区',
  `nation` varchar(64) DEFAULT NULL COMMENT '民族',
  `id_type` tinyint DEFAULT NULL COMMENT '证件类型',
  `id_number` varchar(255) DEFAULT NULL COMMENT '证件号码',
  `sex` tinyint DEFAULT NULL COMMENT '性别',
  `native_place` varchar(128) DEFAULT NULL COMMENT '籍贯',
  `birthday` datetime DEFAULT NULL COMMENT '出生时间',
  `age` int DEFAULT NULL COMMENT '年龄快照',
  `address` varchar(255) DEFAULT NULL COMMENT '户籍地址',
  `highest_education` tinyint DEFAULT NULL COMMENT '最高学历',

  `dept_id` bigint DEFAULT NULL COMMENT '部门编号',
  `leader_employee_id` bigint DEFAULT NULL COMMENT '直属上级员工编号',

  `entry_status` tinyint DEFAULT NULL COMMENT '入职状态',
  `status` tinyint DEFAULT NULL COMMENT '员工状态',
  `type` tinyint DEFAULT NULL COMMENT '聘用形式',

  `entry_time` datetime DEFAULT NULL COMMENT '入职时间',
  `probation` int DEFAULT NULL COMMENT '试用期（月）',
  `regular_time` datetime DEFAULT NULL COMMENT '转正时间',
  `leave_time` datetime DEFAULT NULL COMMENT '离职时间',

  `post_name` varchar(255) DEFAULT NULL COMMENT '职位名称',
  `post_level` varchar(255) DEFAULT NULL COMMENT '岗位职级',
  `work_city` varchar(64) DEFAULT NULL COMMENT '工作城市',
  `work_address` varchar(255) DEFAULT NULL COMMENT '工作地点',
  `work_detail_address` varchar(255) DEFAULT NULL COMMENT '工作详细地址',

  `channel_id` bigint DEFAULT NULL COMMENT '招聘渠道编号',
  `candidate_id` bigint DEFAULT NULL COMMENT '招聘候选人编号',

  `company_age_start_time` datetime DEFAULT NULL COMMENT '司龄起算时间',
  `company_age` int DEFAULT NULL COMMENT '司龄快照（年）',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工主档';
```

① `user_id` 逻辑关联 `system_users` 表的 `id` 字段，**允许为空**。同一后台账号只能绑定一份员工档案；绑定后，员工才能进入 HRM 员工端并接收站内通知。

② `dept_id` 关联 `system_dept` 表，`leader_employee_id` 自关联 `hrm_employee` 表。员工职位直接保存在 `post_name` 字段，它与招聘职位（`hrm_recruit_post`）、System 岗位是不同的业务对象。

③ 枚举 `entry_status` 入职状态（`HrmEmployeeEntryStatusEnum`，字典 `hrm_employee_entry_status`：1 = 在职，2 = 待入职，3 = 待离职，4 = 离职），表达员工所处的**在职生命周期**。详见 [§2.2 状态流转](12-HRM%20%E6%89%8B%E5%86%8C.md#article-004-_2-2-状态流转)。

④ 枚举 `type` 聘用形式（`HrmEmployeeTypeEnum`，字典 `hrm_employee_type`）和 `status` 员工状态（`HrmEmployeeStatusEnum`，字典 `hrm_employee_status`）是**大类与明细**的关系，`status` 已经隐含了所属 `type`：

| `type` | 说明 | 对应的 `status` |
| --- | --- | --- |
| 1 | 正式 | 1 正式、2 试用 |
| 2 | 非正式 | 3 实习、4 兼职、5 劳务、6 顾问、7 返聘、8 外包 |

其中只有实习、兼职可以「转为全职」（`CONVERTIBLE_TO_FULL_TIME_STATUSES`）；社保、薪资等模块要求员工为正式或试用状态。

⑤ `candidate_id` 和 `channel_id` 记录招聘来源，分别关联 `hrm_recruit_candidate`、`hrm_recruit_channel` 表。候选人转员工后，可由员工档案继续追溯应聘职位和招聘渠道，详见 [《【招聘】招聘管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-005)。

⑥ `age` 年龄、`company_age` 司龄是**业务快照**：实际展示时按 `birthday`、`company_age_start_time` 的自然日期计算，快照字段用于列表筛选与统计。

---

该表包含 8 个子表，均通过 `employee_id` 关联主表，在员工详情页以页签形式维护：

| 表 | 关系 | 主要内容 |
| --- | --- | --- |
| `hrm_employee_education_experience` | 1:N | 学历、院校、专业、入学与毕业时间、教学方式 |
| `hrm_employee_work_experience` | 1:N | 工作单位、职位、起止时间、离职原因、证明人 |
| `hrm_employee_training_experience` | 1:N | 培训课程、机构、时长、成绩和证书 |
| `hrm_employee_certificate` | 1:N | 证书名称、级别、编号、有效期和发证机构 |
| `hrm_employee_contact` | 1:N | 联系人、关系、电话、单位、职务和地址 |
| `hrm_employee_contract` | 1:N | 合同编号、类型、期限、签约公司、提醒和附件 |
| `hrm_employee_file` | 1:N | 身份证、学历、简历、体检、合同和离职材料 |
| `hrm_employee_salary_card` | 1:0..1 | 卡号、开户地区、银行和支行 |

这些表保存**员工资料本身**；工资、社保的业务数据分别在薪资和社保模块维护。

<a id="article-004-_1-2-子表结构"></a>

#### 1.2 子表结构

hrm_employee_education_experience 表结构

```sql
CREATE TABLE `hrm_employee_education_experience` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '教育经历编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `education` tinyint DEFAULT NULL COMMENT '学历',
  `graduate_school` varchar(255) DEFAULT NULL COMMENT '毕业院校',
  `major` varchar(255) DEFAULT NULL COMMENT '专业',
  `admission_time` datetime DEFAULT NULL COMMENT '入学时间',
  `graduation_time` datetime DEFAULT NULL COMMENT '毕业时间',
  `teaching_methods` tinyint DEFAULT NULL COMMENT '教学方式',
  `first_degree` bit DEFAULT NULL COMMENT '是否第一学历',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工教育经历';
```

① `employee_id` 关联 `hrm_employee` 表的 `id` 字段，同一员工可以维护多条教育经历，详情页按 `sort` 排序。

② `education` 学历（`HrmEmployeeEducationEnum`，字典 `hrm_employee_education`）、`teaching_methods` 教学方式（`HrmEmployeeTeachingMethodEnum`）。

③ `first_degree` 标记第一学历，**不代表最高学历**，员工主档的 `highest_education` 仍单独维护。

hrm_employee_work_experience 表结构

```sql
CREATE TABLE `hrm_employee_work_experience` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '工作经历编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `work_unit` varchar(255) DEFAULT NULL COMMENT '工作单位',
  `post_name` varchar(255) DEFAULT NULL COMMENT '职位名称',
  `start_time` datetime DEFAULT NULL COMMENT '开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '结束时间',
  `reason` varchar(1024) DEFAULT NULL COMMENT '离职原因',
  `witness_name` varchar(255) DEFAULT NULL COMMENT '证明人姓名',
  `witness_phone` varchar(32) DEFAULT NULL COMMENT '证明人电话',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工工作经历';
```

`employee_id` 关联员工主档。工作单位、岗位、任职区间和离职原因都属于**入职前的档案资料**，不会反向修改员工当前的部门或职位。

hrm_employee_training_experience 表结构

```sql
CREATE TABLE `hrm_employee_training_experience` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '培训经历编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `course` varchar(128) DEFAULT NULL COMMENT '培训课程',
  `organization_name` varchar(128) DEFAULT NULL COMMENT '培训机构',
  `start_time` datetime DEFAULT NULL COMMENT '开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '结束时间',
  `duration` varchar(64) DEFAULT NULL COMMENT '培训时长',
  `result` varchar(64) DEFAULT NULL COMMENT '培训结果',
  `certificate_name` varchar(128) DEFAULT NULL COMMENT '取得证书',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工培训经历';
```

课程、机构、培训时长、结果和取得证书都是**文字快照**，不关联绩效，也不会自动生成 `hrm_employee_certificate` 证书记录。

hrm_employee_certificate 表结构

```sql
CREATE TABLE `hrm_employee_certificate` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '证书编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `name` varchar(255) DEFAULT NULL COMMENT '证书名称',
  `level` varchar(255) DEFAULT NULL COMMENT '证书级别',
  `no` varchar(255) DEFAULT NULL COMMENT '证书编号',
  `start_time` datetime DEFAULT NULL COMMENT '有效期开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '有效期结束时间',
  `issuing_authority` varchar(255) DEFAULT NULL COMMENT '发证机构',
  `issuing_time` datetime DEFAULT NULL COMMENT '发证时间',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工证书';
```

证书业务编号保存在 `no` 字段，数据库**不建立唯一约束**，HR 可按实际情况维护多条同名或同编号记录。

hrm_employee_contact 表结构

```sql
CREATE TABLE `hrm_employee_contact` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '联系人编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `name` varchar(64) DEFAULT NULL COMMENT '联系人姓名',
  `relation` varchar(64) DEFAULT NULL COMMENT '与员工关系',
  `phone` varchar(40) DEFAULT NULL COMMENT '联系电话',
  `work_unit` varchar(128) DEFAULT NULL COMMENT '工作单位',
  `post_name` varchar(128) DEFAULT NULL COMMENT '职位名称',
  `address` varchar(255) DEFAULT NULL COMMENT '联系地址',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工联系人';
```

用于保存家属、紧急联系人等档案资料。联系人**不会创建后台账号**，也不会参与员工的直属汇报关系。

hrm_employee_contract 表结构

```sql
CREATE TABLE `hrm_employee_contract` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '合同编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `no` varchar(128) DEFAULT NULL COMMENT '合同业务编号',
  `type` tinyint DEFAULT NULL COMMENT '合同类型',
  `status` tinyint DEFAULT NULL COMMENT '合同状态',
  `start_time` datetime DEFAULT NULL COMMENT '合同开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '合同结束时间',
  `term` int DEFAULT NULL COMMENT '合同期限（月）',
  `sign_company` varchar(255) DEFAULT NULL COMMENT '签约公司',
  `sign_time` datetime DEFAULT NULL COMMENT '签订时间',
  `expire_remind` bit DEFAULT NULL COMMENT '是否到期提醒',
  `file_urls` varchar(2048) DEFAULT NULL COMMENT '合同附件地址数组',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工合同';
```

① 枚举 `type` 合同类型（`HrmEmployeeContractTypeEnum`）：1 固定期限劳动合同、2 无固定期限劳动合同、3 以完成一定工作任务为期限的劳动合同、4 实习协议、5 劳务合同、6 返聘协议、7 劳务派遣合同、8 借调合同、9 其他。

② 枚举 `status` 合同状态（`HrmEmployeeContractStatusEnum`）：0 未执行、1 执行中、2 已到期。合同期限和状态**不会自动替代**员工主档的入转调离状态。

③ `expire_remind` 表示是否参与到期提醒，命中后展示在 HR 工作台的「合同到期」待办中。

④ `file_urls` 只保存平台文件地址，文件上传复用 Infra 文件能力。

hrm_employee_file 表结构

```sql
CREATE TABLE `hrm_employee_file` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '材料编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `type` tinyint NOT NULL COMMENT '材料类型',
  `url` varchar(512) NOT NULL COMMENT '文件地址',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工材料附件';
```

枚举 `type` 材料类型（`HrmEmployeeFileTypeEnum`）按 3 组划分：`11~19` 基本资料（身份证、学历证明、证件照、工资银行卡、社保卡等）、`21~27` 档案资料（劳动合同、入职简历、登记表、体检单、转正申请表等）、`31~33` 离职资料（离职审批、离职证明等）。

详情页按员工**整组读取和保存**材料列表，不建立独立的文件内容表。

hrm_employee_salary_card 表结构

```sql
CREATE TABLE `hrm_employee_salary_card` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '工资卡编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `bank_card_number` varchar(64) DEFAULT NULL COMMENT '银行卡号',
  `bank_area_id` int DEFAULT NULL COMMENT '开户地区编号',
  `bank_name` varchar(64) DEFAULT NULL COMMENT '银行名称',
  `bank_branch_name` varchar(128) DEFAULT NULL COMMENT '开户支行',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工工资卡';
```

工资卡与员工是 1:0..1，通过 `employee_id` 查询并**覆盖保存**当前记录；`bank_area_id` 使用平台地区编号。删除工资卡只删除收款资料，不删除员工薪资档案和历史工资。

<a id="article-004-_1-3-管理后台"></a>

#### 1.3 管理后台

对应 [HRM 人力资源 -> 员工管理 -> 员工档案] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/employee` 目录。

<a id="article-004-列表"></a>

##### 列表

支持按姓名、手机号、工号、部门、岗位、入职时间、转正时间、招聘渠道和聘用形式筛选。列表顶部按正式、试用、实习、兼职、劳务、顾问、返聘、外包、在职、全职、待入职、待离职、已离职展示页签及数量（页签口径见 `HrmEmployeeStatusTabEnum`）。

点击员工姓名进入详情，行内【编辑】打开主档表单，【更多】按员工当前状态展示可执行的人事动作。

![管理后台 - 员工列表](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E5%88%97%E8%A1%A8.png)

<a id="article-004-新增"></a>

##### 新增

通过弹窗 `EmployeeForm.vue` 完成。新增时可选择「在职」或「待入职」，表单根据**员工字段设置**加载对应字段（详见 [§3 员工字段设置](12-HRM%20%E6%89%8B%E5%86%8C.md#article-004-_3-员工字段设置)）。后端会校验后台账号、部门、直属上级、招聘渠道和候选人等关联是否存在。

![管理后台 - 新增员工](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E6%96%B0%E5%A2%9E.png)

另外可点击【从后台用户创建】，由 `EmployeeCreateFromUserForm.vue` 先排除已绑定的账号，再批量建档。系统会复制用户昵称、邮箱和性别，HR 仍需补充部门、岗位、聘用形式和入职信息。

![管理后台 - 从后台用户创建](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E4%BB%8E%E5%90%8E%E5%8F%B0%E7%94%A8%E6%88%B7%E5%88%9B%E5%BB%BA.png)

<a id="article-004-修改"></a>

##### 修改

列表或详情页点击【编辑】，继续使用 `EmployeeForm.vue`。

> **⚠️ 注意**：修改姓名、联系方式、部门、直属上级和任职资料**不会自动创建异动记录**。需要保留人事动作历史时，应使用下文「入职、转正、异动与离职」中的专用操作。

<a id="article-004-导入与导出"></a>

##### 导入与导出

点击【导入】，由 `EmployeeImportForm.vue` 下载模板并上传 Excel。导入按工号判重，支持「跳过重复」「覆盖重复」「重复即失败」三种策略（`HrmEmployeeImportDuplicateStrategyEnum`），结果分别返回新增、覆盖、跳过和失败的工号。

点击【导出】，按当前查询条件导出员工档案，**不受当前分页限制**。

<a id="article-004-员工详情"></a>

##### 员工详情

点击员工姓名进入 `@/views/hrm/employee/detail/index.vue`。页面顶部由 `EmployeePostInfo.vue`、`EmployeeBasicInfo.vue` 展示任职和基本信息，下方以页签维护各类子档案：

![管理后台 - 员工详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%AF%A6%E6%83%85.png)

★ **教育 / 工作 / 培训经历、证书、联系人**（员工详情「基本信息」Tab）：由对应子表存储，均支持新增、修改、删除，分别由 HrmEmployeeEducationExperienceController、HrmEmployeeWorkExperienceController、HrmEmployeeTrainingExperienceController、HrmEmployeeCertificateController、HrmEmployeeContactController 提供接口。

![管理后台 - 员工详情 - 教育经历](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%AF%A6%E6%83%85-%E6%95%99%E8%82%B2%E7%BB%8F%E5%8E%86.png)

★ **员工合同**（员工详情「员工合同」Tab）：由 `hrm_employee_contract` 表存储，支持新增、修改、删除，由 HrmEmployeeContractController 提供接口。

![管理后台 - 员工详情 - 合同](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%AF%A6%E6%83%85-%E5%90%88%E5%90%8C.png)

★ **材料附件**（员工详情 Tab）：由 `EmployeeMaterialFiles.vue` 展示，HrmEmployeeFileController 提供**整组保存**接口，不逐条增删。

![管理后台 - 员工详情 - 材料附件](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%AF%A6%E6%83%85-%E6%9D%90%E6%96%99%E9%99%84%E4%BB%B6.png)

★ **工资卡**（员工详情 Tab）：由 `EmployeeSalaryCardInfo.vue`、`EmployeeSalaryCardForm.vue` 维护，HrmEmployeeSalaryCardController 提供保存与删除接口。

![管理后台 - 员工详情 - 工资卡](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%AF%A6%E6%83%85-%E5%B7%A5%E8%B5%84%E5%8D%A1.png)

★ **工资社保**（员工详情 Tab）：展示员工当前薪资档案与参保资料，详见 [《【薪资】计薪设置、薪资档案》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008) 和 [《【社保】社保管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-007)。

![管理后台 - 员工详情 - 工资社保](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%AF%A6%E6%83%85-%E5%B7%A5%E8%B5%84%E7%A4%BE%E4%BF%9D.png)

★ **异动记录**（员工详情 Tab）：由 `EmployeeChangeRecordList.vue` **只读**展示 `hrm_employee_change_record`，不能从详情页直接改写历史动作。

![管理后台 - 员工详情 - 异动记录](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%AF%A6%E6%83%85-%E5%BC%82%E5%8A%A8%E8%AE%B0%E5%BD%95.png)

<a id="article-004-批量操作"></a>

##### 批量操作

勾选员工后，【批量操作】支持设置参保方案、发送档案填写通知，以及批量删除。其中设置参保方案只允许**正式或试用且未离职**的员工。

<a id="article-004-删除"></a>

##### 删除

单条删除与批量删除均为**逻辑删除**，只删除员工主档，不删除其后台账号，也**不会级联清理**已产生的招聘、考勤、薪资、社保和绩效历史。因此执行前应先确认历史数据仍可正确展示，批量删除弹窗也会明确提示「后台账号及历史业务记录将保留」。

<a id="article-004-_2-入职、转正、异动与离职"></a>

### 2. 入职、转正、异动与离职

入转调离动作由 HrmEmployeeController 提供接口。每次转正、调岗、晋升、降级、转全职和再入职都会写入 `hrm_employee_change_record` 异动记录；离职计划则保存在 `hrm_employee_quit_info`。

<a id="article-004-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `hrm_employee_change_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '异动记录编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `type` tinyint DEFAULT NULL COMMENT '异动类型',
  `reason` tinyint DEFAULT NULL COMMENT '异动原因',

  `old_dept_id` bigint DEFAULT NULL COMMENT '原部门编号',
  `new_dept_id` bigint DEFAULT NULL COMMENT '新部门编号',
  `old_post_name` varchar(255) DEFAULT NULL COMMENT '原岗位',
  `new_post_name` varchar(255) DEFAULT NULL COMMENT '新岗位',
  `old_post_level` varchar(255) DEFAULT NULL COMMENT '原职级',
  `new_post_level` varchar(255) DEFAULT NULL COMMENT '新职级',
  `old_work_address` varchar(255) DEFAULT NULL COMMENT '原工作地点',
  `new_work_address` varchar(255) DEFAULT NULL COMMENT '新工作地点',
  `old_leader_employee_id` bigint DEFAULT NULL COMMENT '原直属上级',
  `new_leader_employee_id` bigint DEFAULT NULL COMMENT '新直属上级',

  `probation` int DEFAULT NULL COMMENT '试用期（月）',
  `effect_time` datetime DEFAULT NULL COMMENT '计划生效时间',
  `applied_time` datetime DEFAULT NULL COMMENT '实际生效时间',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工异动记录';
```

① 枚举 `type` 异动类型（`HrmEmployeeChangeTypeEnum`）：

| 值 | 枚举 | 说明 | 触发操作 |
| --- | --- | --- | --- |
| 4 | `REGULAR` | 转正 | `regularEmployee` |
| 5 | `TRANSFER` | 调岗 | `transferEmployee` |
| 6 | `PROMOTION` | 晋升 | `promoteEmployee` |
| 7 | `DEMOTION` | 降级 | `demoteEmployee` |
| 8 | `FULL_TIME` | 转为全职 | `convertEmployeeToFullTime` |
| 9 | `REHIRE` | 再入职 | `rehireEmployee`（仅立即生效，不支持预约） |

② 枚举 `reason` 异动原因（`HrmEmployeeChangeReasonEnum`）：1 组织架构调整、2 个人申请、3 工作安排、4 违规违纪、5 绩效不达标、6 个人身体原因、7 不适应当前岗位。其中调岗、晋升只能选 1~3（`TRANSFER_AND_PROMOTION_REASONS`），降级只能选 4~7（`DEMOTION_REASONS`）。

③ `effect_time` 是计划生效时间，`applied_time` 是实际生效时间。**预约生效**的记录先落库、`applied_time` 为空，等待 HrmEmployeeChangeJob 到期执行后回填。

④ `old_*` / `new_*` 成对保存变更前后的部门、岗位、职级、工作地点和直属上级，用于详情页展示变动轨迹。

---

该表配套一张离职信息表：

- `hrm_employee_quit_info`（员工离职信息）：保存离职计划与结算信息，由 HrmEmployeeQuitInfoController 在员工详情页只读回显。

hrm_employee_quit_info 表结构

```sql
CREATE TABLE `hrm_employee_quit_info` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '离职信息编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `plan_quit_time` datetime DEFAULT NULL COMMENT '计划离职时间',
  `apply_quit_time` datetime DEFAULT NULL COMMENT '申请离职时间',
  `salary_settlement_time` datetime DEFAULT NULL COMMENT '薪资结算时间',

  `type` tinyint DEFAULT NULL COMMENT '离职类型',
  `reason` tinyint DEFAULT NULL COMMENT '离职原因',
  `old_employee_status` tinyint DEFAULT NULL COMMENT '离职前员工状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工离职信息';
```

① 枚举 `type` 离职类型（`HrmEmployeeQuitTypeEnum`）：1 主动离职、2 被动离职、3 退休。

② 枚举 `reason` 离职原因（`HrmEmployeeQuitReasonEnum`）与离职类型联动：`1~10` 属于主动离职（家庭原因、身体原因、薪资原因、交通不便、工作压力、管理问题、无晋升机会、职业规划、合同到期放弃续签、其他个人原因），`11~16` 属于被动离职（试用期内辞退、违反公司条例、组织调整 / 裁员、绩效不达标辞退、合同到期不续签、其他原因）。

③ `old_employee_status` 记录办理离职前的员工状态，供「取消离职」时恢复使用。

<a id="article-004-_2-2-状态流转"></a>

#### 2.2 状态流转

员工的入转调离生命周期由 HrmEmployeeServiceImpl 控制，`entry_status` 表达阶段，`status` 表达身份。状态枚举 `HrmEmployeeEntryStatusEnum`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 1 | `ACTIVE` | 在职 | 转正、调岗、晋升、降级、转全职、离职 |
| 2 | `PENDING_ENTRY` | 待入职 | 确认入职 |
| 3 | `PENDING_LEAVE` | 待离职 | 取消离职 |
| 4 | `LEFT` | 离职 | 办理再入职、修改离职信息 |

状态流转说明

```text
候选人转员工 ──→ 待入职(2) ──确认入职──→ 在职(1) ──离职──→ 离职(4) ──再入职──→ 在职(1)
                                        │              ↑
                                        └──预约离职──→ 待离职(3)
                                                       │
                                                       └──取消离职──→ 在职(1)
```

- **确认入职**（`confirmEmployeeEntry`）：待入职 → 在职。补全实际入职资料；如果员工来自招聘候选人，候选人同步更新为已入职。
- **转正**（`regularEmployee`）：试用 → 正式。立即生效时同步更新员工状态和转正时间；预约生效时先写入待执行的异动记录，之后由 HrmEmployeeChangeJob 到期执行。
- **调岗 / 晋升 / 降级**（`transferEmployee` / `promoteEmployee` / `demoteEmployee`）：调整部门、职位、职级、工作地点和直属上级，均支持立即或预约生效。
- **转为全职**（`convertEmployeeToFullTime`）：实习、兼职 → 正式。把聘用形式转为正式，并保存转全职后的岗位、职级和任职信息。
- **离职**（`quitEmployee`）：立即离职直接更新员工主档；未来离职先把员工置为待离职，到 `plan_quit_time` 后由 HrmEmployeeChangeJob 更新为离职。
- **取消离职**（`cancelEmployeeQuit`）：待离职 → 在职。按 `old_employee_status` 恢复办理离职前的员工状态。
- **再入职**（`rehireEmployee`）：离职 → 在职。**沿用原员工编号**，并更新新的部门、岗位、直属上级和入职时间。

<a id="article-004-_2-3-管理后台"></a>

#### 2.3 管理后台

入转调离入口同时存在于员工列表的【更多】菜单和员工详情页，相关表单都位于 `@/views/hrm/employee` 目录。页面根据 `entry_status` 和 `status` 只展示当前员工可执行的动作。

<a id="article-004-确认入职与再入职"></a>

##### 确认入职与再入职

待入职员工点击【确认入职】，由 `EmployeeForm.vue` 补全实际入职资料；已离职员工点击【办理再入职】，同一表单切换到再入职模式。

![管理后台 - 员工确认入职](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E7%A1%AE%E8%AE%A4%E5%85%A5%E8%81%8C.png)

<a id="article-004-转正"></a>

##### 转正

试用员工点击【转正】，由 `EmployeeRegularForm.vue` 填写转正时间与原因。选择未来日期时为预约转正，列表中会提示待生效的异动。

![管理后台 - 员工转正](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%BD%AC%E6%AD%A3.png)

<a id="article-004-调岗、晋升与降级"></a>

##### 调岗、晋升与降级

【调整部门 / 岗位】由 `EmployeeTransferForm.vue` 处理，【晋升】、【降级】分别由 `EmployeePromoteForm.vue`、`EmployeeDemoteForm.vue` 处理。三者表单结构相似，区别在于可选的异动原因不同。

![管理后台 - 员工调岗](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%B0%83%E5%B2%97.png)

<a id="article-004-转为全职"></a>

##### 转为全职

实习或兼职员工点击【转为全职】，由 `EmployeeFullTimeForm.vue` 填写原因、生效时间、试用期、部门、岗位、职级、直属上级、工作地点和备注。其它员工状态不会显示该入口。

![管理后台 - 员工转为全职](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%BD%AC%E5%85%A8%E8%81%8C.png)

<a id="article-004-离职、取消离职与修改离职信息"></a>

##### 离职、取消离职与修改离职信息

在职员工点击【办理离职】，由 `EmployeeQuitForm.vue` 填写计划离职时间、离职类型、原因和薪资结算时间。

![管理后台 - 员工离职](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E7%A6%BB%E8%81%8C.png)

待离职员工可填写原因后【取消离职】，恢复办理离职前的员工状态；已离职员工可以再次打开离职表单修改离职类型、原因和结算信息，但**不会因此恢复在职**。

<a id="article-004-_3-员工字段设置"></a>

### 3. 员工字段设置

员工字段设置，由 HrmEmployeeFieldConfigController 提供接口（`/hrm/employee/config`），配置统一保存在通用的 `hrm_config` 表中。

<a id="article-004-_3-1-表结构"></a>

#### 3.1 表结构

```sql
CREATE TABLE `hrm_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `type` tinyint NOT NULL COMMENT '配置类型',
  `value` varchar(255) NOT NULL COMMENT '配置值',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 业务配置';
```

① 枚举 `type` 配置类型（`HrmConfigTypeEnum`）。该表被员工与招聘两个模块共用：

| 值 | 枚举 | 说明 | 维护菜单 |
| --- | --- | --- | --- |
| 1 | `RECRUIT_ELIMINATE` | 招聘淘汰原因 | 招聘管理 -> 招聘设置 -> 淘汰原因 |
| 2 | `EMPLOYEE_CREATE_ACTIVE_FIELD` | 新建在职员工字段 | 员工管理 -> 员工设置 |
| 3 | `EMPLOYEE_CREATE_PENDING_FIELD` | 新建待入职员工字段 | 员工管理 -> 员工设置 |
| 4 | `EMPLOYEE_ARCHIVE_FIELD` | 员工档案字段 | 员工管理 -> 员工设置 |

② 可配置的字段范围由 `HrmEmployeeCreateFieldEnum`（新建表单）和 `HrmEmployeeArchiveFieldEnum`（档案页）定义。两个枚举都带有「是否锁定」标记：姓名、入职状态、聘用形式、员工状态、入职时间等**系统必要字段始终保留**，不能通过页面隐藏或关闭。

<a id="article-004-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [HRM 人力资源 -> 员工管理 -> 员工设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/employee/config` 目录。

<a id="article-004-配置新建字段"></a>

##### 配置新建字段

由 `EmployeeCreateFieldConfig.vue` 分别配置「在职」和「待入职」两套新建表单的字段与顺序，对应 `hrm_config` 的 `type=2`、`type=3`。

<a id="article-004-配置档案字段"></a>

##### 配置档案字段

由 `EmployeeArchiveFieldConfig.vue` 配置员工档案页字段的**显示**与**员工可编辑**权限，对应 `hrm_config` 的 `type=4`。这里的「可编辑」控制的是员工端「我的档案」能否修改该字段，管理端不受影响。

两个页签保存的都是**整组字段顺序与开关**，不提供逐条删除配置。

![管理后台 - 员工设置](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E5%91%98%E5%B7%A5%E8%AE%BE%E7%BD%AE.png)

<a id="article-004-_4-我的档案"></a>

### 4. 我的档案

员工端「我的档案」，由 HrmPortalEmployeeController 提供本人主档接口（`/hrm/portal/employee`），各类经历由同级 Portal Controller 提供只读接口。

<a id="article-004-_4-1-员工端"></a>

#### 4.1 员工端

对应 [HRM 人力资源 -> HRM 员工端 -> 我的档案] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/portal/employee` 目录。

<a id="article-004-查看档案"></a>

##### 查看档案

页面根据当前登录账号绑定的 `hrm_employee.user_id` 定位本人，展示基本信息、岗位信息，以及教育、工作、培训、证书、联系人等资料。这些子档案在员工端**只读**。

![员工端 - 我的档案](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E6%88%91%E7%9A%84%E6%A1%A3%E6%A1%88.png)

<a id="article-004-修改本人资料"></a>

##### 修改本人资料

点击【编辑】打开员工端 `EmployeeForm.vue`。表单先读取 HrmPortalEmployeeFieldConfigController 提供的可编辑范围（即员工设置中「档案字段」开放的字段），再保存主档。

员工**不能**借此修改部门、岗位、直属上级、员工状态或其他人的档案。

![员工端 - 编辑我的档案](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E5%91%98%E5%B7%A5/%E6%88%91%E7%9A%84%E6%A1%A3%E6%A1%88-%E7%BC%96%E8%BE%91.png)

[上一篇：【组织】工作台、组织架构](#article-003) · [下一篇：【招聘】招聘管理](#article-005) · [返回目录](#目录)

---

<a id="article-005"></a>

## 5. 【招聘】招聘管理

原文：[【招聘】招聘管理](https://cloud.iocoder.cn/hrm/recruit/)

招聘管理模块，由 `my-music-module-hrm` 后端模块的 `recruit` 包实现，前端实现在 `@/views/hrm/recruit` 目录。

招聘流程全部在管理端完成，围绕「**招聘职位 → 候选人 → 面试 → Offer → 待入职员工 → 确认入职**」展开，录用后再衔接员工档案。

- **招聘职位**：维护用人部门、招聘要求、薪资范围、负责人、面试官和招聘状态。
- **候选人与面试**：维护候选人资料，完成初选、面试、Offer、淘汰和转员工。
- **招聘设置**：维护招聘渠道和淘汰原因，供职位、候选人和员工档案复用。

本文涉及表如下图所示：

![招聘管理表关系](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-005-_1-招聘职位"></a>

### 1. 招聘职位

招聘职位，由 HrmRecruitPostController 提供接口（`/hrm/recruit/post`）。职位创建后默认处于「招聘中」，通过停止招聘和重新招聘管理生命周期，**不提供删除操作**。

<a id="article-005-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `hrm_recruit_post` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '招聘职位编号',

  `post_name` varchar(255) NOT NULL COMMENT '职位名称',
  `post_type_id` bigint DEFAULT NULL COMMENT '职位类型编号',
  `dept_id` bigint DEFAULT NULL COMMENT '用人部门编号',

  `job_nature` tinyint DEFAULT NULL COMMENT '工作性质',
  `area_id` int DEFAULT NULL COMMENT '工作城市地区编号',
  `recruit_num` int DEFAULT NULL COMMENT '招聘人数',
  `reason` varchar(255) DEFAULT NULL COMMENT '招聘原因',
  `emergency_level` tinyint DEFAULT NULL COMMENT '紧急程度',
  `latest_entry_time` datetime DEFAULT NULL COMMENT '最迟到岗时间',

  `work_time` tinyint DEFAULT NULL COMMENT '工作经验要求',
  `education_require` tinyint DEFAULT NULL COMMENT '学历要求',
  `min_age` int DEFAULT NULL COMMENT '最小年龄',
  `max_age` int DEFAULT NULL COMMENT '最大年龄',

  `min_salary` decimal(10,2) DEFAULT NULL COMMENT '最低薪资',
  `max_salary` decimal(10,2) DEFAULT NULL COMMENT '最高薪资',
  `salary_unit` tinyint DEFAULT NULL COMMENT '薪资单位',

  `owner_employee_id` bigint DEFAULT NULL COMMENT '招聘负责人员工编号',
  `interview_employee_ids` varchar(255) DEFAULT NULL COMMENT '面试官员工编号数组',
  `description` varchar(4000) DEFAULT NULL COMMENT '职位描述',

  `status` tinyint DEFAULT NULL COMMENT '职位状态',
  `stop_reason` varchar(255) DEFAULT NULL COMMENT '停止原因',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 招聘职位';
```

① `dept_id` 关联 `system_dept` 表的 `id` 字段；`area_id` 使用平台地区编号，前端通过公共 `AreaSelect` 选择工作城市。

② `owner_employee_id` 和 `interview_employee_ids` 都关联 `hrm_employee` 表的 `id` 字段。负责人和面试官属于 **HRM 员工**关系，员工绑定后台账号后才能接收对应的站内通知。

③ `job_nature` 工作性质、`work_time` 工作经验要求、`education_require` 学历要求、`salary_unit` 薪资单位、`emergency_level` 紧急程度，分别对应字典 `hrm_recruit_job_nature`、`hrm_recruit_work_time`、`hrm_recruit_post_education`、`hrm_recruit_salary_unit`、`hrm_recruit_emergency_level`。

④ 薪资「面议」和年龄「不限」使用统一哨兵值 `-1`。前端展示业务文案，后端按同一常量校验薪资和年龄范围。

⑤ 枚举 `status` 职位状态（`HrmRecruitPostStatusEnum`），对应字典 `hrm_recruit_post_status`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 1 | `RECRUITING` | 招聘中 | 编辑、停止招聘 |
| 0 | `STOPPED` | 停止招聘 | 编辑、重新招聘 |

停止时必须记录 `stop_reason`，重新招聘时清空停止原因。

---

该表包含一个关联表：

- `hrm_recruit_post_type`（招聘职位类型）：由 HrmRecruitPostTypeController 提供只读列表，作为职位表单的选择数据。

hrm_recruit_post_type 表结构

```sql
CREATE TABLE `hrm_recruit_post_type` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '职位类型编号',

  `name` varchar(40) DEFAULT NULL COMMENT '类型名称',
  `parent_id` bigint DEFAULT NULL COMMENT '父类型编号',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  `status` tinyint DEFAULT NULL COMMENT '状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 招聘职位类型';
```

`parent_id` 自关联本表 `id`，形成职位类型树。职位类型**没有独立管理菜单**，数据随 HRM 初始化脚本导入。

<a id="article-005-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [HRM 人力资源 -> 招聘管理 -> 招聘职位] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/recruit/post` 目录。

<a id="article-005-列表"></a>

##### 列表

默认展示招聘中的职位，可按职位名称、工作性质、工作城市、用人部门和招聘负责人筛选，顶部按「招聘中」「停止招聘」展示页签及数量。点击职位名称进入详情，行内可直接编辑或变更招聘状态。

![管理后台 - 招聘职位](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E6%8B%9B%E8%81%98%E8%81%8C%E4%BD%8D.png)

<a id="article-005-新增"></a>

##### 新增

通过弹窗 `RecruitPostForm.vue` 完成，填写用人部门、工作城市、人数、招聘原因、经验与学历要求、薪资、年龄、最迟到岗时间、负责人、面试官和职位描述。职位状态由后端初始化为「招聘中」，**不在创建表单中提供**。

![管理后台 - 新增招聘职位](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E6%8B%9B%E8%81%98%E8%81%8C%E4%BD%8D%E6%96%B0%E5%A2%9E.png)

<a id="article-005-修改"></a>

##### 修改

弹窗结构与新增相同。修改沿用同一职位编号，因此历史候选人与职位的关联关系保持不变。

<a id="article-005-详情"></a>

##### 详情

点击职位名称进入 `@/views/hrm/recruit/post/detail/index.vue`，展示完整招聘要求与操作日志。详情页的【编辑】仍打开 `RecruitPostForm.vue`。

![管理后台 - 招聘职位详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E6%8B%9B%E8%81%98%E8%81%8C%E4%BD%8D%E8%AF%A6%E6%83%85.png)

<a id="article-005-停止与重新招聘"></a>

##### 停止与重新招聘

招聘中的职位点击【停止招聘】后必须填写停止原因；停止后的职位可点击【重新招聘】恢复。招聘职位**不提供删除操作**，已有候选人、面试和操作记录始终保留。

![管理后台 - 停止招聘](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E6%8B%9B%E8%81%98%E8%81%8C%E4%BD%8D-%E5%81%9C%E6%AD%A2%E6%8B%9B%E8%81%98.png)

<a id="article-005-_2-候选人与面试"></a>

### 2. 候选人与面试

候选人，由 HrmRecruitCandidateController 提供接口（`/hrm/recruit/candidate`）；面试记录，由 HrmRecruitInterviewController 提供接口（`/hrm/recruit/interview`）。候选人的当前阶段保存在主表，完整面试过程保存在面试记录中。

<a id="article-005-_2-1-主表表结构"></a>

#### 2.1 主表表结构

```sql
CREATE TABLE `hrm_recruit_candidate` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '候选人编号',

  `name` varchar(255) NOT NULL COMMENT '候选人姓名',
  `mobile` varchar(255) NOT NULL COMMENT '手机号码',
  `sex` tinyint NOT NULL COMMENT '性别',
  `age` int DEFAULT NULL COMMENT '年龄',
  `email` varchar(255) DEFAULT NULL COMMENT '邮箱',

  `post_id` bigint NOT NULL COMMENT '应聘职位编号',
  `channel_id` bigint DEFAULT NULL COMMENT '招聘渠道编号',

  `work_time` int DEFAULT NULL COMMENT '工作年限（年）',
  `education` tinyint NOT NULL COMMENT '学历',
  `graduate_school` varchar(255) DEFAULT NULL COMMENT '毕业院校',
  `latest_work_place` varchar(255) DEFAULT NULL COMMENT '最近工作单位',
  `resume_urls` varchar(4000) DEFAULT NULL COMMENT '简历附件地址数组',

  `status` tinyint DEFAULT NULL COMMENT '候选人状态',
  `stage_number` int DEFAULT NULL COMMENT '当前面试轮次',
  `eliminate` varchar(255) DEFAULT NULL COMMENT '淘汰原因',
  `status_update_time` datetime DEFAULT NULL COMMENT '状态更新时间',
  `entry_time` datetime DEFAULT NULL COMMENT '入职时间',
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 招聘候选人';
```

① `post_id` 关联 `hrm_recruit_post` 表的 `id` 字段，`channel_id` 关联 `hrm_recruit_channel` 表的 `id` 字段。

② `stage_number` 表示当前面试轮次，安排复试时递增；`status_update_time` 记录最近一次流程状态变化的时间，用于状态统计和「一键清理」判断跟进时长。

③ `resume_urls` 只保存平台文件地址，简历上传复用 Infra 文件能力。

④ 枚举 `status` 候选人状态（`HrmRecruitCandidateStatusEnum`），对应字典 `hrm_recruit_candidate_status`。详见 [§2.2 状态流转](12-HRM%20%E6%89%8B%E5%86%8C.md#article-005-_2-2-状态流转)。

<a id="article-005-_2-2-状态流转"></a>

#### 2.2 状态流转

候选人生命周期由 HrmRecruitCandidateServiceImpl 控制。状态枚举 `HrmRecruitCandidateStatusEnum`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 1 | `NEW` | 新候选人 | 初选通过、安排面试、淘汰、删除 |
| 2 | `PRIMARY_PASS` | 初选通过 | 安排面试、退回、淘汰、删除 |
| 3 | `INTERVIEW` | 安排面试 | 改期、登记结果、取消面试、淘汰、删除 |
| 4 | `INTERVIEW_PASS` | 面试通过 | 安排复试、发 Offer、转为员工、淘汰 |
| 5 | `OFFER_SENT` | 已发 Offer | 转为员工、淘汰 |
| 6 | `PENDING_ENTRY` | 待入职 | 确认入职、淘汰 |
| 7 | `ELIMINATED` | 已淘汰 | 恢复为新候选人、删除 |
| 8 | `JOINED` | 已入职 | — |

状态流转说明

```text
新候选人(1) ──初选通过──→ 初选通过(2) ──安排面试──→ 安排面试(3) ──面试通过──→ 面试通过(4)
                                                                        │
                                            ┌───────发 Offer───────────┘
                                            ↓
                                     已发 Offer(5) ──转为员工──→ 待入职(6) ──确认入职──→ 已入职(8)

任一在途状态 ──淘汰──→ 已淘汰(7) ──恢复──→ 新候选人(1)
```

- **初选通过 / 发 Offer / 恢复**（`updateRecruitCandidateStatus`）：均为纯状态推进，不产生额外业务数据。
- **安排面试**（`createRecruitInterview`）：新建面试记录并把候选人置为「安排面试」；面试通过后再次安排时，`stage_number` 递增为复试。
- **登记面试结果**（`updateRecruitInterviewResult`）：通过 → 面试通过；未通过 → 已淘汰；取消 → 保留当前面试阶段，可重新安排同一轮。
- **淘汰**（`eliminateRecruitCandidate`）：选择淘汰原因并填写备注。若候选人正在面试，未完成的面试会同步登记为未通过。
- **转为员工**（`convertRecruitCandidateToEmployee`）：在同一事务中创建 `hrm_employee`，并按员工入职状态把候选人更新为待入职或已入职。
- **确认入职**（`confirmRecruitCandidateEntry`）：待入职 → 已入职，由员工侧的「确认入职」联动触发。

<a id="article-005-_2-3-管理后台"></a>

#### 2.3 管理后台

对应 [HRM 人力资源 -> 招聘管理 -> 候选人] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/recruit/candidate` 目录。

<a id="article-005-列表-2"></a>

##### 列表

支持按姓名、手机号、职位、负责人、性别、年龄、学历、渠道、当前面试官、面试时间和创建时间筛选，顶部按候选人状态展示页签及数量。页面根据候选人当前状态，把**下一步主操作**直接展示在操作列，其余动作收纳在【更多】菜单。

![管理后台 - 候选人](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E5%80%99%E9%80%89%E4%BA%BA.png)

<a id="article-005-新增-修改"></a>

##### 新增 / 修改

新增 / 修改通过弹窗 `RecruitCandidateForm.vue` 完成，维护姓名、联系方式、学历、应聘职位、招聘渠道、简历和备注。修改候选人基本资料**不会跳过当前招聘阶段**；职位、渠道的批量调整由独立操作处理。

![管理后台 - 新增候选人](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E5%80%99%E9%80%89%E4%BA%BA%E6%96%B0%E5%A2%9E.png)

<a id="article-005-详情-2"></a>

##### 详情

点击候选人姓名进入 `@/views/hrm/recruit/candidate/detail/index.vue`，展示基本资料、简历附件、历次面试和操作日志。详情页【编辑】继续复用 `RecruitCandidateForm.vue`。

![管理后台 - 候选人详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E5%80%99%E9%80%89%E4%BA%BA%E8%AF%A6%E6%83%85.png)

<a id="article-005-初选、offer、淘汰与恢复"></a>

##### 初选、Offer、淘汰与恢复

新候选人可执行【初选通过】；面试通过后可继续安排复试，或执行【发 Offer】。除已淘汰、已入职外，候选人都可通过 `RecruitCandidateEliminateForm.vue` 选择淘汰原因并填写备注；已淘汰候选人可【恢复】为新候选人。

<a id="article-005-批量操作"></a>

##### 批量操作

勾选候选人后，页面提供以下批量操作。它们由前端**复用单条接口逐项执行**，并反馈成功和失败数量：

- **批量流转**：`RecruitCandidateStatusListForm.vue`，批量推进候选人状态。
- **批量面试**：`RecruitInterviewForm.vue`，批量安排同一场面试。
- **修改职位**：`RecruitCandidatePostListForm.vue`，批量改签应聘职位。
- **修改渠道**：`RecruitCandidateChannelListForm.vue`，批量修正招聘渠道。
- **批量淘汰**：`RecruitCandidateEliminateForm.vue`，批量选择淘汰原因。
- **批量删除**：受下方「删除限制」约束。

<a id="article-005-一键清理"></a>

##### 一键清理

点击【一键清理】打开 `RecruitCandidateCleanForm.vue`，按状态和持续未跟进天数（3、5、7、15、30、45 天）查询目标候选人，确认后**批量淘汰**，淘汰原因固定为「长期未跟进」。

一键清理不是物理删除，只处理新候选人、初选通过、安排面试、面试通过四类状态，并保留全部招聘过程记录。

<a id="article-005-删除限制"></a>

##### 删除限制

只有**尚未生成员工档案**，且处于新候选人、初选通过、安排面试、面试通过或已淘汰状态时，页面才展示【删除】。已发 Offer、待入职、已入职以及已经关联员工档案的候选人不能直接删除，批量删除遵循相同限制。

<a id="article-005-_2-4-面试记录"></a>

#### 2.4 面试记录

面试记录由 `HrmRecruitInterviewController` 提供接口（`/hrm/recruit/interview`），在候选人详情的【面试记录】页签中展示。

hrm_recruit_interview 表结构

```sql
CREATE TABLE `hrm_recruit_interview` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '面试编号',

  `candidate_id` bigint NOT NULL COMMENT '候选人编号',

  `type` tinyint DEFAULT NULL COMMENT '面试方式',
  `stage_number` int DEFAULT NULL COMMENT '面试轮次',
  `interview_employee_id` bigint DEFAULT NULL COMMENT '主面试官员工编号',
  `other_interview_employee_ids` varchar(255) DEFAULT NULL COMMENT '其他面试官员工编号数组',
  `interview_time` datetime DEFAULT NULL COMMENT '面试时间',
  `address` varchar(255) DEFAULT NULL COMMENT '面试地址',

  `result` tinyint DEFAULT NULL COMMENT '面试结果',
  `evaluate` varchar(255) DEFAULT NULL COMMENT '面试评价',
  `cancel_reason` varchar(255) DEFAULT NULL COMMENT '取消原因',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 招聘面试记录';
```

① `candidate_id` 关联 `hrm_recruit_candidate` 表的 `id` 字段，一名候选人可以有多轮面试记录。

② `type` 面试方式对应字典 `hrm_recruit_interview_type`。主面试官和其他面试官都关联在职员工，其他面试官会**去重并排除主面试官**。

③ 枚举 `result` 面试结果（`HrmRecruitInterviewResultEnum`），对应字典 `hrm_recruit_interview_result`：1 面试未完成、2 面试通过、3 面试未通过、4 面试取消。

<a id="article-005-安排、改期与取消面试"></a>

##### 安排、改期与取消面试

新候选人、初选通过和面试通过状态可以通过 `RecruitInterviewForm.vue` 安排面试；面试通过后再次安排时，系统自动创建下一轮复试。当前面试可以通过同一表单改期，或通过 `RecruitInterviewResultForm.vue` 登记为取消并填写原因。

![管理后台 - 候选人安排面试](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E5%80%99%E9%80%89%E4%BA%BA-%E5%AE%89%E6%8E%92%E9%9D%A2%E8%AF%95.png)

<a id="article-005-登记面试结果"></a>

##### 登记面试结果

候选人处于「安排面试」时，使用 `RecruitInterviewResultForm.vue` 登记通过或未通过。通过后候选人进入面试通过，未通过后进入已淘汰；取消会保留当前面试阶段，HR 可以重新安排同一轮面试。

![管理后台 - 登记面试结果](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E5%80%99%E9%80%89%E4%BA%BA-%E9%9D%A2%E8%AF%95%E7%BB%93%E6%9E%9C.png)

<a id="article-005-查看面试历史"></a>

##### 查看面试历史

候选人详情的 `RecruitCandidateInterviewList.vue` 按轮次展示面试方式、面试官、时间、地址、结果、评价和取消原因。该页签**只读**，不提供编辑或删除按钮。

![管理后台 - 候选人面试记录](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E9%9D%A2%E8%AF%95%E8%AE%B0%E5%BD%95.png)

<a id="article-005-_2-5-转为员工"></a>

#### 2.5 转为员工

<a id="article-005-转为员工"></a>

##### 转为员工

面试通过或已发 Offer，且尚未关联员工档案的候选人可以【转为员工】。转换表单复用 `@/views/hrm/employee/EmployeeForm.vue`，自动带出姓名、手机号、性别、学历、职位、部门、招聘渠道和计划入职时间。

后端在同一事务中创建 `hrm_employee`，写入 `candidate_id`、`channel_id`，并根据员工入职状态把候选人更新为待入职或已入职。

![管理后台 - 转为员工](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E5%80%99%E9%80%89%E4%BA%BA-%E8%BD%AC%E4%B8%BA%E5%91%98%E5%B7%A5.png)

<a id="article-005-确认入职"></a>

##### 确认入职

候选人已转成待入职员工后，候选人列表的主操作变为【确认入职】。页面继续复用 `EmployeeForm.vue` 补全实际入职资料，员工和候选人状态在同一业务流程中更新为已入职，详见 [《【员工】员工管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-004)。

![管理后台 - 确认入职](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E5%80%99%E9%80%89%E4%BA%BA-%E7%A1%AE%E8%AE%A4%E5%85%A5%E8%81%8C.png)

<a id="article-005-_3-招聘渠道"></a>

### 3. 招聘渠道

招聘渠道，由 HrmRecruitChannelController 提供接口（`/hrm/recruit/channel`），供候选人、招聘职位和员工招聘来源共同使用。

<a id="article-005-_3-1-表结构"></a>

#### 3.1 表结构

```sql
CREATE TABLE `hrm_recruit_channel` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '招聘渠道编号',

  `name` varchar(255) NOT NULL COMMENT '渠道名称',
  `system_flag` bit DEFAULT b'0' COMMENT '是否系统内置',
  `status` tinyint DEFAULT NULL COMMENT '状态',
  `sort` int DEFAULT NULL COMMENT '显示顺序',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 招聘渠道';
```

① `system_flag` 区分**系统内置**和租户自定义渠道。系统内置渠道随初始化脚本导入，不可删除，也不能把自定义渠道改成系统渠道。

② `status` 控制是否出现在选择器中。停用渠道不再出现在新增候选人、员工等选择器中，但已有业务记录仍保留原渠道编号。

③ `hrm_employee.channel_id` 和 `hrm_recruit_candidate.channel_id` 都逻辑关联本表的 `id` 字段。

<a id="article-005-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [HRM 人力资源 -> 招聘管理 -> 招聘设置 -> 招聘渠道] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/recruit/channel` 目录。

<a id="article-005-列表-3"></a>

##### 列表

支持按渠道名称、状态筛选，列表展示系统标识、排序和备注，并提供状态开关。

![管理后台 - 招聘渠道](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E6%8B%9B%E8%81%98%E6%B8%A0%E9%81%93.png)

<a id="article-005-新增-修改-2"></a>

##### 新增 / 修改

新增 / 修改通过弹窗 `RecruitChannelForm.vue` 完成，维护名称、排序、状态和备注。

![管理后台 - 新增招聘渠道](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E6%8B%9B%E8%81%98%E6%B8%A0%E9%81%93%E6%96%B0%E5%A2%9E.png)

<a id="article-005-删除与渠道承接"></a>

##### 删除与渠道承接

系统内置渠道不可删除。删除自定义渠道时，`RecruitChannelDeleteForm.vue` 要求**选择另一个启用渠道作为承接方**：后端先把员工和候选人的 `channel_id` 迁移到承接渠道，然后删除原渠道，避免历史招聘来源悬空。

<a id="article-005-_4-淘汰原因"></a>

### 4. 淘汰原因

淘汰原因，由 HrmRecruitConfigController 提供接口（`/hrm/recruit/config`），供单人淘汰、批量淘汰和一键清理表单使用。

<a id="article-005-_4-1-表结构"></a>

#### 4.1 表结构

淘汰原因保存在通用的 `hrm_config` 表：`type=1`（`HrmConfigTypeEnum.RECRUIT_ELIMINATE`）表示招聘淘汰原因，每个原因使用一条记录的 `value` 保存，并通过 `sort` 控制顺序。完整表结构详见 [《【员工】员工管理》§3.1 表结构](12-HRM%20%E6%89%8B%E5%86%8C.md#article-004-_3-1-表结构)。

<a id="article-005-_4-2-管理后台"></a>

#### 4.2 管理后台

对应 [HRM 人力资源 -> 招聘管理 -> 招聘设置 -> 淘汰原因] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/recruit/setting/eliminate` 目录。

![管理后台 - 淘汰原因](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E6%8B%9B%E8%81%98/%E6%B7%98%E6%B1%B0%E5%8E%9F%E5%9B%A0.png)

<a id="article-005-新增、删除与保存"></a>

##### 新增、删除与保存

页面以**整组编辑**的方式维护：点击【新增】或行内【删除】只调整当前页面列表，点击【保存】才整组提交，并校验原因不能为空、不能重复。

候选人淘汰时可以选择配置原因并补充备注。删除配置原因**不会改写**历史候选人已经保存的淘汰原因文本。

[上一篇：【员工】员工管理](#article-004) · [下一篇：【考勤】考勤管理](#article-006) · [返回目录](#目录)

---

<a id="article-006"></a>

## 6. 【考勤】考勤管理

原文：[【考勤】考勤管理](https://cloud.iocoder.cn/hrm/attendance/)

考勤管理模块，管理端由 `my-music-module-hrm` 后端模块的 `attendance` 包实现，员工端由 `portal.attendance` 包实现，前端实现在 `@/views/hrm/attendance` 和 `@/views/hrm/portal/attendance` 目录。

考勤是 HRM 中**实时计算**特征最明显的模块：除考勤组、节假日、打卡和请假四张基础表外，日统计和月统计都不落库，而是按月加载规则与原始记录后现算。

- **考勤设置**：按部门或员工配置班次、特殊日期、打卡条件和扣款规则，并维护全局节假日。
- **打卡与统计**：HR 可补录手工打卡，系统根据班次、节假日、打卡和有效请假实时计算日 / 月考勤。
- **请假审批**：员工从 HRM 员工端提交请假，审批复用 BPM；管理端只查询、查看流程和导出。

本文涉及表如下图所示：

![考勤管理表关系](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-006-_1-考勤组"></a>

### 1. 考勤组

考勤组，由 HrmAttendanceGroupController 提供接口（`/hrm/attendance/group`）。班次、特殊日期、地点、WiFi 和扣款规则都以 JSON 随考勤组**整体保存**，不建立独立业务表。

<a id="article-006-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段；JSON 字段由 TypeHandler 完成对象转换

```sql
CREATE TABLE `hrm_attendance_group` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '考勤组编号',

  `name` varchar(50) NOT NULL COMMENT '考勤组名称',
  `default_status` bit NOT NULL DEFAULT 0 COMMENT '是否默认考勤组',

  `dept_ids` varchar(4000) DEFAULT NULL COMMENT '适用部门编号列表',
  `employee_ids` varchar(4000) DEFAULT NULL COMMENT '适用员工编号列表',

  `shifts` varchar(10000) NOT NULL COMMENT '班次配置 JSON',
  `rest` bit NOT NULL DEFAULT 1 COMMENT '法定节假日是否休息',
  `special_dates` varchar(4000) NOT NULL COMMENT '特殊日期 JSON',

  `open_point_card` bit NOT NULL DEFAULT 0 COMMENT '是否启用定位打卡',
  `open_wifi_card` bit NOT NULL DEFAULT 0 COMMENT '是否启用 WiFi 打卡',
  `points` varchar(10000) NOT NULL COMMENT '打卡地点 JSON',
  `wifis` varchar(10000) NOT NULL COMMENT '打卡 WiFi JSON',

  `deduct_rule` varchar(4000) NOT NULL COMMENT '扣款规则 JSON',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 考勤组';
```

① `dept_ids` 关联 `system_dept` 表，`employee_ids` 关联 `hrm_employee` 表。保存适用范围时，系统会**从其它考勤组移除冲突**的部门和员工，保证一名员工只命中一个考勤组。

② 员工按「显式员工 → 当前部门及最近父部门 → 默认考勤组」的顺序匹配。`default_status = true` 的默认考勤组承担未匹配员工的兜底规则，可以修改但**不能删除**。

③ `shifts` 保存星期、上下班时点、允许打卡窗口和休息区间，支持跨日班次；`special_dates` 可把指定日期设为上班或休息。

④ `deduct_rule` 保存迟到、早退、旷工和缺卡的扣款方式：迟到、早退支持每月固定扣款 / 按分钟 / 按次数（`HrmAttendanceLateEarlyDeductMethodEnum`），旷工按天（`HrmAttendanceAbsenteeismDeductMethodEnum`），缺卡按次数（`HrmAttendanceMisscardDeductMethodEnum`）。

---

该表包含 5 个 JSON 配置字段。它们都没有独立编号和生命周期，由 `HrmAttendanceGroupDO` 的内嵌对象承载，随考勤组一次提交、整体保存。下面逐个展开：

**`shifts`（班次配置）**：工作日、上下班时点、允许打卡窗口和休息区间。

shifts JSON 字段结构

```json
[
  {
    "weeks": [1, 2, 3, 4, 5],
    "startTime": "09:00",
    "endTime": "18:00",
    "clockInStartTime": "08:00",
    "clockInEndTime": "09:30",
    "clockOutStartTime": "18:00",
    "clockOutEndTime": "20:00",
    "restStartTime": "12:00",
    "restEndTime": "13:00",
    "excludeRestTime": true
  }
]
```

① `weeks` 使用 1 至 7 表示星期一至星期日，同一考勤组可配置多个班次，把不同工作日拆到不同元素里。

② 所有时间字段统一使用 `HH:mm`。`clockIn*` 是上班打卡的允许窗口，`clockOut*` 是下班打卡的允许窗口，窗口之外的打卡不计入当日考勤。

③ `restStartTime` / `restEndTime` 是午休区间，`excludeRestTime = true` 时该区间不计入工作时长。下班时间早于上班时间即表示跨日班次。

**`special_dates`（特殊日期）**：指定日期是上班还是休息，优先级高于全局节假日和每周班次。

special_dates JSON 字段结构

```json
[
  { "type": 2, "date": "2026-10-01 00:00:00" },
  { "type": 1, "date": "2026-10-11 00:00:00" }
]
```

`type` 对应 `HrmAttendanceHolidayTypeEnum`：1 上班、2 休息。判定某一天是否需要出勤时，**先看特殊日期，再看节假日，最后才看每周班次**，因此调休上班可以直接在这里配置。

**`points`（打卡地点）**：地点名称、地址、经纬度和有效打卡半径。

points JSON 字段结构

```json
[
  {
    "name": "公司总部",
    "address": "杭州市余杭区文一西路",
    "latitude": 30.28172,
    "longitude": 120.02341,
    "radius": 300
  }
]
```

`radius` 有效打卡半径，单位为**米**，员工定位落在任一地点半径内即视为有效。该配置需要考勤组开启 `open_point_card` 才生效。

**`wifis`（打卡 WiFi）**：WiFi 名称和 MAC 地址。

wifis JSON 字段结构

```json
[
  { "ssid": "My-music-Office", "mac": "00:11:22:33:44:55" }
]
```

`ssid` 是 WiFi 名称，`mac` 是路由器 MAC 地址；同名 WiFi 靠 MAC 区分，避免蹭到同名热点。该配置需要考勤组开启 `open_wifi_card` 才生效。

**`deduct_rule`（扣款规则）**：迟到、早退、旷工和缺卡的扣款方式与金额。

deduct_rule JSON 字段结构

不同于上面四个字段，扣款规则是**单个对象**而非数组：

```json
{
  "lateMethod": 2,
  "lateDeductMoney": 1.00,
  "earlyMethod": 2,
  "earlyDeductMoney": 1.00,
  "absenteeismMethod": 1,
  "absenteeismDeductMoney": 100.00,
  "misscardMethod": 1,
  "misscardDeductMoney": 20.00
}
```

① `lateMethod`、`earlyMethod` 对应 `HrmAttendanceLateEarlyDeductMethodEnum`：1 每月固定扣款、2 按分钟、3 按次数。示例中按分钟扣款，迟到 1 分钟扣 1 元。

② `absenteeismMethod = 1` 表示按旷工天数（`HrmAttendanceAbsenteeismDeductMethodEnum`），`misscardMethod = 1` 表示按缺卡次数（`HrmAttendanceMisscardDeductMethodEnum`）。

③ 四类扣款金额最终汇总为考勤扣款，供薪资核算取数，详见 [《【薪资】月度工资、工资条》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009)。

<a id="article-006-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [HRM 人力资源 -> 考勤管理 -> 考勤设置 -> 考勤组设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/attendance/config/group` 目录。

<a id="article-006-列表"></a>

##### 列表

展示名称、适用范围、打卡方式和是否默认组，可按名称筛选。默认考勤组的删除按钮不可用。

![管理后台 - 考勤组](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E8%80%83%E5%8B%A4%E7%BB%84.png)

<a id="article-006-新增"></a>

##### 新增

通过弹窗 `AttendanceGroupForm.vue` 完成。表单在一个 Dialog 中依次配置基本信息、适用部门 / 员工、班次、法定节假日、特殊日期、定位、WiFi 和扣款规则；班次与特殊日期使用表单内的编辑弹窗，不需要跳转其它菜单。

表单要求**至少启用定位或 WiFi 一种打卡方式**，并校验地点、半径、SSID 和 MAC。

![管理后台 - 新增考勤组](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E8%80%83%E5%8B%A4%E7%BB%84%E6%96%B0%E5%A2%9E.png)

<a id="article-006-修改"></a>

##### 修改

弹窗结构与新增相同，打开时回显完整聚合。保存适用范围时同样会从其它考勤组移除冲突的部门和员工。

<a id="article-006-删除"></a>

##### 删除

非默认考勤组可在确认后逻辑删除。默认考勤组承担未匹配员工的兜底规则，后端会拒绝删除。

<a id="article-006-_2-节假日"></a>

### 2. 节假日

节假日，由 HrmAttendanceHolidayController 提供接口（`/hrm/attendance/holiday`），用于维护**全局**的上班日和休息日。

<a id="article-006-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `hrm_attendance_holiday` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `date` datetime NOT NULL COMMENT '日期',
  `type` tinyint DEFAULT 2 COMMENT '日期类型',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 考勤节假日';
```

① 枚举 `type` 日期类型（`HrmAttendanceHolidayTypeEnum`），对应字典 `hrm_attendance_holiday_type`：1 上班、2 休息。

② 实际班次按「**考勤组特殊日期 → 全局节假日 → 每周班次**」的优先级解析。补班日没有命中星期班次时，使用考勤组的第一条班次。

<a id="article-006-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [HRM 人力资源 -> 考勤管理 -> 考勤设置 -> 节假日设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/attendance/config/holiday` 目录。

<a id="article-006-列表-2"></a>

##### 列表

可按日期范围和日期类型筛选。

![管理后台 - 节假日](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E8%8A%82%E5%81%87%E6%97%A5.png)

<a id="article-006-新增-修改"></a>

##### 新增 / 修改

新增 / 修改通过弹窗 `AttendanceHolidayForm.vue` 完成，维护日期和「上班 / 休息」类型。

![管理后台 - 新增节假日](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E8%8A%82%E5%81%87%E6%97%A5%E6%96%B0%E5%A2%9E.png)

<a id="article-006-删除-2"></a>

##### 删除

删除后，该日期重新按考勤组的特殊日期或每周班次解析。

<a id="article-006-_3-打卡记录"></a>

### 3. 打卡记录

打卡记录，由 HrmAttendanceClockController 提供接口（`/hrm/attendance/clock`），保存员工实际打卡、应打卡时点、来源和考勤结果。

<a id="article-006-_3-1-表结构"></a>

#### 3.1 表结构

```sql
CREATE TABLE `hrm_attendance_clock` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '打卡记录编号',

  `employee_id` bigint DEFAULT NULL COMMENT '员工编号',

  `clock_time` datetime NOT NULL COMMENT '实际打卡时间',
  `attendance_time` datetime NOT NULL COMMENT '应打卡时间',
  `type` tinyint NOT NULL COMMENT '打卡类型',
  `source_type` tinyint DEFAULT 2 COMMENT '打卡来源',
  `status` tinyint DEFAULT 0 COMMENT '打卡状态',
  `stage` int DEFAULT 1 COMMENT '打卡阶段',

  `address` varchar(255) DEFAULT NULL COMMENT '打卡地址',
  `longitude` decimal(10,6) DEFAULT NULL COMMENT '经度',
  `latitude` decimal(10,6) DEFAULT NULL COMMENT '纬度',
  `ssid` varchar(50) DEFAULT NULL COMMENT 'WiFi 名称',
  `mac` varchar(50) DEFAULT NULL COMMENT 'WiFi MAC 地址',
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 打卡记录';
```

① `employee_id` 关联 `hrm_employee` 表的 `id` 字段；`attendance_time` 是班次的应打卡时点，也是判断迟到、早退和**跨日归属**的依据。

② 枚举 `type` 打卡类型（`HrmAttendanceClockTypeEnum`，字典 `hrm_attendance_clock_type`）：1 上班打卡、2 下班打卡。

③ 枚举 `source_type` 打卡来源（`HrmAttendanceClockSourceEnum`，字典 `hrm_attendance_clock_source`）：1 手机端、2 手工录入。手机端来自员工在 [《移动端 HRM》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-012) 的打卡，`address`、经纬度和 WiFi 字段由打卡时的设备信息写入；手工录入由管理端补录。

④ 枚举 `status` 打卡状态（`HrmAttendanceClockStatusEnum`，字典 `hrm_attendance_clock_status`）：0 正常、1 迟到、2 早退、3 缺卡。

⑤ `stage` 打卡阶段（`HrmAttendanceClockStageEnum`）当前**仅支持第一段**，即一天一次上下班打卡。

⑥ 管理端补录时，后端固定 `source_type = 2`、`stage = 1`，并根据 `clock_time` 与 `attendance_time` 计算 `status`，前端不能自行指定这些生命周期字段。**只有手工录入的记录允许修改和删除**，手机端来源的历史记录在管理端只读。

<a id="article-006-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [HRM 人力资源 -> 考勤管理 -> 打卡记录] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/attendance/clock` 目录。

<a id="article-006-打卡概况"></a>

##### 打卡概况

`AttendanceClockOverview.vue` 以「员工 × 日期」矩阵展示月度打卡概况，点击日期单元格打开 `AttendanceClockDailyDetail.vue`，查看当天应打卡时点、实际打卡和考勤状态。

概况数据来自 HrmAttendanceStatisticsController，与月度汇总使用**同一套实时统计口径**。

![管理后台 - 打卡记录](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E6%89%93%E5%8D%A1%E8%AE%B0%E5%BD%95.png)

<a id="article-006-打卡明细与导出"></a>

##### 打卡明细与导出

`AttendanceClockRecordList.vue` 查询打卡明细，可按员工、部门和打卡时间等条件筛选，并支持按当前条件导出 Excel。

![管理后台 - 打卡明细](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E6%89%93%E5%8D%A1%E6%98%8E%E7%BB%86.png)

<a id="article-006-补录"></a>

##### 补录

点击【新增】打开 `AttendanceClockForm.vue`。选择员工、打卡类型和日期后，表单会加载当天的应打卡时点及允许窗口；**没有有效班次，或打卡时间不在允许窗口内时不能提交**。

![管理后台 - 手工补录打卡](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E6%89%93%E5%8D%A1-%E6%89%8B%E5%B7%A5%E8%A1%A5%E5%BD%95.png)

<a id="article-006-修改-2"></a>

##### 修改

只有手工录入的记录才显示【修改】。弹窗结构与补录相同，但**员工不可更换**；保存后月度统计按新记录实时重算。

![管理后台 - 修改打卡](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E6%89%93%E5%8D%A1%E4%BF%AE%E6%94%B9.png)

<a id="article-006-删除-3"></a>

##### 删除

支持单条删除和批量删除，同样只针对手工录入的数据。删除后对应日期和月份的统计结果随之变化。

<a id="article-006-_4-月度考勤统计"></a>

### 4. 月度考勤统计

月度统计，由 HrmAttendanceStatisticsController 提供接口（`/hrm/attendance/statistics`），**不建立月度结果表**。系统按月份加载员工、考勤组、节假日、打卡和审批通过的请假，实时计算出勤、迟到、早退、缺卡、旷工、请假和扣款，结果文案见 `HrmAttendanceResultEnum`。

<a id="article-006-_4-1-管理后台"></a>

#### 4.1 管理后台

对应 [HRM 人力资源 -> 考勤管理 -> 月度汇总] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/attendance/month` 目录。

<a id="article-006-月度汇总"></a>

##### 月度汇总

可按月份、员工、工号、部门和是否全勤筛选，并支持导出 Excel。

![管理后台 - 月度汇总](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E6%9C%88%E5%BA%A6%E6%B1%87%E6%80%BB.png)

<a id="article-006-员工月度详情"></a>

##### 员工月度详情

点击员工姓名进入 `@/views/hrm/attendance/month/detail/index.vue`，展示出勤概况和每日状态日历；点击具体日期后，查看当天的班次、打卡和请假明细。

![管理后台 - 员工月度详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E6%9C%88%E5%BA%A6%E6%B1%87%E6%80%BB-%E5%91%98%E5%B7%A5%E8%AF%A6%E6%83%85.png)

实时计算

统计**不是归档快照**。修改考勤组、节假日、手工打卡或请假审批结果后，重新查询历史月份也可能得到不同结果。

因此薪资核算既支持直接同步考勤统计，也支持上传 Excel 固化当月考勤结果，详见 [《【薪资】月度工资、工资条》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009)。

<a id="article-006-_5-请假与-bpm-审批"></a>

### 5. 请假与 BPM 审批

请假记录，管理端由 HrmAttendanceLeaveController 提供查询接口（`/hrm/attendance/leave`），员工端申请由 HrmPortalAttendanceLeaveController 提供接口（`/hrm/portal/attendance/leave`），审批任务和流程记录复用 BPM。

<a id="article-006-_5-1-表结构"></a>

#### 5.1 表结构

```sql
CREATE TABLE `hrm_attendance_leave` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '请假记录编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `type` varchar(64) DEFAULT NULL COMMENT '请假类型',
  `start_time` datetime DEFAULT NULL COMMENT '开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '结束时间',
  `day` decimal(10,2) DEFAULT NULL COMMENT '请假天数',
  `reason` varchar(300) DEFAULT NULL COMMENT '请假理由',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',

  `approval_status` tinyint NOT NULL COMMENT 'BPM 流程状态',
  `process_instance_id` varchar(64) DEFAULT NULL COMMENT 'BPM 流程实例编号',
  `approval_time` datetime DEFAULT NULL COMMENT '审批结束时间',
  `approval_reason` varchar(500) DEFAULT NULL COMMENT '审批或取消原因',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_hrm_attendance_leave_process_instance_id` (`process_instance_id`)
) ENGINE=InnoDB COMMENT='HRM 请假记录';
```

① `employee_id` 关联 `hrm_employee` 表的 `id` 字段；`type` 请假类型对应字典 `hrm_attendance_leave_type`。

② 本表 `id` 同时作为 BPM 的 `businessKey`，流程定义 Key 固定为 `hrm_attendance_leave`；`process_instance_id` 唯一，保证一条请假只对应一个流程实例。

BPM 前置配置

请假对应的审批流程，需要先在 [工作流程 -> 流程管理 -> 流程模型] 菜单，配置并部署一个流程标识为 `hrm_attendance_leave` 的流程模型。

表单类型选择「业务表单」，表单提交路由填写 `/hrm/portal/attendance/report`，表单查看地址填写 `/hrm/attendance/leave/AttendanceLeaveProcessDetail.vue`。审批节点和处理人按企业的请假制度配置，保存后还要发布流程，员工端才能正常发起申请。

当前 HRM 代码不会自动创建该流程模型。未配置或未发布时，`createLeave` 无法创建 BPM 流程实例，也就不会回写 `process_instance_id`。如果不了解怎么配置，可以先阅读 [《BPM 工作流》](04-%E5%B7%A5%E4%BD%9C%E6%B5%81%E6%89%8B%E5%86%8C.md#article-002) 文档。

③ `approval_status` 直接复用 BPM 流程状态（1 = 审批中，2 = 审批通过，3 = 审批不通过，4 = 已取消）。**只有审批通过的时间段参与考勤统计**。详见 [§5.2 状态流转](12-HRM%20%E6%89%8B%E5%86%8C.md#article-006-_5-2-状态流转)。

④ 发起前会拒绝与本人审批中或已通过申请**重叠**的时间。创建顺序为：写入 HRM 记录 → 发起 BPM 流程 → 回写流程实例编号。

<a id="article-006-_5-2-状态流转"></a>

#### 5.2 状态流转

请假生命周期由 HrmAttendanceLeaveServiceImpl 与 BPM 共同控制，HRM 不自建状态机，直接复用 BPM 流程状态 `BpmProcessInstanceStatusEnum`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 1 | `RUNNING` | 审批中 | 本人取消、审批通过或驳回 |
| 2 | `APPROVE` | 审批通过 | —（参与考勤统计） |
| 3 | `REJECT` | 审批不通过 | — |
| 4 | `CANCEL` | 已取消 | — |

状态流转说明

```text
员工提交 ──→ 审批中(1) ──通过──→ 审批通过(2)（参与考勤统计）
                 │
                 ├──不通过──→ 审批不通过(3)
                 │
                 └──本人取消──→ 已取消(4)
```

- **提交请假**（`createLeave`）：写入请假记录并发起 BPM 流程，初始状态为审批中。
- **审批完成**（HrmAttendanceLeaveStatusListener）：只监听 `hrm_attendance_leave` 流程，把终态和审批意见回写业务表。
- **取消申请**（`cancelLeave`）：仅审批中可取消，BPM 流程与 HRM 记录同步变为已取消。

<a id="article-006-_5-3-管理后台"></a>

#### 5.3 管理后台

对应 [HRM 人力资源 -> 考勤管理 -> 请假记录] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/attendance/leave` 目录。管理后台**只提供查询、流程详情和导出**，不提供新增、修改或删除。

<a id="article-006-列表与导出"></a>

##### 列表与导出

可按月份、员工、部门、请假类型和审批状态查询，并支持按当前条件导出 Excel。

![管理后台 - 请假记录](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E8%AF%B7%E5%81%87%E8%AE%B0%E5%BD%95.png)

<a id="article-006-查看审批进度"></a>

##### 查看审批进度

存在 `process_instance_id` 时，列表提供【审批进度】操作，进入 BPM 流程详情查看节点、处理人和意见。业务详情由 `AttendanceLeaveProcessDetail.vue` 渲染在流程页面中。

运行态说明

【审批进度】不是固定显示的页面入口。只有请假成功发起 BPM，并且当前记录存在 `process_instance_id` 时，操作列才显示该按钮；历史导入或人工迁移但没有流程实例的记录显示「-」。

如果当前租户还没有发布 `hrm_attendance_leave` 流程模型，请先完成 [§5.1 表结构](12-HRM%20%E6%89%8B%E5%86%8C.md#article-006-_5-1-表结构) 中的 BPM 前置配置，再从员工端提交一条新申请。不要给历史记录手工填写一个不存在的流程实例编号。

<a id="article-006-_5-4-员工端"></a>

#### 5.4 员工端

对应 [HRM 人力资源 -> HRM 员工端 -> 考勤报表] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/portal/attendance` 目录。

<a id="article-006-查看考勤"></a>

##### 查看考勤

页面使用 `AttendanceCalendar.vue` 展示本人的月度汇总和每日打卡，数据来自 HrmPortalAttendanceStatisticsController 与 HrmPortalAttendanceClockController。

![员工端 - 我的考勤](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E6%88%91%E7%9A%84%E8%80%83%E5%8B%A4.png)

<a id="article-006-提交请假"></a>

##### 提交请假

点击【请假申请】打开 `AttendanceLeaveForm.vue`，填写请假类型、开始时间、结束时间、天数、理由和备注。表单校验结束时间晚于开始时间后发起 BPM 流程，成功后刷新考勤和申请列表。

![员工端 - 请假申请](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%80%83%E5%8B%A4/%E5%91%98%E5%B7%A5%E7%AB%AF-%E8%AF%B7%E5%81%87%E7%94%B3%E8%AF%B7.png)

<a id="article-006-查看与取消申请"></a>

##### 查看与取消申请

`AttendanceLeaveList.vue` 查询本人申请，并可进入流程详情。**只有「审批中」的申请显示取消按钮**，填写取消原因并确认后，BPM 和 HRM 记录同步变为已取消。

在线打卡只在移动端

PC 端员工端只查看已有打卡，**没有打卡按钮**；在线打卡由 uni-app 移动端的 [HRM 人力资源 -> HRM 员工端 -> 打卡] 提供，考勤组配置的定位半径和 WiFi 在那里参与校验，打卡成功后写入 `source_type = 1`（手机端）的记录。详见 [《移动端 HRM》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-012)。

申请列表操作

员工端的【我的请假申请】列表始终展示本人申请。存在 `process_instance_id` 时显示【审批进度】；只有 `approval_status = 1`（审批中）的申请显示【取消】，确认取消原因后同步终止 BPM 流程并把 HRM 记录更新为已取消。

审批通过、审批不通过和已取消的申请不再显示【取消】。如果当前没有审批中的本人申请，列表中自然不会出现该入口。

[上一篇：【招聘】招聘管理](#article-005) · [下一篇：【社保】社保管理](#article-007) · [返回目录](#目录)

---

<a id="article-007"></a>

## 7. 【社保】社保管理

原文：[【社保】社保管理](https://cloud.iocoder.cn/hrm/insurance/)

社保管理模块，由 `my-music-module-hrm` 后端模块的 `insurance`、`portal.insurance` 包实现，前端实现在 `@/views/hrm/insurance` 和 `@/views/hrm/portal/insurance` 目录。

模块采用「**当前配置 + 月度快照**」的设计：参保方案随时可以调整，但每张月表在生成时会把方案项目复制成 JSON 快照，因此历史月份的缴费口径不会被后续改动影响。

- **参保方案**：配置参保城市、户籍、缴费方式，以及社保、公积金项目。
- **员工参保资料**：在员工档案中维护当前方案、社保账号、公积金账号和起缴月份。
- **月度社保**：按自然月生成员工项目快照，支持添加员工、调整、停保和创建次月。

本文涉及表如下图所示：

![社保管理表关系](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-007-_1-参保方案"></a>

### 1. 参保方案

参保方案，由 HrmInsuranceSchemeController 提供接口（`/hrm/insurance/scheme`）。主表保存方案范围，项目子表保存养老、医疗、失业、工伤、生育和公积金等缴费规则。

<a id="article-007-_1-1-主表表结构"></a>

#### 1.1 主表表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `hrm_insurance_scheme` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '方案编号',

  `name` varchar(64) NOT NULL COMMENT '方案名称',
  `area_id` int DEFAULT NULL COMMENT '参保城市编号',
  `household_type` varchar(64) DEFAULT NULL COMMENT '户籍类型',
  `type` tinyint NOT NULL COMMENT '方案类型',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 社保方案';
```

① `area_id` 使用平台地区编号，保存时会**归一到城市级**；`household_type` 用于区分当地不同户籍口径。

② 枚举 `type` 方案类型（`HrmInsuranceSchemeTypeEnum`），对应字典 `hrm_insurance_scheme_type`：

| 值 | 枚举 | 说明 | 计算方式 |
| --- | --- | --- | --- |
| 1 | `PROPORTION` | 比例 | 公司 / 个人金额 = 缴纳基数 × 对应比例 |
| 2 | `AMOUNT` | 固定金额 | 直接使用项目中填写的公司 / 个人金额 |

③ `name` 方案名称由 Service 校验唯一。**已被员工当前资料或任意月度记录引用的方案不能删除**。

---

该表包含一个子表：

- `hrm_insurance_scheme_project`（社保方案项目）：在新增 / 编辑弹窗中维护，至少包含一个社保项目。

<a id="article-007-_1-2-子表结构"></a>

#### 1.2 子表结构

```sql
CREATE TABLE `hrm_insurance_scheme_project` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '项目编号',

  `scheme_id` bigint NOT NULL COMMENT '方案编号',

  `type` tinyint NOT NULL COMMENT '项目类型',
  `name` varchar(64) NOT NULL COMMENT '项目名称',
  `base_amount` decimal(12,2) DEFAULT NULL COMMENT '缴纳基数',
  `corporate_rate` decimal(10,2) DEFAULT NULL COMMENT '公司比例',
  `personal_rate` decimal(10,2) DEFAULT NULL COMMENT '个人比例',
  `corporate_amount` decimal(12,2) DEFAULT NULL COMMENT '公司金额',
  `personal_amount` decimal(12,2) DEFAULT NULL COMMENT '个人金额',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 社保方案项目';
```

① `scheme_id` 关联 `hrm_insurance_scheme` 表的 `id` 字段。

② 枚举 `type` 项目类型（`HrmInsuranceProjectTypeEnum`），对应字典 `hrm_insurance_project_type`：`1~9` 属于社保（养老保险、医疗保险、失业保险、工伤保险、生育保险、补充大病医疗、补充养老、残保金、社保自定义），`10~11` 属于公积金（公积金、公积金自定义）。

③ **标准项目类型在同一方案内不能重复**，自定义项目（`9`、`11`）可以配置多个。

方案修改与历史快照

修改方案时，系统**逻辑删除旧方案及项目，再创建新版本**，并把员工当前资料和员工月记录的 `scheme_id` 改指向新方案。

历史月记录的 `projects` JSON 和金额**不会重算**，因此历史缴费口径仍以当月快照为准。

<a id="article-007-_1-3-管理后台"></a>

#### 1.3 管理后台

对应 [HRM 人力资源 -> 社保管理 -> 社保配置 -> 社保方案] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/insurance/scheme` 目录。

<a id="article-007-列表"></a>

##### 列表

展示参保城市、公司 / 个人社保与公积金合计、当前使用人数和历史月记录数。

![管理后台 - 社保方案](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E7%A4%BE%E4%BF%9D%E6%96%B9%E6%A1%88.png)

<a id="article-007-新增"></a>

##### 新增

通过弹窗 `InsuranceSchemeForm.vue` 完成。表单上半部分是方案基础信息（方案名称、参保城市、户籍类型、方案类型），下半部分是项目子表。

选择参保城市和户籍后，可通过 HrmInsuranceStandardController 加载**标准参保方案**一键带出项目，也可以直接添加社保、公积金和自定义项目。比例方式填写基数及公司 / 个人比例，表单自动计算金额；固定金额方式直接填写公司和个人金额。

![管理后台 - 社保方案新增](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E7%A4%BE%E4%BF%9D%E6%96%B9%E6%A1%88%E6%96%B0%E5%A2%9E.png)

<a id="article-007-修改"></a>

##### 修改

弹窗结构与新增相同。如上文所述，保存时实际是「逻辑删除旧版本 + 创建新版本」，并把引用方迁移到新方案。

<a id="article-007-删除"></a>

##### 删除

后端会同时删除方案项目；只要员工当前资料或任意月度记录仍引用该方案，就会拒绝删除。

标准参保数据

标准数据来自外部公开站点，并缓存非空结果 7 天；第三方超时或解析失败时返回空列表，不阻塞手工配置。HR 仍需核验当地最新基数、比例和上下限。

<a id="article-007-_2-员工参保资料"></a>

### 2. 员工参保资料

员工参保资料，由 HrmInsuranceEmployeeInfoController 提供接口（`/hrm/insurance/employee-info`）。它嵌入员工详情页，**不设置独立列表菜单**。

<a id="article-007-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `hrm_insurance_employee_info` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',
  `scheme_id` bigint DEFAULT NULL COMMENT '当前参保方案编号',

  `first_social_security` bit NOT NULL DEFAULT 0 COMMENT '是否首次参保',
  `first_accumulation_fund` bit NOT NULL DEFAULT 0 COMMENT '是否首次缴纳公积金',
  `social_security_number` varchar(64) DEFAULT NULL COMMENT '社保账号',
  `accumulation_fund_number` varchar(64) DEFAULT NULL COMMENT '公积金账号',
  `social_security_start_month` datetime DEFAULT NULL COMMENT '社保起缴月份',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工参保资料';
```

① `employee_id` 关联 `hrm_employee` 表的 `id` 字段，业务上**每名员工只有一份当前资料**；`scheme_id` 关联当前参保方案。

② 设置参保方案要求员工状态为**正式或试用**，且入职状态为**在职或待离职**。

③ `social_security_start_month` 保存为当月 1 日零点。生成首个月记录时该字段若为空，系统会自动回填月表月份。

<a id="article-007-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [HRM 人力资源 -> 员工管理 -> 员工档案] 的员工详情页「工资社保」页签的「社保资料」区域，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/employee/detail` 目录。

<a id="article-007-查看"></a>

##### 查看

`EmployeeInsuranceInfo.vue` 展示当前参保方案、是否首次参保、社保 / 公积金账号和起缴月份。没有资料时显示待完善状态，**不会创建空记录**。

![管理后台 - 员工参保资料](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E5%91%98%E5%B7%A5%E5%8F%82%E4%BF%9D%E8%B5%84%E6%96%99.png)

<a id="article-007-编辑"></a>

##### 编辑

点击【编辑】打开 `EmployeeInsuranceInfoForm.vue`，方案下拉复用 `InsuranceSchemeSelect.vue`。表单维护是否首次参保、两个账号和当前方案，**起缴月份只读**。保存时首次新建资料，再次保存则更新同一员工记录。

![管理后台 - 员工参保资料编辑](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E5%91%98%E5%B7%A5%E5%8F%82%E4%BF%9D%E8%B5%84%E6%96%99%E7%BC%96%E8%BE%91.png)

<a id="article-007-批量设置方案"></a>

##### 批量设置方案

在员工列表勾选员工后，可打开 `EmployeeInsuranceSchemeForm.vue` 统一选择参保方案，并反馈成功数和失败数。

该操作**只修改员工当前方案**：后续新建的月份会采用新方案，已经生成的月份仍以各自快照为准。

![管理后台 - 批量设置参保方案](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E6%89%B9%E9%87%8F%E8%AE%BE%E7%BD%AE%E5%8F%82%E4%BF%9D%E6%96%B9%E6%A1%88.png)

<a id="article-007-_3-月度社保"></a>

### 3. 月度社保

月表，由 HrmInsuranceMonthRecordController 提供接口（`/hrm/insurance/month-record`）；员工月记录，由 HrmInsuranceMonthEmployeeRecordController 提供接口（`/hrm/insurance/month-employee-record`）。月表保存月份、汇总和归档状态，员工月记录保存当月项目快照。

<a id="article-007-_3-1-主表表结构"></a>

#### 3.1 主表表结构

```sql
CREATE TABLE `hrm_insurance_month_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '月表编号',

  `title` varchar(128) DEFAULT NULL COMMENT '标题',
  `year` int NOT NULL COMMENT '年份',
  `month` int NOT NULL COMMENT '月份',
  `status` tinyint DEFAULT NULL COMMENT '状态',

  `insured_employee_count` int DEFAULT NULL COMMENT '参保人数',
  `stopped_employee_count` int DEFAULT NULL COMMENT '停保人数',
  `personal_insurance_amount` decimal(12,2) DEFAULT NULL COMMENT '个人社保',
  `personal_provident_fund_amount` decimal(12,2) DEFAULT NULL COMMENT '个人公积金',
  `corporate_insurance_amount` decimal(12,2) DEFAULT NULL COMMENT '公司社保',
  `corporate_provident_fund_amount` decimal(12,2) DEFAULT NULL COMMENT '公司公积金',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 月度社保表';
```

① 枚举 `status` 月表状态（`HrmInsuranceMonthStatusEnum`，字典 `hrm_insurance_month_status`：0 = 未归档，1 = 已归档）。详见 [§3.3 状态流转](12-HRM%20%E6%89%8B%E5%86%8C.md#article-007-_3-3-状态流转)。

② 人数与四类金额均由 `updateMonthRecordSummary` 按员工月记录**自动汇总**，不需要前端传入；汇总时**只累计正常参保**的记录。

---

该表包含一个子表：

- `hrm_insurance_month_employee_record`（员工月度社保记录）：在月表详情页维护，保存该员工当月的项目快照与金额。

<a id="article-007-_3-2-子表结构"></a>

#### 3.2 子表结构

```sql
CREATE TABLE `hrm_insurance_month_employee_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '员工月记录编号',

  `month_record_id` bigint NOT NULL COMMENT '月表编号',
  `employee_id` bigint NOT NULL COMMENT '员工编号',
  `scheme_id` bigint DEFAULT NULL COMMENT '方案编号',

  `year` int NOT NULL COMMENT '年份',
  `month` int NOT NULL COMMENT '月份',
  `status` tinyint DEFAULT NULL COMMENT '参保状态',

  `personal_insurance_amount` decimal(12,2) DEFAULT NULL COMMENT '个人社保',
  `personal_provident_fund_amount` decimal(12,2) DEFAULT NULL COMMENT '个人公积金',
  `corporate_insurance_amount` decimal(12,2) DEFAULT NULL COMMENT '公司社保',
  `corporate_provident_fund_amount` decimal(12,2) DEFAULT NULL COMMENT '公司公积金',
  `projects` varchar(10000) NOT NULL COMMENT '当月参保项目快照 JSON',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工月度社保记录';
```

① `month_record_id` 关联月表，`employee_id` 关联员工，`scheme_id` 关联**生成快照时采用的方案**。冗余的 `year` / `month` 便于员工历史和薪资按月查询。

② 枚举 `status` 参保状态（`HrmInsuranceEmployeeStatusEnum`），对应字典 `hrm_insurance_emp_status`：0 停保、1 正常。停保记录继续保留，但不计入参保人数和四类金额；未归档月可把同月停保员工重新添加为正常。

③ `projects` 保存项目类型、名称、基数、公司 / 个人比例和金额。月表生成后，**修改当前方案不会重算该 JSON**。

projects JSON 字段结构

```json
[
  {
    "schemeProjectId": 31,
    "type": 1,
    "name": "养老保险",
    "baseAmount": 8000.00,
    "corporateRate": 16.00,
    "personalRate": 8.00,
    "corporateAmount": 1280.00,
    "personalAmount": 640.00
  },
  {
    "schemeProjectId": 36,
    "type": 10,
    "name": "公积金",
    "baseAmount": 8000.00,
    "corporateRate": 12.00,
    "personalRate": 12.00,
    "corporateAmount": 960.00,
    "personalAmount": 960.00
  }
]
```

① `type` 项目类型（`HrmInsuranceProjectTypeEnum`）：1 养老保险、2 医疗保险、3 失业保险、4 工伤保险、5 生育保险、6 补充大病医疗、7 补充养老、8 残保金、9 社保自定义、10 公积金、11 公积金自定义。**10、11 归入公积金金额，其余归入社保金额**，分别汇总到记录上的四个金额字段。

② `schemeProjectId` 指向生成快照时的 `hrm_insurance_scheme_project`，只用于追溯来源；按金额配置的项目 `corporateRate`、`personalRate` 为空。

③ 这份快照没有独立编号和生命周期，由 `HrmInsuranceMonthEmployeeRecordDO` 的内嵌对象承载，随员工月度记录整体保存。调整基数或比例时重写整个数组。

<a id="article-007-_3-3-状态流转"></a>

#### 3.3 状态流转

月度社保表生命周期由 HrmInsuranceMonthRecordServiceImpl 控制。状态枚举 `HrmInsuranceMonthStatusEnum`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `UNARCHIVED` | 未归档 | 添加员工、调整、停保、创建次月、删除 |
| 1 | `ARCHIVED` | 已归档 | — |

状态流转说明

```text
创建首月 ──→ 未归档(0) ──创建次月──→ 已归档(1)（终态，只读）
                                    │
                                    └──→ 新的未归档(0) 月份
```

- **创建首月**（`createFirstMonthRecord`）：选择起始年月后创建第一张月表，并按员工参保资料生成员工月记录。全局只允许创建一次。
- **维护员工月记录**（`createMonthEmployeeRecordList` / `updateMonthEmployeeRecord` / `stopMonthEmployeeRecordList`）：仅未归档月可添加员工、调整项目金额和停保。每次变更后由 `updateMonthRecordSummary` 重新汇总月表人数与金额。
- **创建次月**（`createNextMonthRecord`）：当前月归档并变为只读，同时复制正常参保员工生成下一月记录。
- **删除**（`deleteMonthRecord`）：仅**最新且未归档**的月表可删除，删除后上一月恢复为当前月。已归档月表不可删除，避免破坏历史缴费口径。

<a id="article-007-_3-4-管理后台"></a>

#### 3.4 管理后台

对应 [HRM 人力资源 -> 社保管理 -> 社保表] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/insurance/month-record` 目录。

<a id="article-007-月份列表"></a>

##### 月份列表

按年份查询月表，展示参保 / 停保人数和公司 / 个人合计。点击月份进入详情页。

![管理后台 - 月度社保](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E6%9C%88%E5%BA%A6%E7%A4%BE%E4%BF%9D.png)

<a id="article-007-创建首月"></a>

##### 创建首月

系统尚无月表时，点击【创建首月】打开 `InsuranceFirstMonthForm.vue` 选择起始年月（`createFirstMonthRecord`）。系统为符合条件且已设置参保方案的员工生成首月快照，并在必要时回填员工的起缴月份。

![管理后台 - 创建首月社保表](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E5%88%9B%E5%BB%BA%E9%A6%96%E6%9C%88%E7%A4%BE%E4%BF%9D.png)

<a id="article-007-创建次月"></a>

##### 创建次月

已有月表后，点击【创建次月】并确认（`createNextMonthRecord`）。系统把当前月**归档**，按自然月创建下一月，并根据员工当前方案生成新快照，完成后进入新月份详情。**没有独立的归档按钮**，归档由创建次月触发。

<a id="article-007-员工明细"></a>

##### 员工明细

月表详情页可按姓名、方案、参保城市和参保状态筛选员工。点击员工姓名打开 `InsuranceMonthEmployeeDetail.vue`，查看当月项目、公司 / 个人金额和汇总。

![管理后台 - 月度社保人员明细](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E6%9C%88%E5%BA%A6%E7%A4%BE%E4%BF%9D-%E4%BA%BA%E5%91%98%E6%98%8E%E7%BB%86.png)

<a id="article-007-添加员工"></a>

##### 添加员工

未归档月点击【添加员工】打开 `InsuranceAddEmployeeForm.vue`。表单先排除当月已参保员工，再批量生成快照；同月已停保的员工重新添加后恢复正常参保。

![管理后台 - 月度社保添加员工](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E6%9C%88%E5%BA%A6%E7%A4%BE%E4%BF%9D-%E6%B7%BB%E5%8A%A0%E5%91%98%E5%B7%A5.png)

<a id="article-007-调整与停保"></a>

##### 调整与停保

单人调整使用 `InsuranceEmployeeRecordForm.vue`，可切换参保方案并修改项目基数、比例或金额；勾选员工后可通过 `InsuranceBatchEmployeeRecordForm.vue` 批量修改方案，或直接执行【停止参保】。每次变更都会重新汇总月表的人数和四类金额。

![管理后台 - 月度社保调整](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E6%9C%88%E5%BA%A6%E7%A4%BE%E4%BF%9D-%E8%B0%83%E6%95%B4.png)

<a id="article-007-删除当前月"></a>

##### 删除当前月

**只有最新且未归档**的月份可以删除（`deleteMonthRecord`），且系统至少保留一张月表。删除成功后，上一月恢复为未归档，可继续调整。

与薪资的衔接

薪资按年月读取状态为**正常**的员工月记录，把个人 / 企业社保和公积金同步为工资项。

调整未归档社保月后，需要在薪资侧重新核算；已生成的月工资快照不会自动变化，详见 [《【薪资】月度工资、工资条》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009)。

<a id="article-007-_4-我的社保"></a>

### 4. 我的社保

员工端「我的社保」，由 HrmPortalInsuranceController 提供只读接口（`/hrm/portal/insurance/record`），根据当前 `system_users.id` 反查 `hrm_employee.user_id`，只允许访问本人记录。

<a id="article-007-_4-1-员工端"></a>

#### 4.1 员工端

对应 [HRM 人力资源 -> HRM 员工端 -> 我的社保] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/portal/insurance` 目录。

<a id="article-007-按年查询"></a>

##### 按年查询

页面默认查询最近有数据的年份，展示各月方案、参保状态和公司 / 个人金额。年份选择范围从本人的首个参保年份开始。

![员工端 - 我的社保](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E6%88%91%E7%9A%84%E7%A4%BE%E4%BF%9D.png)

<a id="article-007-查看详情"></a>

##### 查看详情

点击【查看详情】打开 `InsuranceRecordDetail.vue`，读取当月 `projects` 快照，展示每个社保、公积金项目的基数、比例和金额。后端会校验该月记录属于当前账号绑定的员工，页面**不提供修改操作**。

![员工端 - 我的社保详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A4%BE%E4%BF%9D/%E6%88%91%E7%9A%84%E7%A4%BE%E4%BF%9D-%E8%AF%A6%E6%83%85.png)

[上一篇：【考勤】考勤管理](#article-006) · [下一篇：【薪资】计薪设置、薪资档案](#article-008) · [返回目录](#目录)

---

<a id="article-008"></a>

## 8. 【薪资】计薪设置、薪资档案

原文：[【薪资】计薪设置、薪资档案](https://cloud.iocoder.cn/hrm/salary/config/)

计薪设置与薪资档案模块，由 `my-music-module-hrm` 后端模块的 `salary.config`、`salary.employeeinfo` 包实现，前端实现在 `@/views/hrm/salary/config`、`@/views/hrm/salary/employee-info` 目录。

薪资是 HRM 中表最多、链路最长的模块，共 13 张表，按「**计薪设置 → 薪资档案 → 月度工资 → 工资条**」四段组织。本文解决的是前两段，也就是「**按什么规则算、每个人算多少**」：

- **计薪设置**：计薪周期、计税规则、薪资组、工资项和调薪模板，配置一次后长期沿用。
- **薪资档案与调薪**：员工当前薪资 + 定薪调薪记录，支持立即或未来生效。

五类计薪设置的职责与约束如下，下文按此顺序逐个展开：

| 小节 | 表 | 职责 | 关键约束 |
| --- | --- | --- | --- |
| [§1 计薪周期](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008-_1-计薪周期) | `hrm_salary_config` | 每月算哪一段时间的工资 | 每租户仅一套，初始化后周期只读 |
| [§2 计税规则](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008-_2-计税规则) | `hrm_salary_tax_rule` | 个税按什么口径算 | 被薪资组引用时不可删除 |
| [§3 薪资组](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008-_3-薪资组) | `hrm_salary_group` | 谁参与核算、用哪套计税规则 | 未命中薪资组的员工不参与核算 |
| [§4 工资项](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008-_4-工资项) | `hrm_salary_option_template`、`hrm_salary_option` | 工资由哪些项目构成 | 标准目录平台维护，租户项 `code` 唯一 |
| [§5 调薪模板](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008-_5-调薪模板) | `hrm_salary_change_template` | 定薪、调薪时允许改哪些项 | 默认模板不可删除 |

配置就绪后的月度核算与工资条发放，详见 [《【薪资】月度工资、工资条》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009)。

本文涉及表如下图所示：

![薪资模块表关系](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-008-_1-计薪周期"></a>

### 1. 计薪周期

计薪周期，由 HrmSalaryConfigController 提供接口（`/hrm/salary/config`），对应 `hrm_salary_config` 表。

首次初始化计薪周期时，系统会**同时创建第一张「未核算」的月度工资表**，因此计薪周期是薪资模块的启动开关。

<a id="article-008-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段，下同；需要说明唯一约束时保留 `tenant_id`，JSON 字段由 TypeHandler 完成对象转换

```sql
CREATE TABLE `hrm_salary_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `cycle_start_day` int DEFAULT NULL COMMENT '计薪周期开始日',
  `cycle_end_day` int DEFAULT NULL COMMENT '计薪周期结束日',
  `start_year` int DEFAULT NULL COMMENT '起始年份',
  `start_month` int DEFAULT NULL COMMENT '起始月份',

  `social_security_month_type` tinyint DEFAULT NULL COMMENT '社保对应月份',

  `tenant_id` bigint NOT NULL DEFAULT 0 COMMENT '租户编号',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_hrm_salary_config_tenant_id` (`tenant_id`)
) ENGINE=InnoDB COMMENT='HRM 薪资配置';
```

① `tenant_id` 唯一，因此**每个租户只能初始化一套计薪周期**。

② `cycle_start_day` 为 1 时，`cycle_end_day` 保存为 31；否则结束日为「开始日减 1」，即自然月跨月计薪。初始化后开始日、结束日和起始年月**只读**，只允许调整社保对应月份。

③ 枚举 `social_security_month_type` 社保对应月份（`HrmSalarySocialSecurityMonthTypeEnum`）：0 上月、1 当月、2 次月。核算时按该配置读取对应月份的社保记录。

<a id="article-008-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [HRM 人力资源 -> 薪资管理 -> 薪资设置 -> 计薪设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/salary/config` 目录。

<a id="article-008-初始化计薪周期"></a>

##### 初始化计薪周期

首次进入 `config/index.vue` 时填写计薪周期开始日、工资起始年月和社保对应月份。保存后，系统同时创建首张月度工资表。

![管理后台 - 计薪设置](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%AE%A1%E8%96%AA%E8%AE%BE%E7%BD%AE.png)

<a id="article-008-修改计薪周期"></a>

##### 修改计薪周期

初始化后，**开始日、结束日和起始年月只读**，只允许修改社保对应月份。

<a id="article-008-_2-计税规则"></a>

### 2. 计税规则

计税规则，由 HrmSalaryTaxRuleController 提供接口（`/hrm/salary/tax-rule`），对应 `hrm_salary_tax_rule` 表。薪资组通过它决定员工按哪套口径计算个税。

<a id="article-008-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `hrm_salary_tax_rule` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(64) NOT NULL COMMENT '计税规则名称',
  `type` tinyint DEFAULT NULL COMMENT '计税类型',
  `tax_enabled` bit DEFAULT NULL COMMENT '是否计税',
  `threshold` decimal(12,2) DEFAULT NULL COMMENT '起征阈值',
  `decimal_scale` int DEFAULT NULL COMMENT '保留小数位数',
  `cycle_type` tinyint DEFAULT NULL COMMENT '计税周期类型',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 计税规则';
```

① 枚举 `type` 计税类型（`HrmSalaryTaxTypeEnum`，字典 `hrm_salary_tax_type`）：1 工资薪金所得税、2 劳务报酬所得税、3 不计税。税率档位由 `HrmSalaryTaxRateEnum` 内置（工资薪金 7 级、劳务报酬 3 级），不需要在页面维护。

② `tax_enabled = 0` 时不计算个税；启用后由 `threshold` 起征阈值、`decimal_scale` 保留小数位数和 `cycle_type` 计税周期共同决定计税口径。

③ 枚举 `cycle_type` 计税周期（`HrmSalaryTaxCycleTypeEnum`）：1 上年 12 月至本年 11 月、2 本年 1 月至 12 月。

④ 薪资组通过 `tax_rule_id` 选用规则。

<a id="article-008-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [HRM 人力资源 -> 薪资管理 -> 薪资设置 -> 计税规则] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/salary/config/tax-rule` 目录。

<a id="article-008-列表"></a>

##### 列表

`tax-rule/index.vue` 展示规则名称、个税类型、起征点和**被薪资组使用的数量**，最后一列用于判断能否删除。

![管理后台 - 计税规则](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%AE%A1%E7%A8%8E%E8%A7%84%E5%88%99.png)

<a id="article-008-新增-修改"></a>

##### 新增 / 修改

通过弹窗 `SalaryTaxRuleForm.vue` 完成，填写方案名称、个税类型、是否计税、起征点、小数位和计税周期。关闭「是否计税」后，起征点和计税周期不再生效，核算时该薪资组的员工个税按 0 处理。

![管理后台 - 新增计税规则](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%AE%A1%E7%A8%8E%E8%A7%84%E5%88%99%E6%96%B0%E5%A2%9E.png)

<a id="article-008-删除"></a>

##### 删除

**已被薪资组引用的规则不能删除**，需要先把引用它的薪资组改绑到其它规则。

<a id="article-008-_3-薪资组"></a>

### 3. 薪资组

薪资组，由 HrmSalaryGroupController 提供接口（`/hrm/salary/group`），对应 `hrm_salary_group` 表。它把员工和计税规则绑在一起，是**员工能否参与月度核算的前提**。

<a id="article-008-_3-1-表结构"></a>

#### 3.1 表结构

```sql
CREATE TABLE `hrm_salary_group` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(64) NOT NULL COMMENT '薪资组名称',
  `salary_standard` decimal(12,2) DEFAULT NULL COMMENT '月计薪标准天数',
  `change_rule` varchar(255) DEFAULT NULL COMMENT '转正、调薪月计算规则',

  `dept_ids` varchar(20000) DEFAULT NULL COMMENT '适用部门编号 JSON',
  `employee_ids` varchar(20000) DEFAULT NULL COMMENT '适用员工编号 JSON',
  `tax_rule_id` bigint DEFAULT NULL COMMENT '计税规则编号',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 薪资组';
```

① `dept_ids` 关联 `system_dept` 表，`employee_ids` 关联 `hrm_employee` 表，`tax_rule_id` 关联 `hrm_salary_tax_rule` 表。

② 员工先按 `employee_ids` **精确匹配**，再按所在部门及父部门匹配。**未命中任何薪资组的员工不能参与月度核算**，核算前的准备检查会把这些员工列出来。

③ `salary_standard` 月计薪标准天数用于按天折算，当前由后端固定写入 21.75；`change_rule` 同样由后端写入固定说明，不作为用户可配置的分支规则。转正月、调薪月会按周期内每天生效的薪资档案自动混合计算。

<a id="article-008-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [HRM 人力资源 -> 薪资管理 -> 薪资设置 -> 薪资组设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/salary/config/group` 目录。

<a id="article-008-列表-2"></a>

##### 列表

`group/index.vue` 展示薪资组名称、所用计税规则和适用范围。

![管理后台 - 薪资组](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%96%AA%E8%B5%84%E7%BB%84.png)

<a id="article-008-新增-修改-2"></a>

##### 新增 / 修改

通过弹窗 `SalaryGroupForm.vue` 完成，填写薪资组名称、计税规则、部门范围和员工范围；「计薪标准」和「调薪规则」两项**只读展示**，分别是固定的 21.75 天 / 月，以及转正、调薪生效日前后工资混合计算的说明。

保存适用范围时，后端会**从其它薪资组移除重复**的部门和员工，保证一名员工只命中一个薪资组。

![管理后台 - 新增薪资组](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%96%AA%E8%B5%84%E7%BB%84%E6%96%B0%E5%A2%9E.png)

<a id="article-008-_4-工资项"></a>

### 4. 工资项

工资项，由 HrmSalaryOptionController 提供接口（`/hrm/salary/option`），用**两张表**保存：`hrm_salary_option_template` 是平台统一维护的标准目录，`hrm_salary_option` 是各租户实际启用的工资项。租户通过「同步标准项」把标准目录复制或补齐到自己的工资项中。

<a id="article-008-_4-1-标准目录表结构"></a>

#### 4.1 标准目录表结构

```sql
CREATE TABLE `hrm_salary_option_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` int NOT NULL COMMENT '标准工资项编码',
  `parent_code` int NOT NULL DEFAULT 0 COMMENT '父工资项编码',
  `name` varchar(64) NOT NULL COMMENT '工资项名称',

  `type` tinyint NOT NULL DEFAULT 1 COMMENT '工资项类型',
  `system_flag` bit NOT NULL DEFAULT 0 COMMENT '是否系统默认项',
  `tax_enabled` bit NOT NULL DEFAULT 1 COMMENT '是否计税',
  `visible` bit NOT NULL DEFAULT 1 COMMENT '是否显示',
  `calculate_enabled` bit NOT NULL DEFAULT 1 COMMENT '是否参与计算',
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_hrm_salary_option_template_code` (`code`)
) ENGINE=InnoDB COMMENT='HRM 标准工资项目录';
```

标准目录**不带 `tenant_id`**，由平台统一维护。`code` 全局唯一，`parent_code` 指向同表 `code`，用于组织工资项树；标准编码见 `HrmSalaryOptionCodeEnum`，其中应发工资、应税工资、个人所得税、实发工资和各项累计值属于**系统计算项**（`COMPUTED_CODES`），不允许手工填写。

<a id="article-008-_4-2-租户工资项表结构"></a>

#### 4.2 租户工资项表结构

```sql
CREATE TABLE `hrm_salary_option` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` int NOT NULL COMMENT '工资项编码',
  `parent_code` int NOT NULL DEFAULT 0 COMMENT '父工资项编码',
  `name` varchar(64) NOT NULL COMMENT '工资项名称',
  `template_id` bigint DEFAULT NULL COMMENT '标准工资项目录编号',

  `type` tinyint NOT NULL DEFAULT 1 COMMENT '工资项类型',
  `system_flag` bit NOT NULL DEFAULT 0 COMMENT '是否系统默认项',
  `tax_enabled` bit NOT NULL DEFAULT 1 COMMENT '是否计税',
  `visible` bit NOT NULL DEFAULT 1 COMMENT '是否显示',
  `calculate_enabled` bit NOT NULL DEFAULT 1 COMMENT '是否参与计算',
  `enabled` bit NOT NULL DEFAULT 1 COMMENT '是否启用',
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',

  `tenant_id` bigint NOT NULL DEFAULT 0 COMMENT '租户编号',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_hrm_salary_option_tenant_code` (`tenant_id`, `code`)
) ENGINE=InnoDB COMMENT='HRM 租户工资项';
```

① `template_id` 关联 `hrm_salary_option_template` 表的 `id` 字段；`tenant_id + code` 唯一，`parent_code` 指向同租户的父项编码。

② 枚举 `type` 工资项类型（`HrmSalaryOptionTypeEnum`，字典 `hrm_salary_option_type`）：0 减项、1 加项、2 计算项。

③ 三个开关的职责不同：`enabled` 控制企业是否使用该项，`visible` 控制工资表和工资条是否展示，`calculate_enabled` 控制是否参与汇总计算。

<a id="article-008-_4-3-管理后台"></a>

#### 4.3 管理后台

对应 [HRM 人力资源 -> 薪资管理 -> 薪资设置 -> 工资表设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/salary/config/option` 目录。

<a id="article-008-列表-3"></a>

##### 列表

`option/index.vue` 按「企业可选项」和「系统默认项」两个页签展示工资项树：

- **企业可选项**：通过「分类状态」控制分类是否启用；分类停用后，其下工资项不再作为定薪、调薪候选项。分类启用后，可添加标准项或自定义薪资项。
- **系统默认项**：计薪过程需要的预置项目，通过「显示状态」控制明细是否展示；关闭显示不等于停用，也不会停止计薪，不能新增或删除。

两个页签的开关含义不同，均**直接在行内切换**，不需要打开表单。加班工资、迟到扣款、早退扣款、旷工扣款、假期扣款、缺卡扣款和综合扣款属于计薪项目，不作为员工定薪、调薪的候选项，与其显示状态无关。

![管理后台 - 企业可选项](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E5%B7%A5%E8%B5%84%E9%A1%B9.png)

<a id="article-008-同步标准项"></a>

##### 同步标准项

点击【同步标准薪资项】，补齐本租户缺少的标准工资项，并更新已有标准项的名称、分类等属性；保留已有项的启用和显示设置，不会自动重新启用已停用项目。

已移除的标准项，可在启用的分类下点击【添加薪资项】重新添加。目录没有新增或变更时，同步后列表可能不变。

工资表的明细列使用创建或重新核算时保存的表头。修改显示设置后，在新建或重新核算工资表时生效；查看历史工资表仍使用原表头，不会因当前配置变化而改写历史记录。分类下没有可见明细时，不展示该分类列。

<a id="article-008-新增"></a>

##### 新增

在某个分类下点击新增，打开 `SalaryOptionForm.vue`，只需填写工资项名称和备注——**工资项分类由入口带入且不可修改**，所以该表单只支持新增，不支持改分类。计税、参与计算等属性沿用分类的默认值。

![管理后台 - 新增工资项](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E5%B7%A5%E8%B5%84%E9%A1%B9%E6%96%B0%E5%A2%9E.png)

<a id="article-008-删除与停用"></a>

##### 删除与停用

企业可选项中，同一个【删除】按钮对两类工资项行为不同：标准项只会停用，保留记录，可从分类的【添加薪资项】中重新添加；自定义项会逻辑删除。系统默认项不提供删除操作。

<a id="article-008-_5-调薪模板"></a>

### 5. 调薪模板

调薪模板，由 HrmSalaryChangeTemplateController 提供接口（`/hrm/salary/change-template`），对应 `hrm_salary_change_template` 表。它决定定薪、调薪表单上**允许调整哪些工资项**。

<a id="article-008-_5-1-表结构"></a>

#### 5.1 表结构

```sql
CREATE TABLE `hrm_salary_change_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(64) NOT NULL COMMENT '调薪模板名称',
  `default_status` bit NOT NULL DEFAULT 0 COMMENT '是否默认模板',
  `options` varchar(4000) DEFAULT NULL COMMENT '可调整工资项 JSON',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 调薪模板';
```

`options` 保存工资项的 `code` 与名称快照，用于**限定定薪、调薪表单可编辑的项目**。同一租户只有一条默认模板：默认模板可以修改，也可以把其它模板设为默认，但当前默认模板不能删除。

<a id="article-008-_5-2-管理后台"></a>

#### 5.2 管理后台

对应 [HRM 人力资源 -> 薪资管理 -> 薪资设置 -> 调薪模板] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/salary/config/change-template` 目录。

<a id="article-008-列表-4"></a>

##### 列表

`change-template/index.vue` 展示模板名称、是否默认模板和包含的调薪项。

![管理后台 - 调薪模板](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%B0%83%E8%96%AA%E6%A8%A1%E6%9D%BF.png)

<a id="article-008-新增-修改-3"></a>

##### 新增 / 修改

通过弹窗 `SalaryChangeTemplateForm.vue` 完成，填写模板名称、是否设为默认模板，并勾选允许调整的调薪项。把某个模板设为默认后，原默认模板自动取消默认。

![管理后台 - 新增调薪模板](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%B0%83%E8%96%AA%E6%A8%A1%E6%9D%BF%E6%96%B0%E5%A2%9E.png)

<a id="article-008-删除-2"></a>

##### 删除

**当前默认模板不能删除**，需要先把其它模板设为默认。

<a id="article-008-_6-薪资档案与调薪"></a>

### 6. 薪资档案与调薪

员工当前薪资，由 HrmSalaryEmployeeInfoController 提供接口（`/hrm/salary/employee-info`）；定薪、调薪和未来变更记录，由 HrmSalaryChangeRecordController 提供查询、取消和删除接口（`/hrm/salary/change-record`）。

两张表的 `employee_id` 都关联 `hrm_employee` 表，不直接关联后台账号。

<a id="article-008-_6-1-主表表结构"></a>

#### 6.1 主表表结构

```sql
CREATE TABLE `hrm_salary_employee_info` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `change_type` tinyint DEFAULT NULL COMMENT '变更类型',
  `change_reason` tinyint DEFAULT NULL COMMENT '变更原因',
  `effect_time` datetime DEFAULT NULL COMMENT '生效时间',

  `regular_salary` decimal(12,2) DEFAULT NULL COMMENT '正式工资',
  `probation_salary` decimal(12,2) DEFAULT NULL COMMENT '试用期工资',
  `salary_options` varchar(20000) DEFAULT NULL COMMENT '正式工资项快照 JSON',
  `probation_salary_options` varchar(20000) DEFAULT NULL COMMENT '试用期工资项快照 JSON',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_hrm_salary_employee_info_employee_id` (`employee_id`)
) ENGINE=InnoDB COMMENT='HRM 员工薪资档案';
```

① `employee_id` 唯一，**每名员工只有一份当前有效薪资档案**；历史和未来薪资保存在 `hrm_salary_change_record` 中。

② 枚举 `change_type` 变更类型（`HrmSalaryEmployeeInfoChangeTypeEnum`，字典 `hrm_salary_change_type`）：0 未定薪、1 已定薪、2 已调薪。列表据此把操作按钮显示为【定薪】或【调薪】。

③ 枚举 `change_reason` 变更原因（`HrmSalaryChangeReasonEnum`，字典 `hrm_salary_change_reason`）：0 入职定薪、1 入职核定、2 转正、3 晋升、4 调动、5 年中调薪、6 年度调薪、7 特别调薪、8 其他。

④ `salary_options`、`probation_salary_options` 是工资项 JSON 快照。**后续修改工资项配置不会回写已生效的薪资记录**。

salary_options JSON 字段结构

正式工资项与试用期工资项结构相同，分别保存在 `salary_options` 和 `probation_salary_options` 列中：

```json
[
  { "code": 1001, "name": "基本工资", "value": 8000.00 },
  { "code": 1002, "name": "岗位工资", "value": 2000.00 },
  { "code": 1003, "name": "绩效工资", "value": 3000.00 }
]
```

① `code` 对应租户工资项 `hrm_salary_option.code`，`name` 是提交当时的名称快照，因此工资项改名不会影响历史记录。

② 数组保存员工的定薪、调薪项目。候选范围为已启用分类、已启用工资项中允许定调薪的项目（`parent_code` 为 10～90）；加班工资、考勤扣款及应发、应税、个税、实发等计薪项目不在其中。

③ 主表的 `regular_salary`、`probation_salary` 是这些 `value` 的汇总值，用于列表直接展示。

---

该表包含一张记录表：

- `hrm_salary_change_record`（定薪调薪记录）：保存每一次定薪、调薪的前后金额与工资项快照，同一员工同时只允许一条待生效记录。

<a id="article-008-_6-2-记录表结构"></a>

#### 6.2 记录表结构

```sql
CREATE TABLE `hrm_salary_change_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `employee_id` bigint NOT NULL COMMENT '员工编号',

  `type` tinyint DEFAULT NULL COMMENT '记录类型',
  `reason` tinyint DEFAULT NULL COMMENT '调整原因',
  `status` tinyint DEFAULT NULL COMMENT '状态',
  `effect_time` datetime DEFAULT NULL COMMENT '生效时间',

  `before_total` decimal(12,2) DEFAULT NULL COMMENT '调整前正式薪资',
  `after_total` decimal(12,2) DEFAULT NULL COMMENT '调整后正式薪资',
  `probation_before_total` decimal(12,2) DEFAULT NULL COMMENT '调整前试用期薪资',
  `probation_after_total` decimal(12,2) DEFAULT NULL COMMENT '调整后试用期薪资',

  `salary_options` varchar(4000) DEFAULT NULL COMMENT '正式工资项后态快照 JSON',
  `probation_salary_options` varchar(4000) DEFAULT NULL COMMENT '试用期工资项后态快照 JSON',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 定薪调薪记录';
```

① 枚举 `type` 记录类型（`HrmSalaryChangeRecordTypeEnum`）：1 定薪、2 调薪。

② 枚举 `status` 记录状态（`HrmSalaryChangeRecordStatusEnum`，字典 `hrm_salary_change_record_status`：0 = 待生效，1 = 已生效，2 = 已取消）。详见 [§6.3 状态流转](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008-_6-3-状态流转)。

③ `before_total` / `after_total` 便于列表展示变动幅度，两个工资项字段保存**变更后**的明细。

<a id="article-008-_6-3-状态流转"></a>

#### 6.3 状态流转

定薪、调薪记录的生命周期由 HrmSalaryEmployeeInfoServiceImpl 与 HrmSalaryChangeRecordServiceImpl 控制。状态枚举 `HrmSalaryChangeRecordStatusEnum`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PENDING` | 待生效 | 取消、删除 |
| 1 | `EFFECTIVE` | 已生效 | — |
| 2 | `CANCELLED` | 已取消 | 删除 |

状态流转说明

```text
立即生效：创建 ──→ 已生效(1)（同步更新 hrm_salary_employee_info）

未来生效：创建 ──→ 待生效(0) ──HrmSalaryChangeJob──→ 已生效(1)
                       │
                       └──取消──→ 已取消(2)
```

- **定薪 / 调薪**（`updateSalaryEmployeeInfo`）：生效时间为今天或过去时，立即更新当前薪资档案；未来日期只创建待生效记录。最早允许的生效日期由后端按当前月度工资表计算。
- **到期生效**（HrmSalaryChangeJob）：把到期的待生效记录写入 `hrm_salary_employee_info`，并置为已生效。
- **取消**（`cancelSalaryChangeRecord`）：仅待生效可取消。
- **删除**（`deleteSalaryChangeRecord`）：仅待生效或已取消可删除，**已生效记录不可删除**，避免破坏调薪历史。

同一员工同时只允许存在一条待生效记录。

<a id="article-008-_6-4-管理后台"></a>

#### 6.4 管理后台

对应 [HRM 人力资源 -> 薪资管理 -> 薪资档案] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/salary/employee-info` 目录。

<a id="article-008-列表-5"></a>

##### 列表

支持按姓名、工号、部门、岗位和在职状态筛选，顶部按定薪状态展示页签及数量。未建立档案的员工显示【定薪】，已有档案的员工显示【调薪】。

![管理后台 - 薪资档案](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%96%AA%E8%B5%84%E6%A1%A3%E6%A1%88.png)

<a id="article-008-定薪与调薪"></a>

##### 定薪与调薪

通过弹窗 `SalaryEmployeeInfoForm.vue` 完成，依次填写员工、记录类型、调薪模板、生效日期、调整原因和备注。选定调薪模板后，表单**只展示该模板允许调整的工资项**，并分正式、试用期两组填写；调薪时左侧同步显示调整前的金额，方便对照。

定薪、调薪候选项与调薪模板使用相同范围：只包含已启用的可定调薪工资项。选择模板后，按模板范围展示，并过滤已停用或不再允许定调薪的项目；未选择模板时，展示全部可定调薪项，仍不会带出加班工资和考勤扣款。批量调薪、Excel 导入和后端保存校验遵循同一范围。

生效日期晚于今天时，表单会提示该调整在生效前保持待生效，当前薪资档案不会提前变化。

![管理后台 - 薪资档案调薪](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%96%AA%E8%B5%84%E6%A1%A3%E6%A1%88-%E8%B0%83%E8%96%AA.png)

<a id="article-008-批量调薪"></a>

##### 批量调薪

选择多名员工后打开 `SalaryEmployeeInfoBatchForm.vue`，先用部门范围和指定员工圈定人群，再统一设置调整原因、生效日期、调薪方式（按比例 / 按金额，`HrmSalaryBatchAdjustTypeEnum`）和调薪项。批量处理中，立即生效的记录同步更新当前档案，未来记录保持待生效，接口返回每名员工的成功或失败原因。

![管理后台 - 批量调薪](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E6%89%B9%E9%87%8F%E8%B0%83%E8%96%AA.png)

<a id="article-008-excel-导入"></a>

##### Excel 导入

`SalaryEmployeeInfoImportForm.vue` 支持「固定工资导入」和「调薪导入」两种模板，上传后展示成功数和逐行失败原因。导入时会排除系统计算类的父级工资项目录（`EMPLOYEE_INFO_IMPORT_EXCLUDED_PARENT_CODES`）。

![管理后台 - 薪资档案导入](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%96%AA%E8%B5%84%E5%AF%BC%E5%85%A5.png)

<a id="article-008-薪资详情与变更记录"></a>

##### 薪资详情与变更记录

点击员工姓名进入 `employee-info/detail/index.vue`。`SalaryEmployeeInfoDetails.vue` 展示当前正式、试用期工资和工资项；`SalaryChangeRecordList.vue` 展示全部定薪、调薪记录，并提供取消、删除操作。

![管理后台 - 薪资档案详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%96%AA%E8%B5%84%E6%A1%A3%E6%A1%88-%E8%AF%A6%E6%83%85.png)

<a id="article-008-_7-与其它模块的衔接"></a>

### 7. 与其它模块的衔接

- **员工**：定薪、调薪都以 `hrm_employee.id` 为业务关联，员工入职后即可定薪，不要求绑定后台账号。
- **月度工资**：核算时读取计薪周期内生效的薪资档案，因此调薪的生效日期决定了它从哪个月开始计入工资，详见 [《【薪资】月度工资、工资条》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009)。

[上一篇：【社保】社保管理](#article-007) · [下一篇：【薪资】月度工资、工资条](#article-009) · [返回目录](#目录)

---

<a id="article-009"></a>

## 9. 【薪资】月度工资、工资条

原文：[【薪资】月度工资、工资条](https://cloud.iocoder.cn/hrm/salary/payroll/)

月度工资与工资条模块，由 `my-music-module-hrm` 后端模块的 `salary.monthrecord`、`salary.slip`、`portal.salary` 包实现，前端实现在 `@/views/hrm/salary/month-record`、`@/views/hrm/salary/slip` 和 `@/views/hrm/portal/salary` 目录。

本文是薪资链路的**运行过程**：管理端按计薪周期核算月度工资，核对无误后发放工资条并归档；员工端只查看发给本人的工资条。计薪周期、薪资组、工资项和员工薪资档案等前置配置，详见 [《【薪资】计薪设置、薪资档案》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008)。

- **月度工资**：按计薪周期核算，可同步社保、同步或导入考勤、导入累计个税。
- **工资条**：按「模板 → 发放批次 → 员工工资条」三级保存，发放时固化快照。

本文涉及表如下图所示：

![薪资模块表关系](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-009-_1-完整流转"></a>

### 1. 完整流转

计薪设置只需配置一次，之后每个月都是同一条固定跑法：**维护档案与调薪 → 核算 → 校对 → 发工资条 → 创建下月并归档**。这一节先把整条链路串起来，后面几章再按表逐段展开。

<a id="article-009-_1-1-每月发薪的节奏"></a>

#### 1.1 每月发薪的节奏

```text
（上月末）创建下月工资表
       │
       ▼
  未核算(5) ──① 维护薪资档案、等待调薪生效、准备考勤与社保数据
       │
       │ ②【核算工资】
       ▼
  已核算(11) ──③ 校对、在线编辑、重新核算（可反复）
       │
       │ ④【发送工资条】，可分多批
       ▼
  员工端可见工资条快照
       │
       │ ⑤【创建下月工资表】
       ▼
  已归档(10) ＋ 下月「未核算」工资表
```

④ 和 ⑤ 没有「必须全部发完」的后端校验，但管理后台应先核对无误、发完工资条，再创建下月。创建下月会归档本月，历史工资表仅可查看，页面不再提供补发入口。

<a id="article-009-_1-2-分步对照表"></a>

#### 1.2 分步对照表

| 步骤 | 操作人 | 入口 | 前置条件 | 结果 |
| --- | --- | --- | --- | --- |
| ① 定薪、调薪 | HR | 薪资档案 → 【定薪】【调薪】【批量调薪】 | 员工已入职 | 生成调薪记录，到达生效日期后写入薪资档案 |
| ② 核算工资 | HR | 月度工资表 → 【核算工资】 | 工资表未归档，员工已加薪资组 | 生成每人工资项快照与应发、应税、个税、实发，状态转为已核算 |
| ③ 校对与修正 | HR | 月度工资表 → 【在线编辑】【核算工资】 | 工资表未归档 | 修改叶子工资项和计薪天数，或整表重新核算 |
| ④ 发送工资条 | HR | 月度工资表 → 【发送工资条】 | 工资表已核算，员工已绑定账号 | 生成发放批次和员工工资条快照，员工端可见 |
| ⑤ 查看工资条 | 员工 | HRM 员工端 → 我的工资条 | 已收到工资条 | 打开后自动标记为已读，管理端同步看到阅读状态 |
| ⑥ 创建下月 | HR | 月度工资表 → 【创建下月工资表】 | 工资表已核算 | 本月归档只读，自动创建下月「未核算」工资表 |

其中步骤 ① 属于薪资档案的日常维护，详见 [《【薪资】计薪设置、薪资档案》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008)；本文从步骤 ② 开始展开。

<a id="article-009-_1-3-核算时的取数与覆盖顺序"></a>

#### 1.3 核算时的取数与覆盖顺序

核算（`computeMonthRecord`）会对每名计薪员工逐个取数，**后取到的数据覆盖同 `code` 的先取值**：

```text
薪资档案生效值（无档案 → 继承上月可调整工资项 → 仍无则按 0）
        │ 覆盖
        ▼
考勤数据（同步考勤统计 或 上传考勤 Excel，二选一）
        │ 覆盖
        ▼
社保数据（勾选同步时，按计薪配置定位到上月 / 当月 / 次月的社保月度表）
        │ 覆盖
        ▼
专项附加扣除 Excel、累计个税 Excel
        │
        ▼
按薪资组绑定的计税规则，算出应发、应税、个税、实发
```

| 数据 | 来源 | 说明 |
| --- | --- | --- |
| 固定工资项 | `hrm_salary_employee_info` | 取计薪周期内生效的薪资档案；缺失时继承上月的可调整类目工资项 |
| 考勤扣款、出勤天数 | 考勤模块 或 Excel | 同步时读取当月考勤统计；未取到考勤数据时，计薪天数按薪资组的薪资标准计算 |
| 社保、公积金 | 社保模块 | 按 `social_security_month_type` 定位社保月份，只取正常参保记录 |
| 专项附加扣除、累计个税 | Excel 导入 | 模板可在核算弹窗中下载 |
| 绩效系数 | 绩效模块 | 按计薪月份读取已归档绩效，仅作为参考数据返回，不会自动乘入工资项 |

三个容易踩的点

- 三类 Excel 都按**工号**匹配员工，员工没有维护工号就取不到导入数据。
- 勾选「同步考勤」后，上传的考勤文件会被忽略，两者只会生效一个。
- 勾选「同步社保」时，如果对应月份的社保月度表还没创建，核算会直接报错，需要先去社保模块创建当月社保表。

<a id="article-009-_1-4-谁会进本月工资表"></a>

#### 1.4 谁会进本月工资表

计薪范围由 `getPayrollEmployeeList` 计算：**入职时间早于或等于计薪周期结束日**，且**在职**，或者**已离职但离职日期不早于计薪周期开始日**（即当月还需发一次工资）。在此基础上，只有**已加入薪资组**的员工才会被核算。

因此工资表页面用 `SalaryPayrollReadinessAlert.vue` 给出两类提醒：

- **未加入任何薪资组**：这些员工不会出现在工资表里，需要先去薪资组补配置。
- **没有生效薪资档案**：仍会参与核算，但工资项优先继承上月工资，无上月工资时按 0 处理。

![管理后台 - 核算准备提醒](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E6%A0%B8%E7%AE%97%E5%87%86%E5%A4%87%E6%8F%90%E9%86%92.png)

<a id="article-009-_1-5-四道快照边界"></a>

#### 1.5 四道快照边界

薪资链路上有多处「固化」动作，理解它们才能判断改动会不会影响已有数据：

| 快照 | 固化时点 | 后续变更的影响 |
| --- | --- | --- |
| 调薪记录的调整前后值 | 提交定薪、调薪时 | 记录不可改，只能取消未生效的调薪 |
| 工资表表头 | 每次核算时 | 重新核算会按最新工资项刷新表头 |
| 员工当月工资项金额 | 每次核算、在线编辑时 | 重新核算会覆盖，归档后不再变化 |
| 工资条内容 | 发放工资条时 | 之后重新核算月度工资，**不会改写已经发出的工资条** |

<a id="article-009-_2-月度工资"></a>

### 2. 月度工资

月表，由 HrmSalaryMonthRecordController 提供接口（`/hrm/salary/month-record`）；员工明细，由 HrmSalaryMonthEmployeeRecordController 提供接口（`/hrm/salary/month-employee-record`）。

核算时读取计薪周期内有效的员工薪资，并可同步社保、同步或导入考勤，以及导入累计个税和专项附加扣除。

<a id="article-009-_2-1-主表表结构"></a>

#### 2.1 主表表结构

```sql
CREATE TABLE `hrm_salary_month_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `title` varchar(128) DEFAULT NULL COMMENT '工资表标题',
  `year` int NOT NULL COMMENT '年份',
  `month` int NOT NULL COMMENT '月份',
  `start_time` datetime DEFAULT NULL COMMENT '计薪开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '计薪结束时间',
  `status` tinyint DEFAULT NULL COMMENT '状态',

  `employee_count` int DEFAULT NULL COMMENT '员工人数',
  `expected_pay_salary` decimal(12,2) DEFAULT NULL COMMENT '应发工资',
  `personal_tax` decimal(12,2) DEFAULT NULL COMMENT '个人所得税',
  `real_pay_salary` decimal(12,2) DEFAULT NULL COMMENT '实发工资',
  `personal_insurance_amount` decimal(12,2) DEFAULT NULL COMMENT '个人社保',
  `personal_provident_fund_amount` decimal(12,2) DEFAULT NULL COMMENT '个人公积金',
  `corporate_insurance_amount` decimal(12,2) DEFAULT NULL COMMENT '企业社保',
  `corporate_provident_fund_amount` decimal(12,2) DEFAULT NULL COMMENT '企业公积金',

  `option_headers` varchar(20000) DEFAULT NULL COMMENT '工资项表头快照 JSON',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 月度工资表';
```

① 枚举 `status` 工资表状态（`HrmSalaryMonthRecordStatusEnum`，字典 `hrm_salary_month_status`：5 = 未核算，11 = 已核算，10 = 已归档）。详见 [§2.3 状态流转](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009-_2-3-状态流转)。

② `option_headers` 保存本月的工资项树快照。之后修改计薪设置**不会立即改写**已创建工资表的表头；未归档工资表重新核算时，会按当前工资项刷新表头，归档后不再重新核算，因此历史结构保持稳定。

③ `start_time` / `end_time` 按计薪周期配置生成，跨月计薪时与自然月不一致。

---

该表包含一个子表：

- `hrm_salary_month_employee_record`（员工月度工资记录）：保存每名员工的计薪天数、各工资项金额和汇总结果。

<a id="article-009-_2-2-子表结构"></a>

#### 2.2 子表结构

```sql
CREATE TABLE `hrm_salary_month_employee_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `month_record_id` bigint NOT NULL COMMENT '月度工资表编号',
  `employee_id` bigint NOT NULL COMMENT '员工编号',
  `year` int NOT NULL COMMENT '年份',
  `month` int NOT NULL COMMENT '月份',

  `actual_work_day` decimal(10,2) DEFAULT NULL COMMENT '实际工作天数',
  `need_work_day` decimal(10,2) DEFAULT NULL COMMENT '应工作天数',

  `expected_pay_salary` decimal(12,2) DEFAULT NULL COMMENT '应发工资',
  `taxable_salary` decimal(12,2) DEFAULT NULL COMMENT '应税工资',
  `personal_tax` decimal(12,2) DEFAULT NULL COMMENT '个人所得税',
  `real_pay_salary` decimal(12,2) DEFAULT NULL COMMENT '实发工资',
  `option_values` varchar(20000) DEFAULT NULL COMMENT '员工工资项值快照 JSON',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工月度工资记录';
```

① `month_record_id` 关联 `hrm_salary_month_record` 表的 `id` 字段，`employee_id` 关联员工；冗余的 `year` / `month` 用于员工历史查询和工资条生成。

② `option_values` 与月表的 `option_headers` **按工资项 `code` 对齐**，保存当月每个项目的金额快照。

两张表各有一个 JSON 快照，一个定义列、一个填数，都随核算整体重写：

**`option_headers`（工资项表头快照，在月表上）**：本月工资表有哪些列、怎么分组。

option_headers JSON 字段结构

```json
[
  {
    "code": 1000,
    "name": "应发工资",
    "children": [
      { "code": 1001, "name": "基本工资" },
      { "code": 1003, "name": "绩效工资" }
    ]
  }
]
```

结构是**树形**的，`children` 表达工资项的父子分组，用于渲染工资表的多级表头。它只描述结构、不含金额，由 `HrmSalaryMonthRecordDO` 的内嵌对象承载。

**`option_values`（员工工资项值快照，在子表上）**：每名员工每个工资项的金额。

option_values JSON 字段结构

```json
[
  { "code": 1000, "name": "应发工资", "value": 11000.00 },
  { "code": 1001, "name": "基本工资", "value": 8000.00 },
  { "code": 1003, "name": "绩效工资", "value": 3000.00 }
]
```

① 结构是**扁平**的，父项和叶子项都各占一条，靠 `code` 与表头对齐后渲染到对应的列。

② 在线编辑只允许修改叶子项，父项和系统计算项由后端汇总后回写，由 `HrmSalaryMonthEmployeeRecordDO` 的内嵌对象承载。

<a id="article-009-_2-3-状态流转"></a>

#### 2.3 状态流转

月度工资表生命周期由 HrmSalaryMonthRecordServiceImpl 控制。状态枚举 `HrmSalaryMonthRecordStatusEnum`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 5 | `UNCOMPUTED` | 未核算 | 在线编辑、核算、删除 |
| 11 | `COMPUTED` | 已核算 | 在线编辑、重新核算、发送工资条、创建下月、删除 |
| 10 | `HISTORY` | 已归档 | — |

状态流转说明

```text
创建 ──→ 未核算(5) ──核算──→ 已核算(11) ──创建下月──→ 已归档(10)（终态）
              ↑              │
              └──重新核算─────┘
```

- **创建首张**（`createMonthRecord`）：由初始化计薪周期时自动触发，按起始年月创建。
- **核算 / 重新核算**（`computeMonthRecord`）：读取计薪周期内有效的员工薪资，重新生成员工工资项、应发、应税、个税和实发汇总，状态变为已核算。已核算月份**仍可反复重新核算**。
- **在线编辑**（`updateMonthEmployeeRecordList`）：未归档月份可直接修改叶子工资项和计薪天数，随后重新汇总主表金额。
- **创建下月**（`createNextMonthRecord`）：当前月归档并变为只读，按计薪周期创建下一月。
- **删除**（`deleteMonthRecord`）：仅**最新且未归档**的工资表可删除，且至少保留一张；删除后上一月恢复为当前月。

<a id="article-009-_2-4-管理后台"></a>

#### 2.4 管理后台

对应 [HRM 人力资源 -> 薪资管理 -> 月度工资表] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/salary/month-record` 目录。

<a id="article-009-当前工资表"></a>

##### 当前工资表

页面读取当前工资表及员工明细，可按员工、工号和部门筛选，并以「计薪人数、新入职、离职、转正、调岗」页签查看本月人员变化（`HrmSalaryEmployeeChangeTypeEnum`）。

`SalaryPayrollReadinessAlert.vue` 会做**核算准备检查**：未加入薪资组的员工不参与核算，没有生效薪资档案的员工优先沿用上月工资。详见 [§1.4 谁会进本月工资表](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009-_1-4-谁会进本月工资表)。

![管理后台 - 月度工资](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E6%9C%88%E5%BA%A6%E5%B7%A5%E8%B5%84.png)

<a id="article-009-在线编辑"></a>

##### 在线编辑

未归档月份可点击【在线编辑】打开 `SalaryBatchEmployeeRecordForm.vue`。表单**只允许修改本月可计算的叶子工资项和计薪天数**，系统计算项（应发、应税、个税、实发）不可直接编辑。

![管理后台 - 月度工资在线编辑](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E6%9C%88%E5%BA%A6%E5%B7%A5%E8%B5%84-%E5%9C%A8%E7%BA%BF%E7%BC%96%E8%BE%91.png)

<a id="article-009-核算与重新核算"></a>

##### 核算与重新核算

点击【核算工资】打开 `SalaryMonthComputeForm.vue`：可选择是否同步社保，选择直接同步考勤或上传考勤文件，也可上传累计个税与专项附加扣除。三类导入模板均可在弹窗中下载。各项数据的取数规则和覆盖顺序，详见 [§1.3 核算时的取数与覆盖顺序](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009-_1-3-核算时的取数与覆盖顺序)。

![管理后台 - 核算工资表](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E6%9C%88%E5%BA%A6%E5%B7%A5%E8%B5%84-%E6%A0%B8%E7%AE%97%E5%B7%A5%E8%B5%84.png)

<a id="article-009-创建下月与删除"></a>

##### 创建下月与删除

点击【创建下月工资表】并确认后，当前月归档并变为只读。最新未归档工资表可以删除，删除后上一月恢复为当前月。

<a id="article-009-历史工资表"></a>

##### 历史工资表

`month-record/history/index.vue` 按年份查询已归档月份，点击月份进入 `month-record/detail/index.vue` 查看**只读**工资表。

![管理后台 - 历史工资表](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E5%8E%86%E5%8F%B2%E5%B7%A5%E8%B5%84%E8%A1%A8.png)

<a id="article-009-_3-工资条"></a>

### 3. 工资条

工资条，由 HrmSalarySlipTemplateController、HrmSalarySlipSendRecordController 和 HrmSalarySlipController 提供接口，按「**模板 → 发放批次 → 员工工资条**」三级保存：模板决定展示分类和工资项，每次发放创建一个批次，并为选中员工生成独立快照。

<a id="article-009-_3-1-模板表结构"></a>

#### 3.1 模板表结构

```sql
CREATE TABLE `hrm_salary_slip_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(64) NOT NULL COMMENT '工资条模板名称',
  `default_status` bit NOT NULL DEFAULT 0 COMMENT '是否默认模板',
  `hide_empty` bit NOT NULL DEFAULT 0 COMMENT '是否隐藏空项',
  `options` varchar(20000) NOT NULL COMMENT '工资条模板项 JSON',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 工资条模板';
```

① 默认模板作为**兜底模板**，管理端不能修改或删除；默认模板包含的工资项见 `HrmSalaryOptionCodeEnum.SALARY_SLIP_DEFAULT_CODES`。

② `hide_empty` 作用于整张工资条：开启后，金额为空的项不展示。

**`options`（工资条模板项）**：展示哪些分类和工资项、按什么顺序排。

options JSON 字段结构

```json
[
  {
    "name": "基本项",
    "type": 1,
    "code": -1,
    "sort": 1,
    "hidden": false,
    "children": [
      { "name": "基本工资", "type": 2, "code": 1001, "sort": 1, "hidden": false },
      { "name": "绩效工资", "type": 2, "code": 1003, "sort": 2, "hidden": false }
    ]
  }
]
```

① 结构是**树形**的：外层是分类节点，`children` 里是薪资项节点。节点类型 `type` 见 `HrmSalarySlipTemplateOptionTypeEnum`：1 分类、2 薪资项。

② 分类节点的 `code` 取内置分类编码（`HrmSalarySlipTemplateCategoryEnum`：`-1` 基本项、`-2` 明细项），薪资项节点的 `code` 对应工资项编码；`sort` 决定同级顺序，`hidden` 控制该项是否展示。

③ 模板只定义**展示什么、怎么排**，不含金额；发放后的工资条内容结构与它相近，每项多出 `value` 金额，详见 [§3.3 员工工资条表结构](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009-_3-3-员工工资条表结构)。

<a id="article-009-_3-2-发放批次表结构"></a>

#### 3.2 发放批次表结构

```sql
CREATE TABLE `hrm_salary_slip_send_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `month_record_id` bigint NOT NULL COMMENT '月度工资表编号',
  `year` int NOT NULL COMMENT '年份',
  `month` int NOT NULL COMMENT '月份',

  `employee_count` int DEFAULT NULL COMMENT '工资表总人数',
  `send_employee_count` int DEFAULT NULL COMMENT '本批次发放人数',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 工资条发放记录';
```

`month_record_id` 关联 `hrm_salary_month_record` 表的 `id` 字段。**同一月度工资表可以分多批次发放**，因此发放记录保持独立，并冗余年月和人数供列表展示。

<a id="article-009-_3-3-员工工资条表结构"></a>

#### 3.3 员工工资条表结构

```sql
CREATE TABLE `hrm_salary_slip` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `send_record_id` bigint NOT NULL COMMENT '发放批次编号',
  `month_employee_record_id` bigint NOT NULL COMMENT '员工月工资编号',
  `employee_id` bigint NOT NULL COMMENT '员工编号',
  `year` int NOT NULL COMMENT '年份',
  `month` int NOT NULL COMMENT '月份',

  `read_status` tinyint DEFAULT NULL COMMENT '阅读状态',
  `real_pay_salary` decimal(12,2) DEFAULT NULL COMMENT '实发工资',
  `options` varchar(20000) NOT NULL COMMENT '工资条内容快照 JSON',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工工资条';
```

① `send_record_id` 关联发放批次，`month_employee_record_id` 关联员工月工资，`employee_id` 关联员工。

② 枚举 `read_status` 阅读状态（`HrmSalarySlipReadStatusEnum`，字典 `hrm_salary_slip_read_status`）：0 未读、1 已读。员工端打开工资条后由后端标记为已读。

③ 同一员工、同一年月只保留一张有效工资条。**指定员工发放时，未绑定后台账号会导致请求失败**；按筛选结果全部发放时，系统会自动过滤未绑定账号的员工。

**`options`（工资条内容快照）**：发放当时这名员工看到的分类、工资项和金额。

options JSON 字段结构

```json
[
  {
    "name": "基本项",
    "type": 1,
    "code": -1,
    "sort": 1,
    "children": [
      { "name": "基本工资", "type": 2, "code": 1001, "value": 8000.00, "sort": 1 },
      { "name": "绩效工资", "type": 2, "code": 1003, "value": 3000.00, "sort": 2 }
    ]
  }
]
```

① 结构与工资条模板项一致，只是每个薪资项节点多出 `value` 金额，并去掉了模板专用的 `hidden`——发放时已按 `hidden` 和 `hide_empty` 过滤完毕，存下来的都是要展示的项。

② 因为金额已经固化在这份 JSON 里，月工资后续重新核算**不会改写已经发出的工资条**。

<a id="article-009-_3-4-管理后台"></a>

#### 3.4 管理后台

对应 [HRM 人力资源 -> 薪资管理 -> 发放记录] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/salary/slip` 目录。

<a id="article-009-发放工资条"></a>

##### 发放工资条

已核算工资表点击【发送工资条】打开 `SalarySlipSendForm.vue`，分两步完成：

- **第一步，选择模板**：可调整隐藏空项、项目顺序和展示内容，并可另存为新模板。
- **第二步，选择员工**：按员工姓名、部门和已发 / 未发状态筛选，可勾选员工发放，也可按当前筛选条件全部发放。

提交后一次生成发放批次及员工工资条快照。**未核算的工资表不允许发放**；管理后台只在当前已核算工资表展示【发送工资条】，归档后的历史详情页只读。

![管理后台 - 工资条发放](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E5%B7%A5%E8%B5%84%E6%9D%A1%E5%8F%91%E6%94%BE.png)

<a id="article-009-维护工资条模板"></a>

##### 维护工资条模板

发放弹窗中的【新增模板】【编辑模板】打开 `SalarySlipTemplateForm.vue`，内部使用 `SalarySlipTemplateOptionEditor.vue` 编排分类和工资项。非默认模板才可删除。

![管理后台 - 工资条模板](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E5%B7%A5%E8%B5%84%E6%9D%A1%E6%A8%A1%E6%9D%BF.png)

<a id="article-009-发放记录"></a>

##### 发放记录

`slip/send-record/index.vue` 按年月查询发放批次，点击批次进入详情查看批次汇总。

![管理后台 - 工资条发放记录](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E5%B7%A5%E8%B5%84%E6%9D%A1%E5%8F%91%E6%94%BE%E8%AE%B0%E5%BD%95.png)

<a id="article-009-工资条详情与备注"></a>

##### 工资条详情与备注

批次详情中的 `SalarySlipList.vue` 可按员工、部门、阅读状态和备注筛选。点击员工打开 `SalarySlipDetail.vue` 查看工资条快照，并支持单条或批量设置、清空备注。

![管理后台 - 工资条详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E5%B7%A5%E8%B5%84%E6%9D%A1%E8%AF%A6%E6%83%85.png)

<a id="article-009-删除发放记录"></a>

##### 删除发放记录

删除批次时会同时逻辑删除该批次的员工工资条，因此这些员工会重新出现在对应月份的「未发送」筛选中，可以再次发放。

<a id="article-009-_3-5-员工端"></a>

#### 3.5 员工端

员工端「我的工资条」，由 HrmPortalSalarySlipController 提供接口（`/hrm/portal/salary/slip`），根据当前 `system_users.id` 反查 `hrm_employee.user_id`，只返回本人工资条。

对应 [HRM 人力资源 -> HRM 员工端 -> 我的工资条] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/portal/salary/slip` 目录。

<a id="article-009-查询工资条"></a>

##### 查询工资条

按月份范围和排序方式查询本人历史工资条，展开后查看发放时保存的工资项和实发金额快照。

![员工端 - 我的工资条](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E8%96%AA%E8%B5%84/%E6%88%91%E7%9A%84%E5%B7%A5%E8%B5%84%E6%9D%A1.png)

<a id="article-009-标记已读"></a>

##### 标记已读

页面进入时获取未读汇总，加载工资条后把本次返回的未读记录标记为已读，管理端的阅读状态随之更新。个人工作台也会展示未读工资条数量。

<a id="article-009-_4-与其它模块的衔接"></a>

### 4. 与其它模块的衔接

- **员工**：月度工资和工资条都以 `hrm_employee.id` 为业务关联；只有员工端访问和工资条通知需要绑定后台账号。
- **薪资档案**：核算读取计薪周期内生效的员工薪资档案，缺失时继承上月工资，详见 [《【薪资】计薪设置、薪资档案》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-008)。
- **考勤**：月度核算可读取实时考勤统计，也可通过 Excel 导入考勤结果，详见 [《【考勤】考勤管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-006)。
- **社保**：按计薪配置选择上月、当月或次月的社保月度记录，并同步个人 / 企业社保与公积金，详见 [《【社保】社保管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-007)。
- **绩效**：已归档绩效可按计薪月份提供绩效系数。**该系数作为衔接数据返回，不会自动乘入工资项**，详见 [《【绩效】绩效考核、绩效档案》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-011)。

[上一篇：【薪资】计薪设置、薪资档案](#article-008) · [下一篇：【绩效】绩效模板、绩效计划](#article-010) · [返回目录](#目录)

---

<a id="article-010"></a>

## 10. 【绩效】绩效模板、绩效计划

原文：[【绩效】绩效模板、绩效计划](https://cloud.iocoder.cn/hrm/performance/template-plan/)

绩效模板与计划模块，由 `my-music-module-hrm` 后端模块的 `performance.config`、`performance.plan` 包实现，前端实现在 `@/views/hrm/performance/config` 和 `@/views/hrm/performance/plan` 目录。

本文解决的是「**考什么、谁来评分、如何确认结果**」：管理端先维护考核指标模板和结果模板，再通过四步表单创建绩效计划并确定参评范围。计划启动后的员工任务与绩效档案，详见 [《【绩效】绩效考核、绩效档案》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-011)。

- **考核指标模板**：可复用的维度与指标，例如「业绩指标 60% + 行为态度 40%」。
- **结果模板**：把最终得分映射为等级和绩效系数，例如 A、B、C 三档。
- **绩效计划**：配置聚合根，把两类模板**复制成计划快照**，模板后续变化不影响已创建的计划。

本文涉及表如下图所示：

![绩效模块表关系](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-010-_1-考核指标模板"></a>

### 1. 考核指标模板

考核指标模板，由 HrmPerformanceAssessmentTemplateController 提供接口（`/hrm/performance/assessment-template`）。维度、指标以内嵌 JSON 保存，**不建立独立模板子表**。

<a id="article-010-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段，下同

```sql
CREATE TABLE `hrm_performance_assessment_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(500) NOT NULL COMMENT '模板名称',
  `illustrate` varchar(1000) DEFAULT NULL COMMENT '模板说明',

  `score_calculation` tinyint DEFAULT '1' COMMENT '计分方式',
  `upper_limit_type` tinyint DEFAULT '0' COMMENT '分数上限类型',
  `upper_limit_score` decimal(10,2) DEFAULT '100.00' COMMENT '分数上限',

  `dimension_count` int DEFAULT '0' COMMENT '维度数量',
  `quota_count` int DEFAULT '0' COMMENT '指标数量',
  `dimensions` varchar(20000) NOT NULL COMMENT '维度和指标 JSON',

  `status` tinyint DEFAULT '0' COMMENT '状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 绩效考核指标模板';
```

① `dimensions` 中每个维度保存名称、类型（`HrmPerformanceQuotaTypeEnum`：1 业绩指标、2 行为态度指标）、权重、是否允许员工编辑和指标列表；每个指标保存名称、说明、评分标准、权重和评分类型，显示顺序由指标在 JSON 数组中的先后决定。

② 权重规则：**所有维度权重之和必须为 100%**。不允许员工编辑的维度，其预置指标权重也必须为 100%；允许员工编辑时，可将剩余权重留给员工填写。

③ `score_calculation` 计分方式（`HrmPerformanceScoreCalculationEnum`，字典 `hrm_performance_score_calculation`）当前仅支持「加权计算」；`upper_limit_type` 分数上限类型（`HrmPerformanceUpperLimitTypeEnum`，字典 `hrm_performance_upper_limit_type`）当前仅支持「统一上限」。

④ `dimension_count`、`quota_count` 是列表展示用的冗余计数，保存时按 `dimensions` 自动汇总。

dimensions JSON 字段结构

```json
[
  {
    "name": "业绩指标",
    "quotaType": 1,
    "weight": 70.00,
    "remark": "由 HR 预置，员工不可改",
    "allowEdit": false,
    "quotas": [
      {
        "name": "季度销售额",
        "illustrate": "本季度签约合同金额",
        "standard": "达成 100 万得满分，每少 10 万扣 10 分",
        "weight": 60.00,
        "scoreType": 1
      },
      {
        "name": "回款率",
        "illustrate": "已回款金额 / 签约金额",
        "standard": "90% 以上得满分",
        "weight": 40.00,
        "scoreType": 1
      }
    ]
  },
  {
    "name": "行为态度指标",
    "quotaType": 2,
    "weight": 30.00,
    "remark": "员工自行补充",
    "allowEdit": true,
    "quotas": []
  }
]
```

① `quotaType` 指标类型（`HrmPerformanceQuotaTypeEnum`）：1 业绩指标、2 行为态度指标；`scoreType` 评分类型（`HrmPerformanceQuotaScoreTypeEnum`）。

② `weight` 在两层各自校验：维度权重之和为 100，维度内指标权重之和也要凑满 100。`allowEdit = true` 的维度可以只预置部分指标，剩余权重留给员工在「制定指标」时补足。

③ 指标的展示顺序就是 `quotas` 数组顺序，没有单独的排序字段。

这些配置没有独立编号和生命周期，由 `HrmPerformanceAssessmentTemplateDO` 的内嵌对象承载，随模板一次提交、整体保存。

模板的版本化修改

模板的「修改」**不是覆盖原记录**，而是把旧记录停用（`status`），再插入一条新记录。

因此已创建的绩效计划继续使用原模板编号和自己的配置快照，**不会被新版本改写**；也正因如此，被计划引用的模板版本不允许删除。

<a id="article-010-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [HRM 人力资源 -> 绩效管理 -> KPI 考核设置 -> 考核指标模板] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/performance/config/assessment-template` 目录。

<a id="article-010-列表"></a>

##### 列表

展示模板名称、维度数、指标数、创建人和创建时间，可按模板名称筛选。

![管理后台 - 考核指标模板](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E6%8C%87%E6%A0%87%E6%A8%A1%E6%9D%BF.png)

<a id="article-010-新增"></a>

##### 新增

通过弹窗 `PerformanceAssessmentTemplateForm.vue` 完成，内部由 `PerformanceAssessmentConfigEditor.vue` 编排考核维度和维度下的指标项。保存前会校验维度和指标权重是否满足 100% 的要求。

![管理后台 - 新增考核指标模板](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E6%8C%87%E6%A0%87%E6%A8%A1%E6%9D%BF%E6%96%B0%E5%A2%9E.png)

<a id="article-010-修改"></a>

##### 修改

弹窗结构与新增相同。如上文所述，保存时实际是「停用旧版本 + 生成新版本」，已创建的 KPI 考核继续使用原模板快照。

<a id="article-010-删除"></a>

##### 删除

支持单条删除和批量删除。后端会先检查 `hrm_performance_plan.assessment_template_id`：**模板已被计划引用时拒绝删除**，未引用时才完成逻辑删除。

<a id="article-010-_2-结果模板"></a>

### 2. 结果模板

结果模板，由 HrmPerformanceResultTemplateController 提供接口（`/hrm/performance/result-template`）。它与指标模板一样采用版本化修改，被计划引用的版本不能删除。

<a id="article-010-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `hrm_performance_result_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(255) NOT NULL COMMENT '模板名称',
  `levels` varchar(20000) NOT NULL COMMENT '等级配置 JSON',
  `status` tinyint DEFAULT '0' COMMENT '状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 绩效结果模板';
```

① `levels` 保存等级名称、分数下限、分数上限和绩效系数。

② 等级校验规则：各等级区间必须**连续覆盖 0～100**，不能重叠或留空；等级名称不可重复，绩效系数不能小于 0。

levels JSON 字段结构

```json
[
  { "name": "S", "minScore": 90.00, "maxScore": 100.00, "coefficient": 1.50 },
  { "name": "A", "minScore": 80.00, "maxScore": 90.00, "coefficient": 1.20 },
  { "name": "B", "minScore": 60.00, "maxScore": 80.00, "coefficient": 1.00 },
  { "name": "C", "minScore": 0.00, "maxScore": 60.00, "coefficient": 0.80 }
]
```

`coefficient` 绩效系数是绩效模块**输出给薪资模块的唯一数值**：考核归档后，薪资侧按计薪月份读取该系数，详见 [《【薪资】月度工资、工资条》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009)。

<a id="article-010-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [HRM 人力资源 -> 绩效管理 -> KPI 考核设置 -> 考核结果设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/performance/config/result-template` 目录。

<a id="article-010-列表-2"></a>

##### 列表

展示模板名称、结果等级、创建人和创建时间，可按模板名称筛选。

![管理后台 - 结果模板](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E7%BB%93%E6%9E%9C%E6%A8%A1%E6%9D%BF.png)

<a id="article-010-新增与修改"></a>

##### 新增与修改

通过弹窗 `PerformanceResultTemplateForm.vue` 完成，其中 `PerformanceResultLevelForm.vue` 用于新增、修改和删除等级行。保存时校验等级区间连续覆盖 0～100。

结果模板修改同样生成新版本并停用旧版本，不会改变已创建计划保存的结果快照。

![管理后台 - 新增考核结果模板](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E7%BB%93%E6%9E%9C%E6%A8%A1%E6%9D%BF%E6%96%B0%E5%A2%9E.png)

<a id="article-010-删除-2"></a>

##### 删除

支持单条删除和批量删除。**已被 KPI 考核引用的版本不能删除**，避免历史等级和绩效系数失去来源。

<a id="article-010-_3-绩效计划"></a>

### 3. 绩效计划

绩效计划，由 HrmPerformancePlanController 提供接口（`/hrm/performance/plan`）。它是**配置聚合根**：保存两类模板的来源编号，同时把指标、结果、考评范围和流程复制成计划快照。

<a id="article-010-_3-1-表结构"></a>

#### 3.1 表结构

```sql
CREATE TABLE `hrm_performance_plan` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(255) NOT NULL COMMENT '计划名称',
  `cycle_type` tinyint DEFAULT NULL COMMENT '周期类型',
  `cycle` varchar(255) DEFAULT NULL COMMENT '周期',
  `quarter` tinyint DEFAULT NULL COMMENT '季度',
  `start_time` datetime DEFAULT NULL COMMENT '开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '结束时间',
  `description` varchar(1000) DEFAULT NULL COMMENT '说明',

  `scopes` varchar(20000) NOT NULL COMMENT '考评范围 JSON',

  `assessment_template_id` bigint NOT NULL COMMENT '指标模板编号',
  `assessment_config` varchar(20000) NOT NULL COMMENT '指标快照 JSON',
  `result_template_id` bigint NOT NULL COMMENT '结果模板编号',
  `result_config` varchar(20000) NOT NULL COMMENT '结果快照 JSON',

  `quota_setting_type` tinyint NOT NULL DEFAULT '1' COMMENT '指标制定方式',
  `target_confirmation` bit NOT NULL DEFAULT b'0' COMMENT '是否目标确认',
  `target_confirmation_stage` varchar(20000) DEFAULT NULL COMMENT '目标确认节点 JSON',
  `review_stages` varchar(20000) NOT NULL COMMENT '评分节点 JSON',
  `result_audit` bit NOT NULL DEFAULT b'1' COMMENT '是否结果审核',
  `result_audit_stages` varchar(20000) DEFAULT NULL COMMENT '结果审核节点 JSON',
  `result_confirmation` bit NOT NULL DEFAULT b'1' COMMENT '是否结果确认',
  `appeal_stages` varchar(20000) DEFAULT NULL COMMENT '申诉节点 JSON',
  `appeal_timeout_days` int NOT NULL DEFAULT '2' COMMENT '申诉超时天数',
  `appeal_timeout_action` tinyint NOT NULL DEFAULT '1' COMMENT '申诉超时动作',

  `sync_to_salary` bit DEFAULT b'0' COMMENT '是否同步薪资',
  `paid_for_month` varchar(20) DEFAULT NULL COMMENT '计薪月份',

  `stage_type` tinyint DEFAULT '0' COMMENT '当前阶段',
  `status` tinyint DEFAULT '2' COMMENT '状态',
  `operation_type` tinyint DEFAULT NULL COMMENT '下一操作',
  `terminate_time` datetime DEFAULT NULL COMMENT '终止时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 绩效计划';
```

① 枚举 `cycle_type` 周期类型（`HrmPerformanceCycleTypeEnum`）：1 月度、2 季度、3 上半年、4 下半年、5 全年、6 其他。标准周期的起止日**必须匹配对应自然周期**，只有「其他」才允许自定义。季度周期额外使用 `quarter`（`HrmPerformanceQuarterEnum`）。

② `scopes` 考评范围（范围类型见 `HrmPerformancePlanScopeTypeEnum`）：1 员工 / 部门、2 聘用形式 / 员工状态、3 排除员工。系统按范围生成 `hrm_performance_assessment` 参评员工记录；管理员手工移除员工时，会把该员工写入排除范围，避免按条件重新命中。

scopes JSON 字段结构

```json
[
  {
    "type": 1,
    "deptIds": [101, 102],
    "employeeIds": [2001]
  },
  {
    "type": 2,
    "employeeType": 1,
    "employeeStatuses": [2, 3]
  },
  {
    "type": 3,
    "employeeIds": [2008]
  }
]
```

① 三种类型是**并集加排除**的关系：类型 1、2 命中的员工取并集，再减去类型 3 的排除员工。

② `employeeType` 聘用形式、`employeeStatuses` 员工状态分别对应员工模块的 `HrmEmployeeTypeEnum` 和 `HrmEmployeeEntryStatusEnum`，详见 [《【员工】员工管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-004)。

③ `assessment_config`、`result_config` 是**计划实际运行依据**，`assessment_template_id`、`result_template_id` 只保留来源关系。

④ 枚举 `quota_setting_type` 指标制定方式（`HrmPerformanceQuotaSettingTypeEnum`）：1 系统制定（直接进入执行中）、2 员工填写（可开启目标确认）。

⑤ `target_confirmation_stage`、`review_stages`、`result_audit_stages`、`appeal_stages` 都是**内嵌流程配置**，计划启动后才为每名员工解析为实际阶段和处理人。

四个字段都用同一个**处理人结构**描述「谁来处理这个节点」：`type` 处理人类型（`HrmPerformanceRaterTypeEnum`）1 上级、2 部门负责人、3 指定评分人、4 被考核人；`level` 表示第几级上级；`type = 3` 时用 `employeeId` 指定具体员工。它们没有独立编号和生命周期，由 `HrmPerformancePlanDO` 的内嵌对象承载，随计划一次提交、整体保存。下面逐个展开：

**`target_confirmation_stage`（目标确认节点）**：员工提交指标后，由谁确认。

target_confirmation_stage JSON 字段结构

不同于其余三个字段，目标确认只有一级，因此是**单个对象**而非数组：

```json
{ "type": 1, "level": 1 }
```

示例表示由被考核人的直属上级确认。只有 `target_confirmation = true` 时该字段才有值；确认人退回后，被考核人的指标填写任务会被重新激活。

**`review_stages`（评分节点）**：谁来评分、各占多少权重。

review_stages JSON 字段结构

```json
[
  {
    "name": "员工自评",
    "rater": { "type": 4 },
    "weight": 30.00,
    "scoringType": 1,
    "visibleContent": 1,
    "requiredSetting": true,
    "rejectAuthority": false
  },
  {
    "name": "上级评分",
    "rater": { "type": 1, "level": 1 },
    "weight": 70.00,
    "scoringType": 1,
    "visibleContent": 2,
    "requiredSetting": true,
    "rejectAuthority": true
  }
]
```

① 处理人放在 `rater` 里，其余字段描述这一轮评分的规则。数组顺序就是评分顺序，`weight` 之和必须为 100，最终得分按各节点权重加权。

② `scoringType` 评分方式（`HrmPerformanceReviewScoringTypeEnum`）当前仅支持按指标评分；`requiredSetting` 控制评语是否必填。

③ `visibleContent` 可见内容（`HrmPerformanceReviewVisibleContentEnum`）：1 仅自己的评分和评语、2 所有人的评分和评语。

④ `rejectAuthority = true` 时，该节点的处理人可以驳回上一已完成评分阶段，并清空那一阶段的指标评分。

**`result_audit_stages`（结果审核节点）**：评分完成后的多级审核。

result_audit_stages JSON 字段结构

```json
[
  { "type": 1, "level": 1 },
  { "type": 1, "level": 2 }
]
```

数组按顺序形成多级审核，示例表示先由直属上级审核、再由二级上级审核。只有 `result_audit = true` 时该字段才有值；审核驳回时需要勾选要重开的评分节点，不会清空其他已完成评分。

**`appeal_stages`（申诉节点）**：员工提交申诉后的多级处理。

appeal_stages JSON 字段结构

```json
[
  { "type": 1, "level": 1 },
  { "type": 3, "employeeId": 2001 }
]
```

同样按数组顺序形成多级处理，示例表示先由直属上级处理，再交给指定的 HR 员工。中间级通过会流转到下一级，**最终一级通过才会重置得分并重开评分阶段**；任一级驳回则维持原结果。超过 `appeal_timeout_days` 未处理时，按 `appeal_timeout_action` 由定时任务自动处理。

⑥ 枚举 `appeal_timeout_action` 申诉超时动作（`HrmPerformanceAppealTimeoutActionEnum`）：1 自动拒绝、2 自动通过。超过 `appeal_timeout_days` 后由 HrmPerformanceAppealTimeoutJob 执行。

⑦ 枚举 `operation_type` 下一操作（`HrmPerformancePlanOperationTypeEnum`）：1 开启评分、2 发起绩效面谈、3 归档。列表据此决定主操作按钮。

⑧ 枚举 `status` 计划状态（`HrmPerformancePlanStatusEnum`），对应字典 `hrm_performance_plan_status`。详见 [§3.2 状态流转](12-HRM%20%E6%89%8B%E5%86%8C.md#article-010-_3-2-状态流转)。

<a id="article-010-_3-2-状态流转"></a>

#### 3.2 状态流转

计划生命周期由 HrmPerformancePlanServiceImpl 控制。状态枚举 `HrmPerformancePlanStatusEnum`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 1 | `DRAFT` | 草稿 | —（当前创建接口不产生草稿） |
| 2 | `NOT_STARTED` | 未开始 | 编辑、增减参评员工、启动、删除 |
| 3 | `RUNNING` | 进行中 | 开启评分、发起绩效面谈、归档、终止 |
| 4 | `ARCHIVED` | 已归档 | 查看考核设置、删除 |
| 5 | `TERMINATED` | 已终止 | 查看考核设置 |

状态流转说明

```text
创建 ──→ 未开始(2) ──启动──→ 进行中(3) ──全员结束、归档──→ 已归档(4)
                              │
                              └────────终止────────→ 已终止(5)
```

- **创建**（`createPerformancePlan`）：四步表单保存后**直接创建「未开始」计划**，当前没有单独保存草稿的入口。
- **增减参评员工**（`addPerformancePlanEmployees` / `removePerformancePlanEmployees`）：仅未开始计划可维护。被移除员工会写入计划的排除范围。
- **启动**（`startPerformancePlan`）：校验参评范围、流程配置和所有必办处理员工的账号绑定，然后生成维度、指标和运行节点，并激活第一个业务节点。**任一必办人无法解析或未绑定后台账号时，计划保持未开始并返回明确错误。**
- **开启评分**（`openPerformancePlanScoring`）：全部员工进入执行中后才可执行，系统激活首个评分节点。
- **发起绩效面谈**（`startPerformancePlanInterview`）：全员完成评分与结果审核后才可执行，按计划配置激活员工结果确认或直接推进结束。
- **归档**（`archivePerformancePlan`）：全员考核结束后执行，计划和员工考核变为已归档并写入归档时间。
- **终止**（`terminatePerformancePlan`）：进行中计划随时可终止。终止后不再推进流程，但已经产生的指标、评分、阶段和动作记录**继续保留**。
- **删除**（`deletePerformancePlan`）：仅**未开始**或**已归档**可删；已归档计划删除时，其绩效档案也随之清理。进行中和已终止计划没有删除入口。

<a id="article-010-_3-3-四步创建"></a>

#### 3.3 四步创建

在计划列表点击【新增】，进入 `@/views/hrm/performance/plan/form/index.vue` 的四步配置页。可以点击步骤标题定位，也可以使用【上一步】【下一步】逐项校验，最后点击【保存】提交。

| 步骤 | 配置内容 | 承载组件 | 关键规则 |
| --- | --- | --- | --- |
| ① 基础设置 | 周期、起止时间、考评范围 | `PerformancePlanBasicForm.vue` | 月度、季度、半年、全年需匹配自然周期；「其他」可自定义 |
| ② 指标设置 | 指标模板、指标制定方式 | `PerformancePlanIndicatorForm.vue` | 系统制定直接进入执行中；员工填写可开启目标确认 |
| ③ 流程设置 | 评分、审核、确认、申诉节点 | `PerformancePlanProcessForm.vue` | 评分权重合计 100%；审核、申诉各最多三级 |
| ④ 结果设置 | 结果模板、薪资衔接 | `PerformancePlanResultForm.vue` | 同步薪资时必须选择 `YYYY-MM` 计薪月份 |

![管理后台 - 计划配置](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E8%AE%A1%E5%88%92%E9%85%8D%E7%BD%AE.png)

<a id="article-010-考评范围"></a>

##### 考评范围

考评范围有两种主要选法，可以叠加使用：

- 直接选择**员工或部门**，部门范围包含其下员工。
- 按**聘用形式和员工状态**筛选。管理员在计划详情手工移除员工时，系统会把该员工写入排除范围。

![管理后台 - 绩效计划考评范围](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E8%AE%A1%E5%88%92%E9%85%8D%E7%BD%AE-%E8%80%83%E8%AF%84%E8%8C%83%E5%9B%B4.png)

<a id="article-010-处理人解析"></a>

##### 处理人解析

流程节点上配置的是「处理人类型」，运行态保存的才是具体的 `hrm_employee.id`。类型见 `HrmPerformanceRaterTypeEnum`：

| 值 | 枚举 | 类型 | 解析方式 |
| --- | --- | --- | --- |
| 1 | `SUPERIOR` | 上级 | 沿 `hrm_employee.leader_employee_id` 解析指定层级 |
| 2 | `DEPT_LEADER` | 部门负责人 | 读取 System 部门负责人账号，再找到其绑定的 HRM 员工 |
| 3 | `SPECIFIED` | 指定评分人 | 直接保存选择的 `hrm_employee.id` |
| 4 | `SELF` | 被考核人 | 使用当前考核对应的员工，用于自评等节点 |

评分节点还需配置评分方式（`HrmPerformanceReviewScoringTypeEnum`，当前为「按指标评分」）和可见内容（`HrmPerformanceReviewVisibleContentEnum`：1 仅自己的评分和评语、2 所有人的评分和评语）。

> **⚠️ 注意**：评分人不能重复，评分阶段权重之和必须为 100%；**员工自评阶段不能配置驳回**。启动计划时，系统会再次校验所有必办处理员工已经绑定后台账号。

![管理后台 - 绩效计划流程设置](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E8%AE%A1%E5%88%92%E9%85%8D%E7%BD%AE-%E6%B5%81%E7%A8%8B%E8%AE%BE%E7%BD%AE.png)

<a id="article-010-_3-4-管理后台"></a>

#### 3.4 管理后台

对应 [HRM 人力资源 -> 绩效管理 -> KPI 考核] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/performance/plan` 目录。

<a id="article-010-列表-3"></a>

##### 列表

可按计划名称筛选，并按未开始、进行中、已归档、已终止展示页签及数量。阶段人数随列表数据一起返回。

![管理后台 - 绩效计划](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E7%BB%A9%E6%95%88%E8%AE%A1%E5%88%92.png)

<a id="article-010-详情"></a>

##### 详情

点击计划名称进入 `plan/detail/index.vue`，包含「详细资料」「参评员工」和「操作日志」三个页签，并展示阶段与等级统计。点击参评员工姓名可跳转到该员工的考核详情。

![管理后台 - 绩效计划详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E7%BB%A9%E6%95%88%E8%AE%A1%E5%88%92%E8%AF%A6%E6%83%85.png)

<a id="article-010-维护参评员工"></a>

##### 维护参评员工

**只有未开始计划可以维护参评员工。** 在详情的「参评员工」页签点击【添加员工】，`PerformancePlanAssessmentAddForm.vue` 会先排除已加入员工；勾选员工点击【移除员工】即可移出，同时写入计划排除范围。

![管理后台 - 绩效计划添加员工](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E7%BB%A9%E6%95%88%E8%AE%A1%E5%88%92-%E6%B7%BB%E5%8A%A0%E5%91%98%E5%B7%A5.png)

<a id="article-010-启动"></a>

##### 启动

未开始计划在列表点击【检查并开启考核】，会先进入详情的参评员工页签；核对后点击详情顶部【启动】并二次确认。

<a id="article-010-开启评分、发起绩效面谈与归档"></a>

##### 开启评分、发起绩效面谈与归档

三个操作按顺序解锁：全员进入执行中后显示【开始评分】，全员完成评分与审核后显示【发起绩效面谈】，全员考核结束后显示【归档】。前置条件未满足时按钮不显示，后端仍会再次校验。

<a id="article-010-修改与查看考核设置"></a>

##### 修改与查看考核设置

未开始计划可在详情点击【编辑】，重新打开四步配置页保存。进行中、已归档和已终止计划只能点击【查看考核设置】，以**只读**方式打开相同的四步页面，不显示保存按钮。

<a id="article-010-终止与删除"></a>

##### 终止与删除

进行中计划可从【更多】点击【终止考核】；未开始计划可点击【删除考核】，已归档计划可点击【删除】。

<a id="article-010-_4-管理端与员工端的分工"></a>

### 4. 管理端与员工端的分工

模板、计划、参评范围和计划生命周期**全部由管理端维护**。指标填写、目标确认、自评 / 他评、结果审核、结果确认和申诉处理，则由计划解析出的员工在 PC 员工端完成。

拥有 HR 菜单 ≠ 拥有绩效待办

绩效任务按 `handler_employee_id` 与账号绑定员工是否匹配来判断归属。一个账号即使拥有 HR 管理菜单，也只能处理属于自己的任务，详见 [《【绩效】绩效考核、绩效档案》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-011)。

计划开启 `sync_to_salary` 后，只有**已归档**考核的绩效系数才会提供给指定的计薪月份。该字段用于模块衔接，不表示薪资核算会自动把系数乘入工资项。

[上一篇：【薪资】月度工资、工资条](#article-009) · [下一篇：【绩效】绩效考核、绩效档案](#article-011) · [返回目录](#目录)

---

<a id="article-011"></a>

## 11. 【绩效】绩效考核、绩效档案

原文：[【绩效】绩效考核、绩效档案](https://cloud.iocoder.cn/hrm/performance/assessment/)

绩效考核模块，由 `my-music-module-hrm` 后端模块的 `performance.assessment`、`portal.performance` 包实现，前端实现在 `@/views/hrm/performance/assessment` 和 `@/views/hrm/portal/performance` 目录。

绩效考核是绩效计划启动后的**运行过程**：管理端负责启动计划、开启评分、发起绩效面谈、监控进度和归档；员工端负责指标填写、目标确认、自评 / 他评、结果审核、结果确认和申诉。

绩效流程由 HRM **自己的阶段状态机**实现，不复用 BPM。模板与计划配置详见 [《【绩效】绩效模板、绩效计划》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-010)。

本文涉及表如下图所示：

![绩效模块表关系](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

完整考核流程如下图所示：

![绩效考核流程](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E8%80%83%E6%A0%B8%E6%B5%81%E7%A8%8B.svg)

<a id="article-011-_1-员工考核"></a>

### 1. 员工考核

员工考核，由 HrmPerformanceAssessmentController 提供管理端接口（`/hrm/performance/assessment`），由 HrmPortalPerformanceAssessmentController 提供员工端接口（`/hrm/portal/performance/assessment`）。

创建计划并确定参评范围时，每名员工会生成一条 `hrm_performance_assessment`；管理员**启动计划**后，系统再把计划快照物化为考核维度、指标和阶段，并激活第一个业务节点。

<a id="article-011-_1-1-主表表结构"></a>

#### 1.1 主表表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段，下同

```sql
CREATE TABLE `hrm_performance_assessment` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `plan_id` bigint NOT NULL COMMENT '绩效计划编号',
  `employee_id` bigint NOT NULL COMMENT '被考核员工编号',

  `status` tinyint DEFAULT '2' COMMENT '考核状态',
  `process_status` tinyint DEFAULT '1' COMMENT '流程状态',
  `stage_type` tinyint DEFAULT '0' COMMENT '当前阶段类型',
  `stage_sort` int DEFAULT '0' COMMENT '当前阶段排序',

  `score` decimal(10,2) DEFAULT '0.00' COMMENT '最终得分',
  `result_level` varchar(64) DEFAULT NULL COMMENT '结果等级',
  `coefficient` decimal(10,2) DEFAULT '1.00' COMMENT '绩效系数',

  `target_confirmation_result` tinyint DEFAULT NULL COMMENT '目标确认结果',
  `target_confirmation_comment` varchar(1000) DEFAULT NULL COMMENT '目标确认意见',
  `target_confirmation_time` datetime DEFAULT NULL COMMENT '目标确认时间',

  `self_comment` varchar(2000) DEFAULT NULL COMMENT '自评评语',
  `reviewer_comment` varchar(2000) DEFAULT NULL COMMENT '他评评语',
  `result_comment` varchar(2000) DEFAULT NULL COMMENT '结果评语',
  `result_confirmation_time` datetime DEFAULT NULL COMMENT '结果确认时间',

  `result_audit_status` tinyint DEFAULT NULL COMMENT '结果审核状态',
  `result_audit_time` datetime DEFAULT NULL COMMENT '结果审核时间',
  `result_audit_reason` varchar(1000) DEFAULT NULL COMMENT '结果审核原因',

  `appeal_status` tinyint DEFAULT '0' COMMENT '申诉状态',
  `appeal_reason` varchar(1000) DEFAULT NULL COMMENT '申诉原因',
  `appeal_file_urls` varchar(2000) DEFAULT NULL COMMENT '申诉附件',
  `appeal_submit_time` datetime DEFAULT NULL COMMENT '申诉提交时间',
  `appeal_time` datetime DEFAULT NULL COMMENT '申诉处理时间',
  `appeal_comment` varchar(1000) DEFAULT NULL COMMENT '申诉处理意见',

  `archive_time` datetime DEFAULT NULL COMMENT '归档时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 员工绩效考核';
```

① `plan_id + employee_id` 表达「某个计划中的某名员工」。处理人和被考核人均关联 `hrm_employee` 表，任务执行时再通过员工的 `user_id` 校验当前账号。

② `status` 考核状态与计划状态同步（`HrmPerformancePlanStatusEnum`），`process_status` 流程状态（`HrmPerformanceAssessmentProcessStatusEnum`）区分进行中与已完成，`stage_type` 当前阶段类型（`HrmPerformanceStageTypeEnum`）见 [§1.3 状态流转](12-HRM%20%E6%89%8B%E5%86%8C.md#article-011-_1-3-状态流转)。三者含义不同，不能混用。

③ 枚举 `target_confirmation_result` 目标确认结果（`HrmPerformanceConfirmationResultEnum`）：0 驳回、1 通过。

④ 枚举 `result_audit_status` 结果审核状态（`HrmPerformanceResultAuditStatusEnum`）：1 审核中、2 已通过、3 已驳回、4 已取消。

⑤ 枚举 `appeal_status` 申诉状态（`HrmPerformanceAppealStatusEnum`，字典 `hrm_performance_appeal_status`）：0 无申诉、1 待处理、2 已通过、3 已驳回、4 已取消。**同一考核同时只允许一条处理中的申诉。**

⑥ 归档**不会复制到另一套档案表**，只更新计划与考核状态，并写入 `archive_time`。过程阶段、评分和动作记录继续保留，绩效档案页面直接读取这些数据。

---

该表包含 6 个运行子表。其中维度、指标和阶段在启动计划时由计划快照物化生成，评分、动作和申诉则在流程推进过程中写入：

| 表 | 关联字段 | 用途 |
| --- | --- | --- |
| `hrm_performance_assessment_dimension` | `assessment_id` | 计划指标维度快照 |
| `hrm_performance_assessment_quota` | `dimension_id` | 运行指标、目标值、实际值和汇总分 |
| `hrm_performance_assessment_stage` | `assessment_id` | 流程节点、处理员工、权重、状态和截止时间 |
| `hrm_performance_assessment_quota_score` | `assessment_stage_id` | 某个评分阶段对某个指标的原始得分和评语 |
| `hrm_performance_assessment_action_record` | `assessment_id` | 用户与系统动作，组成流程时间线 |
| `hrm_performance_assessment_appeal_record` | `assessment_id` | 一次申诉选择重开的评分阶段 |

<a id="article-011-_1-2-阶段表结构"></a>

#### 1.2 阶段表结构

`hrm_performance_assessment_stage` 是考核流程的**运行节点**，每名参评员工都有自己的一组阶段：

```sql
CREATE TABLE `hrm_performance_assessment_stage` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `assessment_id` bigint NOT NULL COMMENT '员工考核编号',

  `type` tinyint NOT NULL COMMENT '阶段类型',
  `name` varchar(128) NOT NULL COMMENT '阶段名称',
  `handler_employee_id` bigint DEFAULT NULL COMMENT '处理员工编号',
  `sort` int NOT NULL DEFAULT '0' COMMENT '排序',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

  `rater_type` tinyint DEFAULT NULL COMMENT '评分人类型',
  `weight` decimal(10,2) DEFAULT NULL COMMENT '评分权重',
  `scoring_type` tinyint DEFAULT NULL COMMENT '评分方式',
  `visible_content` tinyint DEFAULT NULL COMMENT '可见内容',
  `required_setting` bit DEFAULT NULL COMMENT '是否必填评语',
  `reject_authority` bit DEFAULT NULL COMMENT '是否允许驳回',

  `score` decimal(10,2) DEFAULT NULL COMMENT '阶段得分',
  `result_level` varchar(64) DEFAULT NULL COMMENT '阶段等级',
  `comment` varchar(2000) DEFAULT NULL COMMENT '评语',
  `reject_reason` varchar(1000) DEFAULT NULL COMMENT '驳回原因',
  `submit_time` datetime DEFAULT NULL COMMENT '提交时间',
  `deadline_time` datetime DEFAULT NULL COMMENT '截止时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='HRM 绩效考核阶段';
```

① `handler_employee_id` 关联 **HRM 员工**，而不是后台账号；系统据此判断任务归属。

② 枚举 `status` 阶段状态（`HrmPerformanceAssessmentStageStatusEnum`，字典 `hrm_performance_stage_status`）：0 未处理、1 已处理、2 待处理、3 已驳回、4 处理中、5 已申诉。

③ `deadline_time` 主要用于**申诉确认节点**的超时处理，到期后由 HrmPerformanceAppealTimeoutJob 按计划配置自动通过或自动拒绝。

④ `weight` 评分权重、`scoring_type` 评分方式、`visible_content` 可见内容、`reject_authority` 是否允许驳回，都是从计划的 `review_stages` 快照解析而来。

维度、指标、评分、动作和申诉表结构

以下建表语句原样取自 `my-music-module-hrm/src/test/resources/sql/create_tables.sql`，因此保留单元测试使用的 H2 兼容语法和公共字段。

```sql
CREATE TABLE IF NOT EXISTS "hrm_performance_assessment_dimension" (
    "id" bigint NOT NULL GENERATED BY DEFAULT AS IDENTITY,
    "assessment_id" bigint NOT NULL,
    "name" varchar(255) NOT NULL,
    "quota_type" tinyint DEFAULT NULL,
    "weight" decimal(10, 2) DEFAULT NULL,
    "remark" varchar(255) DEFAULT NULL,
    "allow_edit" bit NOT NULL DEFAULT FALSE,
    "sort" int NOT NULL DEFAULT 0,
    "creator" varchar(64) DEFAULT '',
    "create_time" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updater" varchar(64) DEFAULT '',
    "update_time" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted" bit NOT NULL DEFAULT FALSE,
    "tenant_id" bigint NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);
```

```sql
CREATE TABLE IF NOT EXISTS "hrm_performance_assessment_quota" (
    "id" bigint NOT NULL GENERATED BY DEFAULT AS IDENTITY,
    "assessment_id" bigint NOT NULL,
    "dimension_id" bigint NOT NULL,
    "preset" bit NOT NULL DEFAULT TRUE,
    "name" varchar(255) DEFAULT NULL,
    "description" varchar(1000) DEFAULT NULL,
    "standard" varchar(1000) DEFAULT NULL,
    "weight" decimal(10, 2) DEFAULT 100.00,
    "score_type" tinyint DEFAULT NULL,
    "target_value" varchar(1000) DEFAULT NULL,
    "actual_value" varchar(1000) DEFAULT NULL,
    "self_score" decimal(10, 2) DEFAULT 0.00,
    "reviewer_score" decimal(10, 2) DEFAULT 0.00,
    "final_score" decimal(10, 2) DEFAULT 0.00,
    "sort" int DEFAULT 0,
    "creator" varchar(64) DEFAULT '',
    "create_time" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updater" varchar(64) DEFAULT '',
    "update_time" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted" bit NOT NULL DEFAULT FALSE,
    "tenant_id" bigint NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);
```

```sql
CREATE TABLE IF NOT EXISTS "hrm_performance_assessment_quota_score" (
    "id" bigint NOT NULL GENERATED BY DEFAULT AS IDENTITY,
    "assessment_stage_id" bigint NOT NULL,
    "assessment_quota_id" bigint NOT NULL,
    "score" decimal(10, 2) NOT NULL,
    "comment" varchar(1000) DEFAULT NULL,
    "creator" varchar(64) DEFAULT '',
    "create_time" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updater" varchar(64) DEFAULT '',
    "update_time" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted" bit NOT NULL DEFAULT FALSE,
    "tenant_id" bigint NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);
```

```sql
CREATE TABLE IF NOT EXISTS "hrm_performance_assessment_action_record" (
    "id" bigint NOT NULL GENERATED BY DEFAULT AS IDENTITY,
    "assessment_id" bigint NOT NULL,
    "stage_id" bigint DEFAULT NULL,
    "employee_id" bigint DEFAULT NULL,
    "type" tinyint NOT NULL,
    "title" varchar(128) NOT NULL,
    "content" varchar(2000) DEFAULT NULL,
    "file_urls" varchar(2000) DEFAULT NULL,
    "status" tinyint DEFAULT NULL,
    "creator" varchar(64) DEFAULT '',
    "create_time" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updater" varchar(64) DEFAULT '',
    "update_time" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted" bit NOT NULL DEFAULT FALSE,
    "tenant_id" bigint NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);
```

```sql
CREATE TABLE IF NOT EXISTS "hrm_performance_assessment_appeal_record" (
    "id" bigint NOT NULL GENERATED BY DEFAULT AS IDENTITY,
    "assessment_id" bigint NOT NULL,
    "stage_id" bigint NOT NULL,
    "status" tinyint NOT NULL,
    "creator" varchar(64) DEFAULT '',
    "create_time" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updater" varchar(64) DEFAULT '',
    "update_time" timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted" bit NOT NULL DEFAULT FALSE,
    "tenant_id" bigint NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);
```

① `quota_score` 保存每级评分的**原始值**，`quota` 保存自评、他评和最终汇总分。最终得分按「维度权重 × 指标权重 × 评分阶段权重」计算。

② `action_record.type` 动作类型见 `HrmPerformanceAssessmentActionTypeEnum`，覆盖提交指标、确认 / 驳回目标、提交 / 驳回评分、确认结果、提交申诉、审核与申诉的通过 / 驳回、超时自动处理和终止考核共 14 种，用于渲染流程时间线。

③ `appeal_record` 保存一次申诉中员工选择重开的评分阶段，状态见 `HrmPerformanceAppealRecordStatusEnum`：0 未处理、1 已处理。

<a id="article-011-_1-3-状态流转"></a>

#### 1.3 状态流转

启动计划时，系统依次创建维度和指标、解析流程节点处理人、校验必办处理人已绑定后台账号，并激活首个节点。**任一必办人无法解析或未绑定账号，启动失败。**

阶段类型枚举 `HrmPerformanceStageTypeEnum`：

| 状态值 | 枚举 | 阶段 | 主要处理人 |
| --- | --- | --- | --- |
| 0 | `NOT_STARTED` | 未开始 | — |
| 1 | `FILL_QUOTA` | 员工填写 | 被考核员工 |
| 2 | `TARGET_CONFIRM` | 目标确认 | 上级、部门负责人或指定员工 |
| 3 | `SELF_SCORE` | 自评 | 被考核员工 |
| 4 | `OTHER_SCORE` | 他人评分 | 计划配置的评分员工 |
| 5 | `RESULT_AUDIT` | 结果审核 | 计划配置的审核员工 |
| 6 | `RESULT_CONFIRM` | 结果确认 | 被考核员工 |
| 7 | `APPEAL_CONFIRM` | 申诉确认 | 计划配置的申诉处理员工 |
| 8 | `ARCHIVED` | 归档 | 系统推进 |
| 9 | `EXECUTING` | 执行中 | 系统推进 |
| 10 | `END` | 结束 | 系统推进 |

考核主流程

```text
员工填写(1) ──→ 目标确认(2) ──→ 执行中(9)
   （可选）        （可选）          │ 管理员开启评分
                                   ↓
自评(3)/他人评分(4) ──→ 结果审核(5) ──→ 绩效面谈 ──→ 结果确认(6) ──→ 结束(10) ──→ 归档(8)
                        （可选）                    （可选）
                                                      │
                                                      └──员工申诉──→ 申诉确认(7)
                                                                        │
                                                        ┌───通过───────┘
                                                        ↓
                                          重开所选评分阶段 / 驳回则维持原结果
```

- **员工填写 / 目标确认**：仅当计划的指标制定方式为「员工填写」时存在；目标确认还需开启 `target_confirmation`。
- **执行中 → 自评 / 他人评分**：由管理员点击「开启评分」统一激活，不会自动开始。
- **结果审核 / 结果确认**：分别由计划的 `result_audit`、`result_confirmation` 开关控制，可以关闭。
- **申诉确认**：员工在结果确认阶段不同意结果时发起，处理人按 `appeal_stages` 逐级解析；超时由 HrmPerformanceAppealTimeoutJob 按 `appeal_timeout_action` 自动处理。

<a id="article-011-_2-完整流转"></a>

### 2. 完整流转

绩效是 HRM 中链路最长的模块，**管理端和员工端要交替接力**：管理员负责三个开关式动作（启动、开启评分、发起面谈），其余节点都由员工端的处理人完成。本节先把整条链路串起来，具体页面操作见 [§3 管理端](12-HRM%20%E6%89%8B%E5%86%8C.md#article-011-_3-管理端) 和 [§4 员工端](12-HRM%20%E6%89%8B%E5%86%8C.md#article-011-_4-员工端)。

<a id="article-011-_2-1-管理端与员工端的接力"></a>

#### 2.1 管理端与员工端的接力

```text
管理端                                    员工端
──────────────────────────────────────────────────────────────
① 启动计划 ─────────────────────────→ ② 制定指标（被考核人）
                                            ↓
                                       ③ 确认指标（上级）
                                            ↓
   ←──────────────── 全员进入「执行中」 ────┘

④ 开启评分 ─────────────────────────→ ⑤ 自评（被考核人）
                                            ↓
                                       ⑥ 他人评分（评分人）
                                            ↓
                                       ⑦ 审核结果（审核人）
                                            ↓
   ←──────────────── 全员评分与审核完成 ────┘

⑧ 发起绩效面谈 ─────────────────────→ ⑨ 确认结果（被考核人）
                                            │
                                            └─不同意─→ ⑩ 确认申诉（申诉处理人）
   ←──────────────── 全员考核结束 ──────────┘

⑪ 归档 ──→ 沉淀为绩效档案
```

管理端的三个动作都是**批量闸门**，必须等全员到位才会解锁：全员进入执行中才显示【开始评分】，全员完成评分与审核才显示【发起绩效面谈】，全员考核结束才显示【归档】。因此只要有一名员工卡住，整个计划就无法推进——这也是 [§3.1 运行监控](12-HRM%20%E6%89%8B%E5%86%8C.md#article-011-_3-1-运行监控) 里「参评员工」页签要支持按当前阶段筛选的原因。

<a id="article-011-_2-2-分步对照表"></a>

#### 2.2 分步对照表

以下是开满所有可选节点的完整配置。实际项目可以在计划中关掉目标确认、结果审核和结果确认，对应步骤会被跳过。

| # | 阶段 | 操作人 | 入口 | 完成后 |
| --- | --- | --- | --- | --- |
| ① | — | 管理员 | KPI 考核 -> 计划详情【启动】 | 物化指标与阶段，激活首个节点 |
| ② | 员工填写(1) | 被考核人 | 员工端「指标填写」 | 进入目标确认，或直接进入执行中 |
| ③ | 目标确认(2) | 上级 / 指定人 | 员工端「指标确认」 | 通过则进入执行中，退回则回到 ② |
| ④ | 执行中(9) | 管理员 | KPI 考核列表【开始评分】 | 激活首个评分节点 |
| ⑤ | 自评(3) | 被考核人 | 员工端「指标评分」 | 进入下一评分节点 |
| ⑥ | 他人评分(4) | 计划配置的评分人 | 员工端「指标评分」 | 全部评分完成后进入结果审核 |
| ⑦ | 结果审核(5) | 计划配置的审核人 | 员工端「结果审核」 | 逐级通过后等待管理员发起面谈 |
| ⑧ | — | 管理员 | KPI 考核列表【发起绩效面谈】 | 激活结果确认，或直接结束 |
| ⑨ | 结果确认(6) | 被考核人 | 员工端「结果确认」 | 确认则结束，申诉则转 ⑩ |
| ⑩ | 申诉确认(7) | 计划配置的处理人 | 员工端「申诉确认」 | 通过则重开评分，驳回则维持原结果 |
| ⑪ | 归档(8) | 管理员 | KPI 考核列表【归档】 | 写入 `archive_time`，进入绩效档案 |

> **⚠️ 注意**：①④⑧⑪ 四步是**计划级**操作，一次作用于全部参评员工；②③⑤⑥⑦⑨⑩ 是**员工级**任务，每名员工各自推进。

KPI 考核列表会根据不同计划的当前阶段，分别显示【开始评分】【发起绩效面谈】或【归档】操作。

![管理后台 - 绩效计划推进操作](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E7%BB%A9%E6%95%88%E8%AE%A1%E5%88%92-%E6%8E%A8%E8%BF%9B%E6%8C%89%E9%92%AE.png)

<a id="article-011-_2-3-四种回退路径"></a>

#### 2.3 四种回退路径

流程不是只能往前走。HRM 提供了四种回退机制，**它们的触发人、影响范围和是否清空评分都不一样**，容易混淆：

| 回退 | 触发人 | 触发位置 | 影响范围 | 已有评分 |
| --- | --- | --- | --- | --- |
| 退回指标 | 目标确认处理人 | 「指标确认」【退回指标】 | 回到被考核人的指标填写 | 尚未开始评分，无影响 |
| 驳回上一阶段 | 当前评分人 | 「指标评分」【驳回上一阶段】 | 只重开**上一个**已完成评分阶段 | 删除该阶段的指标评分 |
| 结果审核驳回 | 结果审核人 | 「结果审核」选择驳回 | 重开**审核人勾选**的评分节点 | 只清空被勾选节点，其余保留 |
| 申诉通过 | 申诉处理人 | 「申诉确认」最终通过 | 重开**员工申诉时选择**的评分节点 | 清空最终得分、等级，系数重置为 1.00 |

```text
                    ┌──退回指标───────────────┐
                    ↓                        │
              员工填写(1) ──→ 目标确认(2) ─────┘

                    ┌──驳回上一阶段────┐
                    ↓                 │
              自评(3) ──→ 他人评分(4) ──┴──→ 结果审核(5)
                ↑  ↑                          │
                │  └──────结果审核驳回──────────┘
                │
                └──────────申诉通过──────── 申诉确认(7)
```

- **退回指标和驳回上一阶段**主要重开对应节点；结果审核驳回还会清空主表最终得分、等级、自评评语和评分人评语，把系数重置为 1.00，并清空全部指标的汇总评分，等待重新计算。未勾选节点的原始评分仍保留。
- **申诉通过会额外清空 `score`、`result_level`、`self_comment` 和 `reviewer_comment`，并把 `coefficient` 重置为 1.00**，因为结果已经发给员工看过，必须重新产出。
- **驳回都需要填写原因**，写入 `hrm_performance_assessment_stage.reject_reason` 与动作记录，在流程时间线中可追溯。
- 申诉确认节点有 `deadline_time`，超时后由 HrmPerformanceAppealTimeoutJob 按计划的 `appeal_timeout_action` 自动通过或自动拒绝，不会一直挂起。

<a id="article-011-_2-4-流程时间线"></a>

#### 2.4 流程时间线

每一次提交、确认、驳回、申诉和超时自动处理，都会写入一条 `hrm_performance_assessment_action_record`（类型见 `HrmPerformanceAssessmentActionTypeEnum`，共 14 种）。管理端考核详情、员工端任务详情和绩效档案详情，都复用同一个 `PerformanceProcessRecordTimeline.vue` 渲染这条时间线，是**排查「这个考核为什么卡住」最直接的入口**。

![员工端 - 绩效考核流程时间线](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E6%B5%81%E7%A8%8B%E6%97%B6%E9%97%B4%E7%BA%BF.png)

<a id="article-011-_3-管理端"></a>

### 3. 管理端

<a id="article-011-_3-1-运行监控"></a>

#### 3.1 运行监控

对应 [HRM 人力资源 -> 绩效管理 -> KPI 考核] 菜单的计划详情，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/performance/plan/detail` 目录。

<a id="article-011-查询参评员工"></a>

##### 查询参评员工

「参评员工」页签展示当前阶段、处理人、分数和等级，可按姓名、工号或手机号、部门、聘用形式、员工状态、当前阶段和结果等级筛选，同时展示计划的阶段与等级统计。

![管理后台 - 绩效计划参评员工](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E7%BB%A9%E6%95%88%E8%AE%A1%E5%88%92-%E5%8F%82%E8%AF%84%E5%91%98%E5%B7%A5.png)

<a id="article-011-查看员工考核详情"></a>

##### 查看员工考核详情

点击员工姓名进入 `@/views/hrm/performance/assessment/detail/index.vue`，查看考核概况、指标结果、各评分人得分和流程记录。

> **⚠️ 注意**：管理端详情**只读**，不提供代替员工填写、评分或审核的操作。管理员能做的只有推进计划阶段。

![管理后台 - 员工考核详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E5%91%98%E5%B7%A5%E8%80%83%E6%A0%B8%E8%AF%A6%E6%83%85.png)

<a id="article-011-推进或终止计划"></a>

##### 推进或终止计划

KPI 考核列表展示整体进度，并按前置条件依次解锁【开始评分】【发起绩效面谈】【归档】；进行中计划也可以从【更多】点击【终止考核】。后端会再次校验状态和进度，终止后保留已经产生的指标、评分、阶段和动作记录，详见 [《【绩效】绩效模板、绩效计划》§3.2 状态流转](12-HRM%20%E6%89%8B%E5%86%8C.md#article-010-_3-2-状态流转)。

<a id="article-011-_3-2-绩效档案"></a>

#### 3.2 绩效档案

计划归档后，可从 [HRM 人力资源 -> 绩效管理 -> 绩效档案] 查询结果，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/performance/assessment` 目录。

<a id="article-011-列表"></a>

##### 列表

`assessment/index.vue` **按员工聚合**展示最近考核计划、最近评分、最近等级和考核次数，可按员工姓名或工号筛选。列表只统计已归档考核，**不会混入仍在运行或已终止的考核**。

![管理后台 - 绩效档案](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E7%BB%A9%E6%95%88%E6%A1%A3%E6%A1%88.png)

<a id="article-011-个人档案与单次考核"></a>

##### 个人档案与单次考核

点击员工姓名进入 `assessment/employee/index.vue`，查询该员工的历次归档考核，并提供「考核计划」筛选项。点击考核方案名称进入 `assessment/detail/index.vue`，查看单次考核的指标得分与动作时间线。

![管理后台 - 员工绩效档案](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E7%BB%A9%E6%95%88%E6%A1%A3%E6%A1%88-%E4%B8%AA%E4%BA%BA.png)

<a id="article-011-删除员工全部档案"></a>

##### 删除员工全部档案

在绩效档案列表勾选一名或多名员工，点击【批量删除】。该操作需要 `hrm:performance:archive:delete` 权限，会清理所选员工的**全部归档考核**，不影响其他员工，也不会处理仍在运行的计划。

<a id="article-011-删除单次档案"></a>

##### 删除单次档案

进入个人档案后，可删除单次考核或勾选多次批量删除。后端只删除选中的归档记录；若该员工已无档案，页面返回档案列表。

<a id="article-011-_4-员工端"></a>

### 4. 员工端

员工端由两个菜单组成：「我的考核」处理进行中的考核任务，「我的绩效档案」查看已归档的历史结果。

任务归属按员工判定

一个账号即使拥有 HR 管理菜单，也**只能处理 `handler_employee_id` 与账号绑定员工相匹配的任务**；被考核人的结果确认和申诉同样按当前账号绑定员工校验。

<a id="article-011-_4-1-我的考核"></a>

#### 4.1 我的考核

对应 [HRM 人力资源 -> HRM 员工端 -> 绩效管理 -> KPI 考核] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/portal/performance/assessment` 目录。

<a id="article-011-六类任务"></a>

##### 六类任务

页面由 `PerformanceTaskTabs.vue` 和 `PerformanceTaskTable.vue` 组合而成，提供六个任务页签，并按待办、已办或已申诉状态展示角标。关键字可匹配姓名、工号或考核名称。

| 任务页签 | 对应阶段 | 处理动作 |
| --- | --- | --- |
| 指标填写 | 员工填写(1) | 制定指标 |
| 指标确认 | 目标确认(2) | 确认通过 / 退回指标 |
| 指标评分 | 自评(3) / 他人评分(4) | 提交评分 / 驳回上一阶段 |
| 结果审核 | 结果审核(5) | 审核通过 / 驳回并重开评分节点 |
| 结果确认 | 结果确认(6) | 确认结果 / 提交申诉 |
| 申诉确认 | 申诉确认(7) | 通过 / 驳回申诉 |

![员工端 - 我的考核](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E6%88%91%E7%9A%84%E8%80%83%E6%A0%B8.png)

<a id="article-011-制定指标"></a>

##### 制定指标

在「指标填写 -> 待填写」中点击【制定指标】，打开 `review/PerformanceQuotaForm.vue`。员工**只能在 `allow_edit = true` 的维度**新增、修改或删除指标，并必须补足该维度的剩余权重。

提交后：未开启目标确认的考核直接进入执行中；已开启目标确认的考核则激活配置的确认节点。已填写页签仅提供【详情】，不能再次提交。

![员工端 - 制定指标](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E5%91%98%E5%B7%A5%E7%AB%AF-%E5%88%B6%E5%AE%9A%E6%8C%87%E6%A0%87.png)

<a id="article-011-确认指标"></a>

##### 确认指标

在「指标确认 -> 待确认」中点击【去确认】，打开 `process/PerformanceTargetConfirmForm.vue`。处理人可【确认通过】，也可填写必填原因后【退回指标】。

通过后进入后续阶段；**退回后重新激活被考核人的指标填写任务**。

![员工端 - 确认指标](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E5%91%98%E5%B7%A5%E7%AB%AF-%E7%A1%AE%E8%AE%A4%E6%8C%87%E6%A0%87.png)

<a id="article-011-指标评分"></a>

##### 指标评分

在「指标评分 -> 待评分」中点击【去评分】，打开 `review/PerformanceReviewForm.vue`，填写每项分数和评语（是否必填由阶段的 `required_setting` 决定）。

输入变化时会**试算**最终得分：把已完成阶段与当前未提交分数合并计算，只有评分数据齐备时才展示最终等级。提交后，每个指标写入当前阶段的 `hrm_performance_assessment_quota_score`。

当前评分节点配置了 `reject_authority` 时，抽屉还显示【驳回上一阶段】：填写原因并确认后，**重开上一已完成评分阶段并删除该阶段的指标评分**。

![员工端 - 指标评分](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E5%91%98%E5%B7%A5%E7%AB%AF-%E6%8C%87%E6%A0%87%E8%AF%84%E5%88%86.png)

<a id="article-011-审核结果"></a>

##### 审核结果

全部评分完成后，开启了结果审核的考核会进入「结果审核」。处理人点击【去审核】，打开 `process/PerformanceHandleForm.vue`：选择通过会继续下一级或后续流程；**选择驳回时必须勾选需要重开的评分节点**，只重开选中的评分阶段，不会清空其他已完成评分。

![员工端 - 审核结果](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E5%91%98%E5%B7%A5%E7%AB%AF-%E5%AE%A1%E6%A0%B8%E7%BB%93%E6%9E%9C.png)

<a id="article-011-确认结果与提交申诉"></a>

##### 确认结果与提交申诉

管理员发起绩效面谈后，开启结果确认的考核会出现在「结果确认 -> 待确认结果」：

- 接受结果时点击【确认结果】并二次确认。
- 不同意且当前没有处理中申诉时点击【提交申诉】，在 `process/PerformanceAppealForm.vue` 填写必填原因、选择希望重开的评分阶段并按需上传附件。

提交后记录转入「已申诉」，**不能重复发起处理中申诉**。

![员工端 - 提交申诉](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E5%91%98%E5%B7%A5%E7%AB%AF-%E6%8F%90%E4%BA%A4%E7%94%B3%E8%AF%89.png)

<a id="article-011-确认申诉"></a>

##### 确认申诉

申诉处理人在「申诉确认 -> 待确认」中点击【去确认】，打开 `process/PerformanceHandleForm.vue`：

- **中间级通过**：流转到下一级申诉处理人。
- **最终通过**：清空最终得分、等级、自评评语和评分人评语，把系数重置为 1.00，并重开员工选择的评分阶段。
- **任一级驳回**：维持原结果并结束考核。

![员工端 - 确认申诉](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E5%91%98%E5%B7%A5%E7%AB%AF-%E7%A1%AE%E8%AE%A4%E7%94%B3%E8%AF%89.png)

<a id="article-011-查看考核详情"></a>

##### 查看考核详情

指标填写、结果确认的记录始终提供【详情】；指标确认、指标评分、结果审核和申诉确认在待办状态只显示对应的处理按钮，进入已办后才显示【查看】。

详情页按 `id + stageId` 查询与当前任务相匹配的考核、指标和阶段，并展示流程时间线，页面本身**只读**。

![员工端 - 考核详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E5%91%98%E5%B7%A5%E7%AB%AF-%E8%80%83%E6%A0%B8%E8%AF%A6%E6%83%85.png)

<a id="article-011-_4-2-我的绩效档案"></a>

#### 4.2 我的绩效档案

对应 [HRM 人力资源 -> HRM 员工端 -> 绩效管理 -> 我的绩效档案] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/hrm/portal/performance/assessment/history` 目录。

<a id="article-011-查询本人档案"></a>

##### 查询本人档案

计划归档后，页面展示本人的计划周期、最终得分、等级、绩效系数和归档时间，可按考核名称筛选。后端按当前账号绑定员工限制数据范围。

![员工端 - 我的绩效档案](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E6%88%91%E7%9A%84%E7%BB%A9%E6%95%88%E6%A1%A3%E6%A1%88.png)

<a id="article-011-查看归档详情"></a>

##### 查看归档详情

点击【查看】进入详情页，查询指标与评分结果，并加载共用的 `PerformanceProcessRecordTimeline.vue` 流程时间线。该页面**只读**，不显示管理端的删除按钮或员工任务处理按钮。

![员工端 - 我的绩效档案详情](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%BB%A9%E6%95%88/%E6%88%91%E7%9A%84%E7%BB%A9%E6%95%88%E6%A1%A3%E6%A1%88-%E8%AF%A6%E6%83%85.png)

<a id="article-011-_5-定时任务与薪资衔接"></a>

### 5. 定时任务与薪资衔接

① **申诉超时处理**：HrmPerformanceAppealTimeoutJob 处理已超过 `deadline_time` 的申诉节点，按计划的 `appeal_timeout_action` 自动通过或自动拒绝，并写入动作记录。Job 本身不硬编码执行周期，需要在 [基础设施 -> 定时任务] 中配置。

② **薪资衔接**：计划开启 `sync_to_salary` 并设置 `paid_for_month` 后，薪资模块**只读取已归档考核**的绩效系数；同一员工同月命中多个计划时，取最新归档记录。当前系数作为衔接数据提供，**不会自动乘入月工资的工资项**，详见 [《【薪资】月度工资、工资条》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-009)。

[上一篇：【绩效】绩效模板、绩效计划](#article-010) · [下一篇：移动端 HRM](#article-012) · [返回目录](#目录)

---

<a id="article-012"></a>

## 12. 移动端 HRM

原文：[移动端 HRM](https://cloud.iocoder.cn/hrm/mobile/)

友情提示

本文讲解 my-music 移动端（uni-app 版）的 HRM 系统，重点说清楚两件事：HRM 模块**已经提供手机端**、当前支持的**主要功能**。

- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-uniapp](https://github.com/my-musiccode/my-music-ui-admin-uniapp)，基于 `uni-app` + `Vue3` + `wot-ui` 实现，支持 H5、微信小程序等多端。
- 后端：复用 PC 端同一套 `my-music-module-hrm` 模块与 `/hrm/**` 接口，移动端只是换了一层 UI。

<a id="article-012-_1-移动端功能"></a>

### 1. 移动端功能

移动端按「管理端 + 员工端」两条线组织，菜单分组与 PC 端保持一致：

- 工作台：HR 工作台、团队工作台。
- 组织与员工：组织架构、员工档案、员工设置。
- 招聘管理：候选人、招聘职位、招聘渠道、淘汰原因。
- 考勤管理：打卡记录、请假记录、月度汇总、考勤组设置、节假日设置。
- 社保管理：社保表、社保方案。
- 薪资管理：月度工资表、历史工资表、薪资档案、发放记录，以及薪资组、计税规则、计薪设置、工资表设置、调薪模板等配置。
- 绩效管理：KPI 考核、绩效档案、考核指标模板、考核结果设置。
- HRM 员工端：个人工作台、我的档案、我的社保、我的工资条、**打卡**、考勤报表、KPI 考核、我的绩效档案。

![HRM 移动端](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

其中**打卡是移动端独有的功能**，PC 端员工端只能查看打卡记录，详见下一节。

<a id="article-012-_2-员工打卡"></a>

### 2. 员工打卡

对应 [HRM 人力资源 -> HRM 员工端 -> 打卡] 菜单，页面在 `pages-hrm/portal/attendance/clock/` 目录，由 HrmPortalAttendanceClockController 提供接口（`/hrm/portal/attendance/clock`）。

页面底部分「打卡」和「统计」两个页签：前者由 `clock-panel.vue` 完成当日打卡，后者由 `statistics-panel.vue` 展示本月考勤汇总。

![HRM 员工端 - 打卡](https://cloud.iocoder.cn/img/HRM%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E6%89%93%E5%8D%A1.png)

<a id="article-012-_2-1-打卡流程"></a>

#### 2.1 打卡流程

进入页面时调用 `get-detail` 获取当日打卡详情：所属考勤组、班次时点、是否休息日、考勤组配置的打卡地点与 WiFi、当日打卡时间线，以及**下一次该打的卡**（上班还是下班）。

点击打卡按钮后，前端先做设备校验，再调用 `create` 提交，请求体携带定位地址、经纬度和 WiFi 的 `ssid`、`mac`。打卡成功后刷新时间线，写入的记录 `source_type = 1`（手机端）。

按钮文案会跟着 `nextClock.buttonStatus` 变化，区分正常打卡、迟到打卡、早退打卡和更新打卡；休息日则提示「今日休息，无需打卡」。

<a id="article-012-_2-2-定位与-wifi-校验"></a>

#### 2.2 定位与 WiFi 校验

校验规则来自考勤组的开关，两者可以同时开启：

- **定位打卡**（`open_point_card`）：读取当前定位，按考勤组配置的经纬度和 `radius` 半径逐个比对，只要落在任一地点范围内即视为有效；否则提示「当前不在考勤范围」。
- **WiFi 打卡**（`open_wifi_card`）：读取当前连接的 WiFi，**MAC 或 SSID 命中任一配置项**即可，比对时会去掉 SSID 两端的引号、忽略 MAC 的分隔符和大小写。

考勤组的定位、WiFi 配置详见 [《【考勤】考勤管理》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-006)。

WiFi 打卡的端限制

读取 WiFi 信息依赖运行环境：**H5 端无法获取 WiFi**，此时页面会提示「当前端不支持读取 WiFi，请使用支持的 App 或微信小程序打卡」。因此启用了 WiFi 打卡的企业，需要引导员工用 App 或小程序，不要只发 H5 链接。

其它与 PC 端的差异

除打卡外，部分重编排类操作仍建议在 PC 端完成，例如工资表在线编辑、工资条模板的分类拖拽。

<a id="article-012-_3-启动与发布"></a>

### 3. 启动与发布

- 启动：参考 [《快速启动【前端】》](01-%E8%90%8C%E6%96%B0%E5%BF%85%E8%AF%BB.md#article-006) 文档的「1.4 Vue3 + uni-app 版本」小节。
- 发布：参考 [《运行发布》](https://cloud.iocoder.cn/admin-uniapp/deploy) 文档。

启动完成后，在工作台选择「HRM 人力资源」即可进入。

别忘了先开启 HRM 模块

移动端复用后端同一套接口，因此 [《功能开启》](12-HRM%20%E6%89%8B%E5%86%8C.md#article-002) 里的模块启用和 SQL 导入同样是前提；菜单可见性也由 `hrm:**` 权限控制。

<a id="article-012-_4-代码位置"></a>

### 4. 代码位置

- 页面：`src/pages-hrm/`、`src/pages-statistics/hrm/`
- 接口：`src/api/hrm/`
- 菜单：`src/pages/index/menu.json` 的 `hrm` 分组

[上一篇：【绩效】绩效考核、绩效档案](#article-011) · [返回目录](#目录)

