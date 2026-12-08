# PMS 手册

来源：[my-music-cloud 开发指南](https://cloud.iocoder.cn/)

整理日期：2026-11-03。按原站主题内文章顺序整理；图片与附件保留原站链接，联网查看。版权归原作者所有。

[返回总目录](README.md)

## 目录

1. [PMS 演示](#article-001)
2. [功能开启](#article-002)
3. [【项目中心】工作台与项目管理](#article-003)
4. [【项目中心】项目详情与迭代](#article-004)
5. [【项目中心】工作项与协作](#article-005)
6. [【知识中心】知识库管理](#article-006)
7. [【知识中心】文档与协作](#article-007)
8. [移动端 PMS](#article-008)


---

<a id="article-001"></a>

## 1. PMS 演示

原文：[PMS 演示](https://cloud.iocoder.cn/pms-preview/)

友情提示

本文对应芋道 PMS 当前实现，管理后台、移动端和后端共用同一套 PMS 业务模型；功能入口、页面截图和代码路径以当前仓库为准。

<a id="article-001-_1-演示地址"></a>

### 1. 演示地址

PMS（Project Management System，项目管理系统）用于维护企业从项目立项、迭代规划到工作项执行与知识沉淀的完整协作链路，以项目和知识库为两个业务边界，串联项目中心、知识中心两大业务域。

<a id="article-001-_1-1-pms-管理后台"></a>

#### 1.1 PMS 管理后台

- 演示地址：[http://dashboard-vue3.my-music.iocoder.cn/](http://dashboard-vue3.my-music.iocoder.cn/)
- 菜单："PMS 项目管理"下的「项目中心」「知识中心」
- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-vue3](https://github.com/my-musiccode/my-music-ui-admin-vue3) 的 `pms` 目录，基于 Vue3 + Element Plus 实现

项目中心的页面路由以 `/pms/pm` 开头，知识中心的页面路由以 `/pms/kb` 开头。菜单与路由的对应关系如下：

![管理后台 - 项目中心](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E5%B7%A5%E4%BD%9C%E5%8F%B0-1700.png)

![管理后台 - 知识中心](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E5%88%97%E8%A1%A8-1700.png)

<a id="article-001-_1-2-pms-后端"></a>

#### 1.2 PMS 后端

支持 Spring Boot 单体、Spring Cloud 微服务架构

- 单体仓库：[https://github.com/YunaiV/ruoyi-vue-pro](https://github.com/YunaiV/ruoyi-vue-pro) 的 `my-music-module-pms` 模块
- 微服务仓库：[https://github.com/YunaiV/my-music-cloud](https://github.com/YunaiV/my-music-cloud) 的 `my-music-module-pms` 服务

<a id="article-001-_1-3-pms-移动端"></a>

#### 1.3 PMS 移动端

PMS 提供 uni-app 移动端，项目、迭代、工作项、知识库和文档都可以在手机上处理，详见 [《移动端 PMS》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-008)。

- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-uniapp](https://github.com/my-musiccode/my-music-ui-admin-uniapp) 的 `src/pages-pms` 目录

![移动端](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-001-_2-pms-启动"></a>

### 2. PMS 启动

参见 [《PMS 手册 —— 功能开启》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-002) 文档，一般 3 分钟就可以启动完成。

<a id="article-001-_3-pms-交流"></a>

### 3. PMS 交流

专属交流社区，欢迎扫码加入。

![交流群](https://cloud.iocoder.cn/img/ad/zsxq_pms.png)

<a id="article-001-_4-功能描述"></a>

### 4. 功能描述

主要分为 2 个业务域：项目中心、知识中心。

业务以项目和知识库为中心：项目创建后自动初始化成员、工作项状态和看板列，敏捷项目再按「**待规划 → 迭代 → 工作项 → 评论/动态/工时**」推进执行；知识库创建后可套用模板生成默认文档，再按「**知识库 → 文件夹 → 文档 → 权限与协作**」沉淀资料。

![PMS 功能列表](https://cloud.iocoder.cn/img/common/pms-feature.png)

<a id="article-001-_4-1-项目中心"></a>

#### 4.1 项目中心

项目中心围绕「**项目 → 迭代 → 工作项 → 协作记录**」组织项目执行过程：

- **工作台**：展示当前用户负责的工作项和迭代，提供需求、任务、缺陷和迭代的数量统计，并支持按项目、标题或编号、状态、优先级、迭代和截止日期筛选。
- **我的项目**：按全部项目、我负责的和我参与的查看项目，支持新建项目、个人分组、星标、项目设置、归档和移入回收站。
- **项目详情**：展示项目概况、待规划看板、甘特图、迭代和项目工时；项目管理员可以维护项目资料、成员和公告。
- **工作项协作**：支持需求、任务和缺陷，维护负责人、参与人、迭代、状态、优先级、标签、截止日期、评论、动态、工时和子工作项，并提供看板、拖拽排序、导入和导出。

<a id="article-001-_4-2-知识中心"></a>

#### 4.2 知识中心

知识中心以知识库为边界，围绕「**知识库 → 文件夹 → 文档 → 权限与协作**」沉淀项目资料：

- **知识库管理**：创建知识库、选择知识库模板、维护个人分组、成员和公开状态；知识库管理员可以维护知识库资料。
- **文档管理**：在目录树中新增文件夹、富文本和文件，支持编辑、上传、预览、移动、标签和目录层级维护。
- **权限与协作**：按知识库公开范围和内容协作权限控制访问，支持成员或部门协作者、评论、回复、点赞、内部分享和公开分享链接。
- **个人使用记录**：提供我的关注、最近使用、文档搜索和最近删除；回收站支持预览、恢复和彻底删除，过期记录由定时任务清理。

<a id="article-001-_5-表结构"></a>

### 5. 表结构

PMS 共 **33** 张表，表名统一以 `pms_` 为前缀。

![PMS 全表关系](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%A6%82%E8%A7%88/%E6%A8%A1%E5%9D%97%E5%85%B3%E7%B3%BB.svg)

| 模块 | 子前缀 | 表数量 | 核心职责 |
| --- | --- | --- | --- |
| 项目中心 | `pms_project*`、`pms_iteration`、`pms_work_item*` | 17 | 项目、成员、分组、收藏、公告、模板、迭代，以及工作项、状态、看板、标签、评论、动态和工时 |
| 知识中心 | `pms_knowledge_*` | 16 | 知识库、成员、分组、模板、文件夹、文档、内容权限、互动、分享、使用记录和回收站 |

<a id="article-001-_5-1-项目中心"></a>

#### 5.1 项目中心

项目是项目中心的**业务数据边界**，迭代和工作项通过 `project_id` 归属项目；工作项还可以通过 `iteration_id`、`parent_id` 和 `related_requirement_id` 建立迭代、父子工作项以及需求与缺陷的关联。

项目按「**创建项目 → 初始化状态与看板 → 维护成员和公告 → 规划迭代 → 执行工作项**」推进。项目详情中的概况、待规划看板、甘特图和工时汇总，均根据项目、迭代、工作项和工时记录**实时查询**，不建立展示快照表。

- [《【项目中心】工作台与项目管理》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-003)
- [《【项目中心】项目详情与迭代》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-004)
- [《【项目中心】工作项与协作》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005)

<a id="article-001-_5-2-知识中心"></a>

#### 5.2 知识中心

知识库是知识中心的**业务数据边界**。知识库、文件夹和文档通过 `library_id`、`parent_id` 和 `folder_id` 组成树形内容；知识库成员、内容权限成员、评论、点赞、分享、关注和浏览记录分别保存协作关系。

删除采用「**标记回收 + 延迟清理**」：删除的内容先写入 `pms_knowledge_recycle_record`，默认保留 30 天，恢复或彻底删除时再由对应业务服务处理。

- [《【知识中心】知识库管理》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-006)
- [《【知识中心】文档与协作》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-007)

[下一篇：功能开启](#article-002) · [返回目录](#目录)

---

<a id="article-002"></a>

## 2. 功能开启

原文：[功能开启](https://cloud.iocoder.cn/pms/build/)

进度说明：

- 管理后台，请使用 [https://gitee.com/my-musiccode/my-music-ui-admin-vue3](https://gitee.com/my-musiccode/my-music-ui-admin-vue3) 仓库的 `master` 分支
- 后端项目，请使用 [https://gitee.com/zhijiantianya/my-music-cloud](https://gitee.com/zhijiantianya/my-music-cloud) 仓库的 `master`（JDK8）、`master-jdk17`（JDK17/21）或 `master-jdk25`（JDK25）分支

PMS 系统，后端由 `my-music-module-pms` 模块实现，前端由 `my-music-ui-admin-vue3` 的 `pms` 目录实现。

只需要启动 `my-music-module-pms` 服务，就可以使用 PMS 的功能。步骤如下：

- 第一步，导入 PMS 系统的 SQL 数据库脚本
- 第二步，启动服务，确认功能是否生效

<a id="article-002-_1-1-第一步-导入-sql"></a>

### 1.1 第一步，导入 SQL

点击 [`pms.sql.zip`](https://t.zsxq.com/YsrwB) 下载附件，解压出 SQL 文件，然后导入到数据库中。如下图所示：

友情提示：↑↑↑ pms.sql 是可以点击下载的！ ↑↑↑

重要说明：该 SQL 仅芋道星球成员可使用和商用，否则视为侵权（索赔 100 万，永久追溯）【下载即视为同意】。

![导入数据库](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%8A%9F%E8%83%BD%E5%BC%80%E5%90%AF/%E7%AC%AC%E4%BA%8C%E6%AD%A5-01.png)

以 `pms_` 作为前缀的表，就是 PMS 模块当前源码维护的表，一共 **33** 张，按业务模块分为：

| 子前缀 | 模块 | 表数量 |
| --- | --- | --- |
| `pms_project*`、`pms_iteration`、`pms_work_item*` | 项目中心 | 17 |
| `pms_knowledge_*` | 知识中心 | 16 |

<a id="article-002-_1-2-第二步-启动服务"></a>

### 1.2 第二步，启动服务

① 运行该服务的 `PmsServerApplication` 启动类，看到 `"Started PmsServerApplication in 5.963 seconds (JVM running for 6.253)"` 说明开启成功。

② 然后，访问前端的 PMS 菜单，确认功能是否生效。如下图所示：

![确认功能是否生效](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E5%B7%A5%E4%BD%9C%E5%8F%B0-1700.png)

进入 [PMS 项目管理 -> 项目中心 -> 工作台]，确认工作项和迭代的数量统计、列表可以正常返回；再进入「我的项目」和「知识中心 -> 知识库」，确认项目列表和知识库列表可以正常加载。

至此，我们就成功开启了 PMS 的功能 🙂

<a id="article-002-_2-全局说明"></a>

### 2. 全局说明

① **回收站清理依赖定时任务**：知识库回收站默认保留 30 天，由 PmsKnowledgeRecycleCleanJob 清理到期记录。需要在 XXL-Job 中配置该 Job。未配置时，到期记录会一直保留在回收站中。

[上一篇：PMS 演示](#article-001) · [下一篇：【项目中心】工作台与项目管理](#article-003) · [返回目录](#目录)

---

<a id="article-003"></a>

## 3. 【项目中心】工作台与项目管理

原文：[【项目中心】工作台与项目管理](https://cloud.iocoder.cn/pms/pm/project/)

工作台、项目列表和项目设置属于项目中心，由 `my-music-module-pms` 后端模块的 `pm.workbench`、`pm.project` 包实现，前端实现在 `@/views/pms/pm/workbench` 和 `@/views/pms/pm/project` 目录。

项目是 PMS 的**业务数据边界**。迭代、工作项、评论、动态和工时都归属于一个项目；项目成员级别决定当前用户能读、能写还是能管理，项目状态决定项目是否还能被编辑。

- **工作台**：集中查看当前用户负责的工作项和迭代，并按项目、状态、优先级、迭代和截止日期筛选。
- **项目列表**：按全部项目、我负责的和我参与的查看项目，支持星标、个人分组、项目设置、归档和回收站。
- **项目设置**：维护项目基本资料、项目成员、项目公告和工作项协作配置。
- **项目模板**：维护通用项目和敏捷开发项目的默认事项类型、状态和看板列配置。

本文涉及表如下图所示：

![项目中心表关系](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-003-_1-工作台"></a>

### 1. 工作台

工作台，由 PmsWorkbenchController 提供接口（`/pms/pm/workbench`）。工作台**没有独立的数据表**，只按当前用户查询负责的未归档工作项和未完成迭代；行内编辑最终调用工作项接口，详见 [《【项目中心】工作项与协作》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005)。

<a id="article-003-_1-1-管理后台"></a>

#### 1.1 管理后台

对应 [PMS 项目管理 -> 项目中心 -> 工作台] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/pms/pm/workbench` 目录。

<a id="article-003-查询与页签"></a>

##### 查询与页签

页面顶部为查询条件，下面按「全部事项、需求、任务、缺陷、迭代」切换列表。各页签数量按当前筛选条件重新统计，「全部事项」只汇总工作项，**不包含独立迭代**。

查询条件支持项目、标题或编号、状态、优先级、迭代和截止日期。其中**未选择状态时默认排除已完成工作项**，迭代选项依赖项目，只有先选择项目才会加载。

![管理后台 - 工作台](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E5%B7%A5%E4%BD%9C%E5%8F%B0-1700.png)

<a id="article-003-列表与行内编辑"></a>

##### 列表与行内编辑

工作项表格展示编号、标题、优先级、状态、处理人、创建人、所属项目、截止日期和创建日期。拥有项目写权限时，点击优先级、状态、处理人或截止日期可以**直接行内编辑**；只读成员只显示文本，不会出现可编辑控件。

![管理后台 - 工作台行内编辑](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E5%B7%A5%E4%BD%9C%E5%8F%B0%E8%A1%8C%E5%86%85%E7%BC%96%E8%BE%91-1700.png)

点击工作项标题打开工作项详情抽屉，可以在工作台直接查看和维护描述、评论、动态、子工作项和工时；点击迭代标题则进入迭代详情。抽屉与项目详情页打开的是同一个组件，详见 [《【项目中心】工作项与协作》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005)。

![管理后台 - 工作台打开工作项详情](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E5%B7%A5%E4%BD%9C%E5%8F%B0%E5%B7%A5%E4%BD%9C%E9%A1%B9%E8%AF%A6%E6%83%85-1700.png)

<a id="article-003-_2-项目"></a>

### 2. 项目

项目，由 PmsProjectController 提供接口（`/pms/pm/project`）。项目成员、公告、个人分组关系和收藏关系分别保存到后文的子表，**不在主表中冗余保存**。

<a id="article-003-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `pms_project` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(50) NOT NULL COMMENT '项目名称',
  `description` text DEFAULT NULL COMMENT '项目描述',
  `icon` varchar(255) DEFAULT NULL COMMENT '项目图标',
  `type` int NOT NULL COMMENT '项目类型',
  `level` int NOT NULL COMMENT '项目优先级',
  `open_status` bit(1) NOT NULL DEFAULT b'1' COMMENT '是否公开',
  `sort` int DEFAULT NULL COMMENT '排序',

  `start_time` datetime DEFAULT NULL COMMENT '开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '截止时间',
  `access_time` datetime DEFAULT NULL COMMENT '最近访问时间',
  `archive_time` datetime DEFAULT NULL COMMENT '归档时间',
  `recycle_time` datetime DEFAULT NULL COMMENT '移入回收站时间',
  `status` int NOT NULL DEFAULT 1 COMMENT '项目状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 项目';
```

① 枚举 `type` 项目类型（`PmsProjectTypeEnum`）：`1` 通用项目、`2` 敏捷开发项目。通用项目只提供项目概况、任务和甘特图；敏捷开发项目额外提供待规划、迭代、需求、缺陷和工时。**项目类型创建后不可修改**。

② 枚举 `level` 项目优先级（`PmsProjectLevelEnum`）：最高、较高、普通、较低、最低。优先级只用于展示，**不改变项目成员级别**。

③ `open_status = 0` 表示私有项目，只有项目成员或超级管理员可以查看；`open_status = 1` 表示公开项目，所有登录用户可以查看，但**只有项目成员可以编辑**。公开不等于可以维护项目。

④ `start_time`、`end_time` 保存项目周期，必须同时填写或同时为空，且开始时间早于截止时间。`access_time` 在打开项目详情时更新，用于按最近访问时间排序；`archive_time`、`recycle_time` 记录对应生命周期操作时间，恢复时由 Service 清空。

⑤ 枚举 `status` 项目状态（`PmsProjectStatusEnum`）。详见 [§2.2 状态流转](14-PMS%20%E6%89%8B%E5%86%8C.md#article-003-_2-2-状态流转)。

⑥ `createProject` 在同一事务中创建项目、写入项目成员，并按项目类型调用 PmsWorkItemStatusService 的 `initProjectWorkItemStatuses` 初始化工作项状态和看板列。创建人使用 `OWNER` 级别，表单中的其他初始成员使用 `WRITE` 级别。

---

该表包含四个子表：

- `pms_project_favorite`（项目收藏）：在项目列表点击星标时维护，属于当前用户维度，详见 [§3.1 项目收藏表](14-PMS%20%E6%89%8B%E5%86%8C.md#article-003-_3-1-项目收藏表)。
- `pms_project_group_relation`（个人分组关系）：在项目列表移动分组时维护，属于当前用户维度，详见 [§3.3 项目分组关系表](14-PMS%20%E6%89%8B%E5%86%8C.md#article-003-_3-3-项目分组关系表)。
- `pms_project_member`（项目成员）：在项目设置的「成员」页签中维护，详见 [§4.1 项目成员表](14-PMS%20%E6%89%8B%E5%86%8C.md#article-003-_4-1-项目成员表)。
- `pms_project_announcement`（项目公告）：在项目设置的「项目公告」页签中维护，详见 [§4.2 项目公告表](14-PMS%20%E6%89%8B%E5%86%8C.md#article-003-_4-2-项目公告表)。

<a id="article-003-_2-2-状态流转"></a>

#### 2.2 状态流转

项目生命周期由 PmsProjectServiceImpl 控制。状态字段为 `status`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| `1` | `NORMAL` | 进行中 | 查看、编辑、成员维护、公告、协作配置、迭代与工作项、归档、移入回收站 |
| `2` | `ARCHIVED` | 已归档 | 查看、恢复 |
| `3` | `RECYCLED` | 回收站 | 查看列表、恢复；项目拥有者可彻底删除 |

状态流转说明

```text
创建项目 ──→ 进行中(1) ──归档──→ 已归档(2)
              ↑ │                 │
              │ └──移入回收站──→ 回收站(3) ──彻底删除（终态）
              └───────── 恢复 ───────┘
```

- **创建**（`createProject`）：Service 强制写入进行中，创建请求**不能自行传入状态**。
- **归档 / 移入回收站**（`archiveProject` / `recycleProject`）：项目管理员操作进行中项目，分别写入 `archive_time`、`recycle_time`，并**清除该项目的所有个人分组关系和星标关系**。
- **恢复**（`restoreProject`）：项目管理员恢复已归档或回收站项目，状态回到进行中并清空生命周期时间。恢复**不会**自动恢复历史星标和分组关系。
- **彻底删除**（`deleteProject`）：只允许项目拥有者或超级管理员删除回收站项目。Service 在同一事务中删除工时、工作项、迭代、成员、个人分组关系、收藏、公告和项目主表记录，**该操作不可恢复**。
- 归档和回收站**没有独立表**，状态和时间都保存在 `pms_project`；归档后所有迭代和工作项的编辑入口自动隐藏。

<a id="article-003-_2-3-管理后台"></a>

#### 2.3 管理后台

对应 [PMS 项目管理 -> 项目中心 -> 我的项目] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/pms/pm/project/list` 目录。页面由 `ProjectForm.vue`、`ProjectGroupList.vue` 和 `ProjectGroupForm.vue` 组成。

<a id="article-003-列表"></a>

##### 列表

列表提供「全部项目」「我参与的」「我负责的」三个页签，分别对应路由参数 `tabs=all`、`tabs=participate` 和 `tabs=owner`，**默认进入「我参与的」**。列表支持按项目名称搜索，以及按最近访问时间或创建时间排序。

项目范围由 Service 根据成员级别和公开状态计算：

| 页签 | 查询范围 |
| --- | --- |
| 全部项目 | 当前用户参与的项目，并包含公开项目；超级管理员可以查看全部公开和私有项目 |
| 我参与的 | 当前用户参与的项目，可以再按个人分组筛选 |
| 我负责的 | 当前用户级别为 `OWNER` 或 `ADMIN` 的项目 |

点击项目名称进入 `/pms/pm/project/detail/:id`，点击【项目设置】进入 `/pms/pm/project/config/:id`。两个隐藏路由都通过 `activeMenu: '/pms/pm/project/list'` 保持左侧「我的项目」高亮。

![管理后台 - 项目列表](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E5%88%97%E8%A1%A8-1700.png)

<a id="article-003-星标项目"></a>

##### 星标项目

页面顶部的「星标项目」只展示当前用户参与且处于进行中的项目。每张卡片展示项目图标、名称、描述、完成进度和近 14 日完成趋势；点击卡片进入项目详情，右上角星形按钮调用收藏接口。

<a id="article-003-新增"></a>

##### 新增

点击【新建项目】打开 `ProjectForm.vue`，填写项目类型、项目名称、项目封面、开始时间、截止时间、项目描述、可见范围和初始成员。

选择「私有」时可以选择初始成员，**创建人会自动加入并成为项目拥有者**；选择「公开」时不要求填写成员，但后续仍只有成员可以编辑。

![管理后台 - 新增项目](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E6%96%B0%E5%A2%9E-1700.png)

<a id="article-003-修改"></a>

##### 修改

项目管理员在更多操作中点击【项目设置】，或在项目设置的「基本信息」页点击【编辑项目】，复用同一个 `ProjectForm.vue` 回显资料。保存时后端**只更新基本资料**，不修改项目类型、创建人、成员关系和项目状态。

<a id="article-003-归档项目"></a>

##### 归档项目

对应 [PMS 项目管理 -> 项目中心 -> 归档项目] 菜单，对应 `@/views/pms/pm/project/archive` 目录。页面复用项目分页接口并传入 `status=2`，展示项目名称、归档时间和【恢复项目】；恢复后项目重新回到进行中。

![管理后台 - 归档项目](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E5%BD%92%E6%A1%A3%E9%A1%B9%E7%9B%AE-1700.png)

<a id="article-003-项目回收站"></a>

##### 项目回收站

对应 [PMS 项目管理 -> 项目中心 -> 项目回收站] 菜单，对应 `@/views/pms/pm/project/recycle` 目录。页面复用项目分页接口并传入 `status=3`，支持按项目名称搜索，展示项目名称、删除时间、【恢复项目】和【彻底删除】。

彻底删除前会二次确认，并要求项目拥有者级别。

![管理后台 - 项目回收站](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E5%9B%9E%E6%94%B6%E7%AB%99-1700.png)

<a id="article-003-_3-项目收藏与个人分组"></a>

### 3. 项目收藏与个人分组

项目收藏，由 PmsProjectFavoriteController 提供接口（`/pms/pm/project-favorite`）；个人分组及项目分组关系，由 PmsProjectGroupController 提供接口（`/pms/pm/project-group`）。

两者都**只改变当前用户的项目入口**，不改变项目本身的可见范围，也不影响其他项目成员看到的列表。

<a id="article-003-_3-1-项目收藏表"></a>

#### 3.1 项目收藏表

```sql
CREATE TABLE `pms_project_favorite` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '收藏编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `user_id` bigint NOT NULL COMMENT '收藏人用户编号',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 项目收藏';
```

① `project_id` 关联 `pms_project` 表的 `id` 字段，`user_id` 关联 `system_users` 表的 `id` 字段。一条记录表示一个用户收藏了一个项目，同一项目可以被多个成员分别收藏。

② 收藏前 Service 会校验当前用户是项目成员，**公开项目的普通访问者不能直接收藏**。

③ `createProjectFavorite` 和 `deleteProjectFavorite` 都按「项目 + 当前用户」查询，重复收藏或重复取消保持**幂等**。

<a id="article-003-_3-2-项目分组表"></a>

#### 3.2 项目分组表

```sql
CREATE TABLE `pms_project_group` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `user_id` bigint NOT NULL COMMENT '后台用户编号',
  `name` varchar(100) NOT NULL COMMENT '分组名称',
  `type` tinyint NOT NULL DEFAULT 3 COMMENT '分组类型',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 项目个人分组';
```

① `user_id` 关联 `system_users` 表的 `id` 字段。分组是**当前用户维度**的，每个用户独立维护自己的分组。

② 枚举 `type` 分组类型（`PmsProjectGroupTypeEnum`）：

| 值 | 枚举 | 说明 | 能否编辑 / 删除 | 能否作为移动目标 |
| --- | --- | --- | --- | --- |
| `1` | `ALL` | 全部项目 | — | —（只是查询范围） |
| `2` | `UNGROUPED` | 未分组 | — | ✓（用于清除分组关系） |
| `3` | `CUSTOM` | 自定义分组 | ✓ | ✓ |

③ `getGroupList` 首次查询时，会为当前用户补齐「全部项目」和「未分组」两个系统分组。自定义分组名称在**当前用户维度必须唯一**。

<a id="article-003-_3-3-项目分组关系表"></a>

#### 3.3 项目分组关系表

```sql
CREATE TABLE `pms_project_group_relation` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `user_id` bigint NOT NULL COMMENT '后台用户编号',
  `group_id` bigint NOT NULL COMMENT '分组编号',
  `project_id` bigint NOT NULL COMMENT '项目编号',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 项目个人分组关系';
```

① `group_id` 关联 `pms_project_group` 表的 `id` 字段，`project_id` 关联 `pms_project` 表的 `id` 字段，`user_id` 表示该关系所属用户。

② 分组关系**不授予项目访问权限**，移动前仍会校验当前用户是项目成员。

③ 移动到「未分组」或不传 `groupId` 时删除已有关系；移动到自定义分组时新增或更新关系。

<a id="article-003-_3-4-管理后台"></a>

#### 3.4 管理后台

对应 [PMS 项目管理 -> 项目中心 -> 我的项目] 页面中的星标开关和【管理分组】操作，对应 `@/views/pms/pm/project/list` 目录下的 `ProjectGroupList.vue` 和 `ProjectGroupForm.vue`。

<a id="article-003-星标"></a>

##### 星标

在星标卡片或项目列表中点击星形开关，调用 `createProjectFavorite` 收藏、`deleteProjectFavorite` 取消收藏。项目归档或移入回收站时，Service 会同步清除该项目的所有收藏关系。

<a id="article-003-管理分组"></a>

##### 管理分组

点击【管理分组】打开 `ProjectGroupList.vue` 弹窗，列表展示分组名称、分组类型和项目数量。拖拽后点击【保存排序】调用 `updateProjectGroupSort`；自定义分组可以编辑名称和删除，**系统分组只读**。删除自定义分组时会同时删除其分组关系，项目自动回到「未分组」。

![管理后台 - 项目分组管理](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E5%88%86%E7%BB%84%E7%AE%A1%E7%90%86-1700.png)

<a id="article-003-移动项目"></a>

##### 移动项目

项目列表的【移动分组】下拉菜单调用 `moveProject`。目标分组列表会过滤「全部项目」，选择「未分组」等同于移出当前自定义分组。该操作只修改当前用户的 `pms_project_group_relation`，**不修改项目本身**。

<a id="article-003-_4-项目设置"></a>

### 4. 项目设置

项目设置由项目管理员在项目列表或项目详情的【项目设置】入口打开，隐藏路由为 `/pms/pm/project/config/:id`。项目成员，由 PmsProjectMemberController 提供接口（`/pms/pm/project-member`）；项目公告，由 PmsProjectAnnouncementController 提供接口（`/pms/pm/project-announcement`）。

<a id="article-003-_4-1-项目成员表"></a>

#### 4.1 项目成员表

`pms_project_member` 是项目私有访问、管理权限和编辑权限的依据。

```sql
CREATE TABLE `pms_project_member` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `user_id` bigint NOT NULL COMMENT '后台用户编号',
  `level` tinyint NOT NULL COMMENT '成员权限级别',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 项目成员';
```

① `project_id` 关联 `pms_project` 表的 `id` 字段，`user_id` 关联 `system_users` 表的 `id` 字段。项目创建时，当前用户自动插入为项目拥有者，表单中的其他初始成员按编辑级别插入。

② 枚举 `level` 成员权限级别（`PmsProjectMemberLevelEnum`）：

| 值 | 枚举 | 说明 | 读取项目 | 编辑业务数据 | 管理项目及成员 |
| --- | --- | --- | --- | --- | --- |
| `1` | `OWNER` | 项目拥有者 | ✓ | ✓ | ✓ |
| `2` | `ADMIN` | 项目管理员 | ✓ | ✓ | ✓ |
| `3` | `WRITE` | 编辑 | ✓ | ✓ | — |
| `4` | `READ` | 只读 | ✓ | — | — |

③ 后端不会只依赖前端按钮隐藏：查询项目数据时校验项目读权限，维护迭代和工作项时校验项目写权限，修改项目资料和成员时校验项目管理员权限。菜单、按钮和接口的功能权限仍由 System 模块统一分配，**项目成员级别不替代菜单授权**。

④ **创建人不能被移除**，也不能把其他成员提升为 `OWNER`；**项目拥有者不能主动退出项目**。超级管理员绕过项目成员级别校验，但仍需要通过菜单和接口功能权限。

<a id="article-003-_4-2-项目公告表"></a>

#### 4.2 项目公告表

`pms_project_announcement` 保存项目公告及附件。项目概况只展示最新公告，完整列表在项目设置的「项目公告」页签中查看。

```sql
CREATE TABLE `pms_project_announcement` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '公告编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `content` text NOT NULL COMMENT '公告内容',
  `file_urls` varchar(5000) DEFAULT NULL COMMENT '附件地址列表',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 项目公告';
```

① `project_id` 关联 `pms_project` 表的 `id` 字段。`file_urls` 通过 MyBatis 的 `JacksonTypeHandler` 保存为 JSON 数组，前端使用 `UploadFile` 组件维护附件。

② 公告内容必填。发布、编辑和删除都要求**项目写成员**（拥有者、管理员或编辑）权限；查看列表和详情只要求项目读权限。

<a id="article-003-_4-3-管理后台"></a>

#### 4.3 管理后台

对应 `my-music-ui-admin-vue3` 项目的 `@/views/pms/pm/project/config` 目录，页签包含「基本信息」「成员」「项目公告」「协作配置」。

<a id="article-003-基本信息"></a>

##### 基本信息

`ProjectBasicInfo.vue` 展示项目名称、类型、周期、可见范围和描述。项目管理员在项目进行中时可以点击【编辑项目】复用 `ProjectForm.vue`；**归档项目只读**，不能修改项目资料。

页面下方提供【归档】和【移入回收站】操作，具体规则见 [§2.2 状态流转](14-PMS%20%E6%89%8B%E5%86%8C.md#article-003-_2-2-状态流转)。

![管理后台 - 项目设置基本信息](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E8%AE%BE%E7%BD%AE-%E5%9F%BA%E6%9C%AC%E4%BF%A1%E6%81%AF-1700.png)

<a id="article-003-成员"></a>

##### 成员

`ProjectMemberList.vue` 展示成员头像、昵称、项目级别和创建人标识。项目管理员点击【新增成员】或【修改】打开 `ProjectMemberForm.vue`，使用 System 模块的 `UserSelectV2.vue` 选择一个或多个后台账号，并分配项目管理员、编辑或只读级别。

保存时后端按**本次完整成员列表**进行差量新增、修改和移除，并再次校验用户存在。非拥有者的直接成员可以在项目列表中点击【退出项目】，调用 `exitProject`；项目拥有者不能退出。

![管理后台 - 项目成员](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E8%AE%BE%E7%BD%AE-%E6%88%90%E5%91%98-1700.png)

<a id="article-003-项目公告"></a>

##### 项目公告

`ProjectAnnouncementList.vue` 展示公告内容、附件、发布人和发布时间。点击【发布公告】或【编辑】打开 `ProjectAnnouncementForm.vue`，填写公告内容并使用 `UploadFile` 上传附件。

![管理后台 - 项目公告](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E5%85%AC%E5%91%8A-1700.png)

<a id="article-003-协作配置"></a>

##### 协作配置

`ProjectCollaborationConfig.vue` 根据项目类型展示可配置的事项类型：通用项目只有任务，敏捷开发项目包含需求、任务和缺陷。点击【状态设置】打开 `WorkItemStatusList.vue`，维护状态名称、语义状态、初始状态和看板列。

状态和看板数据属于工作项协作范围，详见 [《【项目中心】工作项与协作》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005)。

![管理后台 - 项目协作配置](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E8%AE%BE%E7%BD%AE-%E5%8D%8F%E4%BD%9C%E9%85%8D%E7%BD%AE-1700.png)

<a id="article-003-_5-项目模板"></a>

### 5. 项目模板

项目模板，由 PmsProjectTemplateController 提供接口（`/pms/pm/project-template`），用于维护项目类型对应的默认协作配置。模板**不与某个项目建立外键关系**。

<a id="article-003-_5-1-表结构"></a>

#### 5.1 表结构

```sql
CREATE TABLE `pms_project_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '模板编号',

  `name` varchar(100) NOT NULL COMMENT '模板名称',
  `description` varchar(500) DEFAULT NULL COMMENT '模板描述',
  `project_type` int NOT NULL COMMENT '项目类型',
  `status` tinyint NOT NULL DEFAULT 0 COMMENT '模板状态',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',

  `item_types` varchar(5000) NOT NULL COMMENT '启用的工作项类型列表',
  `statuses` varchar(10000) NOT NULL COMMENT '工作项状态模板列表',
  `boards` varchar(10000) NOT NULL COMMENT '看板列模板列表',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 项目模板';
```

① `project_type` 使用枚举 `PmsProjectTypeEnum`；`status` 使用通用状态：`0` 开启、`1` 停用；`sort` 决定模板列表显示顺序。Service 校验**同一项目类型下模板名称不能重复**。

② `item_types`、`statuses` 和 `boards` 使用 `JacksonTypeHandler` 保存 JSON。保存时后端校验：事项类型不能重复或无效；每种事项类型**必须且只能有一个初始状态**；状态编码和看板编码不能重复；每个状态必须且只能归属一个同类型看板列。

item_types / statuses / boards JSON 字段结构

```json
{
  "itemTypes": [2, 3, 4],
  "statuses": [
    {
      "code": "pending",
      "name": "待处理",
      "workItemType": 3,
      "statusType": 1,
      "defaultStatus": true,
      "sort": 0,
      "boardCode": "todo"
    }
  ],
  "boards": [
    {
      "code": "todo",
      "name": "待办",
      "workItemType": 3,
      "sort": 0,
      "statusCodes": ["pending"]
    }
  ]
}
```

① `itemTypes` 保存启用的工作项类型编号数组，取值同枚举 `PmsWorkItemTypeEnum`：`2` 需求、`3` 任务、`4` 缺陷。

② `statuses` 的 `code` 是**模板内的稳定编码**，`statusType` 是语义状态（`1` 未开始、`2` 进行中、`3` 已完成），`defaultStatus` 标识该类型的初始状态，`boardCode` 指向所属看板列。

③ `boards` 的 `statusCodes` 反向保存该看板列包含的状态编码，与 `statuses` 的 `boardCode` 互为映射。两者必须一致，否则保存时被校验拦截。

③ 当前 `createProject` 按项目类型调用 `initProjectWorkItemStatuses` 初始化**系统默认状态和看板**，并未读取 `pms_project_template`。因此本表当前是**独立的模板维护能力**，新建项目不会自动套用自定义模板。

<a id="article-003-_5-2-管理后台"></a>

#### 5.2 管理后台

对应 [PMS 项目管理 -> 项目中心 -> 项目模板] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/pms/pm/project/template` 目录。

<a id="article-003-列表-2"></a>

##### 列表

支持按模板名称、项目类型和状态筛选，展示模板名称、描述、项目类型、状态、排序和创建时间。

![管理后台 - 项目模板列表](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E6%A8%A1%E6%9D%BF%E5%88%97%E8%A1%A8-1700.png)

<a id="article-003-新增与修改"></a>

##### 新增与修改

点击【新增】或【编辑】打开 `ProjectTemplateForm.vue`，填写模板名称、描述、项目类型、状态和排序，再维护事项类型、工作项状态和看板列三组配置。保存时后端重新校验模板名称、初始状态和状态与看板列的映射关系。

![管理后台 - 项目模板表单](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E6%A8%A1%E6%9D%BF%E8%A1%A8%E5%8D%95-1700.png)

<a id="article-003-删除"></a>

##### 删除

点击【删除】并二次确认后，模板不再出现在模板列表中。如果只需暂时隐藏，应将状态修改为停用，以便后续恢复。

[上一篇：功能开启](#article-002) · [下一篇：【项目中心】项目详情与迭代](#article-004) · [返回目录](#目录)

---

<a id="article-004"></a>

## 4. 【项目中心】项目详情与迭代

原文：[【项目中心】项目详情与迭代](https://cloud.iocoder.cn/pms/pm/project/detail/)

项目详情与迭代属于项目中心，由 `my-music-module-pms` 后端模块的 `pm.project`、`pm.iteration` 包实现，前端实现在 `@/views/pms/pm/project/detail` 和 `@/views/pms/pm/iteration` 目录。

项目详情是项目执行的统一入口。通用项目围绕「**项目概况 → 任务 → 甘特图**」展开，敏捷开发项目增加「**待规划 → 迭代 → 全部事项 → 需求 / 任务 / 缺陷 → 工时**」页签。

- **项目概况**：展示公告、项目基本信息、完成趋势、未完成迭代和分配给当前用户的工作项。
- **待规划**：敏捷项目可以把 Backlog 工作项拖入迭代，也可以在迭代内直接创建工作项。
- **迭代**：维护迭代周期、目标、负责人和状态，进入迭代详情查看事项分布、趋势和燃尽数据。
- **甘特图与工时**：从工作项的开始 / 截止时间绘制时间轴，从工时记录聚合项目日报。

本文涉及表如下图所示：

![项目详情与迭代表关系](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-004-_1-取数来源"></a>

### 1. 取数来源

项目详情、概况、待规划看板和甘特图**没有独立的展示表**，涉及的数据表如下：

| 表 | 关系与用途 |
| --- | --- |
| `pms_project` | 保存项目名称、类型、可见范围、周期、状态和最近访问时间 |
| `pms_project_announcement` | 保存项目公告，项目概况只展示最新一条 |
| `pms_project_member` | 保存项目成员级别，决定详情页是否可编辑，以及负责人下拉的可选范围 |
| `pms_iteration` | 保存迭代周期、目标、负责人和状态，是待规划和甘特图的分组依据 |
| `pms_work_item` | 保存工作项的状态、负责人、迭代、父子关系和起止时间，是概况、待规划和甘特图的数据源 |
| `pms_work_item_work_log` | 保存工时记录，是项目工时报表的数据源 |

本篇只展开 `pms_iteration`，详见 [§3.1 表结构](14-PMS%20%E6%89%8B%E5%86%8C.md#article-004-_3-1-表结构)。

<a id="article-004-_2-项目详情"></a>

### 2. 项目详情

项目详情，由 PmsProjectController 提供接口（`/pms/pm/project`），页签数据由工作项和迭代接口提供。

<a id="article-004-_2-1-管理后台"></a>

#### 2.1 管理后台

对应 [PMS 项目管理 -> 项目中心 -> 我的项目] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/pms/pm/project/detail` 目录，主要子组件为 `ProjectOverview.vue`、`PlanningBoard.vue`、`ProjectGantt.vue` 和 `ProjectWorkLog.vue`。

<a id="article-004-项目概况"></a>

##### 项目概况

点击「我的项目」中的项目名称进入详情，进入时会**更新项目的最近访问时间**，用于项目列表按最近访问排序。

页面展示项目名称、项目类型、可见范围、周期、描述、项目进度、成员数量和最新公告。通用项目展示近 14 日完成趋势，敏捷项目展示未完成迭代卡片和状态。「分配给我的」区域展示当前用户未完成的工作项，点击标题打开 `WorkItemDetail.vue`。

![管理后台 - 项目概况](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E9%A1%B9%E7%9B%AE%E6%A6%82%E5%86%B5-1700.png)

<a id="article-004-待规划"></a>

##### 待规划

敏捷项目进入「待规划」页签后，`PlanningBoard.vue` 左侧展示未规划的 Backlog 工作项，右侧按未完成迭代分组展示已规划的工作项。

拖拽工作项进入迭代时，先调用 `updateWorkItemIteration` 修改所属迭代，再调用 `updateWorkItemPlanningSort` 保存目标区域顺序；拖回 Backlog 时把 `iterationId` 置空。**有筛选条件时页面会禁用拖拽**，避免把局部结果覆盖完整排序。

Backlog 和迭代内均支持快速创建工作项，迭代标题旁可以快速创建迭代。

![管理后台 - 敏捷待规划](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E6%95%8F%E6%8D%B7%E5%BE%85%E8%A7%84%E5%88%92-1700.png)

<a id="article-004-事项页签"></a>

##### 事项页签

「全部事项」使用 `WorkItemAllList.vue`，需求、任务和缺陷分别使用 `WorkItemList.vue`。通用项目只显示任务；敏捷项目按工作项类型切换需求、任务和缺陷。点击事项标题打开工作项详情抽屉，详见 [《【项目中心】工作项与协作》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005)。

![管理后台 - 全部事项](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E5%85%A8%E9%83%A8-1700.png)

<a id="article-004-甘特图"></a>

##### 甘特图

`ProjectGantt.vue` 并行加载项目全部工作项和敏捷项目迭代，**只展示同时填写开始时间和截止时间的工作项**。页面支持标题关键词、日期范围和日 / 周 / 月 / 年视图；敏捷项目按迭代和待规划分组，并支持父子工作项折叠。

甘特图数据仍来自工作项和迭代的分页接口，**没有独立的甘特图表**。

![管理后台 - 项目甘特图](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E6%95%8F%E6%8D%B7%E7%94%98%E7%89%B9%E5%9B%BE-1700.png)

<a id="article-004-工时"></a>

##### 工时

敏捷项目的「工时」页签使用 `ProjectWorkLog.vue`，由 `getWorkLogProjectReport` 按迭代、工作项和日期聚合实际投入时长。默认日期范围为**本月第一天至今天**，支持按迭代名称和日期范围筛选，点击工作项可打开详情。

没有迭代的工作项归入「未规划事项」分组。工时表结构和登记规则详见 [《【项目中心】工作项与协作》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005)。

![管理后台 - 项目工时](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E6%95%8F%E6%8D%B7%E5%B7%A5%E6%97%B6-1700.png)

<a id="article-004-_3-迭代"></a>

### 3. 迭代

迭代，由 PmsIterationController 提供接口（`/pms/pm/iteration`）。迭代只属于一个项目，工作项通过 `iteration_id` 关联迭代。

<a id="article-004-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `pms_iteration` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `owner_user_id` bigint DEFAULT NULL COMMENT '负责人用户编号',

  `name` varchar(100) NOT NULL COMMENT '迭代名称',
  `target` varchar(255) DEFAULT NULL COMMENT '迭代目标',
  `description` text DEFAULT NULL COMMENT '迭代描述',
  `start_time` datetime DEFAULT NULL COMMENT '开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '结束时间',
  `finish_time` datetime DEFAULT NULL COMMENT '完成时间',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  `status` int NOT NULL DEFAULT 1 COMMENT '状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 迭代';
```

① `project_id` 关联 `pms_project` 表的 `id` 字段，`owner_user_id` 关联 `system_users` 表的 `id` 字段。负责人的**可选范围由当前项目成员决定**，PMS 不复制后台账号表，也不把负责人写成独立的员工或部门记录。

② `start_time`、`end_time` 可以同时为空；填写周期时必须同时填写，且开始时间早于结束时间。**开始迭代时会再次要求两者均有值**；完成迭代时写入 `finish_time`。

③ `sort` 是项目内的迭代顺序，创建时按项目现有最大顺序递增。列表排序会补充 `id` 作为稳定的次级排序。

④ 枚举 `status` 迭代状态（`PmsIterationStatusEnum`）。详见 [§3.2 状态流转](14-PMS%20%E6%89%8B%E5%86%8C.md#article-004-_3-2-状态流转)。

<a id="article-004-_3-2-状态流转"></a>

#### 3.2 状态流转

迭代生命周期由 PmsIterationServiceImpl 控制。状态字段为 `status`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| `1` | `PLANNED` | 未开始 | 编辑、开始迭代、删除 |
| `2` | `ACTIVE` | 进行中 | 编辑、完成迭代、删除 |
| `3` | `COMPLETED` | 已完成 | 编辑、删除 |

状态流转说明

```text
新建迭代 ──→ 未开始(1) ──开始──→ 进行中(2) ──完成──→ 已完成(3)
              │              │                  │
              └──────────────┴────── 删除 ───────┘
```

- **创建**（`createIteration`）：Service 强制设置为未开始，创建请求**不能自行传入状态**，同时校验项目处于进行中。
- **开始**（`startIteration`）：只允许未开始迭代，补充开始和截止时间后变为进行中。开始后，待规划看板才会把该迭代作为可拖入目标。
- **完成**（`completeIteration`）：只允许进行中迭代，写入完成时间。**完成后工作项仍保留在该迭代中**，项目处于进行中且用户有写权限时，仍可按项目写权限继续新增和编辑。
- **删除**（`deleteIteration`）：项目处于进行中且当前用户有项目写权限时，**任意状态的迭代都可以删除**。删除前会把关联工作项的 `iteration_id` 置空，**不删除工作项**。
- **项目锁定**：项目归档或移入回收站后，所有迭代操作均不可用。

<a id="article-004-_3-3-管理后台"></a>

#### 3.3 管理后台

对应 [PMS 项目管理 -> 项目中心 -> 我的项目 -> 项目详情 -> 迭代] 页签，对应 `my-music-ui-admin-vue3` 项目的 `@/views/pms/pm/iteration` 目录。

<a id="article-004-列表"></a>

##### 列表

`IterationList.vue` 支持按迭代名称和状态筛选，展示编号、名称、状态、进度、负责人和起止日期。点击名称进入隐藏路由 `/pms/pm/iteration/detail/:id`。

![管理后台 - 迭代列表](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E6%95%8F%E6%8D%B7%E8%BF%AD%E4%BB%A3-1700.png)

<a id="article-004-新增"></a>

##### 新增

点击【新建迭代】打开 `IterationForm.vue`，填写迭代名称、负责人、开始时间、截止时间、目标和描述。项目编号由详情页传入，状态由后端初始化，负责人只能从项目成员中选择。

![管理后台 - 新增迭代](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E6%96%B0%E5%A2%9E%E8%BF%AD%E4%BB%A3-1700.png)

<a id="article-004-修改"></a>

##### 修改

任意状态的迭代都可以点击【编辑】打开同一个 `IterationForm.vue`。保存时后端不修改项目编号和迭代状态。

<a id="article-004-开始与完成"></a>

##### 开始与完成

未开始迭代点击【开始迭代】打开 `IterationStartForm.vue`，填写周期后调用 `startIteration`。进行中迭代点击【完成迭代】并二次确认后调用 `completeIteration`。

![管理后台 - 开始迭代](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E5%BC%80%E5%A7%8B%E8%BF%AD%E4%BB%A3-1700.png)

<a id="article-004-删除"></a>

##### 删除

点击【删除】并二次确认后，Service 先把该迭代下工作项的 `iteration_id` 置空，再删除迭代记录。这些工作项会**回到待规划区域**，不会被一起删除。

<a id="article-004-详情"></a>

##### 详情

点击迭代名称进入 `/pms/pm/iteration/detail/:id`，展示事项总数、状态分布、事项类型分布、近 14 日趋势、燃尽数据和最近动态；敏捷项目详情还提供全部、需求、任务、缺陷页签。

![管理后台 - 迭代详情](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E9%A1%B9%E7%9B%AE%E4%B8%AD%E5%BF%83/%E8%BF%AD%E4%BB%A3%E8%AF%A6%E6%83%85-1700.png)

[上一篇：【项目中心】工作台与项目管理](#article-003) · [下一篇：【项目中心】工作项与协作](#article-005) · [返回目录](#目录)

---

<a id="article-005"></a>

## 5. 【项目中心】工作项与协作

原文：[【项目中心】工作项与协作](https://cloud.iocoder.cn/pms/pm/work-item/)

工作项与协作属于项目中心，由 `my-music-module-pms` 后端模块的 `pm.workitem` 包实现，前端实现在 `@/views/pms/pm/workitem` 目录。

工作项是项目执行过程中可以被分配、跟踪和验收的**最小业务单元**。通用项目只使用「任务」，敏捷开发项目同时使用「需求」「任务」「缺陷」；工作项的状态、负责人、迭代和协作记录都以项目编号为边界。

- **工作项列表**：按事项类型、状态、优先级、迭代、负责人和标签查询，并在列表和看板之间切换。
- **工作项协作**：在详情抽屉中维护描述、附件、评论、动态、子工作项和工时。
- **状态与看板**：为每种工作项类型维护状态语义、初始状态和看板列，拖拽时分别保存列内顺序和规划顺序。
- **导入与生命周期**：支持 Excel 导入导出、归档、回收站和恢复；彻底删除只允许作用于回收站中的工作项。

本文涉及表如下图所示：

![工作项表关系](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-005-_1-工作项"></a>

### 1. 工作项

工作项，由 PmsWorkItemController 提供接口（`/pms/pm/work-item`）。

<a id="article-005-_1-1-主表表结构"></a>

#### 1.1 主表表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `pms_work_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '工作项编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `assignee_user_id` bigint DEFAULT NULL COMMENT '负责人用户编号',
  `iteration_id` bigint DEFAULT NULL COMMENT '所属迭代编号',
  `parent_id` bigint DEFAULT NULL COMMENT '父工作项编号',
  `related_requirement_id` bigint DEFAULT NULL COMMENT '关联需求编号',
  `status_id` bigint NOT NULL COMMENT '看板状态编号',

  `type` int NOT NULL COMMENT '工作项类型',
  `serial_number` int NOT NULL COMMENT '项目内工作项序号',
  `name` varchar(100) NOT NULL COMMENT '工作项标题',
  `description` text DEFAULT NULL COMMENT '工作项描述',
  `priority` int NOT NULL COMMENT '优先级',
  `defect_type` int DEFAULT NULL COMMENT '缺陷类型',
  `file_urls` varchar(5000) DEFAULT NULL COMMENT '附件地址列表',
  `label_ids` varchar(5000) DEFAULT NULL COMMENT '标签编号列表',

  `start_time` datetime DEFAULT NULL COMMENT '开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '截止时间',
  `estimated_hours` int DEFAULT NULL COMMENT '预估工时，单位：小时',
  `progress` int NOT NULL DEFAULT 0 COMMENT '完成进度，取值范围 0-100',
  `sort` int NOT NULL DEFAULT 0 COMMENT '看板内显示顺序',

  `status` int NOT NULL COMMENT '语义状态',
  `lifecycle_status` int NOT NULL DEFAULT 1 COMMENT '生命周期状态',
  `archive_time` datetime DEFAULT NULL COMMENT '归档时间',
  `recycle_time` datetime DEFAULT NULL COMMENT '回收时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 工作项';
```

① `project_id` 关联 `pms_project` 表的 `id` 字段，`assignee_user_id` 关联 `system_users` 表的 `id` 字段，`iteration_id` 关联 `pms_iteration` 表的 `id` 字段，`status_id` 关联 `pms_work_item_status` 表的 `id` 字段。

② 枚举 `type` 工作项类型（`PmsWorkItemTypeEnum`）：`2` 需求、`3` 任务、`4` 缺陷。通用项目只允许任务，敏捷开发项目允许三种类型。**项目创建时会为每种可用类型初始化状态和看板列**。

③ 枚举 `priority` 优先级（`PmsWorkItemPriorityEnum`）：`0` 无、`1` 低、`2` 中、`3` 高。

枚举 `defect_type` 缺陷类型（`PmsWorkItemDefectTypeEnum`）：`1` 功能问题、`2` 界面优化、`3` 易用性问题、`4` 安全问题、`5` 性能问题、`6` 代码错误。**`defect_type` 只允许缺陷填写**。

④ `serial_number` 是**项目内递增的业务序号**，创建时取当前项目最大值加一；`sort` 是状态列内的显示顺序，跨列移动后由目标状态的最大顺序加一。两者都不是数据库自增主键。

⑤ `status_id` 指向当前项目、当前工作项类型的看板状态，`status` 保存该状态对应的**语义状态快照**（未开始、进行中、已完成）。修改状态时，两个字段和列内顺序一起更新。

⑥ `iteration_id` 只有敏捷项目可以填写；`parent_id` 自关联本表，**只允许一级子工作项**；`related_requirement_id` 只能关联同项目、处于正常状态的需求，需求本身不能再关联需求。

⑦ `file_urls` 和 `label_ids` 由 `JacksonTypeHandler` 映射为前端数组，分别保存附件地址和标签编号。标签名称、状态名称、负责人昵称等展示字段由 Controller 批量拼接，**不在主表重复保存**。

⑧ 枚举 `lifecycle_status` 生命周期状态（`PmsWorkItemLifecycleStatusEnum`）。详见 [§1.2 状态流转](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-2-状态流转)。

---

该表包含八个子表：

- `pms_work_item_status`（工作项状态）：在【状态设置】弹窗中维护，保存语义状态、初始状态和看板映射，详见 [§1.3 状态与看板列](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-3-状态与看板列)。
- `pms_work_item_board`（看板列）：在【状态设置 -> 看板配置】页签中维护，保存看板列名称和顺序，详见 [§1.3 状态与看板列](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-3-状态与看板列)。
- `pms_work_item_member`（参与人）：随工作项保存，保存除负责人以外的协作成员，详见 [§1.4 参与人与个人排序](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-4-参与人与个人排序)。
- `pms_work_item_user_sort`（个人排序）：在待规划区域拖拽时维护，保存当前用户的 Backlog 顺序，详见 [§1.4 参与人与个人排序](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-4-参与人与个人排序)。
- `pms_work_item_work_log`（工时）：在详情抽屉的「工时」页签中维护，详见 [§1.5 工时记录](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-5-工时记录)。
- `pms_work_item_label`（标签）：在【标签管理】弹窗中维护，可以被多个工作项引用，详见 [§1.6 标签](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-6-标签)。
- `pms_work_item_comment`（评论）：在详情抽屉的「评论」页签中维护，支持一级回复，详见 [§1.7 评论与动态](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-7-评论与动态)。
- `pms_work_item_activity`（动态）：由后端自动写入的只读时间线，详见 [§1.7 评论与动态](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-7-评论与动态)。

<a id="article-005-_1-2-状态流转"></a>

#### 1.2 状态流转

工作项有**两套独立维度**：语义状态（`status`）用于统计和颜色展示，生命周期状态（`lifecycle_status`）用于归档和回收。语义状态见 [§4.1 状态语义](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_4-1-状态语义)，生命周期状态如下：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| `1` | `NORMAL` | 正常（初始状态） | 编辑、改状态、改迭代、协作、归档、移入回收站 |
| `2` | `ARCHIVED` | 已归档 | 查看、恢复、移入回收站 |
| `3` | `RECYCLED` | 回收站 | 查看、恢复、彻底删除 |

状态流转说明

```text
创建 ──→ 正常(1) ──归档──→ 已归档(2)
           ↑ │                │
           │ └──移入回收站──→ 回收站(3) ──彻底删除（终态）
           └──────── 恢复 ──────┘
```

- **创建**（`createWorkItem`）：Service 强制写入正常状态、该类型的初始看板状态、项目内序号和列内顺序，创建请求**不能自行指定生命周期状态**。
- **归档**（`archiveWorkItem`）：只允许正常工作项，写入 `archive_time`。归档项只读，但仍可恢复或移入回收站。
- **移入回收站**（`recycleWorkItem`）：正常或已归档工作项都可以移入回收站，**保留原归档时间**并写入 `recycle_time`。
- **恢复**（`restoreWorkItem`）：已归档或回收站工作项恢复为正常，同时清空生命周期时间。要求**项目仍处于进行中**。
- **彻底删除**（`deleteWorkItem`）：只允许回收站工作项，删除时会清理关联数据，详见 [§6. 删除与关联清理](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_6-删除与关联清理)。
- **项目锁定**：项目归档或移入回收站后，所有工作项的编辑入口自动隐藏。

<a id="article-005-_1-3-状态与看板列"></a>

#### 1.3 状态与看板列

`pms_work_item_status` 保存每种工作项类型的状态配置，`pms_work_item_board` 保存看板列本身。**状态和看板列是两层关系**：看板列通过名称承载多个状态，状态表的 `board_name` 保存映射。

工作项状态表 `pms_work_item_status`，保存每种工作项类型的状态及其看板映射：

```sql
CREATE TABLE `pms_work_item_status` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `work_item_type` int NOT NULL COMMENT '工作项类型',
  `name` varchar(50) NOT NULL COMMENT '状态名称',
  `status_type` int NOT NULL COMMENT '语义状态',
  `description` varchar(255) DEFAULT NULL COMMENT '状态描述',
  `board_name` varchar(50) DEFAULT NULL COMMENT '看板列名称',
  `system_code` varchar(20) DEFAULT NULL COMMENT '系统状态编码',
  `default_status` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否初始状态',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 工作项状态';
```

看板列表 `pms_work_item_board`，保存看板列本身及其顺序：

```sql
CREATE TABLE `pms_work_item_board` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '看板列编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `work_item_type` int NOT NULL COMMENT '工作项类型',
  `name` varchar(50) NOT NULL COMMENT '看板列名称',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 工作项看板列';
```

① `work_item_type` 与工作项 `type` 一一对应。同一项目下的需求、任务、缺陷各自拥有**独立的状态集合和看板列**，不能跨类型引用；同一项目、同一类型下的状态名称必须唯一。

② `status_type` 使用语义状态枚举。改变状态的语义类型时，Service 会**同步更新引用该状态的工作项 `status` 字段**。

③ `default_status = 1` 表示新建工作项的初始状态，同一项目、同一类型**只能有一个初始状态**；系统初始化时默认把「未开始」设为初始状态。`system_code` 用于识别系统状态，避免并发初始化时重复创建。

④ `board_name` 是状态到看板列的映射名称。为空时状态仍可用于流转，**但不会在看板中展示**；这些状态会出现在「未放入看板」区域。保存看板配置时，Service 先清空当前类型的旧 `board_name`，再按请求中的列和状态批量写入映射。

<a id="article-005-_1-4-参与人与个人排序"></a>

#### 1.4 参与人与个人排序

`pms_work_item_member` 保存工作项参与人，`pms_work_item_user_sort` 保存待规划区域的个人排序。

参与人表 `pms_work_item_member`，保存除负责人以外的协作成员：

```sql
CREATE TABLE `pms_work_item_member` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `work_item_id` bigint NOT NULL COMMENT '工作项编号',
  `user_id` bigint NOT NULL COMMENT '后台用户编号',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 工作项参与人';
```

个人排序表 `pms_work_item_user_sort`，保存当前用户的 Backlog 顺序：

```sql
CREATE TABLE `pms_work_item_user_sort` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `work_item_id` bigint NOT NULL COMMENT '工作项编号',
  `user_id` bigint NOT NULL COMMENT '后台用户编号',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 工作项个人排序';
```

① `work_item_id` 关联 `pms_work_item` 表的 `id` 字段，`user_id` 关联 `system_users` 表的 `id` 字段。**负责人保存在主表 `assignee_user_id`**，参与人是可多选的协作关系。

② 保存工作项时，Service 会先删除旧参与人再按新集合重建。参与人必须是项目成员；创建时如果没有传参与人，**Service 会把当前操作人加入参与人**，避免工作项没有任何协作人。

③ 待规划区域的排序分两个维度：**迭代内排序**使用主表 `pms_work_item.sort`，由项目成员共享；**Backlog 排序**写入 `pms_work_item_user_sort`，只影响当前用户看到的顺序。

<a id="article-005-_1-5-工时记录"></a>

#### 1.5 工时记录

```sql
CREATE TABLE `pms_work_item_work_log` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '工时记录编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `work_item_id` bigint NOT NULL COMMENT '工作项编号',
  `actual_hours` int NOT NULL COMMENT '实际投入工时，单位：小时',
  `remaining_hours` int NOT NULL DEFAULT 0 COMMENT '本次登记后的剩余工时，单位：小时',
  `description` varchar(500) DEFAULT NULL COMMENT '工时说明',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 工作项工时';
```

① `actual_hours` 必须大于等于 1，`remaining_hours` 不得小于 0。登记和修改都要求工作项处于正常状态，且项目可编辑。

② 详情页的「已登记」是所有记录 `actual_hours` 之和，「剩余」取**最新一条记录**的 `remaining_hours`；没有登记记录时回退到工作项的预估工时。

<a id="article-005-_1-6-标签"></a>

#### 1.6 标签

```sql
CREATE TABLE `pms_work_item_label` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '标签编号',

  `name` varchar(50) NOT NULL COMMENT '标签名称',
  `color` varchar(20) NOT NULL COMMENT '标签颜色',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 工作项标签';
```

① 标签表**没有 `project_id`**，Service 按租户范围查询和校验；工作项仅在 `label_ids` 中保存编号。

② 新建或修改工作项时，Service 会校验 `label_ids` 中的编号全部存在。**删除标签后，历史工作项中的编号保留**，展示时自动忽略不存在的标签。

<a id="article-005-_1-7-评论与动态"></a>

#### 1.7 评论与动态

评论表 `pms_work_item_comment`，保存主评论和一级回复：

```sql
CREATE TABLE `pms_work_item_comment` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '评论编号',

  `work_item_id` bigint NOT NULL COMMENT '工作项编号',
  `user_id` bigint NOT NULL COMMENT '评论人用户编号',
  `main_id` bigint NOT NULL DEFAULT 0 COMMENT '主评论编号',
  `reply_user_id` bigint DEFAULT NULL COMMENT '回复对象用户编号',
  `content` varchar(2000) NOT NULL COMMENT '评论内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 工作项评论';
```

动态表 `pms_work_item_activity`，保存由后端自动写入的只读时间线：

```sql
CREATE TABLE `pms_work_item_activity` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '动态编号',

  `project_id` bigint NOT NULL COMMENT '项目编号',
  `work_item_id` bigint NOT NULL COMMENT '工作项编号',
  `operator_user_id` bigint NOT NULL COMMENT '操作人用户编号',
  `content` varchar(500) NOT NULL COMMENT '动态内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 工作项动态';
```

① `main_id = 0` 表示主评论；回复必须填写同一工作项下的主评论编号。页面按主评论组织一级回复，**不支持回复的回复**。

② 评论的创建、修改和删除都要求工作项可编辑；修改和删除还要求当前用户是评论创建人。**删除主评论时会同步删除其全部回复**。

③ 动态表**只读**，不提供新增、修改和删除页面。动态由工作项 Service 在创建、编辑、改名、改状态、改迭代、归档、回收、恢复，以及评论和工时变更时自动写入。

<a id="article-005-_2-工作项列表与看板"></a>

### 2. 工作项列表与看板

工作项**没有独立的左侧菜单**。页面位于项目详情的隐藏路由 `/pms/pm/project/detail/:id`，`activeMenu` 指向「我的项目」，因此从 [PMS 项目管理 -> 项目中心 -> 我的项目] 进入项目详情后，左侧菜单仍保持高亮。

<a id="article-005-_2-1-列表"></a>

#### 2.1 列表

项目详情的「需求」「任务」「缺陷」页签使用 `WorkItemList.vue`。通用项目只展示任务页签，敏捷项目按工作项类型分别展示三个页签。

![管理后台 - 工作项列表](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E5%88%97%E8%A1%A8-1700.png)

页面顶部可以输入标题或编号搜索，点击【高级筛选】可以按数据范围（当前、已归档、回收站）、语义状态、优先级、迭代、排除迭代、负责人和标签筛选。列表中的状态下拉直接调用 `updateWorkItemStatus`，点击标题打开 `WorkItemDetail.vue` 抽屉，抽屉截图见 [§4.2 详情抽屉](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_4-2-详情抽屉)。

列表右侧的【更多】菜单按权限显示【状态设置】【导入】【导出】。当前数据可以切换到「看板」模式，**归档和回收站数据强制使用列表模式**。项目不可编辑时仍可查看，但不显示创建、编辑和拖拽操作。

<a id="article-005-_2-2-看板与拖拽排序"></a>

#### 2.2 看板与拖拽排序

切换到「看板」时，`getWorkItemBoard` 先读取当前类型的看板列和状态，再**只返回一级工作项**。没有配置 `board_name` 的状态不会生成看板列，但仍可通过列表和详情切换。

看板列可以包含多个状态，列内会**按状态拆分投放区**，避免工作项拖入合并列后静默落到第一个状态。拖拽跨列时先调用 `updateWorkItemStatus`，再在没有筛选条件时调用 `updateWorkItemSort`；**筛选结果只更新状态，不把不完整的列表写回排序**。

![管理后台 - 工作项看板](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E7%9C%8B%E6%9D%BF-1700.png)

待规划看板由项目详情的 `PlanningBoard.vue` 处理，详见 [《【项目中心】项目详情与迭代》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-004)。

<a id="article-005-_2-3-全部事项"></a>

#### 2.3 全部事项

敏捷项目详情的「全部事项」页签使用 `WorkItemAllList.vue`，支持标题搜索，以及事项类型、语义状态、优先级、迭代、排除迭代、负责人、标签和「只显示未规划事项」筛选。

表格展示编号、类型、标题、状态、优先级、负责人、所属迭代、进度和截止时间，点击标题打开同一详情抽屉。点击右上角【新建】时，敏捷项目可以选择需求、任务或缺陷，通用项目只显示任务入口；后端仍会再次校验项目类型和工作项类型。

![管理后台 - 全部事项](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E5%85%A8%E9%83%A8-1700.png)

<a id="article-005-_3-新增、编辑与导入导出"></a>

### 3. 新增、编辑与导入导出

<a id="article-005-_3-1-新增"></a>

#### 3.1 新增

点击【创建任务】【新建需求】或【新建缺陷】打开 `WorkItemForm.vue`。项目编号、项目类型、工作项类型和可选迭代由项目详情页传入。

表单字段包括标题、优先级、负责人、开始时间、截止时间、所属迭代、父级工作项、关联需求、缺陷类型、预估工时、进度、参与人、标签、描述和附件；创建时**还可以一次填写多个子工作项，以及实际投入和剩余工时**。

① 通用项目隐藏迭代、关联需求和缺陷类型；敏捷项目的任务、缺陷可以关联需求，需求不显示关联需求字段；缺陷类型只对缺陷必填。

② 子工作项沿用父项类型、迭代和状态，**不能继续创建孙级工作项**。

③ 生命周期状态、初始看板状态和项目内序号都由后端写入，**创建请求不能自行指定**；负责人不是当前操作人时，会发送**工作项指派站内信**。

![管理后台 - 新增工作项](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E6%96%B0%E5%A2%9E-1700.png)

<a id="article-005-_3-2-修改与快速操作"></a>

#### 3.2 修改与快速操作

列表点击【编辑】或详情抽屉点击【编辑】都会打开同一个 `WorkItemForm.vue`，调用 `updateWorkItem`。修改时 Service 会**忽略请求中的项目编号、工作项类型和生命周期状态**，并重新校验关联关系、成员和标签。

详情抽屉支持就地编辑状态、负责人、优先级、所属迭代、关联需求、完成进度、预估工时、开始时间和截止时间；标题单独调用 `updateWorkItemName`。所有字段更新都会写入动态，负责人变更时会通知新负责人。

工作项状态可以在列表下拉、详情属性栏或看板拖拽中修改。归档、移入回收站、恢复和彻底删除分别调用对应的生命周期方法，详见 [§1.2 状态流转](14-PMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-2-状态流转)。

<a id="article-005-_3-3-导入"></a>

#### 3.3 导入

项目内工作项列表的【更多 -> 导入】打开 `WorkItemImportForm.vue`，先下载「工作项导入模板.xlsx」，再上传一个 `xls` 或 `xlsx` 文件。`importWorkItem` 按行解析并复用新增校验，返回成功数量和失败原因，页面会提示成功数量及失败行号。

模板中的**状态必须是当前项目、当前工作项类型的状态名称**，为空时使用该类型的初始状态；标签可以用逗号、顿号或斜杠分隔多个名称。

![管理后台 - 工作项导入](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E5%AF%BC%E5%85%A5-1700.png)

<a id="article-005-_3-4-导出"></a>

#### 3.4 导出

列表和全部事项页的【导出】调用 `exportWorkItemExcel`，把当前筛选条件下的**全部工作项**（后端不分页）导出为「工作项.xlsx」；全部事项页面在前端另存为「全部事项.xlsx」。

导出只包含标注了 `@ExcelProperty` 的字段：类型、编号、标题、描述、优先级、负责人、状态、所属迭代、开始时间、截止时间、预估工时和完成进度。关联需求、缺陷类型和创建时间等**未标注字段不会导出**。

<a id="article-005-_4-工作项详情与协作"></a>

### 4. 工作项详情与协作

<a id="article-005-_4-1-状态语义"></a>

#### 4.1 状态语义

工作项状态包含「看板状态」和「语义状态」两层。看板状态可以按项目和工作项类型自定义名称，语义状态用于统计和颜色展示。枚举 `status_type` 语义状态（`PmsWorkItemStatusTypeEnum`）：

| 值 | 枚举 | 说明 |
| --- | --- | --- |
| `1` | `PENDING` | 未开始 |
| `2` | `PROCESSING` | 进行中 |
| `3` | `COMPLETED` | 已完成 |

<a id="article-005-_4-2-详情抽屉"></a>

#### 4.2 详情抽屉

点击工作项标题打开 `WorkItemDetail.vue` 抽屉，抽屉是否可编辑由项目状态和当前用户的项目成员级别决定。

详情左侧展示标题、创建时间、标签、参与人、描述和附件，下方以页签收纳评论、活动、子工作项和工时记录。右侧「基础信息」可以查看或就地修改状态、负责人、优先级、迭代、关联需求、缺陷类型、进度、预估工时、开始时间和截止时间。

![管理后台 - 工作项详情](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E8%AF%A6%E6%83%85-1700.png)

<a id="article-005-_4-3-评论"></a>

#### 4.3 评论

`WorkItemComment.vue` 在「评论」页签中提供发表评论、编辑、删除和回复，回复只能指向主评论。

查询评论只校验工作项可访问；创建、修改和删除评论会校验工作项可编辑（项目处于进行中、工作项处于正常状态、当前用户拥有项目写权限），修改和删除还会校验评论创建人。**项目或工作项只读时，页面保留评论内容但隐藏编辑入口**。创建评论后会写入一条工作项动态。

![管理后台 - 工作项评论](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E8%AF%84%E8%AE%BA-1700.png)

<a id="article-005-_4-4-动态"></a>

#### 4.4 动态

`WorkItemActivity.vue` 只读展示工作项动态，按时间倒序展示操作人头像、昵称和动态内容。

动态内容由后端统一生成，常见事件包括创建、修改字段、改名、切换状态、切换迭代、归档、回收、恢复、发表评论、修改评论、删除评论、登记工时和修改工时。评论或工时变化后，详情组件会刷新动态页签。

![管理后台 - 工作项动态](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E5%8A%A8%E6%80%81-1700.png)

<a id="article-005-_4-5-子工作项"></a>

#### 4.5 子工作项

`WorkItemSubtaskList.vue` 通过 `parent_id` 查询当前工作项的一级子项。新增表单可以一次提交多个子项，详情页也可以继续新增、编辑和移入回收站；子项复用 `WorkItemForm.vue` 和同一套工作项接口。

子项创建时沿用父项类型、所属迭代和看板状态，参与人默认使用当前操作人。父项不能再作为其他子项的子项，因此**当前实现最多两层**（父项 + 子项）。彻底删除父项前，Service 会先把子项的 `parent_id` 置空。

![管理后台 - 工作项子工作项](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E5%AD%90%E5%B7%A5%E4%BD%9C%E9%A1%B9-1700.png)

<a id="article-005-_4-6-工时"></a>

#### 4.6 工时

`WorkItemWorkLogList.vue` 展示预估、已登记和剩余工时，并通过 `WorkItemWorkLogForm.vue` 登记或编辑工时。

详情页只展示单个工作项的记录。项目级工时报表按迭代（没有迭代时归入「未规划事项」）和工作项汇总每日投入，入口见 [《【项目中心】项目详情与迭代》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-004)。

![管理后台 - 工作项工时](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E5%B7%A5%E6%97%B6-1700.png)

<a id="article-005-_5-状态、看板与标签设置"></a>

### 5. 状态、看板与标签设置

<a id="article-005-_5-1-状态设置"></a>

#### 5.1 状态设置

工作项页签点击【更多 -> 状态设置】打开 `WorkItemStatusList.vue`，对应 `my-music-ui-admin-vue3` 项目的 `@/views/pms/pm/workitem/status` 目录。该弹窗也被项目设置的 `ProjectCollaborationConfig.vue` 复用，包含「状态管理」和「看板配置」两个页签。

「状态管理」支持拖动状态顺序、编辑名称 / 语义状态 / 描述、选择初始状态、添加状态和删除状态。**初始状态不能删除**；删除仍被工作项引用的状态时，必须在 `WorkItemStatusDeleteForm.vue` 中选择同项目、同类型的目标状态**迁移工作项**。

![管理后台 - 工作项状态设置](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E7%8A%B6%E6%80%81%E8%AE%BE%E7%BD%AE-1700.png)

<a id="article-005-_5-2-看板配置"></a>

#### 5.2 看板配置

「看板配置」页签支持添加、删除和排序看板列，把状态拖入列或移回「未放入看板」。未放入看板的状态可以继续流转，但不会出现在看板列中。

![管理后台 - 工作项看板配置](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E7%9C%8B%E6%9D%BF%E9%85%8D%E7%BD%AE-1700.png)

<a id="article-005-_5-3-标签管理"></a>

#### 5.3 标签管理

工作项表单中的【标签管理】打开 `WorkItemLabelList.vue`，新增和编辑使用 `WorkItemLabelForm.vue`。弹窗展示标签名称、颜色和操作按钮。

当前表和 Service **未声明标签名称唯一约束**，同名标签可以并存。

![管理后台 - 工作项标签](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E9%A1%B9/%E5%B7%A5%E4%BD%9C%E9%A1%B9%E6%A0%87%E7%AD%BE-1700.png)

<a id="article-005-_6-删除与关联清理"></a>

### 6. 删除与关联清理

工作项删除**不依赖数据库级联**。彻底删除单个工作项时，Service 在同一事务中：

① 把以该工作项为父项的子工作项 `parent_id` 置空；如果删除的是需求，再把其他工作项的 `related_requirement_id` 置空。

② 删除 `pms_work_item_member`、`pms_work_item_user_sort`、`pms_work_item_comment`、`pms_work_item_work_log` 和 `pms_work_item_activity` 中的关联记录。

③ 删除 `pms_work_item` 主记录。**标签不做反向删除**，标签编号数组中的历史编号在读取时自动忽略。

删除范围的差异如下：

| 操作 | 清理范围 |
| --- | --- |
| 删除迭代 | 只把该迭代下工作项的 `iteration_id` 置空，**不删除工作项** |
| 彻底删除工作项 | 解除子项和关联需求关系，再删除参与人、个人排序、评论、工时、动态和主记录 |
| 彻底删除项目 | 由项目 Service 先清理整个项目的动态、评论、工时、参与人、个人排序、工作项、状态和看板列，再删除项目 |

[上一篇：【项目中心】项目详情与迭代](#article-004) · [下一篇：【知识中心】知识库管理](#article-006) · [返回目录](#目录)

---

<a id="article-006"></a>

## 6. 【知识中心】知识库管理

原文：[【知识中心】知识库管理](https://cloud.iocoder.cn/pms/kb/library/)

知识库管理属于知识中心，由 `my-music-module-pms` 后端模块的 `kb.library` 包实现，前端实现在 `@/views/pms/kb/library` 和 `@/views/pms/kb/library-template` 目录。

知识库是知识中心的**业务数据边界**。一个知识库包含文件夹、富文本文档和文件；私有知识库由成员决定进入范围，公开知识库对登录用户开放，具体内容协作再由内容权限控制。

- **知识库**：维护名称、封面、简介和公开 / 私有可见范围，并进入知识库工作区管理内容。
- **知识库成员**：维护创建人、管理员和普通成员，也可以按部门加入成员。
- **个人分组**：在「全部知识库」「未分组」之外自定义个人分组并调整顺序，不影响其他用户。
- **知识库模板**：维护模板基本信息和默认文档，在新建知识库时选择并复制到知识库根目录。

本文只介绍知识库容器及其设置。文件夹、文档编辑、内容协作权限、评论、分享、标签、最近使用和回收站，详见 [《【知识中心】文档与协作》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-007)。

本文涉及表如下图所示：

![知识库表关系](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

上图同时展示了文件夹、文档和内容权限等相邻表，便于理解 `library_id` 的归属关系。本篇涉及的核心表共 **5** 张，按下文的章节顺序分为三组：

- **知识库与成员**：`pms_knowledge_library` 知识库主表、`pms_knowledge_library_member` 知识库成员。
- **个人分组**：`pms_knowledge_group` 个人分组、`pms_knowledge_group_relation` 分组与知识库的关系。
- **知识库模板**：`pms_knowledge_library_template` 模板及其默认文档。

<a id="article-006-_1-知识库"></a>

### 1. 知识库

知识库，由 PmsKnowledgeLibraryController 提供接口（`/pms/kb/library`）；成员权限由 PmsKnowledgeLibraryMemberService 校验，删除由 PmsKnowledgeRecycleService 负责移入回收站。

<a id="article-006-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `pms_knowledge_library` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(255) NOT NULL COMMENT '知识库名称',
  `description` varchar(300) DEFAULT NULL COMMENT '知识库简介',
  `cover_url` varchar(255) DEFAULT NULL COMMENT '封面地址',
  `open_status` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否公开',

  `status` int NOT NULL DEFAULT 1 COMMENT '知识库状态',
  `delete_user_id` bigint DEFAULT NULL COMMENT '删除人用户编号',
  `delete_time` datetime DEFAULT NULL COMMENT '删除时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识库';
```

① `open_status = 0` 表示私有，只有知识库成员或超级管理员可以读取；`open_status = 1` 表示公开，所有登录用户可以读取，但**内容是否可以协作由内容权限的 `open_level` 决定**。根目录新增内容仍需要知识库写权限。公开库改为私有时，只允许创建人或超级管理员执行。

② 创建人使用 `BaseDO` 的 `creator` 审计字段保存，**不额外冗余创建人字段**，响应中以 `creatorUserId` 返回。

③ `delete_user_id` 和 `delete_time` 记录移入回收站的操作者及时间，`deleted` 仍由平台逻辑删除机制维护。**删除知识库不是物理删除**，回收站服务会同步把文件夹和文档标记为回收状态。

④ 枚举 `status` 知识库状态（`PmsKnowledgeDocumentStatusEnum`）。详见 [§1.2 状态流转](14-PMS%20%E6%89%8B%E5%86%8C.md#article-006-_1-2-状态流转)。

---

该表包含两个子表：

- `pms_knowledge_library_member`（知识库成员）：在【成员管理】弹窗中维护，保存后台用户或部门在该知识库中的成员等级，详见 [§2.1 表结构](14-PMS%20%E6%89%8B%E5%86%8C.md#article-006-_2-1-表结构)。
- `pms_knowledge_group_relation`（个人分组关系）：在知识库列表【移动分组】时维护，属于当前用户维度，详见 [§3.1 表结构](14-PMS%20%E6%89%8B%E5%86%8C.md#article-006-_3-1-表结构)。

<a id="article-006-_1-2-状态流转"></a>

#### 1.2 状态流转

知识库生命周期由 PmsKnowledgeLibraryServiceImpl 和 PmsKnowledgeRecycleService 控制。状态字段为 `status`，与文件夹、文档共用同一套枚举，**列表只查询正常状态的知识库**：

| 状态值 | 枚举 | 页面状态 | 可执行操作 |
| --- | --- | --- | --- |
| `-1` | `RECYCLED` | 回收站 | 在「最近删除」中恢复或彻底删除 |
| `0` | `DRAFT` | 草稿 | 保留枚举兼容，当前创建流程不会写入 |
| `1` | `NORMAL` | 正常 | 查询、编辑、成员管理、移动分组、进入内容 |
| `2` | `TEMPLATE` | 模板 | 知识库模板使用独立表，不作为知识库列表状态 |

状态流转说明

```text
新建知识库 ──→ 正常(1) ──删除──→ 回收站(-1) ──彻底删除（终态）
                 ↑                  │
                 └──────── 恢复 ─────┘
```

- **新建**（`createLibrary`）：Service 强制设置为正常，创建请求**不能自行指定状态**，并在同一事务中写入创建人和初始成员。
- **删除**（`deleteLibrary`）：只有创建人或超级管理员可以执行，会把知识库及其内容一起移入回收站。
- **恢复与彻底删除**：由回收站服务和 [知识中心 -> 最近删除] 页面处理，详见 [《【知识中心】文档与协作》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-007)。
- 知识库**没有停用按钮**；公开 / 私有是可见范围 `open_status`，不等同于生命周期状态。

<a id="article-006-_1-3-管理后台"></a>

#### 1.3 管理后台

对应 [PMS 项目管理 -> 知识中心 -> 知识库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/pms/kb/library` 目录。页面由 `index.vue`、`KnowledgeLibraryForm.vue`、`KnowledgeGroupForm.vue` 和 `KnowledgeGroupManageDialog.vue` 组成。

<a id="article-006-列表"></a>

##### 列表

页面左侧为当前用户的个人分组，右侧为知识库列表。查询区域支持按知识库名称搜索；表格展示封面、名称、简介、可见范围、成员数、文档数、文件数、创建人、创建时间和是否关注。

操作按钮按当前用户在该知识库中的身份显示：可写显示【移动分组】，管理员显示【编辑】，创建人显示【删除】，非创建人的直接成员显示【退出】。

![管理后台 - 知识库列表](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E5%88%97%E8%A1%A8-1700.png)

<a id="article-006-新增"></a>

##### 新增

点击【新建知识库】打开 `KnowledgeLibraryForm.vue`，分为「选择知识库模板」和「知识库基础信息」两步：

① 第一步加载**已开启**的模板，左侧选择「空白知识库」或某个模板，右侧预览模板简介和文档标题。选择空白知识库时不创建默认文档。

② 点击【下一步】进入基础信息，填写知识库名称、封面、简介和可见范围，并可使用 System 模块的 `UserSelectV2.vue` 设置初始管理员和普通成员。**创建人由后端自动加入**，不需要再次选择当前用户。

③ 选择了模板时，模板中的文档会在知识库根目录生成**独立的富文本文档**，之后与模板不再关联。

![管理后台 - 新建知识库（模板选择）](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E6%A8%A1%E6%9D%BF%E9%80%89%E6%8B%A9-1700.png)

<a id="article-006-修改"></a>

##### 修改

知识库管理员点击【编辑】，复用同一个 `KnowledgeLibraryForm.vue` 回显资料。管理员可以修改名称、封面和简介；**公开库改为私有必须由创建人或超级管理员操作**。保存**不会改变成员关系、文档内容和模板记录**。

<a id="article-006-删除"></a>

##### 删除

知识库创建人点击【删除】并二次确认后，后端再次校验创建人或超级管理员权限，然后把知识库及内容移入回收站。列表**不提供普通成员或管理员直接删除知识库的入口**。

<a id="article-006-进入知识库"></a>

##### 进入知识库

点击知识库名称进入知识库工作区（`@/views/pms/kb/document/index.vue`）。知识库详情、文件夹详情和文档详情三个隐藏路由都设置 `activeMenu: '/pms/kb/library'`，因此进入详情或直接粘贴详情地址访问时，左侧「知识库」菜单仍保持高亮。

工作区中的目录树、文档编辑、协作权限和分享，详见 [《【知识中心】文档与协作》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-007)。

![管理后台 - 知识库主页](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E4%B8%BB%E9%A1%B5-1700.png)

<a id="article-006-_2-知识库成员"></a>

### 2. 知识库成员

知识库成员，由 PmsKnowledgeLibraryMemberController 提供接口（`/pms/kb/library-member`），读取、写入和退出规则由 PmsKnowledgeLibraryMemberServiceImpl 统一校验。

<a id="article-006-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `pms_knowledge_library_member` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `library_id` bigint NOT NULL COMMENT '知识库编号',
  `user_id` bigint DEFAULT NULL COMMENT '用户编号',
  `dept_id` bigint DEFAULT NULL COMMENT '部门编号',
  `level` int NOT NULL COMMENT '成员等级',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识库成员';
```

① `library_id` 关联 `pms_knowledge_library` 表的 `id` 字段，`user_id` 关联 `system_users` 表的 `id` 字段，`dept_id` 关联 `system_dept` 表的 `id` 字段。一条记录只能表示**一个直接用户或一个直接部门**，两者不能同时填写，也不能同时为空。

② 枚举 `level` 成员等级（`PmsKnowledgeLibraryMemberLevelEnum`）：

| 值 | 枚举 | 说明 | 读取知识库 | 内容协作 | 维护资料和成员 | 删除知识库 |
| --- | --- | --- | --- | --- | --- | --- |
| `1` | `CREATOR` | 创建人 | ✓ | ✓ | ✓ | ✓ |
| `2` | `ADMIN` | 管理员 | ✓ | ✓ | ✓ | — |
| `3` | `MEMBER` | 普通成员 | ✓ | ✓（受内容权限限制） | — | — |

③ 创建知识库时系统自动插入创建人，初始管理员和普通成员由新增表单传入。

④ 部门成员表示**该部门的直接成员**可以访问知识库，表中**没有「包含子部门」的字段**；如果需要包含子部门，应由部门选择器和业务规则在部署时明确处理，不能根据本表推断继承关系。

⑤ 私有知识库要求当前用户是直接用户成员、直接部门成员或超级管理员；公开知识库的读取范围不要求加入成员。`isLibraryWritable` 的业务定义是「当前用户属于知识库成员即可写入内容」，文件夹和文档的具体动作还会继续校验**内容级权限**。

<a id="article-006-_2-2-管理后台"></a>

#### 2.2 管理后台

编辑知识库时，管理员点击【成员管理】打开 `KnowledgeMemberForm.vue`，使用 System 模块的 `UserSelectV2.vue` 和 `DeptSelect.vue` 选择用户或部门，表格展示成员类型、成员、角色和移除操作。

① **创建人固定显示**，不能修改角色、移除或主动退出；管理员可以新增用户或部门，并在「管理员」和「普通成员」之间切换。

② 点击【添加成员】后选择「成员」或「部门」，填写对应对象并选择角色。前端先校验必填和重复，后端再次校验用户、部门存在性，并**禁止伪造创建人等级**。

③ 保存时按**本次完整列表**重建管理员和普通成员，保留创建人。被移出的用户和部门，其**文档级协作权限也会由 PmsKnowledgeContentPermissionService 一并清理**。

④ 非创建人的直接成员可以在知识库列表点击【退出】。创建人不能退出，部门继承成员也不能代替直接用户执行退出。

![管理后台 - 知识库成员](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E6%88%90%E5%91%98-1700.png)

<a id="article-006-_3-个人分组"></a>

### 3. 个人分组

个人分组，由 PmsKnowledgeGroupController 提供接口（`/pms/kb/group`）。分组是**当前用户的个人视图**，不是知识库的公共属性，也不改变其他成员看到的分组。

<a id="article-006-_3-1-表结构"></a>

#### 3.1 表结构

个人分组表 `pms_knowledge_group`，保存当前用户自定义的分组：

```sql
CREATE TABLE `pms_knowledge_group` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `user_id` bigint NOT NULL COMMENT '用户编号',
  `name` varchar(100) NOT NULL COMMENT '分组名称',
  `type` tinyint NOT NULL DEFAULT 3 COMMENT '分组类型',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  PRIMARY KEY (`id`),
  KEY `idx_group_tenant_user_type` (`tenant_id`, `user_id`, `type`),
  KEY `idx_group_tenant_user_sort` (`tenant_id`, `user_id`, `sort`)
) ENGINE=InnoDB COMMENT='PMS 知识库个人分组';
```

分组关系表 `pms_knowledge_group_relation`，保存分组与知识库的对应关系：

```sql
CREATE TABLE `pms_knowledge_group_relation` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `user_id` bigint NOT NULL COMMENT '用户编号',
  `group_id` bigint NOT NULL COMMENT '分组编号',
  `library_id` bigint NOT NULL COMMENT '知识库编号',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  PRIMARY KEY (`id`),
  KEY `idx_group_relation_tenant_user_group_library` (`tenant_id`, `user_id`, `group_id`, `library_id`),
  KEY `idx_group_relation_tenant_user_library` (`tenant_id`, `user_id`, `library_id`),
  KEY `idx_group_relation_tenant_library` (`tenant_id`, `library_id`)
) ENGINE=InnoDB COMMENT='PMS 知识库个人分组关系';
```

① `user_id` 关联 `system_users` 表的 `id` 字段，`group_id` 关联 `pms_knowledge_group` 表的 `id` 字段，`library_id` 关联 `pms_knowledge_library` 表的 `id` 字段。分组数据按「租户 + 用户」隔离，`user_id + library_id` 确定当前用户对某知识库的分组关系。

② 枚举 `type` 分组类型（`PmsKnowledgeGroupTypeEnum`）：

| 值 | 枚举 | 说明 | 能否编辑 / 删除 | 能否作为移动目标 |
| --- | --- | --- | --- | --- |
| `1` | `ALL` | 全部知识库 | — | —（只是查询范围） |
| `2` | `UNGROUPED` | 未分组 | — | ✓（用于清除分组关系） |
| `3` | `CUSTOM` | 自定义分组 | ✓ | ✓ |

③ `getGroupList` 首次查询时，如果两个系统分组缺失才会补齐「全部知识库」和「未分组」。自定义分组名称在同一用户下唯一，新增时 Service 会去除首尾空格并追加到已有分组末尾。

④ 分组数量**只统计当前用户可读的正常知识库**，公开库也会计入「全部知识库」；「未分组」数量等于可读总数减去已有分组关系数。

⑤ 删除自定义分组时**只删除分组关系**，知识库自动回到「未分组」。

<a id="article-006-_3-2-管理后台"></a>

#### 3.2 管理后台

知识库列表顶部提供【新建分组】和【管理分组】按钮，均在 `@/views/pms/kb/library/index.vue` 内完成，**不增加独立的左侧菜单**。两个按钮的位置见 [§1.3 管理后台](14-PMS%20%E6%89%8B%E5%86%8C.md#article-006-_1-3-管理后台) 的知识库列表截图。

<a id="article-006-新建与修改"></a>

##### 新建与修改

点击【新建分组】打开 `KnowledgeGroupForm.vue` 填写分组名称；在分组管理弹窗中点击【编辑】修改名称。名称为空、重复或操作系统分组时，Service 返回业务异常。

![管理后台 - 新建知识库分组](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E5%88%86%E7%BB%84%E8%A1%A8%E5%8D%95-1700.png)

<a id="article-006-排序与删除"></a>

##### 排序与删除

点击【管理分组】打开 `KnowledgeGroupManageDialog.vue`。表格支持拖动自定义分组，点击【保存排序】保存新顺序。删除自定义分组时，确认提示会说明该分组下的知识库将回到「未分组」。

![管理后台 - 管理知识库分组](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E5%88%86%E7%BB%84%E7%AE%A1%E7%90%86-1700.png)

<a id="article-006-移动知识库"></a>

##### 移动知识库

知识库列表的【移动分组】下拉菜单会过滤「全部知识库」，选择「未分组」等同于移出当前自定义分组。该操作**只修改当前用户的分组关系**，不修改知识库本身。

<a id="article-006-_4-知识库模板"></a>

### 4. 知识库模板

知识库模板，由 PmsKnowledgeLibraryTemplateController 提供接口（`/pms/kb/library-template`）。模板用于新建知识库时**一次性复制默认文档**，之后与知识库不再有关联。

<a id="article-006-_4-1-表结构"></a>

#### 4.1 表结构

```sql
CREATE TABLE `pms_knowledge_library_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(100) NOT NULL COMMENT '模板名称',
  `description` varchar(500) DEFAULT NULL COMMENT '模板简介',
  `cover_url` varchar(255) DEFAULT NULL COMMENT '封面地址',
  `status` tinyint NOT NULL DEFAULT 0 COMMENT '状态',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示顺序',
  `documents` longtext NOT NULL COMMENT '默认文档 JSON',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识库模板';
```

① 模板名称由 Service 在**当前租户内校验唯一**。

② `status` 使用通用状态：`0` 开启、`1` 停用。**只有开启状态的模板**会出现在新建知识库的选择器中；停用模板仍保留配置，也不会影响已经由它生成的知识库文档。

③ `documents` 使用 `JacksonTypeHandler` 保存 JSON 数组。模板**至少包含一篇文档**，标题和正文不能为空，标题不能重复。

documents JSON 字段结构

```json
[
  {
    "title": "项目说明",
    "content": "<h1>项目说明</h1><p>请在此处补充项目背景。</p>"
  },
  {
    "title": "使用规范",
    "content": "<p>请填写团队协作规范。</p>"
  }
]
```

① `title` 是创建后文档的标题，`content` 是富文本初始内容。模板的下拉接口**只返回标题，不返回正文**，正文在点击【确定】创建知识库时才复制。

② 选择模板创建知识库时，Service 为每个元素调用 PmsKnowledgeDocumentService 的 `createDocument`，在知识库根目录建立**独立文档**。后续编辑文档不会回写模板，修改模板也不会影响已经创建的知识库。

<a id="article-006-_4-2-管理后台"></a>

#### 4.2 管理后台

对应 [PMS 项目管理 -> 知识中心 -> 知识库模板] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/pms/kb/library-template` 目录。

<a id="article-006-列表-2"></a>

##### 列表

支持按模板名称和状态筛选，展示模板名称、描述、状态、排序和创建时间。

![管理后台 - 知识库模板列表](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E6%A8%A1%E6%9D%BF-1700.png)

<a id="article-006-新增与修改"></a>

##### 新增与修改

点击【新增】或【编辑】打开 `KnowledgeLibraryTemplateForm.vue`，填写名称、状态、封面、描述和排序，并在文档编辑器弹窗中维护至少一篇文档。保存时后端重新校验模板名称、文档标题唯一性和正文非空。

![管理后台 - 知识库模板表单](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E6%A8%A1%E6%9D%BF%E8%A1%A8%E5%8D%95-1700.png)

<a id="article-006-删除与停用"></a>

##### 删除与停用

点击【删除】使用平台逻辑删除，模板不再出现在列表和新建知识库的模板选择步骤中。**停用只修改 `status`**，不会删除已经由模板生成的知识库文档；如果只需暂时隐藏，应使用停用而不是删除。

<a id="article-006-_5-创建和使用流程"></a>

### 5. 创建和使用流程

```text
新建知识库
    ├─ 选择空白或已开启模板
    ├─ 保存知识库基本资料
    ├─ 自动加入创建人、初始管理员和普通成员
    └─ 选择模板时复制根目录文档
          ↓
知识库列表
    ├─ 公开库 / 已加入的私有库进入可读范围
    ├─ 当前用户按个人分组筛选
    └─ 点击名称进入内容树
          ↓
知识库工作区
    ├─ 文件夹和文档继续校验知识库成员权限
    ├─ 内容协作权限控制具体动作
    └─ 删除内容或知识库进入回收站
```

[上一篇：【项目中心】工作项与协作](#article-005) · [下一篇：【知识中心】文档与协作](#article-007) · [返回目录](#目录)

---

<a id="article-007"></a>

## 7. 【知识中心】文档与协作

原文：[【知识中心】文档与协作](https://cloud.iocoder.cn/pms/kb/document/)

文档与协作属于知识中心，由 `my-music-module-pms` 后端模块的 `kb.content`、`kb.interaction`、`kb.recycle` 包实现，前端实现在 `@/views/pms/kb/document`、`@/views/pms/kb/favorite`、`@/views/pms/kb/recent`、`@/views/pms/kb/search`、`@/views/pms/kb/label` 和 `@/views/pms/kb/recycle` 目录。

知识中心以知识库为边界组织文件夹、富文本和上传文件，并在内容上提供协作权限、关注、点赞、评论、分享和回收站。知识库的创建、成员和个人分组，详见 [《【知识中心】知识库管理》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-006)。

- **目录与文档**：在知识库中创建文件夹、富文本文档和文件，支持树形目录、重命名、移动和在线预览。
- **内容协作权限**：按知识库公开范围、用户或部门设置管理员、可编辑、仅预览、可下载和可上传下载，子内容默认继承父内容权限。
- **文档协作**：富文本文档支持点赞、评论和回复；所有文档都可以关注，具备编辑权限的协作者可以生成内部或公开分享链接。
- **知识入口**：提供我的关注、最近使用、文档搜索、文档标签和最近删除，分别对应独立菜单或知识库工作区中的操作。

本文涉及表如下图所示：

![知识库内容与协作表关系](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

本篇涉及 **11** 张表，按下文的章节顺序分为五组：

- **文件夹与文档**：`pms_knowledge_folder` 目录层级、`pms_knowledge_document` 富文本与文件。
- **内容协作权限**：`pms_knowledge_content_permission` 权限主表、`pms_knowledge_content_permission_member` 用户或部门协作者。
- **文档协作与分享**：`pms_knowledge_document_comment` 评论、`pms_knowledge_document_like` 点赞、`pms_knowledge_document_share` 分享链接。
- **关注、最近使用与标签**：`pms_knowledge_favorite` 关注、`pms_knowledge_view_record` 最近浏览、`pms_knowledge_document_label` 文档标签。
- **回收站**：`pms_knowledge_recycle_record` 回收记录。

<a id="article-007-_1-文件夹与文档"></a>

### 1. 文件夹与文档

文件夹，由 PmsKnowledgeFolderController 提供接口（`/pms/kb/folder`）；文档，由 PmsKnowledgeDocumentController 提供接口（`/pms/kb/document`）。文件夹保存目录层级，文档保存富文本内容或文件地址，二者都通过内容协作权限编号控制访问。

<a id="article-007-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

文件夹表 `pms_knowledge_folder`，保存知识库内的目录层级：

```sql
CREATE TABLE `pms_knowledge_folder` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `library_id` bigint NOT NULL COMMENT '知识库编号',
  `permission_id` bigint NOT NULL COMMENT '内容协作权限编号',
  `parent_id` bigint NOT NULL DEFAULT 0 COMMENT '父文件夹编号',

  `title` varchar(255) NOT NULL COMMENT '文件夹标题',
  `status` int NOT NULL DEFAULT 1 COMMENT '文件夹状态',
  `delete_user_id` bigint DEFAULT NULL COMMENT '删除人用户编号',
  `delete_time` datetime DEFAULT NULL COMMENT '删除时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识库文件夹';
```

文档表 `pms_knowledge_document`，保存富文本正文或上传文件：

```sql
CREATE TABLE `pms_knowledge_document` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `library_id` bigint NOT NULL COMMENT '知识库编号',
  `permission_id` bigint NOT NULL COMMENT '内容协作权限编号',
  `folder_id` bigint NOT NULL DEFAULT 0 COMMENT '文件夹编号',
  `parent_id` bigint NOT NULL DEFAULT 0 COMMENT '父文档编号',

  `title` varchar(255) NOT NULL COMMENT '文档标题',
  `content` text DEFAULT NULL COMMENT '正文内容或文件地址',
  `type` int NOT NULL COMMENT '文档类型',
  `file_type` varchar(50) DEFAULT NULL COMMENT '文件类型',
  `file_size` bigint DEFAULT NULL COMMENT '文件大小，单位：字节',
  `label_ids` varchar(5000) DEFAULT NULL COMMENT '标签编号列表',

  `status` int NOT NULL DEFAULT 1 COMMENT '文档状态',
  `delete_user_id` bigint DEFAULT NULL COMMENT '删除人用户编号',
  `delete_time` datetime DEFAULT NULL COMMENT '删除时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识库文档';
```

① `library_id` 关联 `pms_knowledge_library` 表的 `id` 字段，`permission_id` 关联 `pms_knowledge_content_permission` 表的 `id` 字段。文件夹的 `parent_id` 自关联本表，`parent_id = 0` 表示知识库根目录。

② 文档的 `folder_id` 关联 `pms_knowledge_folder` 表的 `id` 字段，`folder_id = 0` 表示文档不在文件夹中；`parent_id` 自关联本表，`parent_id = 0` 表示根文档。**一个文档不能同时指定非根文件夹和非根父文档**；请求同时传入两者时，后端以文件夹为准并把 `parent_id` 规范为根值。文件夹和文档都不能创建循环层级。

③ 枚举 `type` 文档类型（`PmsKnowledgeDocumentTypeEnum`）：`3` 富文本、`4` 文件。富文本的 `content` 保存编辑器 HTML；文件的 `content` 保存文件地址，`file_type` 和 `file_size` 保存扩展名与字节数。

④ `label_ids` 由 `LongListTypeHandler` 序列化为标签编号数组，标签定义保存在 `pms_knowledge_document_label`。编辑文档时**传空数组表示清空标签**，后端会校验标签存在。

⑤ 枚举 `status` 状态（`PmsKnowledgeDocumentStatusEnum`），与知识库共用同一套枚举：`-1` 回收站、`0` 草稿、`1` 正常、`2` 模板。管理后台创建的文件夹、文档和文件都由 Service 初始化为**正常**，创建请求不能自行指定状态；移入回收站时写入删除人和删除时间，恢复时回到正常。

⑥ 删除文件夹会把**直属及后代内容级联标记为回收站**并写入删除信息，但回收记录表只登记本次显式删除的根对象，不会为每个子对象重复写记录，详见 [§5. 回收站](14-PMS%20%E6%89%8B%E5%86%8C.md#article-007-_5-回收站)。

<a id="article-007-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [PMS 项目管理 -> 知识中心 -> 知识库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/pms/kb/document` 目录。知识库详情、文件夹详情和文档详情**复用同一个工作区组件**，隐藏路由分别为 `/pms/kb/library/{libraryId}`、`/pms/kb/library/{libraryId}/folder/{folderId}` 和 `/pms/kb/library/{libraryId}/document/{documentId}`；`activeMenu` 固定指向 `/pms/kb/library`，因此进入详情后左侧「知识库」菜单仍保持高亮。

工作区由 `KnowledgeLibrarySidebar.vue`、`KnowledgeLibraryHome.vue`、`KnowledgeFolderDetail.vue` 和 `KnowledgeDocumentDetail.vue` 组成。**左侧目录树只返回当前用户有内容读取权限的正常文件夹和文档**，右侧根据路由展示主页、文件夹或文档；整体布局见下方「知识库主页」截图。

<a id="article-007-知识库主页"></a>

##### 知识库主页

`KnowledgeLibraryHome.vue` 展示知识库名称、简介和目录内容。点击【全部文档】显示目录树的根节点，点击【我关注的】只展示当前用户仍可读取的文件夹、文档和文件。

点击【搜索文档】进入 `/pms/kb/search?libraryId={libraryId}`；点击【更多】可以关注或取消关注知识库、打开成员管理，以及在允许退出时退出知识库。成员管理由 `KnowledgeMemberForm.vue` 负责，详见 [《【知识中心】知识库管理》](14-PMS%20%E6%89%8B%E5%86%8C.md#article-006)。

![管理后台 - 知识库主页](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E4%B8%BB%E9%A1%B5-1700.png)

<a id="article-007-新建文件夹、文档和文件"></a>

##### 新建文件夹、文档和文件

目录树右侧的【+】菜单由 `KnowledgeLibrarySidebar.vue` 提供：创建文件夹打开 `KnowledgeFolderForm.vue`，创建富文本文档打开 `KnowledgeDocumentCreateForm.vue`，上传文件打开 `KnowledgeFileUploadForm.vue`（上传完成后同样调用文档创建接口，类型固定为文件）。

① **根目录创建需要知识库写权限**；在子文件夹或子文档下创建，需要父内容的「可编辑」权限。

② 富文本文档使用平台 `Editor` 组件编辑 HTML。

③ 文件上传使用平台文件上传能力，**单文件上限 100 MB**，扩展名受 `PmsKnowledgeUploadFileTypes` 限制，保存文件地址、扩展名和字节数。

![管理后台 - 新增文档](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E6%96%B0%E5%A2%9E%E6%96%87%E6%A1%A3-1700.png)

<a id="article-007-文件夹详情"></a>

##### 文件夹详情

点击目录树中的文件夹进入 `/pms/kb/library/{libraryId}/folder/{folderId}`，同时**记录一次最近浏览**。`KnowledgeFolderDetail.vue` 展示创建时间、子文件夹数和文档数，并列出直属内容。

操作按钮按内容权限显示：具有管理权限时显示【协作】和【移动】；具有编辑权限（管理员、可编辑或可上传下载）时可以【重命名】；具有删除权限时，可以把文件夹及其全部子文件夹、文档**一次移入回收站**。

![管理后台 - 文件夹详情](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E6%96%87%E4%BB%B6%E5%A4%B9%E8%AF%A6%E6%83%85-1700.png)

<a id="article-007-文档详情与编辑"></a>

##### 文档详情与编辑

点击富文本文档或文件进入 `/pms/kb/library/{libraryId}/document/{documentId}`，记录最近浏览并拼接创建人、点赞人、标签和当前用户权限。`KnowledgeDocumentDetail.vue` 按文档类型展示内容：

① **富文本**直接渲染经 `DOMPurify` 清洗的 HTML，显示标题、创建时间、状态和标签；底部加载 `KnowledgeDocumentComment.vue`，支持点赞、发表评论和一级回复。

② **文件**显示扩展名和大小。当前用户拥有下载权限时，`FilePreview` 使用响应中的 `previewUrl` 预览并显示下载入口；只有「仅预览」权限时，响应会清空 `content`，但仍保留 `previewUrl` 供在线预览，页面不显示下载入口。

③ 具有编辑权限时显示【编辑】和【分享】，打开 `KnowledgeDocumentUpdateForm.vue` 保存标题、正文、标签、文件类型和大小；具有管理权限时额外显示【协作】；【更多】菜单提供移动和删除。

![管理后台 - 文档详情](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E6%96%87%E6%A1%A3%E8%AF%A6%E6%83%85-1700.png)

<a id="article-007-移动、重命名与删除"></a>

##### 移动、重命名与删除

重命名只修改标题。移动打开 `KnowledgeContentMoveDialog.vue`，**需要源内容的管理权限、源和目标知识库可读，以及目标父目录可管理**；不能移动到自身或后代。

跨知识库移动时，Service 会**复制内容权限**并同步关注、最近浏览记录的 `library_id`，避免改变原知识库中其他内容的权限；原权限记录在不再被引用后才清理。

![管理后台 - 移动内容](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%A7%BB%E5%8A%A8%E5%86%85%E5%AE%B9-1700.png)

点击【删除】只把对象和级联子树标记为回收站状态，并写入一条根对象回收记录，详见 [§5. 回收站](14-PMS%20%E6%89%8B%E5%86%8C.md#article-007-_5-回收站)。

查询说明

文件夹和文档的查询接口只返回**非回收状态且当前用户可读取**的内容，目录树和详情入口另外只展示正常状态。权限判断在 Service 层再次执行，**不能只依赖前端按钮的显示与隐藏**。

<a id="article-007-_2-内容协作权限"></a>

### 2. 内容协作权限

内容协作权限，由 PmsKnowledgeContentPermissionController 提供接口（`/pms/kb/content-permission`）。文件夹和文档通过 `permission_id` 指向权限主表；同一权限可以被同一内容树复用，权限成员只保存用户或部门的**显式协作等级**。

<a id="article-007-_2-1-表结构"></a>

#### 2.1 表结构

权限主表 `pms_knowledge_content_permission`，保存公开范围和公开协作等级：

```sql
CREATE TABLE `pms_knowledge_content_permission` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `library_id` bigint NOT NULL COMMENT '知识库编号',
  `open_status` bit(1) NOT NULL DEFAULT b'1' COMMENT '是否对知识库可访问人公开',
  `open_level` tinyint NOT NULL DEFAULT 3 COMMENT '公开协作等级',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识内容协作权限';
```

协作者表 `pms_knowledge_content_permission_member`，保存用户或部门的显式协作等级：

```sql
CREATE TABLE `pms_knowledge_content_permission_member` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `permission_id` bigint NOT NULL COMMENT '协作权限编号',
  `user_id` bigint DEFAULT NULL COMMENT '用户编号',
  `dept_id` bigint DEFAULT NULL COMMENT '部门编号',
  `level` tinyint NOT NULL COMMENT '协作等级',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识内容协作者';
```

① `library_id` 关联 `pms_knowledge_library` 表的 `id` 字段；`permission_id` 关联权限主表的 `id` 字段。`user_id` 和 `dept_id` **必须且只能填写一个**，分别关联 `system_users.id` 和 `system_dept.id`。

② 在根目录创建文件夹或文档时，Service 创建一条默认权限记录：`open_status = 1`、`open_level = 3`（仅预览），并把内容创建人写入成员表，等级固定为管理员。

③ 子文件夹和子文档**默认直接复用父内容的 `permission_id`**。因此修改内容权限时，会更新这条权限记录关联的**整棵共享内容树**，不会自动为当前子项复制独立权限记录；只有跨知识库移动时，才会按目标知识库复制权限。

④ 公开内容对知识库可访问人使用 `open_level`；私有内容按「**当前用户显式权限优先、当前部门权限其次**」匹配成员表。知识库管理员对本库所有内容直接拥有管理员等级，超级管理员同样可以读取和管理。

⑤ 私有知识库的内容协作者**必须已经是知识库成员**；知识库创建人不能作为重复的显式协作者。更新权限时，Service 会批量校验用户、部门存在性，并重建协作者列表。

⑥ 枚举 `level` / `open_level` 协作等级（`PmsKnowledgeContentLevelEnum`）：

| 值 | 枚举 | 说明 | 可编辑 | 可删除 | 可下载 | 可维护协作者和移动 |
| --- | --- | --- | --- | --- | --- | --- |
| `1` | `MANAGE` | 管理员 | ✓ | ✓ | ✓ | ✓ |
| `2` | `EDIT` | 可编辑 | ✓ | ✓ | ✓ | — |
| `3` | `PREVIEW` | 仅预览 | — | — | — | — |
| `4` | `DOWNLOAD` | 可下载 | — | — | ✓ | — |
| `5` | `UPLOAD_DOWNLOAD` | 可上传下载 | ✓ | — | ✓ | — |

「可编辑」用于修改内容，以及在当前内容下创建子项；「可删除」用于把内容移入回收站；「可下载」只控制文件地址和下载能力，**不代表可以修改富文本**。

<a id="article-007-_2-2-管理后台"></a>

#### 2.2 管理后台

在文件夹或文档详情点击【协作】，打开 `KnowledgeContentPermissionForm.vue`。弹窗展示公开开关、公开等级、当前用户等级和用户 / 部门协作者。

① 公开开关打开时，选择「仅预览」「可下载」等公开等级，**所有能够读取知识库的用户按该等级访问**；关闭后，只有显式用户或部门协作者、知识库管理员和超级管理员可以访问。

② 【添加成员】使用 System 模块的 `UserSelectV2.vue` 或 `DeptSelect.vue`，一行只能选择用户或部门之一，再选择协作等级。用户和部门重复、空对象、无效用户，以及私有库中的非成员，都会被后端拒绝。

③ **创建人会由后端自动保留为管理员**，前端不能删除或降级。更新权限采用完整列表提交，移除成员后其内容级权限立即失效。

![管理后台 - 内容协作权限](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E5%86%85%E5%AE%B9%E5%8D%8F%E4%BD%9C%E6%9D%83%E9%99%90-1700.png)

![管理后台 - 添加内容协作者](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E5%86%85%E5%AE%B9%E5%8D%8F%E4%BD%9C%E6%9D%83%E9%99%90-%E6%B7%BB%E5%8A%A0%E5%8D%8F%E4%BD%9C%E8%80%85-1700.png)

<a id="article-007-_3-文档协作与分享"></a>

### 3. 文档协作与分享

文档协作由 `kb.interaction` 包实现。评论，由 PmsKnowledgeDocumentCommentController 提供接口（`/pms/kb/document-comment`）；点赞，由 PmsKnowledgeDocumentLikeController 提供接口（`/pms/kb/document-like`）；分享，由 PmsKnowledgeDocumentShareController 提供接口（`/pms/kb/document-share`）。

互动数据均以后台用户为主体，**不会改变文档正文和目录结构**。

<a id="article-007-_3-1-表结构"></a>

#### 3.1 表结构

评论表 `pms_knowledge_document_comment`，保存主评论和一级回复：

```sql
CREATE TABLE `pms_knowledge_document_comment` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `document_id` bigint NOT NULL COMMENT '文档编号',
  `user_id` bigint NOT NULL COMMENT '评论人用户编号',
  `main_id` bigint NOT NULL DEFAULT 0 COMMENT '主评论编号，0 表示主评论',
  `reply_user_id` bigint DEFAULT NULL COMMENT '回复对象用户编号',
  `content` varchar(2000) NOT NULL COMMENT '评论内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识库文档评论';
```

点赞表 `pms_knowledge_document_like`，保存「用户是否点赞文档」的关系：

```sql
CREATE TABLE `pms_knowledge_document_like` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `document_id` bigint NOT NULL COMMENT '文档编号',
  `user_id` bigint NOT NULL COMMENT '点赞人用户编号',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识文档点赞';
```

分享表 `pms_knowledge_document_share`，保存内部分享成员和公开链接令牌：

```sql
CREATE TABLE `pms_knowledge_document_share` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `document_id` bigint NOT NULL COMMENT '文档编号',
  `share_user_ids` varchar(5000) DEFAULT NULL COMMENT '内部分享成员用户编号 JSON',
  `token` varchar(64) NOT NULL COMMENT '外部分享令牌',
  `status` tinyint NOT NULL DEFAULT 0 COMMENT '分享状态',
  `close_user_id` bigint DEFAULT NULL COMMENT '关闭人用户编号',
  `close_time` datetime DEFAULT NULL COMMENT '关闭时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_token` (`token`)
) ENGINE=InnoDB COMMENT='PMS 知识库文档分享';
```

① 三张表的 `document_id` 都关联 `pms_knowledge_document` 表的 `id` 字段；`user_id`、`reply_user_id`、`close_user_id` 关联 `system_users` 表的 `id` 字段。

② 评论的 `main_id = 0` 表示主评论，非零值必须指向**同一文档的主评论**；`reply_user_id` 只表示回复对象，不改变评论归属。

③ 点赞表表示「用户是否点赞文档」的关系，**重复点赞和重复取消保持幂等**。文档详情会返回点赞人列表和当前用户是否已点赞。

④ `share_user_ids` 由 `JacksonTypeHandler` 映射为用户编号数组，用于站内分享通知；`token` 是公开链接的随机令牌，唯一约束防止链接碰撞。`status` 使用通用状态：`0` 开启、`1` 关闭；关闭时记录操作者和时间，**原链接立即失效**。

<a id="article-007-_3-2-评论与回复"></a>

#### 3.2 评论与回复

评论区域由 `KnowledgeDocumentComment.vue` 加载，**只在富文本文档详情中展示**。

① 发表评论时，后端会校验文档可读，以及文档类型为富文本。

② 点击【回复】会把主评论编号写入 `mainId`，把被回复用户写入 `replyUserId`。后端只允许回复同一文档下的主评论，**不能把回复挂到另一个回复下面**。

③ 点击【删除】**只能删除当前用户自己的评论**，删除主评论会连同回复一起删除。

![管理后台 - 文档评论](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E6%96%87%E6%A1%A3%E8%AF%84%E8%AE%BA-1700.png)

<a id="article-007-_3-3-点赞"></a>

#### 3.3 点赞

点赞按钮位于 `KnowledgeDocumentDetail.vue` 的富文本文档互动区域，点击切换点赞和取消点赞，两个动作都先校验当前用户可以读取该文档。

点赞**不要求文档编辑权限**，文件类型没有点赞入口。删除文档时，回收站服务会同步清理对应点赞记录。

<a id="article-007-_3-4-分享"></a>

#### 3.4 分享

文档详情的【分享】按钮打开 `KnowledgeDocumentShareDialog.vue`。打开弹窗先查询当前有效分享；没有有效分享时点击【开启分享】，后端生成新的随机 `token`。

开启后，弹窗展示公开链接、二维码和内部分享成员。**复制链接和下载二维码都在浏览器端完成**，不把二维码图片写入数据库；新增内部成员会收到站内信通知。点击【关闭分享】后原链接立即失效。

公开页面路由为 `/pms/kb/document/share/:token`，对应 `@/views/pms/kb/document/share` 目录。页面**不要求登录**，后端使用 `@PermitAll` 和 `@TenantIgnore` 按令牌查询，仅返回状态正常的文档；富文本接口返回原始正文，由页面清洗后展示，文件类型通过 FileApi 生成临时预览地址，**不返回数据库中的原始文件地址**。

分享只控制链接访问和通知，**不会把文档加入接收人的知识库成员列表**；接收人能否从知识库内部打开文档，仍由知识库成员和内容协作权限决定。

![管理后台 - 文档分享](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E6%96%87%E6%A1%A3%E5%88%86%E4%BA%AB-1700.png)

<a id="article-007-_4-关注、最近使用、搜索与标签"></a>

### 4. 关注、最近使用、搜索与标签

关注，由 PmsKnowledgeFavoriteController 提供接口（`/pms/kb/favorite`）；最近浏览，由 PmsKnowledgeViewRecordController 提供接口（`/pms/kb/view-record`）；文档标签，由 PmsKnowledgeDocumentLabelController 提供接口（`/pms/kb/document-label`）。

关注和最近使用是**当前用户的个人入口**，标签是租户范围内可复用的文档属性。它们不会改变知识库成员关系，也不扩大文档的可见范围；列表响应会再次过滤已经无权读取或已经回收的对象。

<a id="article-007-_4-1-表结构"></a>

#### 4.1 表结构

关注表 `pms_knowledge_favorite`，保存当前用户关注的知识库、文件夹、文档或文件：

```sql
CREATE TABLE `pms_knowledge_favorite` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `library_id` bigint NOT NULL COMMENT '知识库编号',
  `type` int NOT NULL COMMENT '关注对象类型',
  `entity_id` bigint NOT NULL COMMENT '关注对象编号',
  `user_id` bigint NOT NULL COMMENT '关注人用户编号',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识收藏（关注）';
```

最近浏览表 `pms_knowledge_view_record`，保存当前用户最近打开的内容：

```sql
CREATE TABLE `pms_knowledge_view_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `library_id` bigint NOT NULL COMMENT '知识库编号',
  `type` int NOT NULL COMMENT '浏览对象类型',
  `entity_id` bigint NOT NULL COMMENT '浏览对象编号',
  `user_id` bigint NOT NULL COMMENT '浏览人用户编号',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识最近浏览记录';
```

文档标签表 `pms_knowledge_document_label`，是租户范围内可复用的公共配置：

```sql
CREATE TABLE `pms_knowledge_document_label` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `name` varchar(255) NOT NULL COMMENT '标签名称',
  `color` varchar(20) NOT NULL COMMENT '标签颜色',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识库文档标签';
```

① `library_id` 关联知识库，`user_id` 关联 `system_users` 表的 `id` 字段。`entity_id` 根据 `type` 指向知识库、文件夹、文档或文件，属于**多态关系**，数据库不建立单一外键。

② 枚举 `type` 对象类型（`PmsKnowledgeObjectTypeEnum`）：`1` 知识库、`2` 文件夹、`3` 文档、`4` 文件。关注文档时必须传实际文档类型，**文件不能当成富文本文档处理**。

③ 关注关系由「用户 + 类型 + 对象编号」确定。新增前会校验对象可读，**重复关注抛出业务异常**；取消关注只删除当前用户自己的关系。

④ 打开文件夹或文档详情时写入最近浏览记录。同一用户再次打开同一对象只更新时间并同步当前知识库；当前详情入口**不记录知识库本身**。查询最近使用时按今天、昨天和此前 30 个自然日分组，每个分组内同一对象只保留最近一次。

⑤ 标签是**租户范围内的公共配置，没有 `library_id`**。删除标签后，后端不会自动改写历史文档的 `label_ids`，查询时只返回仍存在的标签；删除标签不会删除文档。

<a id="article-007-_4-2-管理后台"></a>

#### 4.2 管理后台

<a id="article-007-我的关注"></a>

##### 我的关注

对应 [PMS 项目管理 -> 知识中心 -> 我的关注] 菜单，管理后台路由为 `/pms/kb/favorite`，对应 `@/views/pms/kb/favorite` 目录，分页展示知识库、文件夹、文档和文件。知识库工作区的「我关注的」页签则按知识库过滤。

点击对象名称跳转到知识库或文档隐藏路由。如果对象已被删除、移入回收站，或当前用户失去权限，Service 会在**响应组装阶段过滤**，不返回失效记录。

![管理后台 - 我的关注](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E6%88%91%E7%9A%84%E5%85%B3%E6%B3%A8-1700.png)

<a id="article-007-最近使用"></a>

##### 最近使用

对应 [PMS 项目管理 -> 知识中心 -> 最近使用] 菜单，对应 `@/views/pms/kb/recent` 目录，按「今天」「昨天」「最近 30 天」分组显示最近访问的内容。页面**没有手动删除入口**，访问新对象或重新打开旧对象会自动更新顺序。

![管理后台 - 最近使用](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E6%9C%80%E8%BF%91%E4%BD%BF%E7%94%A8-1700.png)

<a id="article-007-文档搜索"></a>

##### 文档搜索

对应 [PMS 项目管理 -> 知识中心 -> 文档搜索] 菜单，对应 `@/views/pms/kb/search` 目录。查询条件包括关键字、知识库、创建人和更新时间范围；关键字由 MySQL 对标题和正文执行**模糊搜索**，结果仍限制在当前用户可读的知识库、内容权限和非回收状态。

点击结果标题进入文档详情，详情页**再次校验权限**。

![管理后台 - 文档搜索](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E6%96%87%E6%A1%A3%E6%90%9C%E7%B4%A2-1700.png)

<a id="article-007-文档标签"></a>

##### 文档标签

对应 [PMS 项目管理 -> 知识中心 -> 文档标签] 菜单，对应 `@/views/pms/kb/label` 目录。左侧加载标签列表，选中标签后查询该标签下的文档；`KnowledgeLabelManageDialog.vue` 负责新增、编辑和删除标签，表单为 `KnowledgeLabelForm.vue`。

标签页点击文档名称进入文档详情；文档详情的编辑表单也可以直接维护标签。标签页**只展示当前用户可读的非回收状态文档**，不展示正文内容。

![管理后台 - 文档标签](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E6%96%87%E6%A1%A3%E6%A0%87%E7%AD%BE-1700.png)

<a id="article-007-_5-回收站"></a>

### 5. 回收站

回收站，由 PmsKnowledgeRecycleController 提供接口（`/pms/kb/recycle`）。删除采用「**标记回收 + 延迟清理**」方式，默认保留 **30 天**。

<a id="article-007-_5-1-表结构"></a>

#### 5.1 表结构

```sql
CREATE TABLE `pms_knowledge_recycle_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `library_id` bigint NOT NULL COMMENT '知识库编号',
  `type` int NOT NULL COMMENT '回收对象类型',
  `entity_id` bigint NOT NULL COMMENT '回收对象编号',
  `name` varchar(255) NOT NULL COMMENT '回收对象名称快照',
  `delete_user_id` bigint NOT NULL COMMENT '删除人用户编号',
  `delete_time` datetime NOT NULL COMMENT '删除时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='PMS 知识库回收站记录';
```

① `library_id` 关联知识库，`delete_user_id` 关联 `system_users` 表的 `id` 字段；`entity_id` 根据 `type` 指向知识库、文件夹、文档或文件，类型枚举同 [§4.1 表结构](14-PMS%20%E6%89%8B%E5%86%8C.md#article-007-_4-1-表结构)。

② `name` 保存**删除时的名称快照**，即使原对象后续被彻底删除，回收站列表仍可以展示名称。

③ 删除文件夹或文档时**只新增一条根对象记录**，级联子项通过 `parent_id`、`folder_id` 和对象状态在详情接口中动态解析，不重复写入回收记录。删除知识库时同时回收其下的文件夹和文档，但只保留知识库根记录。

④ 回收记录**不携带内容权限快照**。查看、恢复和彻底删除前，Service 会根据仍保留的文件夹或文档 `permission_id` 重新校验知识库可读及内容删除权限；知识库记录要求创建人、管理员或超级管理员操作。

<a id="article-007-_5-2-管理后台"></a>

#### 5.2 管理后台

<a id="article-007-内容回收站"></a>

##### 内容回收站

知识库工作区左侧的 `KnowledgeLibrarySidebar.vue`，在当前用户拥有写入和删除权限时显示【最近删除】。点击后切换右侧 `KnowledgeRecyclePanel.vue`，按文档、文件夹和文件页签过滤记录，表格展示名称、类型、删除人、删除时间和文件大小。

![管理后台 - 知识库内容回收站](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E5%86%85%E5%AE%B9%E5%9B%9E%E6%94%B6%E7%AB%99-1700.png)

<a id="article-007-知识库回收站"></a>

##### 知识库回收站

对应 [PMS 项目管理 -> 知识中心 -> 最近删除] 菜单，对应 `@/views/pms/kb/recycle` 目录，**只展示已删除的知识库**。知识库恢复后，会恢复本次删除所级联、且未被此前独立删除记录保护的内容；此前单独删除的子树继续保留在回收站。

![管理后台 - 知识库回收站](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E7%9F%A5%E8%AF%86%E5%BA%93%E5%9B%9E%E6%94%B6%E7%AB%99-1700.png)

<a id="article-007-回收详情与预览"></a>

##### 回收详情与预览

点击回收记录名称打开 `KnowledgeRecycleDetail.vue`。文件夹记录展示本次级联删除的子文件夹和文档；文档或文件记录展示只读预览，点击子节点时按子对象编号预览。

① 富文本文档使用原正文只读渲染；文件类型**只有在当前用户仍具备内容删除权限时**才返回可预览地址，页面通过 FilePreview 打开，不提供编辑和下载入口。

② 点击【恢复】后，如果原父文件夹或父文档仍在回收站，**根对象会自动挂到知识库根目录**；此前单独删除的子树不会被误恢复。

③ 点击【彻底删除】后，Service 先删除评论、点赞、分享、关注、浏览记录和内容权限，再物理删除文档、文件夹及回收记录。**该操作不可逆**。

![管理后台 - 回收详情](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E6%96%87%E6%A1%A3%E4%B8%AD%E5%BF%83/%E5%9B%9E%E6%94%B6%E8%AF%A6%E6%83%85-1700.png)

过期清理说明

PmsKnowledgeRecycleCleanJob 每次执行时，以当前时间减去 30 天作为截止时间清理到期记录。定时任务按租户执行，清理结果写入任务日志；**在保留期内不会后台自动删除可恢复内容**。请在 [基础设施 -> 定时任务] 中配置该 Job。

[上一篇：【知识中心】知识库管理](#article-006) · [下一篇：移动端 PMS](#article-008) · [返回目录](#目录)

---

<a id="article-008"></a>

## 8. 移动端 PMS

原文：[移动端 PMS](https://cloud.iocoder.cn/pms/mobile/)

友情提示

本文讲解 my-music 移动端（uni-app 版）的 PMS 系统，重点说清楚两件事：PMS 已经提供手机端、当前支持的主要功能。

- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-uniapp](https://github.com/my-musiccode/my-music-ui-admin-uniapp)，基于 `uni-app` + `Vue3` + `wot-ui` 实现，支持 H5、微信小程序等多端。
- 后端：复用 PC 端同一套 `my-music-module-pms` 模块与 `/pms/**` 接口，移动端只是换了一层 UI。

<a id="article-008-_1-移动端功能"></a>

### 1. 移动端功能

- 项目中心：工作台、我的项目、项目分组、归档项目、项目回收站、项目模板。
- 项目详情：项目概况、待规划、项目工时，以及项目设置中的基本信息、成员、公告和协作配置。
- 迭代：迭代列表、新建与编辑迭代、迭代详情。
- 工作项：工作项列表、新增与编辑、详情、评论、动态、子工作项、工时登记、状态设置和标签管理。
- 知识中心：知识库、文档搜索、文档标签、我的关注、最近使用、回收站、知识库模板。
- 知识库工作区：知识库主页、目录树、文件夹、富文本文档、文件上传、移动、成员管理、内容协作权限、文档评论和文档分享。

![PMS 移动端工作台](https://cloud.iocoder.cn/img/PMS%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

进入工作台后，点击「PMS 项目管理」即可看到移动端 PMS 的功能分组；页面路由为 `/pages/index/index`，PMS 菜单由 `src/pages/index/menu.json` 配置，菜单项同样按 `pms:pm:*`、`pms:kb:*` 按钮权限过滤。

移动端页面统一位于 `src/pages-pms` 下，并通过 `src/api/pms` 调用后端接口。项目、迭代、工作项相关页面在 `pages-pms/pm`，知识库和文档相关页面在 `pages-pms/kb`。

<a id="article-008-_2-启动与发布"></a>

### 2. 启动与发布

- 启动：参考 [《快速启动【前端】》](https://cloud.iocoder.cn/quick-start-front) 文档的「1.4 Vue3 + uni-app 版本」小节，在 `my-music-ui-admin-uniapp-next-v4` 仓库执行 `pnpm dev:h5`，即可启动 H5 调试页面。
- 发布：参考 [《运行发布》](https://cloud.iocoder.cn/admin-uniapp/deploy) 文档；根据 uni-app 的目标平台执行 H5、微信小程序或 App 构建。

启动完成后，在工作台选择「PMS 项目管理」即可进入移动端 PMS；页面路由使用 `/pages-pms/**`，例如工作台为 `/pages-pms/pm/workbench/index`，知识库列表为 `/pages-pms/kb/library/index`。

<a id="article-008-_3-代码位置"></a>

### 3. 代码位置

- 页面：`src/pages-pms/pm/`（工作台、项目、迭代、工作项）、`src/pages-pms/kb/`（知识库、文档、标签、关注、最近使用、回收站）
- 接口：`src/api/pms/`
- 菜单配置：`src/pages/index/menu.json` 的 `pms` 分组

[上一篇：【知识中心】文档与协作](#article-007) · [返回目录](#目录)

