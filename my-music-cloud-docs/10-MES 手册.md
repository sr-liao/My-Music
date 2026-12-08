# MES 手册

来源：[my-music-cloud 开发指南](https://cloud.iocoder.cn/)

整理日期：2026-11-03。按原站主题内文章顺序整理；图片与附件保留原站链接，联网查看。版权归原作者所有。

[返回总目录](README.md)

## 目录

1. [MES 演示](#article-001)
2. [功能开启](#article-002)
3. [【基础】物料产品、分类、计量单位](#article-003)
4. [【基础】客户管理、供应商管理](#article-004)
5. [【基础】车间设置、工作站设置](#article-005)
6. [【基础】编码规则](#article-006)
7. [【生产】工序设置、工艺流程](#article-007)
8. [【生产】生产工单](#article-008)
9. [【生产】生产排产、工序流转卡](#article-009)
10. [【生产】生产报工](#article-010)
11. [【生产】安灯配置、安灯呼叫](#article-011)
12. [【生产】工作记录](#article-012)
13. [【仓库】仓库与库区库位、条码赋码、SN码](#article-013)
14. [【仓库】批次管理、库存现有量、库存事务](#article-014)
15. [【仓库】到货通知、采购入库、采购退货](#article-015)
16. [【仓库】生产领料、生产退料、物料消耗](#article-016)
17. [【仓库】产品产出、产品入库](#article-017)
18. [【仓库】发货通知、销售出库、销售退货](#article-018)
19. [【仓库】外协发料、外协入库](#article-019)
20. [【仓库】其他入库、其他出库](#article-020)
21. [【仓库】调拨单、装箱管理](#article-021)
22. [【仓库】库存盘点](#article-022)
23. [【质量】检测项设置、常见缺陷](#article-023)
24. [【质量】质检方案](#article-024)
25. [【质量】来料检验（IQC）](#article-025)
26. [【质量】过程检验（IPQC）](#article-026)
27. [【质量】出货检验（OQC）](#article-027)
28. [【质量】退货检验（RQC）](#article-028)
29. [【质量】待检任务、检验结果、缺陷记录](#article-029)
30. [【设备】设备类型、设备台账](#article-030)
31. [【设备】点检保养项目、点检保养方案](#article-031)
32. [【设备】点检记录、保养记录、维修单](#article-032)
33. [【工具】工具类型、工装夹具台账](#article-033)
34. [【排班】班组设置、节假日设置](#article-034)
35. [【排班】排班计划、排班日历](#article-035)
36. [移动端 MES](#article-036)


---

<a id="article-001"></a>

## 1. MES 演示

原文：[MES 演示](https://cloud.iocoder.cn/mes-preview/)

<a id="article-001-_1-演示地址"></a>

### 1. 演示地址

<a id="article-001-_1-1-mes-管理后台"></a>

#### 1.1 MES 管理后台

- 演示地址：[http://dashboard-vue3.my-music.iocoder.cn/](http://dashboard-vue3.my-music.iocoder.cn/)
- 菜单："MES 系统"下的「基础数据」「生产管理」「仓库管理」「质量管理」「设备管理」「工具管理」「排班管理」
- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-vue3](https://github.com/my-musiccode/my-music-ui-admin-vue3) 的 `mes` 目录，基于 Vue3 + Element Plus 实现

![管理后台](https://cloud.iocoder.cn/img/common/mes-preview.png)

<a id="article-001-_1-2-mes-后端"></a>

#### 1.2 MES 后端

支持 Spring Boot 单体、Spring Cloud 微服务架构

- 单体仓库： [https://github.com/YunaiV/ruoyi-vue-pro](https://github.com/YunaiV/ruoyi-vue-pro) 的 `my-music-module-mes` 模块
- 微服务仓库： [https://github.com/YunaiV/my-music-cloud](https://github.com/YunaiV/my-music-cloud) 的 `my-music-module-mes` 服务

<a id="article-001-_2-mes-启动"></a>

### 2. MES 启动

参见 [《MES 手册 —— 功能开启》](10-MES%20%E6%89%8B%E5%86%8C.md#article-002) 文档，一般 3 分钟就可以启动完成。

<a id="article-001-_3-mes-交流"></a>

### 3. MES 交流

专属交流社区，欢迎扫码加入。

![交流群](https://cloud.iocoder.cn/img/ad/zsxq_mes.png)

<a id="article-001-_4-功能描述"></a>

### 4. 功能描述

主要分为 7 个核心模块：基础数据、生产管理、仓库管理、质量管理、设备管理、工具管理、排班管理。

![MES 功能列表](https://cloud.iocoder.cn/img/common/mes-feature.png)

<a id="article-001-_5-表结构"></a>

### 5. 表结构

MES 共 **133** 张表，覆盖从基础数据到生产、仓储、质量的完整制造执行链路。各模块表前缀与规模汇总如下：

| 模块 | 表前缀 | 表数量 | 核心职责 |
| --- | --- | --- | --- |
| 基础数据 | `mes_md_` | 17 | 物料、客商、车间等主数据 |
| 生产管理 | `mes_pro_` | 17 | 工序 → 工艺 → 工单 → 排产 → 报工 |
| 仓库管理 | `mes_wm_` | 62 | 三级库位 + 库存事务驱动的全链路出入库 |
| 质量管理 | `mes_qc_` | 16 | IQC / IPQC / OQC / RQC 四类质检闭环 |
| 设备管理 | `mes_dv_` | 12 | 设备台账、点检保养、维修工单 |
| 工具管理 | `mes_tm_` | 2 | 工装夹具台账与库存跟踪 |
| 排班管理 | `mes_cal_` | 7 | 班组 → 排班计划 → 排班日历 |

<a id="article-001-_5-1-基础数据"></a>

#### 5.1 基础数据

为生产、仓储、质量等业务提供主数据支撑，包括物料产品（分类、计量单位）、客户/供应商、车间/工作站、编码规则等。这些基础数据也可根据工厂实际情况，通过接口从 ERP 或其他外部系统同步。

![基础数据表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE%E8%A1%A8.png)

- [《【基础】物料产品、分类、计量单位》](10-MES%20%E6%89%8B%E5%86%8C.md#article-003)
- [《【基础】客户管理、供应商管理》](10-MES%20%E6%89%8B%E5%86%8C.md#article-004)
- [《【基础】车间设置、工作站设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-005)
- [《【基础】编码规则》](10-MES%20%E6%89%8B%E5%86%8C.md#article-006)

<a id="article-001-_5-2-生产管理"></a>

#### 5.2 生产管理

围绕「**工序 → 工艺流程 → 生产工单 → 排产 → 报工**」主线，实现从计划到执行的闭环：

- **工序**：最小可分辨加工步骤，定义物料输入与产出。
- **工艺流程**：将多道工序编排为完整加工路线，关联产品与工序级 BOM。
- **生产工单**：车间执行指令，来源可以是客户订单或库存备货；保存后自动计算物料需求，若产成品依赖多个半成品，可逐层生成子工单直至原材料级别。

![生产管理表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86%E8%A1%A8.png)

- [《【生产】工序设置、工艺流程》](10-MES%20%E6%89%8B%E5%86%8C.md#article-007)
- [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)
- [《【生产】生产排产、工序流转卡》](10-MES%20%E6%89%8B%E5%86%8C.md#article-009)
- [《【生产】生产报工》](10-MES%20%E6%89%8B%E5%86%8C.md#article-010)
- [《【生产】安灯配置、安灯呼叫》](10-MES%20%E6%89%8B%E5%86%8C.md#article-011)

<a id="article-001-_5-3-仓库管理"></a>

#### 5.3 仓库管理

构建 `仓库 → 库区 → 库位` 三级空间结构，通过**库存事务引擎**统一驱动所有出入库单据的库存增减。所有单据均采用「起草 → 执行」两阶段流程，系统内置虚拟线边库管理在制物资。主要业务包括：

- **基础设施**：仓库/库区/库位设置、条码赋码、SN 码管理、批次管理。
- **库存核心**：库存现有量（按物料+仓库+库区+库位+批次五维聚合）、库存事务流水。
- **采购收货**：到货通知 → IQC（可选）→ 采购入库 → 供应商退货。
- **生产物流**：生产领料、生产退料、物料消耗（报工自动扣减）、产品产出、产品入库。
- **销售发货**：发货通知 → 销售出库 → 销售退货。
- **其他业务**：外协发料/入库、杂项出入库、转移调拨、装箱管理、库存盘点。

![仓库管理表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86%E8%A1%A8.png)

- [《【仓库】仓库与库区库位、条码赋码、SN码》](10-MES%20%E6%89%8B%E5%86%8C.md#article-013)
- [《【仓库】批次管理、库存现有量、库存事务》](10-MES%20%E6%89%8B%E5%86%8C.md#article-014)
- [《【仓库】到货通知、采购入库、采购退货》](10-MES%20%E6%89%8B%E5%86%8C.md#article-015)
- [《【仓库】生产领料、生产退料、物料消耗》](10-MES%20%E6%89%8B%E5%86%8C.md#article-016)
- [《【仓库】产品产出、产品入库》](10-MES%20%E6%89%8B%E5%86%8C.md#article-017)
- [《【仓库】发货通知、销售出库、销售退货》](10-MES%20%E6%89%8B%E5%86%8C.md#article-018)
- [《【仓库】外协发料、外协入库》](10-MES%20%E6%89%8B%E5%86%8C.md#article-019)
- [《【仓库】其他入库、其他出库》](10-MES%20%E6%89%8B%E5%86%8C.md#article-020)
- [《【仓库】转移调拨、装箱管理》](10-MES%20%E6%89%8B%E5%86%8C.md#article-021)
- [《【仓库】库存盘点》](10-MES%20%E6%89%8B%E5%86%8C.md#article-022)

<a id="article-001-_5-4-质量管理"></a>

#### 5.4 质量管理

覆盖 **IQC**（来料）、**IPQC**（过程）、**OQC**（出货）、**RQC**（退货）四类质检场景，通过「检测项 → 质检方案 → 质检单」三层结构实现模板自动匹配、检验行自动生成、缺陷自动汇总，质检完成后回写来源单据。

![质量管理表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86%E8%A1%A8.png)

- [《【质量】检测项设置、常见缺陷》](10-MES%20%E6%89%8B%E5%86%8C.md#article-023)
- [《【质量】质检方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-024)
- [《【质量】来料检验（IQC）》](10-MES%20%E6%89%8B%E5%86%8C.md#article-025)
- [《【质量】过程检验（IPQC）》](10-MES%20%E6%89%8B%E5%86%8C.md#article-026)
- [《【质量】出货检验（OQC）》](10-MES%20%E6%89%8B%E5%86%8C.md#article-027)
- [《【质量】退货检验（RQC）》](10-MES%20%E6%89%8B%E5%86%8C.md#article-028)
- [《【质量】待检任务、检验结果、缺陷记录》](10-MES%20%E6%89%8B%E5%86%8C.md#article-029)

<a id="article-001-_5-5-设备管理"></a>

#### 5.5 设备管理

覆盖设备全生命周期：**设备台账**（分类 + 基础信息）→ **点检保养**（项目 → 方案 → 执行记录）→ **维修工单**（报修 → 维修 → 验收）。

![设备管理表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86%E8%A1%A8.png)

- [《【设备】设备类型、设备台账》](10-MES%20%E6%89%8B%E5%86%8C.md#article-030)
- [《【设备】点检保养项目、点检保养方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-031)
- [《【设备】点检记录、保养记录、维修单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-032)

<a id="article-001-_5-6-工具管理"></a>

#### 5.6 工具管理

管理生产过程中的工装夹具（模具、治具、刀具等），跟踪库存数量、可用数量与保养周期。

![工具管理表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E5%B7%A5%E5%85%B7%E7%AE%A1%E7%90%86%E8%A1%A8.png)

- [《【工具】工具类型、工装夹具台账》](10-MES%20%E6%89%8B%E5%86%8C.md#article-033)

<a id="article-001-_5-7-排班管理"></a>

#### 5.7 排班管理

通过「班组 → 排班计划 → 排班日历」三层结构，支持单白班、两班倒、三班倒等轮班模式，计划确认后自动生成逐日排班日历。

![排班管理表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86%E8%A1%A8.png)

- [《【排班】班组设置、节假日设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-034)
- [《【排班】排班计划、排班日历》](10-MES%20%E6%89%8B%E5%86%8C.md#article-035)

[下一篇：功能开启](#article-002) · [返回目录](#目录)

---

<a id="article-002"></a>

## 2. 功能开启

原文：[功能开启](https://cloud.iocoder.cn/mes/build/)

进度说明：

- 管理后台，请使用 [https://gitee.com/my-musiccode/my-music-ui-admin-vue3](https://gitee.com/my-musiccode/my-music-ui-admin-vue3) 仓库的 `master` 分支
- 后端项目，请使用 [https://gitee.com/zhijiantianya/my-music-cloud](https://gitee.com/zhijiantianya/my-music-cloud) 仓库的 `master`（JDK8）、`master-jdk17`（JDK17/21）或 `master-jdk25`（JDK25）分支

MES 系统，后端由 `my-music-module-mes` 模块实现，前端由 `my-music-ui-admin-vue3` 的 `mes` 目录实现。

只需要启动 `my-music-module-mes` 服务，就可以使用 MES 的功能。步骤如下：

- 第一步，导入 MES 系统的 SQL 数据库脚本
- 第二步，启动服务，确认功能是否生效

<a id="article-002-_1-1-第一步-导入-sql"></a>

### 1.1 第一步，导入 SQL

点击 [`mes.sql.zip`](https://t.zsxq.com/PT3cs) 下载附件，解压出 SQL 文件，然后导入到数据库中。如下图所示：

友情提示：↑↑↑ mes.sql 是可以点击下载的！ ↑↑↑

重要说明：该 SQL 仅芋道星球成员可使用和商用，否则视为侵权（索赔 100 万，永久追溯）【下载即视为同意】。

![导入数据库](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E5%BC%80%E5%90%AF/%E7%AC%AC%E4%BA%8C%E6%AD%A5-01.png)

以 `mes_` 作为前缀的表，就是 MES 模块的表，一共 **133** 张，按业务模块分为：

| 表前缀 | 模块 | 表数量 |
| --- | --- | --- |
| `mes_md_` | 基础数据 | 17 |
| `mes_pro_` | 生产管理 | 17 |
| `mes_wm_` | 仓库管理 | 62 |
| `mes_qc_` | 质量管理 | 16 |
| `mes_dv_` | 设备管理 | 12 |
| `mes_tm_` | 工具管理 | 2 |
| `mes_cal_` | 排班管理 | 7 |

<a id="article-002-_1-2-第二步-启动服务"></a>

### 1.2 第二步，启动服务

① 运行该服务的 `MesServerApplication` 启动类，看到 `"Started MesServerApplication in 5.963 seconds (JVM running for 6.253)"` 说明开启成功。

② 然后，访问前端的 MES 菜单，确认功能是否生效。如下图所示：

![确认功能是否生效](https://cloud.iocoder.cn/img/common/mes-preview.png)

至此，我们就成功开启了 MES 的功能 🙂

<a id="article-002-_2-全局说明"></a>

### 2. 全局说明

① MES 各业务表中的 `code` 编码字段（如物料编码、工单编码等），均由编码规则模块自动生成，详见 [《【基础】编码规则》](10-MES%20%E6%89%8B%E5%86%8C.md#article-006) 文档。

② MES 中存在大量一对多（主子表）关系的业务单据（如生产工单与 BOM 子表、采购入库与入库明细等）。通常的操作方式是：先新增主表记录，保存后在编辑弹窗中切换到对应的 Tab 页，再新增子表明细行。

③ MES 仓库管理模块的出入库单据统一采用**两阶段处理流程**：第一阶段为「单据起草」，负责创建业务单据并可配合审批流程；第二阶段为「执行入库/出库」，审批通过后执行库存操作，此时系统才会通过库存事务引擎生成事务流水并更新库存台账。系统还内置了一个**虚拟线边库**（编码 `WIP_VIRTUAL_WAREHOUSE`），用于统计在制物资的库存情况，详见 [《【仓库】仓库与库区库位、条码赋码、SN码》](10-MES%20%E6%89%8B%E5%86%8C.md#article-013)。

[上一篇：MES 演示](#article-001) · [下一篇：【基础】物料产品、分类、计量单位](#article-003) · [返回目录](#目录)

---

<a id="article-003"></a>

## 3. 【基础】物料产品、分类、计量单位

原文：[【基础】物料产品、分类、计量单位](https://cloud.iocoder.cn/mes/md/product/)

物料产品模块，由 `my-music-module-mes` 后端模块的 `md` 包实现，主要有物料产品管理、物料产品分类、计量单位等功能。

- **物料产品**：MES 系统最核心的基础数据，几乎所有业务模块（生产、仓库、质检）都依赖于此。
- **物料产品分类**：以树形结构组织物料和产品的分类体系，区分「物料」与「产品」两种类型，为物料产品提供归类管理。
- **计量单位**：定义物料产品的度量基准，支持主单位与辅助单位的换算关系配置。

![物料产品模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-003-_1-物料产品分类"></a>

### 1. 物料产品分类

物料产品分类，由 MesMdItemTypeController 提供接口。

<a id="article-003-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_item_type` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '分类编号',
  `code` varchar(64) NOT NULL COMMENT '分类编码',
  `name` varchar(255) NOT NULL COMMENT '分类名称',
  `sort` int NOT NULL DEFAULT '0' COMMENT '显示排序',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',

  `parent_id` bigint NOT NULL DEFAULT '0' COMMENT '父分类编号',

  `item_or_product` varchar(20) NOT NULL COMMENT '物料/产品标识',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 物料产品分类表';
```

① `parent_id` 为父分类编号，顶级分类为 0，支持无限层级树形结构。

② `item_or_product` 为物料/产品标识，对应 MesMdItemTypeEnum 枚举，区分该分类下挂的是物料（ITEM）还是产品（PRODUCT）。

系统建议将从供应商采购且本厂不生产的物资指定为「物料」，将任何可以生产的物资指定为「产品」（实际生产中，同一个对象既可能是物料也可能是半成品/产品）。

③ `status` 为分类状态，对应 CommonStatusEnum 枚举。

<a id="article-003-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 基础数据 -> 物料产品分类] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/md/item/type` 目录。

系统采用树形结构组织整个工厂中使用到的物料和产品分类信息，用户可根据工厂实际情况自行指定父子级关系。

<a id="article-003-列表"></a>

##### 列表

页面以树形表格展示所有物料产品分类，支持按分类名称和状态搜索，可展开/折叠整棵分类树。每行操作栏提供「新增子分类」「编辑」「删除」按钮（顶级分类不可删除）。

![管理后台 - 物料产品分类列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81%E5%88%86%E7%B1%BB%E5%88%97%E8%A1%A8.png)

<a id="article-003-新增"></a>

##### 新增

点击【新增】按钮，弹出分类新增表单。需要选择上级分类、填写分类编码（支持自动生成）和名称，并指定当前分类是「物料」还是「产品」。在父级分类行点击「新增子分类」按钮时，上级分类会自动填充为当前行。

![管理后台 - 物料产品分类新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81%E5%88%86%E7%B1%BB%E6%96%B0%E5%A2%9E.png)

<a id="article-003-_2-计量单位"></a>

### 2. 计量单位

计量单位，由 MesMdUnitMeasureController 提供接口。

<a id="article-003-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_unit_measure` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '单位编号',
  `code` varchar(64) NOT NULL COMMENT '单位编码',
  `name` varchar(255) NOT NULL COMMENT '单位名称',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',

  `primary_flag` bit(1) NOT NULL DEFAULT b'1' COMMENT '是否主单位',

  `primary_id` bigint DEFAULT NULL COMMENT '主单位编号',

  `change_rate` decimal(12,4) DEFAULT NULL COMMENT '与主单位换算比例',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 计量单位表';
```

① `primary_flag` 标识是否为主单位。计量单位分为主单位和非主单位两种，主单位可被其它辅助单位引用作为换算基准。

② `primary_id` 为主单位编号，当 `primary_flag = false`（非主单位）时，需要选择对应的主单位（关联 `mes_md_unit_measure` 表的 `id` 字段），并指定与主单位的换算关系。

`change_rate` 为与主单位的换算比例，精度 4 位小数。例如主单位为「千克」，辅助单位「克」的换算比例为 0.0010。

③ `status` 为单位状态，对应 CommonStatusEnum 枚举。

<a id="article-003-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 基础数据 -> 计量单位] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/md/unitmeasure` 目录。

<a id="article-003-列表-2"></a>

##### 列表

页面展示所有计量单位，支持按单位编码、名称和状态搜索，并提供导出功能。列表清晰展示每个单位的编码、名称、是否主单位、与主单位换算比例等信息。

![管理后台 - 计量单位列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E8%AE%A1%E9%87%8F%E5%8D%95%E4%BD%8D%E5%88%97%E8%A1%A8.png)

<a id="article-003-新增-2"></a>

##### 新增

点击【新增】按钮，弹出单位新增表单。主要填写单位编码和名称。如果选择「非主单位」，则需要选择对应的主单位，并指定与主单位的换算关系。

![管理后台 - 计量单位新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E8%AE%A1%E9%87%8F%E5%8D%95%E4%BD%8D%E6%96%B0%E5%A2%9E.png)

<a id="article-003-_3-物料产品"></a>

### 3. 物料产品

物料产品，由 MesMdItemController 提供接口。

<a id="article-003-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '物料编号',
  `code` varchar(64) NOT NULL COMMENT '物料编码',
  `name` varchar(255) NOT NULL COMMENT '物料名称',
  `specification` varchar(500) DEFAULT NULL COMMENT '规格型号',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',

  `unit_measure_id` bigint NOT NULL DEFAULT '0' COMMENT '计量单位编号',

  `item_type_id` bigint NOT NULL DEFAULT '0' COMMENT '物料分类编号',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

  `safe_stock_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否启用安全库存',
  `min_stock` decimal(12,4) NOT NULL DEFAULT '0.0000' COMMENT '最低库存量',
  `max_stock` decimal(12,4) NOT NULL DEFAULT '0.0000' COMMENT '最高库存量',

  `high_value` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否高值物料',

  `batch_flag` bit(1) NOT NULL DEFAULT b'1' COMMENT '是否启用批次管理',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 物料产品表';
```

① `item_type_id` 为物料分类编号，关联 `mes_md_item_type` 表的 `id` 字段。通过分类的 `item_or_product` 字段区分当前记录是物料还是产品。

② `unit_measure_id` 为计量单位编号，关联 `mes_md_unit_measure` 表的 `id` 字段。

③ `safe_stock_flag` 为安全库存开关。启用后 `min_stock`（最低库存量）、`max_stock`（最高库存量）生效，用于库存预警；关闭时自动清零。

④ `batch_flag` 为批次管理开关。启用批次管理后，物料在启用（`status` 切换为开启）前需完成批次属性配置（见下方 ★ 批次属性配置）；批次属性保存时，系统会校验至少勾选一个属性。

⑤ `high_value` 为高值物料标记，仅作为信息标识，无特别的业务逻辑。

⑥ `status` 为物料状态，对应 CommonStatusEnum 枚举。注意：启用产品类（PRODUCT）物料时，会校验是否已配置 BOM。

---

该表包含四个子表，在管理后台的修改弹窗中以 Tab 页形式维护：

- `mes_md_product_bom`（产品 BOM）：产品级物料清单，定义生产该产品需要消耗的物料/半成品。
- `mes_md_item_batch_config`（批次属性配置）：配置该物料在批次管理中需要记录哪些属性。
- `mes_md_product_sip`（SIP 检验规程）：挂载该物料的 SIP 检验标准文件。
- `mes_md_product_sop`（SOP 操作规程）：配置该产品在某道工序中的标准操作规程。
- 替代品（预留 Tab，暂未开放）：用于维护物料的替代关系，当前仅 UI 预留，功能尚未实现。

<a id="article-003-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [MES 系统 -> 基础数据 -> 物料产品管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/md/item` 目录。

<a id="article-003-列表-3"></a>

##### 列表

页面左侧为分类树，点击分类可过滤右侧物料列表。

![管理后台 - 物料产品列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81%E5%88%97%E8%A1%A8.png)

<a id="article-003-新增-3"></a>

##### 新增

点击【新增】按钮，弹出物料新增表单。

![管理后台 - 物料产品新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81%E6%96%B0%E5%A2%9E.png)

<a id="article-003-修改"></a>

##### 修改

点击【编辑】按钮，弹出物料修改表单，底部包含以下 Tab 页：

![管理后台 - 物料产品修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81%E4%BF%AE%E6%94%B9.png)

★ **产品 BOM**（物料详情 Tab）：产品类物料的 BOM（Bill of Materials）组成清单，由 `mes_md_product_bom` 表存储。启用产品类物料前需先配置 BOM。点击「新增」按钮，可在弹出的物料产品清单中选择当前产品生产时需要消耗的物料/半成品。例如：产成品「螺丝刀」的 BOM 应配置为「螺丝刀刀头」和「螺丝刀刀柄」；「螺丝刀刀头」的 BOM 应配置为「螺纹钢」；「螺丝刀刀柄」的 BOM 应配置为「PVC 颗粒」。按照此逻辑可一直追溯到原材料级别。由 MesMdProductBomController 提供接口。

mes_md_product_bom 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_product_bom` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT 'BOM 编号',
  `item_id` bigint NOT NULL COMMENT '物料产品 ID（父产品）',
  `bom_item_id` bigint NOT NULL COMMENT 'BOM 物料 ID（子物料）',
  `quantity` decimal(12,4) NOT NULL DEFAULT '0.0000' COMMENT '物料使用比例',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '是否启用',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 产品BOM表（物料清单）';
```

① `item_id` 为父产品编号，关联 `mes_md_item` 表的 `id` 字段，表示这个 BOM 属于哪个产品。

② `bom_item_id` 为子物料编号，同样关联 `mes_md_item` 表的 `id` 字段，表示生产该产品所需的原材料。

③ `quantity` 为物料使用比例，即生产一个父产品需要多少数量的子物料。

![管理后台 - 批次属性配置](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81%E6%89%B9%E6%AC%A1%E5%B1%9E%E6%80%A7.png)

★ **批次属性配置**（物料详情 Tab）：由 `mes_md_item_batch_config` 表存储，配置该物料在批次管理中需要记录哪些属性（生产日期、有效期、供应商、客户等）。由 MesMdItemBatchConfigController 提供接口。

mes_md_item_batch_config 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_item_batch_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `item_id` bigint NOT NULL COMMENT '物料编号',

  `produce_date_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-生产日期',
  `expire_date_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-有效期',
  `receipt_date_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-入库日期',
  `vendor_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-供应商',
  `client_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-客户',
  `sales_order_code_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-销售订单编号',
  `purchase_order_code_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-采购订单编号',
  `work_order_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-生产工单',
  `task_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-生产任务',
  `workstation_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-工作站',
  `tool_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-工具',
  `mold_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-模具',
  `lot_number_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-生产批号',
  `quality_status_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '批次属性-质量状态',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_item_id` (`item_id`)
) ENGINE=InnoDB COMMENT='MES 物料批次属性配置表';
```

① `item_id` 关联 `mes_md_item` 表的 `id` 字段，一对一关系。每个 `*_flag` 字段控制该物料在仓库批次流转时是否需要记录对应属性。

② 各 `*_flag` 字段为布尔开关，按需勾选。勾选后，该属性将纳入批次管理的记录范围。例如勾选 `vendor_flag`，表示该物料的批次需要记录供应商信息；勾选 `expire_date_flag`，表示需要记录有效期。具体的下游消费逻辑（如生产工单中 `clientFlag=true` 时客户必填）由各业务模块自行实现。

![管理后台 - SIP 检验规程](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81SIP.png)

★ **SIP 检验规程**（物料详情 Tab）：由 `mes_md_product_sip` 表存储，挂载该物料的 SIP 检验标准文件。由 MesMdProductSipController 提供接口。

mes_md_product_sip 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_product_sip` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT 'SIP 编号',
  `title` varchar(255) DEFAULT NULL COMMENT '标题',
  `description` varchar(500) DEFAULT NULL COMMENT '详细描述',
  `url` varchar(255) DEFAULT NULL COMMENT '图片地址',
  `sort` int DEFAULT NULL COMMENT '排列顺序',

  `item_id` bigint NOT NULL COMMENT '物料产品 ID',
  `process_id` bigint DEFAULT NULL COMMENT '工序 ID',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',

  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 产品标准检验程序表（SIP）';
```

① `item_id` 关联 `mes_md_item` 表的 `id` 字段，表示该 SIP 属于哪个物料产品。

② `process_id` 关联工序表，指定该检验规程对应的生产工序。

③ `url` 为检验规程的图片地址，支持上传检验标准截图等图片资料。

![管理后台 - SOP 操作规程](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81/%E7%89%A9%E6%96%99%E4%BA%A7%E5%93%81SOP.png)

★ **SOP 操作规程**（物料详情 Tab）：由 `mes_md_product_sop` 表存储，用于维护当前产品在指定工序上的 SOP（Standard Operating Procedure，标准操作规程）资料。用户可将 SOP 信息扫描为图片上传，绑定到对应工序。由 MesMdProductSopController 提供接口。

mes_md_product_sop 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_product_sop` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT 'SOP 编号',
  `title` varchar(255) DEFAULT NULL COMMENT '标题',
  `description` varchar(500) DEFAULT NULL COMMENT '详细描述',
  `url` varchar(255) DEFAULT NULL COMMENT '图片地址',
  `sort` int DEFAULT NULL COMMENT '排列顺序',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',

  `item_id` bigint NOT NULL COMMENT '物料产品 ID',

  `process_id` bigint DEFAULT NULL COMMENT '工序 ID',

  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 产品标准作业程序表（SOP）';
```

① `item_id` 关联 `mes_md_item` 表的 `id` 字段，表示该 SOP 属于哪个物料产品。

② `process_id` 关联工序表，指定该操作规程对应的生产工序，详见 [《【生产】工序设置、工艺流程》](10-MES%20%E6%89%8B%E5%86%8C.md#article-007)。

[上一篇：功能开启](#article-002) · [下一篇：【基础】客户管理、供应商管理](#article-004) · [返回目录](#目录)

---

<a id="article-004"></a>

## 4. 【基础】客户管理、供应商管理

原文：[【基础】客户管理、供应商管理](https://cloud.iocoder.cn/mes/md/client-vendor/)

客户与供应商模块，由 `my-music-module-mes` 后端模块的 `md` 包实现，主要有客户管理、供应商管理等功能。

- **客户**：销售出库、发货通知、出货检验等业务的必要关联数据。
- **供应商**：采购入库、到货通知、来料检验等业务的必要关联数据。

本文涉及表如下图所示：

![客户与供应商模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%AE%A2%E6%88%B7%E4%BE%9B%E5%BA%94%E5%95%86/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-004-_1-客户管理"></a>

### 1. 客户管理

客户管理，由 MesMdClientController 提供接口。

<a id="article-004-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_client` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '客户编号',
  `code` varchar(64) NOT NULL COMMENT '客户编码',
  `name` varchar(255) NOT NULL COMMENT '客户名称',
  `nickname` varchar(255) DEFAULT NULL COMMENT '客户简称',
  `english_name` varchar(255) DEFAULT NULL COMMENT '客户英文名称',
  `description` varchar(500) DEFAULT NULL COMMENT '客户简介',
  `logo` varchar(255) DEFAULT NULL COMMENT '客户LOGO地址',
  `address` varchar(500) DEFAULT NULL COMMENT '客户地址',
  `website` varchar(255) DEFAULT NULL COMMENT '客户官网地址',
  `email` varchar(255) DEFAULT NULL COMMENT '客户邮箱地址',
  `telephone` varchar(64) DEFAULT NULL COMMENT '客户电话',
  `credit_code` varchar(64) DEFAULT NULL COMMENT '统一社会信用代码',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',

  `type` tinyint NOT NULL COMMENT '客户类型',

  `contact1_name` varchar(64) DEFAULT NULL COMMENT '联系人1',
  `contact1_telephone` varchar(64) DEFAULT NULL COMMENT '联系人1-电话',
  `contact1_email` varchar(255) DEFAULT NULL COMMENT '联系人1-邮箱',
  `contact2_name` varchar(64) DEFAULT NULL COMMENT '联系人2',
  `contact2_telephone` varchar(64) DEFAULT NULL COMMENT '联系人2-电话',
  `contact2_email` varchar(255) DEFAULT NULL COMMENT '联系人2-邮箱',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 客户表';
```

① `type` 为客户类型，对应数据字典 `mes_client_type`。

② `contact1_*` / `contact2_*` 最多支持两个联系人，分别记录姓名、电话、邮箱。

③ `status` 为客户状态，对应 CommonStatusEnum 枚举。

<a id="article-004-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 基础数据 -> 客户管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/md/client` 目录。

<a id="article-004-列表"></a>

##### 列表

支持按客户编码、名称、简称、英文名称、客户类型、状态等条件搜索。

![管理后台 - 客户列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%AE%A2%E6%88%B7%E4%BE%9B%E5%BA%94%E5%95%86/%E5%AE%A2%E6%88%B7%E5%88%97%E8%A1%A8.png)

<a id="article-004-新增"></a>

##### 新增

点击【新增】按钮，弹出客户新增表单。

![管理后台 - 客户新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%AE%A2%E6%88%B7%E4%BE%9B%E5%BA%94%E5%95%86/%E5%AE%A2%E6%88%B7%E6%96%B0%E5%A2%9E.png)

<a id="article-004-修改"></a>

##### 修改

点击【编辑】按钮，弹出客户修改表单，底部包含以下 Tab 页：

![管理后台 - 客户修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%AE%A2%E6%88%B7%E4%BE%9B%E5%BA%94%E5%95%86/%E5%AE%A2%E6%88%B7%E4%BF%AE%E6%94%B9.png)

★ **产品清单**（客户详情 Tab）：展示该客户关联的销售出库明细行，按 `clientId` 过滤关联记录，方便查看该客户购买过哪些产品，包含物料编码、物料名称、规格型号、单位、出库数量、批次号等信息。调用 `WmProductSalesLineApi.getProductSalesLinePage` 接口查询数据（来自 `mes_wm_product_sales_line` 表，后端由 MesWmProductSalesLineController 提供），详见 [《【仓库】发货通知、销售出库、销售退货》](10-MES%20%E6%89%8B%E5%86%8C.md#article-018)。

![管理后台 - 客户销售记录](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%AE%A2%E6%88%B7%E4%BE%9B%E5%BA%94%E5%95%86/%E5%AE%A2%E6%88%B7%E9%94%80%E5%94%AE%E8%AE%B0%E5%BD%95.png)

★ **销售记录**（客户详情 Tab）：展示该客户关联的销售出库单主单列表，按 `clientId` 过滤关联记录，包含出库单编号、出库单名称、销售订单编号、出库日期、单据状态等信息。调用 `WmProductSalesApi.getProductSalesPage` 接口查询数据（来自 `mes_wm_product_sales` 表，后端由 MesWmProductSalesController 提供），详见 [《【仓库】发货通知、销售出库、销售退货》](10-MES%20%E6%89%8B%E5%86%8C.md#article-018)。

<a id="article-004-_2-供应商管理"></a>

### 2. 供应商管理

供应商管理，由 MesMdVendorController 提供接口。

<a id="article-004-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_vendor` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '供应商编号',
  `code` varchar(64) NOT NULL COMMENT '供应商编码',
  `name` varchar(255) NOT NULL COMMENT '供应商名称',
  `nickname` varchar(255) DEFAULT NULL COMMENT '供应商简称',
  `english_name` varchar(255) DEFAULT NULL COMMENT '供应商英文名称',
  `description` varchar(500) DEFAULT NULL COMMENT '供应商简介',
  `logo` varchar(255) DEFAULT NULL COMMENT '供应商LOGO地址',
  `address` varchar(500) DEFAULT NULL COMMENT '供应商地址',
  `website` varchar(255) DEFAULT NULL COMMENT '供应商官网地址',
  `email` varchar(255) DEFAULT NULL COMMENT '供应商邮箱地址',
  `telephone` varchar(64) DEFAULT NULL COMMENT '供应商电话',
  `credit_code` varchar(64) DEFAULT NULL COMMENT '统一社会信用代码',
  `score` int DEFAULT NULL COMMENT '供应商评分',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',

  `level` varchar(64) DEFAULT NULL COMMENT '供应商等级',

  `contact1_name` varchar(64) DEFAULT NULL COMMENT '联系人1',
  `contact1_telephone` varchar(64) DEFAULT NULL COMMENT '联系人1-电话',
  `contact1_email` varchar(255) DEFAULT NULL COMMENT '联系人1-邮箱',
  `contact2_name` varchar(64) DEFAULT NULL COMMENT '联系人2',
  `contact2_telephone` varchar(64) DEFAULT NULL COMMENT '联系人2-电话',
  `contact2_email` varchar(255) DEFAULT NULL COMMENT '联系人2-邮箱',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 供应商表';
```

① `level` 为供应商等级，对应数据字典 `mes_vendor_level`（如 A、B、C），可用于供应商分级管理。

② `contact1_*` / `contact2_*` 最多支持两个联系人，分别记录姓名、电话、邮箱。

③ `status` 为供应商状态，对应 CommonStatusEnum 枚举。

<a id="article-004-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 基础数据 -> 供应商管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/md/vendor` 目录。

<a id="article-004-列表-2"></a>

##### 列表

支持按供应商编码、名称、简称、英文名称、状态等条件搜索。

![管理后台 - 供应商列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%AE%A2%E6%88%B7%E4%BE%9B%E5%BA%94%E5%95%86/%E4%BE%9B%E5%BA%94%E5%95%86%E5%88%97%E8%A1%A8.png)

<a id="article-004-新增-2"></a>

##### 新增

点击【新增】按钮，弹出供应商新增表单。

![管理后台 - 供应商新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%AE%A2%E6%88%B7%E4%BE%9B%E5%BA%94%E5%95%86/%E4%BE%9B%E5%BA%94%E5%95%86%E6%96%B0%E5%A2%9E.png)

<a id="article-004-修改-2"></a>

##### 修改

点击【编辑】按钮，弹出供应商修改表单，底部包含以下 Tab 页：

![管理后台 - 供应商修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%AE%A2%E6%88%B7%E4%BE%9B%E5%BA%94%E5%95%86/%E4%BE%9B%E5%BA%94%E5%95%86%E4%BF%AE%E6%94%B9.png)

★ **物料清单**（供应商详情 Tab）：展示该供应商关联的采购入库明细行，按 `vendorId` 过滤关联记录，方便查看该供应商供应过哪些物料，包含物料编码、物料名称、规格型号、单位、入库数量、批次号等信息。调用 `WmItemReceiptLineApi.getItemReceiptLinePage` 接口查询数据（来自 `mes_wm_item_receipt_line` 表，后端由 MesWmItemReceiptLineController 提供），详见 [《【仓库】到货通知、采购入库、采购退货》](10-MES%20%E6%89%8B%E5%86%8C.md#article-015)。

![管理后台 - 供应商采购记录](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%AE%A2%E6%88%B7%E4%BE%9B%E5%BA%94%E5%95%86/%E4%BE%9B%E5%BA%94%E5%95%86%E9%87%87%E8%B4%AD%E8%AE%B0%E5%BD%95.png)

★ **采购记录**（供应商详情 Tab）：复用采购入库单行分页接口，按 `vendorId` 过滤后展示入库单编号、采购订单号、物料编码、物料名称、规格型号、单位、入库数量等关联视图。同样调用 `WmItemReceiptLineApi.getItemReceiptLinePage` 接口查询数据（来自 `mes_wm_item_receipt_line` 表，后端由 MesWmItemReceiptLineController 提供），详见 [《【仓库】到货通知、采购入库、采购退货》](10-MES%20%E6%89%8B%E5%86%8C.md#article-015)。

[上一篇：【基础】物料产品、分类、计量单位](#article-003) · [下一篇：【基础】车间设置、工作站设置](#article-005) · [返回目录](#目录)

---

<a id="article-005"></a>

## 5. 【基础】车间设置、工作站设置

原文：[【基础】车间设置、工作站设置](https://cloud.iocoder.cn/mes/md/workshop/)

车间与工作站模块，由 `my-music-module-mes` 后端模块的 `md.workstation` 包实现，主要有车间设置、工作站设置等功能。

- **车间**：工厂的物理生产区域划分单元。一个工厂通常包含多个车间（如注塑车间、组装车间、五金车间），每个车间有独立的负责人和面积属性。车间是工作站的上级组织单位，也是设备台账、生产排产等模块的关联维度。
- **工作站**：工作站是工厂中某道工序的基本生产单元，也是生产排产时生产任务的最小负责单元。每个工作站归属于某个车间，绑定一道工序，可包含 0~N 台机器设备、0~N 个岗位工人以及配套的工装夹具等完成该工序所需的全部资源；同时可关联仓库（仓库→库区→库位）用于物料暂存。工作站状态当前由 `status` 字段控制；设备、工装夹具、人力资源子表用于记录资源配置关系。

本文涉及表如下图所示：

![车间与工作站模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%BD%A6%E9%97%B4%E5%B7%A5%E4%BD%9C%E7%AB%99/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-005-_1-车间设置"></a>

### 1. 车间设置

车间设置，由 MesMdWorkshopController 提供接口。

<a id="article-005-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_workshop` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '车间编号',
  `code` varchar(64) NOT NULL COMMENT '车间编码',
  `name` varchar(100) NOT NULL COMMENT '车间名称',
  `area` decimal(12,2) DEFAULT NULL COMMENT '面积',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',

  `charge_user_id` bigint DEFAULT NULL COMMENT '负责人用户 ID',

  `status` tinyint NOT NULL DEFAULT 0 COMMENT '状态',

  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_code` (`code`)
) ENGINE=InnoDB COMMENT='MES 车间';
```

都是一些信息字段，仅仅用于展示，没有什么特殊逻辑。

<a id="article-005-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 基础数据 -> 车间管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/md/workstation/workshop` 目录。

<a id="article-005-列表"></a>

##### 列表

支持按车间编码、名称、状态等条件搜索。点击车间编码可查看详情。

![管理后台 - 车间列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%BD%A6%E9%97%B4%E5%B7%A5%E4%BD%9C%E7%AB%99/%E8%BD%A6%E9%97%B4%E5%88%97%E8%A1%A8.png)

<a id="article-005-新增-修改"></a>

##### 新增 / 修改

点击【新增】按钮新建车间，点击【编辑】按钮修改已有车间。表单字段相同，主要填写车间编码、名称、面积和负责人。

![管理后台 - 车间新增/修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%BD%A6%E9%97%B4%E5%B7%A5%E4%BD%9C%E7%AB%99/%E8%BD%A6%E9%97%B4%E4%BF%AE%E6%94%B9.png)

<a id="article-005-_2-工作站设置"></a>

### 2. 工作站设置

工作站设置，由 MesMdWorkstationController 提供接口。

<a id="article-005-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_workstation` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '工作站编号',
  `code` varchar(64) NOT NULL COMMENT '工作站编码',
  `name` varchar(100) NOT NULL COMMENT '工作站名称',
  `address` varchar(255) DEFAULT NULL COMMENT '工作站地点',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',

  `workshop_id` bigint NOT NULL COMMENT '所在车间 ID',

  `process_id` bigint DEFAULT NULL COMMENT '工序 ID',

  `warehouse_id` bigint DEFAULT NULL COMMENT '仓库 ID',
  `location_id` bigint DEFAULT NULL COMMENT '库区 ID',
  `area_id` bigint DEFAULT NULL COMMENT '库位 ID',

  `status` tinyint NOT NULL DEFAULT 0 COMMENT '状态',

  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_code` (`code`)
) ENGINE=InnoDB COMMENT='MES 工作站';
```

① `workshop_id` 为所在车间编号，关联 `mes_md_workshop` 表的 `id` 字段，必填。每个工作站必须归属于某个车间。

② `process_id` 为工序编号，关联 `mes_pro_process` 表的 `id` 字段，**保存时必填**，且校验工序必须为启用状态。指定该工作站负责执行的生产工序，详见 [《【生产】工序设置、工艺流程》](10-MES%20%E6%89%8B%E5%86%8C.md#article-007)。

③ `warehouse_id` / `location_id` / `area_id` 为工作站关联的线边库三级定位（仓库→库区→库位），分别关联 `mes_wm_warehouse`、`mes_wm_warehouse_location`、`mes_wm_warehouse_area` 表的 `id` 字段。**三者全空时，系统自动回填虚拟线边库层级**；手工填写时，必须满足仓库→库区→库位的归属关系（即库区属于所选仓库、库位属于所选库区），否则保存时会校验报错。仓库、库区、库位的详细说明详见 [《【仓库】仓库与库区库位、条码赋码、SN码》](10-MES%20%E6%89%8B%E5%86%8C.md#article-013)。

④ `status` 为工作站状态，对应 CommonStatusEnum 枚举。

---

该表包含三个子表，在管理后台的编辑/详情弹窗中以 Tab 页形式维护（新增模式下不显示资源 Tab）：

- `mes_md_workstation_machine`（设备资源）：管理该工作站配备的生产设备。
- `mes_md_workstation_tool`（工装夹具）：管理该工作站使用的工装夹具。
- `mes_md_workstation_worker`（人力资源）：管理该工作站所需的人员岗位配置。

> 删除工作站时，会级联删除其下所有设备资源、工装夹具和人力资源记录。

<a id="article-005-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 基础数据 -> 工作站管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/md/workstation` 目录。

<a id="article-005-列表-2"></a>

##### 列表

支持按工作站编码、名称、所在车间、所属工序、状态等条件搜索。点击工作站编码可查看详情。

![管理后台 - 工作站列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%BD%A6%E9%97%B4%E5%B7%A5%E4%BD%9C%E7%AB%99/%E5%B7%A5%E4%BD%9C%E7%AB%99%E5%88%97%E8%A1%A8.png)

<a id="article-005-新增"></a>

##### 新增

点击【新增】按钮，弹出工作站新增表单。编码右侧提供「生成」按钮，可通过编码规则自动生成工作站编码。

![管理后台 - 工作站新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%BD%A6%E9%97%B4%E5%B7%A5%E4%BD%9C%E7%AB%99/%E5%B7%A5%E4%BD%9C%E7%AB%99%E6%96%B0%E5%A2%9E.png)

<a id="article-005-编辑"></a>

##### 编辑

点击【编辑】按钮，弹出工作站修改表单。表单底部包含「设备资源」「工装夹具」「人力资源」三个 Tab 页，用于维护子资源（新增模式下不显示资源 Tab，需保存后从列表进入编辑模式维护）。点击工作站编码链接可以只读模式查看详情。

![管理后台 - 工作站编辑](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%BD%A6%E9%97%B4%E5%B7%A5%E4%BD%9C%E7%AB%99/%E5%B7%A5%E4%BD%9C%E7%AB%99%E7%BC%96%E8%BE%91.png)

★ **设备资源**（工作站编辑 Tab）：由 `mes_md_workstation_machine` 表存储，管理该工作站配备的生产设备。由 MesMdWorkstationMachineController 提供接口。**约束：每台设备台账记录只能分配到一个工作站**，重复分配时系统会提示已归属的工作站名称。

mes_md_workstation_machine 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_workstation_machine` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `workstation_id` bigint NOT NULL COMMENT '工作站 ID',
  `machinery_id` bigint NOT NULL COMMENT '设备 ID',
  `quantity` int NOT NULL DEFAULT 1 COMMENT '数量',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 工作站-设备资源';
```

① `workstation_id` 关联 `mes_md_workstation` 表的 `id` 字段，表示该设备资源属于哪个工作站。

② `machinery_id` 关联 `mes_dv_machinery` 表的 `id` 字段，表示具体的设备台账记录，详见 [《【设备】设备类型、设备台账》](10-MES%20%E6%89%8B%E5%86%8C.md#article-030)。

③ `quantity` 为该设备在当前工作站的配备数量。

![管理后台 - 工装夹具](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%BD%A6%E9%97%B4%E5%B7%A5%E4%BD%9C%E7%AB%99/%E5%B7%A5%E4%BD%9C%E7%AB%99%E5%B7%A5%E8%A3%85%E5%A4%B9%E5%85%B7.png)

★ **工装夹具**（工作站编辑 Tab）：由 `mes_md_workstation_tool` 表存储，管理该工作站使用的工装夹具。由 MesMdWorkstationToolController 提供接口，支持新增、修改和删除。**约束：同一工作站下工具类型不能重复**。

mes_md_workstation_tool 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_workstation_tool` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `workstation_id` bigint NOT NULL COMMENT '工作站 ID',
  `tool_type_id` bigint NOT NULL COMMENT '工具类型 ID',
  `quantity` int NOT NULL DEFAULT 1 COMMENT '数量',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 工作站-工装夹具资源';
```

① `workstation_id` 关联 `mes_md_workstation` 表的 `id` 字段，表示该工装夹具属于哪个工作站。

② `tool_type_id` 关联 `mes_tm_tool_type` 表的 `id` 字段，表示具体的工具类型，详见 [《【工具】工具类型、工装夹具台账》](10-MES%20%E6%89%8B%E5%86%8C.md#article-033)。

③ `quantity` 为该工装夹具在当前工作站的配备数量。

![管理后台 - 人力资源](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%BD%A6%E9%97%B4%E5%B7%A5%E4%BD%9C%E7%AB%99/%E5%B7%A5%E4%BD%9C%E7%AB%99%E4%BA%BA%E5%8A%9B%E8%B5%84%E6%BA%90.png)

★ **人力资源**（工作站编辑 Tab）：由 `mes_md_workstation_worker` 表存储，管理该工作站所需的人员岗位配置。由 MesMdWorkstationWorkerController 提供接口，支持新增、修改和删除。**约束：同一工作站下岗位不能重复**。

mes_md_workstation_worker 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_workstation_worker` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `workstation_id` bigint NOT NULL COMMENT '工作站 ID',
  `post_id` bigint NOT NULL COMMENT '岗位 ID',
  `quantity` int NOT NULL DEFAULT 1 COMMENT '数量',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 工作站-人力资源';
```

① `workstation_id` 关联 `mes_md_workstation` 表的 `id` 字段，表示该人力资源属于哪个工作站。

② `post_id` 关联 `system_post` 表的 `id` 字段，表示具体的系统岗位（如操作员、质检员等）。

③ `quantity` 为该岗位在当前工作站所需的人员数量。

[上一篇：【基础】客户管理、供应商管理](#article-004) · [下一篇：【基础】编码规则](#article-006) · [返回目录](#目录)

---

<a id="article-006"></a>

## 6. 【基础】编码规则

原文：[【基础】编码规则](https://cloud.iocoder.cn/mes/md/autocode/)

编码规则模块，由 `my-music-module-mes` 后端模块的 `md.autocode` 包实现，提供**可配置的自动编码生成**能力。

- **编码规则**：用户可预先定义编码规则，为各个业务模块自动生成规范编码（如物料编码、工单编码、入库单编码等），免去手动输入并保证编码规范性。生成后系统会做重复检查，发现重复则抛出异常。
- **规则组成**：每条编码规则由若干「分段」组成，用户可按实际需要自由组合以下四种分段类型（**注意：每条规则最多只能配置一个流水号分段**，由后端 `validateSerialNumberPartUnique` 校验）：

  - 输入字符：调用方在生成编码时动态传入的字符串。
  - 当前日期：根据编码生成时刻自动获取的日期时间片段，支持 `yyyy`、`yyyyMM`、`yyyyMMdd`、`yyyyMMddHH`、`yyyyMMddHHmm` 等格式。
  - 固定字符：由用户预先指定的固定文本串（如业务前缀 `WO`、`IQC` 等）。
  - 流水号：自增序号，可设置起始值、步长，并支持按年/月/天/小时/分钟/传入字符等维度自动循环归零。
- **生成记录**：每次生成编码后都会保存记录，用于重复检查和历史追溯。

系统已为物料编码、客户编码、各类出入库单据编码、质检单编码、设备编码等 **30+ 种业务场景**内置了编码规则代码（详见 MesMdAutoCodeRuleCodeEnum 枚举）。业务新增流程可通过两种方式调用编码生成能力：前端表单通过 MesMdAutoCodeRecordController 的 `generateAutoCode` 接口，或后端服务直接调用 MesMdAutoCodeRecordService 的 `generateAutoCode` 方法。

生成接口入参说明

MesMdAutoCodeRecordController 的 `generateAutoCode` 方法：接收 `MesMdAutoCodeGenerateReqVO` 请求对象，至少需要传入 `ruleCode`（规则编码，必填）。

若该规则包含「输入字符」分段（`INPUT_CHAR`），则还需同时传入 `inputChar` 参数，否则该分段将输出空值。

本文涉及表如下图所示：

![编码规则模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-006-_1-表结构"></a>

### 1. 表结构

<a id="article-006-_1-1-编码规则表"></a>

#### 1.1 编码规则表

编码规则，由 MesMdAutoCodeRuleController 提供接口。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_auto_code_rule` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '规则 ID',
  `code` varchar(64) NOT NULL COMMENT '规则编码',
  `name` varchar(255) NOT NULL COMMENT '规则名称',
  `description` varchar(500) DEFAULT NULL COMMENT '描述',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',

  `max_length` int DEFAULT NULL COMMENT '最大长度',

  `padded` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否补齐',
  `padded_char` varchar(20) DEFAULT NULL COMMENT '补齐字符',
  `padded_method` tinyint DEFAULT 1 COMMENT '补齐方式（1=左补齐 2=右补齐）',

  `status` tinyint NOT NULL DEFAULT 0 COMMENT '状态（0=启用 1=禁用）',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_code` (`code`, `deleted`, `tenant_id`) COMMENT '规则编码唯一索引'
) ENGINE=InnoDB COMMENT='MES 编码规则表';
```

① `code` 为规则编码，是业务模块调用编码生成接口时的唯一标识。系统通过 MesMdAutoCodeRuleCodeEnum 枚举维护了所有内置规则编码，如 `MD_ITEM_CODE`（物料编码）、`PRO_WORK_ORDER_CODE`（生产工单编码）、`QC_IQC_CODE`（来料检验单编码）等。

② `max_length` 为编码最大长度。当启用补齐（`padded = true`）时，生成的编码若不足此长度，会自动填充至该长度；若超出则截断。

③ `padded` 为补齐开关，与 `padded_char`（补齐字符）、`padded_method`（补齐方式）配合使用。`padded_method` 对应 MesMdAutoCodePaddedMethodEnum 枚举（1=左补齐，2=右补齐），默认为左补齐。例如：最大长度 10、补齐字符 `0`、左补齐，生成编码 `WO001` → 最终输出 `00000WO001`。

④ `status` 为规则状态，对应 CommonStatusEnum 枚举。当前生成编码时仅校验规则是否存在，不校验状态字段。

<a id="article-006-_1-2-规则组成-分段"></a>

#### 1.2 规则组成（分段）

规则组成用于定义编码的拼接结构。每条编码规则可包含多个分段，按 `sort` 字段排序后依次拼接，最终组合为一个完整编码。由 MesMdAutoCodePartController 提供接口。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_auto_code_part` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '分段 ID',
  `rule_id` bigint NOT NULL COMMENT '规则 ID',
  `sort` int NOT NULL COMMENT '分段序号',
  `type` tinyint NOT NULL COMMENT '分段类型（1=输入字符 2=当前日期 3=固定字符 4=流水号）',
  `length` int NOT NULL COMMENT '分段长度',

  `date_format` varchar(20) DEFAULT NULL COMMENT '日期格式（当 type=2 时使用）',

  `fix_character` varchar(64) DEFAULT NULL COMMENT '固定字符（当 type=3 时使用）',

  `serial_start_no` int DEFAULT NULL COMMENT '流水号起始值（当 type=4 时使用）',
  `serial_step` int DEFAULT NULL COMMENT '流水号步长（当 type=4 时使用）',
  `cycle_flag` bit(1) DEFAULT b'0' COMMENT '流水号是否循环（当 type=4 时使用）',
  `cycle_method` tinyint DEFAULT NULL COMMENT '循环方式（1=按年 2=按月 3=按天 4=按小时 5=按分钟 10=按传入字符）',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`),
  KEY `idx_rule_id` (`rule_id`) COMMENT '规则 ID 索引'
) ENGINE=InnoDB COMMENT='MES 编码规则组成表';
```

① `rule_id` 为规则编号，关联 `mes_md_auto_code_rule` 表的 `id` 字段。

② `sort` 为分段序号，决定各分段在最终编码中的拼接顺序（从小到大排列）。

③ `length` 为分段长度。生成的片段若超过此长度会被截取，若不足则保留原值（流水号分段会自动补零至指定长度）。

④ `type` 为分段类型，对应 MesMdAutoCodePartTypeEnum 枚举，共四种类型。**每条规则最多只能配置一个流水号分段**，由后端 `validateSerialNumberPartUnique` 校验，违反时抛出 `AUTO_CODE_PART_SERIAL_NUMBER_DUPLICATE`。

![编码规则策略类关系](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99%E7%AD%96%E7%95%A5%E7%B1%BB.png)

| 类型值 | 枚举 | 说明 | 策略实现类 | 需要填写的字段 |
| --- | --- | --- | --- | --- |
| 1 | `INPUT_CHAR` | 输入字符 | `MesMdAutoCodeInputCharPartStrategy` | 由调用方传入 `inputChar` 参数 |
| 2 | `DATE` | 当前日期 | `MesMdAutoCodeDatePartStrategy` | `date_format`（日期格式） |
| 3 | `FIXED_CHAR` | 固定字符 | `MesMdAutoCodeFixedCharPartStrategy` | `fix_character`（固定字符值） |
| 4 | `SERIAL_NUMBER` | 流水号 | `MesMdAutoCodeSerialNumberPartStrategy` | `serial_start_no`、`serial_step`、`cycle_flag`、`cycle_method` |

⑤ 当 `type = 3`（固定字符）时，`fix_character` 为用户预先设定的固定文本，如 `WO`、`IQC`、`PO` 等业务前缀。

⑥ 当 `type = 2`（当前日期）时，`date_format` 为 Java 日期格式字符串。系统前端提供以下预设选项：`yyyy`、`yyyyMM`、`yyyyMMdd`、`yyyyMMddHH`、`yyyyMMddHHmm`。例如设置 `yyyyMMdd` 且当前日期为 2026-04-06，则该分段输出 `20260406`。

⑦ 当 `type = 4`（流水号）时，通过 Redis 原子递增生成序号，相关字段如下：

- `serial_start_no`：流水号起始值，默认为 1。
- `serial_step`：每次自增的步长，默认为 1。
- `cycle_flag`：是否启用循环归零。启用后流水号会在指定周期结束时自动重置为起始值。
- `cycle_method`：循环方式，对应 MesMdAutoCodeCycleMethodEnum 枚举，支持按年（`YEAR`）、按月（`MONTH`）、按天（`DAY`）、按小时（`HOUR`）、按分钟（`MINUTE`）循环，以及按传入字符（`INPUT_CHAR`）各自独立计数。

流水号并发安全

流水号的**计数值**通过 **Redis 原子递增**实现（见 `MesMdAutoCodeRedisDAO`），可保证计数值在高并发场景下不重复。但请注意：生成后系统会按 `length` 截取分段字符串（`StrUtil.sub`），若流水号数值的位数超过配置的 `length`，截断后的显示字符串仍可能重复。因此应确保 `length` 足够容纳预期的最大流水号位数。

Redis Key 前缀为 `mes:md:auto_code:`，实际格式根据是否循环有所不同：

- **非循环**（`cycleFlag = false`）：Key 为 `mes:md:auto_code:{ruleId}`，不带周期后缀，无过期时间；
- **启用循环**：Key 扩展为 `mes:md:auto_code:{ruleId}:{cycleKey}`，其中 `cycleKey` 根据循环方式生成（如按天为 `yyyyMMdd`、按传入字符为 `inputChar` 值）；

  - 按年/月/天/小时/分钟循环的 Key 会设置对应的 TTL 自动过期（如按天循环 TTL 为 2 天）；
  - 按传入字符（`INPUT_CHAR`）循环的 Key **默认不过期**（`getExpireDuration` 返回 `null`），需要时须手动清理。

<a id="article-006-_1-3-生成记录表"></a>

#### 1.3 生成记录表

生成记录表用于存储每次编码生成的结果，由 MesMdAutoCodeRecordController 提供接口（仅暴露 `generate` 接口）。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_md_auto_code_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '记录 ID',
  `rule_id` bigint NOT NULL COMMENT '规则 ID',

  `result` varchar(64) DEFAULT NULL COMMENT '生成的编码',
  `serial_no` bigint DEFAULT NULL COMMENT '生成的流水号（当规则组成中包含流水号分段时记录）',
  `input_char` varchar(64) DEFAULT NULL COMMENT '传入的参数',
  PRIMARY KEY (`id`),
  KEY `idx_rule_id` (`rule_id`) COMMENT '规则 ID 索引'
) ENGINE=InnoDB COMMENT='MES 编码生成记录表';
```

① `rule_id` 关联 `mes_md_auto_code_rule` 表的 `id` 字段，标识该编码是由哪条规则生成的。

② `result` 为最终输出的完整编码字符串。系统在生成后会查询该字段做**重复检查**（`select` + `insert`，非原子操作），若发现重复则抛出异常。

③ `input_char` 为调用方传入的参数值，供日后追溯查阅。

④ `serial_no` 为当次生成时的流水号数值（如 1、2、3...），当规则组成中包含流水号分段时记录，方便调试和定位问题。

<a id="article-006-_1-4-编码生成流程"></a>

#### 1.4 编码生成流程

编码生成的核心逻辑在 `MesMdAutoCodeRecordServiceImpl#generateAutoCode` 方法中，采用**策略模式**按分段类型（`type`）分发到对应的策略实现类（见 [1.2 规则组成](10-MES%20%E6%89%8B%E5%86%8C.md#article-006-_1-2-规则组成-分段) 的 `type` 枚举表），整体流程分为三步：

**① 生成编码**

1. 根据传入的 `ruleCode` 查询 `mes_md_auto_code_rule` 规则记录，校验规则是否存在（当前未校验 `status` 状态字段）。
2. 查询该规则下的 `mes_md_auto_code_part` 分段列表，按 `sort` 升序排列。
3. 构建 `MesMdAutoCodeContext` 上下文（包含规则信息、分段列表、调用方传入的 `inputChar`）。
4. 【重要】按顺序遍历每个分段，根据 `type` 匹配策略实现类（`INPUT_CHAR` → `InputCharPartStrategy`，`DATE` → `DatePartStrategy`，`FIXED_CHAR` → `FixedCharPartStrategy`，`SERIAL_NUMBER` → `SerialNumberPartStrategy`），生成各分段的编码片段并截取至 `length` 指定长度。
5. 将所有分段拼接为完整字符串。若规则启用了补齐（`padded = true`），则按 `padded_char` 和 `padded_method` 填充至 `max_length`。

**② 重复检查**

查询 `mes_md_auto_code_record` 表的 `result` 字段做重复检查（`select` + `insert`，非原子操作），若发现重复则抛出异常。

**③ 保存记录**

将生成结果写入 `mes_md_auto_code_record` 表，记录 `rule_id`、`result`（最终编码）、`input_char`（传入参数）、`serial_no`（流水号数值），最终返回编码字符串。

<a id="article-006-_1-5-编码生成示例"></a>

#### 1.5 编码生成示例

假设已创建如下编码规则（规则编码 `PRO_WORK_ORDER_CODE`，最大长度 20，左补齐，补齐字符 `0`）：

| 分段序号 | 分段类型 | 配置 | 分段长度 |
| --- | --- | --- | --- |
| 1 | 固定字符 | `WO` | 2 |
| 2 | 当前日期 | `yyyyMMdd` | 8 |
| 3 | 流水号 | 起始值=1，步长=1，按天循环 | 4 |

则 2026-04-06 当天第 1 次调用时生成编码：`WO` + `20260406` + `0001` = **`WO202604060001`**（长度 14，左补齐至 20 位后为 `000000WO202604060001`）。次日流水号自动归零，重新从 `0001` 开始。

<a id="article-006-_2-管理后台"></a>

### 2. 管理后台

对应 [MES 系统 -> 基础数据 -> 编码规则] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/md/autocode` 目录。

<a id="article-006-_2-1-编码规则"></a>

#### 2.1 编码规则

<a id="article-006-列表"></a>

##### 列表

支持按规则编码、规则名称、状态等条件搜索。列表展示规则编码、名称、描述、最大长度、是否补齐、状态等信息。点击【删除】按钮会**级联删除**该规则下的所有分段配置（`partMapper.deleteByRuleId`），此操作不可逆。

![管理后台 - 编码规则列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99%E5%88%97%E8%A1%A8.png)

<a id="article-006-新增"></a>

##### 新增

点击【新增】按钮，弹出编码规则新增表单。主要填写规则编码、规则名称、描述、最大长度、是否补齐等信息。若选择「补齐」，需进一步设置补齐字符和补齐方式（左补齐/右补齐）。

> **注意**：新建规则时弹窗中**不会展示**规则组成分段列表（仅编辑模式下展示）。因此新建完成后，需再次点击【编辑】进入修改弹窗，维护至少一个分段配置，否则该规则无法用于生成编码（`generateAutoCode` 在分段列表为空时会抛出 `AUTO_CODE_GENERATE_FAILED`）。

![管理后台 - 编码规则新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99%E6%96%B0%E5%A2%9E.png)

<a id="article-006-修改"></a>

##### 修改

点击【编辑】按钮，弹出编码规则修改表单（宽 1000px 弹窗），底部包含该规则的**规则组成分段列表**。用户可在修改弹窗中同时维护规则的基本信息和分段配置。

![管理后台 - 编码规则修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99%E4%BF%AE%E6%94%B9.png)

★ **规则组成**（编码规则修改弹窗底部）：由 `mes_md_auto_code_part` 表存储，记录该规则的编码分段配置。对应 `AutoCodePartList.vue` 和 `AutoCodePartForm.vue` 组件，嵌套展示在编码规则的修改弹窗中。由 MesMdAutoCodePartController 提供接口。表结构和字段说明详见 [1.2 规则组成（分段）](10-MES%20%E6%89%8B%E5%86%8C.md#article-006-_1-2-规则组成-分段)。

<a id="article-006-分段列表"></a>

##### 分段列表

在编码规则修改弹窗底部展示该规则的所有分段，包含分段排序、分段类型、分段长度、日期格式、固定字符、流水号起始值、步长、是否循环、循环方式等列。

![管理后台 - 规则组成列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99%E7%BB%84%E6%88%90%E5%88%97%E8%A1%A8.png)

<a id="article-006-新增分段"></a>

##### 新增分段

点击分段列表上方【新增分段】按钮，弹出分段新增表单。主要选择分段类型，系统根据所选类型**动态展示**对应的配置字段（**每条规则最多只能配置一个流水号分段**）：

- 选择「当前日期」→ 显示日期格式下拉选择
- 选择「固定字符」→ 显示固定字符输入框
- 选择「流水号」→ 显示流水号起始值、步长、是否循环；启用循环后再显示循环方式

下图展示选中「流水号」类型后的动态字段：

![管理后台 - 规则组成新增（流水号）](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99/%E7%BC%96%E7%A0%81%E8%A7%84%E5%88%99%E7%BB%84%E6%88%90%E6%96%B0%E5%A2%9E.png)

提示

当前编码生成记录表没有独立的管理界面，仅在后端通过数据库可查询历史生成记录。如需追溯某条编码的生成来源，可直接查询 `mes_md_auto_code_record` 表。

[上一篇：【基础】车间设置、工作站设置](#article-005) · [下一篇：【生产】工序设置、工艺流程](#article-007) · [返回目录](#目录)

---

<a id="article-007"></a>

## 7. 【生产】工序设置、工艺流程

原文：[【生产】工序设置、工艺流程](https://cloud.iocoder.cn/mes/pro/process-route/)

工序与工艺流程模块，由 `my-music-module-mes` 后端模块的 `pro.process` 和 `pro.route` 包实现，是生产管理的基础配置。

- **工序设置**：工序是工厂生产流程中可分辨的生产步骤，具有明确的物资输入和产品/半成品输出，以及专属的生产要素作为生产条件。系统中每道工序（如"下料"、"焊接"、"装配"）可维护详细的操作步骤说明。工序是排产、报工、质检等后续模块的基础引用数据。**注意**：如果某道工序不需要进行生产任务分派或生产报工，则不需要在系统中配置对应的工序。
- **工艺流程（工艺路线）**：工艺流程是半成品/产成品生产过程的工序集合。将多道工序按先后顺序编排成一条完整的工艺路线，并关联产品与工序级 BOM。工艺路线定义了"某个产品要经过哪些工序、按什么顺序加工、每道工序消耗哪些物料"，是生产工单下达和排产的核心依据。为保持结构清晰，建议按照 BOM 结构拆分生产流程——即为每个产成品/半成品分别配置独立的工艺路线，而非将所有工序混合在一条路线中。

本文涉及表如下图所示：

![工序与工艺流程模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%BA%8F%E5%B7%A5%E8%89%BA%E6%B5%81%E7%A8%8B/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-007-_1-工序设置"></a>

### 1. 工序设置

工序设置，由 MesProProcessController 提供接口。

<a id="article-007-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_process` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '工序编码',
  `name` varchar(255) NOT NULL COMMENT '工序名称',
  `attention` varchar(1000) DEFAULT NULL COMMENT '工艺要求',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 生产工序';
```

① `status` 为工序状态，对应 CommonStatusEnum 枚举（0=开启，1=关闭）。仅开启状态的工序才会出现在工艺路线的工序下拉选择中（`/mes/pro/process/simple-list` 接口）。

---

该表包含一个子表，在管理后台的编辑弹窗下方维护：

- `mes_pro_process_content`（操作步骤）：记录该工序的详细操作步骤说明。

<a id="article-007-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 生产管理 -> 工序设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/pro/process` 目录。

<a id="article-007-列表"></a>

##### 列表

支持按工序编码、工序名称、状态等条件搜索。点击工序编码链接可查看工序详情。

![管理后台 - 工序列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%BA%8F%E5%B7%A5%E8%89%BA%E6%B5%81%E7%A8%8B/%E5%B7%A5%E5%BA%8F%E5%88%97%E8%A1%A8.png)

<a id="article-007-新增"></a>

##### 新增

点击【新增】按钮，弹出工序新增表单。主要填写工序编码（可点击「生成」按钮自动生成）、工序名称、状态（开启/关闭）、工序说明和备注。

![管理后台 - 工序新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%BA%8F%E5%B7%A5%E8%89%BA%E6%B5%81%E7%A8%8B/%E5%B7%A5%E5%BA%8F%E6%96%B0%E5%A2%9E.png)

<a id="article-007-修改"></a>

##### 修改

点击编码链接或【编辑】按钮，弹出工序修改表单。在表单下方自动展示该工序的**操作步骤列表**。

![管理后台 - 工序修改+操作步骤](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%BA%8F%E5%B7%A5%E8%89%BA%E6%B5%81%E7%A8%8B/%E5%B7%A5%E5%BA%8F%E4%BF%AE%E6%94%B9.png)

★ **操作步骤**（工序编辑弹窗下方）：由 `mes_pro_process_content` 表存储，记录该工序的详细操作步骤。编辑弹窗中通过 `<el-divider>` 分隔展示操作步骤子表，支持新增、编辑、删除步骤。由 MesProProcessContentController 提供接口。

mes_pro_process_content 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_process_content` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `process_id` bigint NOT NULL COMMENT '工序编号',
  `sort` int NOT NULL DEFAULT '0' COMMENT '顺序编号',
  `content` varchar(500) DEFAULT NULL COMMENT '步骤说明',
  `device` varchar(255) DEFAULT NULL COMMENT '辅助设备',
  `material` varchar(255) DEFAULT NULL COMMENT '辅助材料',
  `doc_url` varchar(255) DEFAULT NULL COMMENT '材料文档 URL',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`),
  KEY `idx_process_id` (`process_id`)
) ENGINE=InnoDB COMMENT='MES 生产工序内容';
```

① `process_id` 关联 `mes_pro_process` 表的 `id` 字段。

② `sort` 为步骤顺序编号，决定操作步骤的执行先后。

<a id="article-007-_2-工艺流程-工艺路线"></a>

### 2. 工艺流程（工艺路线）

工艺路线，由 MesProRouteController 提供接口。

<a id="article-007-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_route` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '工艺路线编码',
  `name` varchar(255) NOT NULL COMMENT '工艺路线名称',
  `description` varchar(500) DEFAULT NULL COMMENT '工艺路线说明',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 工艺路线表';
```

① `status` 为路线状态，对应 CommonStatusEnum 枚举。

---

该表包含两个子表，在管理后台的修改弹窗中以 Tab 页形式维护：

- `mes_pro_route_process`（组成工序）：记录路线包含的工序列表及执行顺序。
- `mes_pro_route_product`（关联产品）：记录该路线可生产的产品及产能参数。

另有一个嵌套子表，属于关联产品的下一层：

- `mes_pro_route_product_bom`（工序级 BOM）：记录每道工序消耗的物料清单。非独立 Tab，而是嵌套在关联产品的编辑弹窗内展示。

<a id="article-007-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 生产管理 -> 工艺流程] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/pro/route` 目录。

状态管理规则

工艺路线采用**先创建后启用**的管理模式：新建路线时默认为「停用」状态，此时可自由编辑/删除路线及其子表（组成工序、关联产品）。确认配置完成后，通过列表页的状态开关切换为「启用」状态。

**启用状态下，删除操作和子表操作由后端强制禁用**（`validateRouteNotEnable`），表头编辑由前端 tooltip 提示限制。需先停用后才能修改。

<a id="article-007-列表-2"></a>

##### 列表

支持按路线编码、路线名称、状态等条件搜索。点击路线编码链接可查看详情。

![管理后台 - 工艺路线列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%BA%8F%E5%B7%A5%E8%89%BA%E6%B5%81%E7%A8%8B/%E5%B7%A5%E8%89%BA%E8%B7%AF%E7%BA%BF%E5%88%97%E8%A1%A8.png)

<a id="article-007-新增-2"></a>

##### 新增

点击【新增】按钮，弹出工艺路线新增表单。填写路线编码（可点击「生成」自动生成）、名称、说明和备注。新建成功后，弹窗自动切换为编辑模式，并展示「组成工序」和「关联产品」两个 Tab 页，方便继续配置子表数据。

![管理后台 - 工艺路线新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%BA%8F%E5%B7%A5%E8%89%BA%E6%B5%81%E7%A8%8B/%E5%B7%A5%E8%89%BA%E8%B7%AF%E7%BA%BF%E6%96%B0%E5%A2%9E.png)

<a id="article-007-修改-2"></a>

##### 修改

点击编码链接或【编辑】按钮，弹出工艺路线修改表单，底部包含以下 Tab 页：

![管理后台 - 工艺路线修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%BA%8F%E5%B7%A5%E8%89%BA%E6%B5%81%E7%A8%8B/%E5%B7%A5%E8%89%BA%E8%B7%AF%E7%BA%BF%E4%BF%AE%E6%94%B9.png)

★ **组成工序**（工艺路线详情 Tab）：由 `mes_pro_route_process` 表存储，维护该路线包含的工序列表及执行顺序。配置过程中需要添加组成的工序，并设置各个工序之间的先后关系。每条记录可设置：引用工序、排序、工序关系类型、准备时间、等待时间、甘特图颜色、是否关键工序、是否质检工序（`next_process_id` 由系统根据 `sort` 自动计算，无需手动维护）。其中可选指定一个**「关键工序」**（最多一个，不是必须设置），生产过程中当前工艺流程的实际生产数量将以此关键工序的报工为准。**若未设置关键工序，则所有工序的报工审批通过后都不会生成产品产出单，也不会回写任务/工单的已生产数量**。由 MesProRouteProcessController 提供接口。

mes_pro_route_process 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_route_process` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `route_id` bigint NOT NULL COMMENT '工艺路线编号',
  `process_id` bigint NOT NULL COMMENT '工序编号',

  `sort` int NOT NULL DEFAULT '1' COMMENT '序号',

  `next_process_id` bigint DEFAULT NULL COMMENT '下一道工序编号',
  `link_type` tinyint NOT NULL DEFAULT '0' COMMENT '与下一道工序关系',

  `prepare_time` int DEFAULT '0' COMMENT '准备时间（分钟）',
  `wait_time` int DEFAULT '0' COMMENT '等待时间（分钟）',
  `color_code` char(7) DEFAULT '#00AEF3' COMMENT '甘特图显示颜色',

  `key_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否关键工序',
  `check_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否质检工序',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 工艺路线工序表';
```

① `route_id` 关联 `mes_pro_route` 表的 `id` 字段，`process_id` 关联 `mes_pro_process` 表的 `id` 字段，标识该工序节点引用的工序。

② `sort` 为工序序号，决定该工序在路线中的执行顺序。同一路线下**序号不可重复**（由 `validateSortUnique` 校验）。

③ 同一路线下**同一工序不可重复添加**（由 `validateProcessUnique` 校验）。

④ `next_process_id` 为下一道工序的编号，关联 `mes_pro_process` 表的 `id` 字段。**此字段由系统自动维护**：每次新增、修改或删除组成工序时，后端会调用 `rebuildProcessChain` 方法，按 `sort` 升序重新计算并更新所有工序的 `nextProcessId`（尾节点设为 `null`），并非用户手动填写。`link_type` 为与下一道工序的关系类型，对应字典 `mes_pro_link_type`，枚举 MesProLinkTypeEnum：

| 类型值 | 枚举 | 说明 |
| --- | --- | --- |
| 0 | `START_START` | 开始-开始（两道工序同时开始） |
| 1 | `FINISH_FINISH` | 结束-结束（两道工序同时结束） |
| 2 | `START_FINISH` | 开始-结束（前序开始时后序结束） |
| 3 | `FINISH_START` | 结束-开始（前序结束后后序开始，最常见） |

⑥ `key_flag` 标记是否为关键工序。每条工艺路线中**最多只能有一道关键工序**（由 `validateKeyProcessUnique` 校验）。关键工序在报工审批通过时，会自动生成产出入库单（`MesWmProductProduce`），并累加工单和任务的已生产数量；非关键工序报工通过后仅更新报工状态，不产生产出入库。详见 MesProFeedbackServiceImpl 的 `approveFeedback` 方法。

⑦ `check_flag` 标记是否为质检工序。当关键工序同时标记为质检工序时，报工审批通过后不会直接完成入库，而是生成"待检验"状态的产出单，报工状态变为"待检验"，等待 IPQC 质检完成后回调拆分合格/不合格行并入库。此外，质检工序的报工表单只需填写报工数量，无需拆分合格品/不合格品数量（由 MesProFeedbackServiceImpl 的 `validateFeedbackData` 方法校验）。

![管理后台 - 关联产品](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%BA%8F%E5%B7%A5%E8%89%BA%E6%B5%81%E7%A8%8B/%E5%B7%A5%E8%89%BA%E8%B7%AF%E7%BA%BF%E5%85%B3%E8%81%94%E4%BA%A7%E5%93%81.png)

★ **关联产品**（工艺路线详情 Tab）：由 `mes_pro_route_product` 表存储，维护该路线可生产的产品列表及产能参数。同一条工艺路线可应用于多个生产过程相同或相似的产品。每条记录可设置：产品物料、生产数量、生产用时和时间单位。选择产品后，可进一步展开**工序级 BOM** 子表（`RouteProductBomList.vue`），为该产品在每一道工序中配置消耗的 BOM 物料和用料比例。工序级 BOM 是报工审批时自动扣减物料库存的核心依据——报工通过后系统会根据此配置计算实际消耗量并执行库存扣减。由 MesProRouteProductController 提供接口。

mes_pro_route_product 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_route_product` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `route_id` bigint NOT NULL COMMENT '工艺路线编号',
  `item_id` bigint NOT NULL COMMENT '产品物料编号',

  `quantity` int DEFAULT '1' COMMENT '生产数量',

  `production_time` decimal(12,2) DEFAULT '1.00' COMMENT '生产用时',
  `time_unit_type` varchar(64) DEFAULT 'MINUTE' COMMENT '时间单位',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 工艺路线产品表';
```

① `route_id` 关联 `mes_pro_route` 表的 `id` 字段，`item_id` 关联 `mes_md_item`（物料产品表）的 `id` 字段，标识该路线可以生产的产品。一条工艺路线可关联多个产品。

② `quantity` 为生产数量，表示该产能参数对应的标准产量。

③ `production_time` 为生产用时，与 `time_unit_type` 配合使用，表示生产 `quantity` 数量的产品所需时间。`time_unit_type` 对应字典 `mes_time_unit_type`，枚举 MesTimeUnitTypeEnum（支持分钟、小时、天）。

![管理后台 - 工序级 BOM](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%BA%8F%E5%B7%A5%E8%89%BA%E6%B5%81%E7%A8%8B/%E5%B7%A5%E8%89%BA%E8%B7%AF%E7%BA%BF%E5%B7%A5%E5%BA%8FBOM.png)

★ **工序级 BOM**（关联产品子表）：由 `mes_pro_route_product_bom` 表存储，记录每道工序消耗的物料清单。在「关联产品」Tab 中点击某个产品的【编辑】按钮进入编辑弹窗后，弹窗底部会展示「产品 BOM 配置」区域（仅在编辑已保存的产品记录时渲染，新增产品时需先保存后再进入编辑才能配置 BOM），可为该产品在每一道工序中配置消耗的 BOM 物料和用料比例。由 MesProRouteProductBomController 提供接口。

> **配置前提**：工序级 BOM 的工序页签由路线下的「组成工序」列表生成。若路线尚未配置任何组成工序，则 BOM 区域不会出现可切换的工序页签，新增按钮也因缺少 `activeProcessId` 而不可用。此外，产品本身必须先在物料产品模块维护**产品 BOM**（`mes_md_product_bom`），因为工序级 BOM 的物料选择器仅从该产品的产品 BOM 子项中加载候选，后端也会通过 `validateBomItemBelongsToProduct` 校验所选物料是否属于该产品的产品 BOM。因此正确的配置顺序为：① 物料产品模块维护产品 BOM → ② 组成工序 Tab 添加工序 → ③ 关联产品 Tab 添加产品 → ④ 编辑产品维护工序级 BOM。

mes_pro_route_product_bom 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_route_product_bom` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `route_id` bigint NOT NULL COMMENT '工艺路线编号',
  `process_id` bigint NOT NULL COMMENT '工序编号',

  `product_id` bigint NOT NULL COMMENT '产品物料编号',
  `item_id` bigint NOT NULL COMMENT 'BOM 物料编号',

  `quantity` decimal(12,2) DEFAULT '1.00' COMMENT '用料比例',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 工艺路线产品 BOM 表';
```

① `route_id` 关联 `mes_pro_route` 表的 `id` 字段，`process_id` 关联 `mes_pro_process` 表的 `id` 字段，标识该 BOM 物料在哪道工序中被消耗。

② `product_id` 关联 `mes_md_item` 表的 `id` 字段，标识所属的产品物料；`item_id` 同样关联 `mes_md_item` 表的 `id` 字段，标识被消耗的 BOM 物料。注意：`product_id` 是"生产什么"，`item_id` 是"消耗什么"。

③ `quantity` 为用料比例，`decimal(12,2)` 精度，表示生产该产品在指定工序中消耗该物料的标准数量。

工序级 BOM vs 产品 BOM

系统中有两层 BOM 设计：

- **产品 BOM**（`mes_md_product_bom`）：定义在物料产品上，是产品级的完整物料清单，详见 [《【基础】物料产品、分类、计量单位》](10-MES%20%E6%89%8B%E5%86%8C.md#article-003)。
- **工序级 BOM**（`mes_pro_route_product_bom`）：定义在工艺路线上，将产品 BOM 进一步拆分到具体工序，明确"哪道工序消耗哪些物料"。

工序级 BOM 主要用于**报工审批时的物料消耗扣减**（见 `MesWmItemConsumeServiceImpl`）。报工审批通过后，系统会根据当前工序的 BOM 配置计算实际消耗量并执行库存扣减。

<a id="article-007-启用"></a>

##### 启用

在列表页切换状态开关即可启用工艺路线。启用前需确认工序和产品 BOM 配置完整。**启用后列表页的编辑和删除按钮将被禁用**（前端通过 `el-tooltip` 提示“仅停用状态，才可以操作”）。

[上一篇：【基础】编码规则](#article-006) · [下一篇：【生产】生产工单](#article-008) · [返回目录](#目录)

---

<a id="article-008"></a>

## 8. 【生产】生产工单

原文：[【生产】生产工单](https://cloud.iocoder.cn/mes/pro/work-order/)

生产工单模块，由 `my-music-module-mes` 后端模块的 `pro.workorder` 包实现，是 MES 系统中**生产执行的核心驱动单据**。

生产工单是工厂车间执行生产的指令，其来源可以是客户订单也可以是库存备货要求，核心信息为"生产的产品"、"生产的数量"、"需求日期"。保存工单后，系统会自动根据产品 BOM 配置，计算出依赖的物资需求数量。若一个产成品依赖多个半成品，可为每个半成品生成子工单；按此逻辑逐层追溯到原材料级别，即可实现最终产品到原材料的完整工单分解。

- **工单 BOM**：工单级别的物料清单，从产品 BOM 复制而来，可在工单维度微调用料数量。
- **父子工单**：支持树形结构，一个父工单可拆分出多个子工单（半成品工单），前端通过 `handleTree` 以树形表格展示。
- **状态流转**：草稿 → 已确认 → 已完成 / 已取消，贯穿工单全生命周期。

本文涉及表如下图所示：

![生产工单模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E5%B7%A5%E5%8D%95/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-008-_1-生产工单"></a>

### 1. 生产工单

生产工单，由 MesProWorkOrderController 提供接口。

<a id="article-008-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_work_order` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '工单编码',
  `name` varchar(255) NOT NULL COMMENT '工单名称',
  `type` tinyint NOT NULL DEFAULT '1' COMMENT '工单类型',
  `order_source_type` tinyint NOT NULL COMMENT '来源类型',
  `order_source_code` varchar(64) DEFAULT NULL COMMENT '来源单据编号',
  `product_id` bigint NOT NULL COMMENT '产品编号',
  `quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '生产数量',
  `quantity_produced` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '已生产数量',
  `quantity_changed` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '调整数量',
  `quantity_scheduled` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '已排产数量',
  `client_id` bigint DEFAULT NULL COMMENT '客户编号',
  `vendor_id` bigint DEFAULT NULL COMMENT '供应商编号',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',
  `request_date` datetime NOT NULL COMMENT '需求日期',
  `parent_id` bigint NOT NULL DEFAULT '0' COMMENT '父工单编号',
  `finish_date` datetime DEFAULT NULL COMMENT '完成时间',
  `cancel_date` datetime DEFAULT NULL COMMENT '取消时间',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '工单状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 生产工单';
```

① `name` 为工单名称。从 BOM 行点击「生成工单」新增子工单时，前端 `WorkOrderForm.vue` 的 `handleGenerateWorkOrder` 方法会自动以 `{BOM物料名}【{数量}】{单位}` 格式预填名称；从列表页点击「新增」子工单时不会自动生成名称，需用户手动填写。

② `type` 为工单类型，对应字典 `mes_pro_work_order_type`，枚举 MesProWorkOrderTypeEnum：

| 类型值 | 枚举 | 说明 | 前端联动 |
| --- | --- | --- | --- |
| 1 | `SELF` | 自行生产 | 已确认状态下可新增子工单 |
| 2 | `OUTSOURCE` | 代工 | 显示供应商选择 |
| 3 | `PURCHASE` | 采购 | 显示供应商选择 |

③ `order_source_type` 为来源类型，对应字典 `mes_pro_work_order_source_type`，枚举 MesProWorkOrderSourceTypeEnum：

| 类型值 | 枚举 | 说明 | 前端联动 |
| --- | --- | --- | --- |
| 1 | `ORDER` | 客户订单 | 显示来源单据编号、客户选择 |
| 2 | `STORE` | 库存备货 | 隐藏来源单据编号和客户 |

④ `order_source_code` 为来源单据编号，仅当 `order_source_type = 1`（客户订单）时使用，用于记录关联的外部订单号。

⑤ `product_id` 关联 `mes_md_item` 表的 `id` 字段，标识本工单要生产的产品物料。

⑥ 数量相关字段：

| 字段 | 说明 |
| --- | --- |
| `quantity` | 计划生产数量（创建时填写） |
| `quantity_produced` | 已生产数量（自行生产：关键非质检工序审批通过时即时累加，关键质检工序在 IPQC 完成后累加，非关键工序不更新；外协工单：外协入库单完成时累加） |
| `quantity_changed` | 调整数量（预留字段，当前后端暂无自动回写逻辑） |
| `quantity_scheduled` | 已排产数量（预留字段，当前后端暂无自动回写逻辑） |

⑦ `client_id` 关联 `mes_md_client` 表（客户）。前端仅在来源类型为客户订单（`ORDER`）时展示客户选择控件；但后端 `validateWorkOrderSaveData()` 会在产品批次配置 `clientFlag=true` 时强制要求 `clientId`，因此库存备货等其他场景下该字段也可能存在值。详见 [《【基础】客户管理、供应商管理》](10-MES%20%E6%89%8B%E5%86%8C.md#article-004)。

⑧ `vendor_id` 关联 `mes_md_vendor` 表（供应商），仅当工单类型为代工或采购时使用，详见 [《【基础】客户管理、供应商管理》](10-MES%20%E6%89%8B%E5%86%8C.md#article-004)。

⑨ `batch_code` 为批次号，由用户在新增工单时手动填写，用于标记该工单生产的产品所属批次。

⑩ `parent_id` 为父工单编号，关联 `mes_pro_work_order` 表自身的 `id` 字段。值为 `0` 表示顶级工单（无父工单）。通过此字段构建父子工单的树形结构。

⑪ `status` 为工单状态，对应字典 `mes_pro_work_order_status`，枚举 MesProWorkOrderStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、确认、删除 |
| 1 | `CONFIRMED` | 已确认 | 新增子工单（仅自行生产）、完成、取消 |
| 2 | `FINISHED` | 已完成 | — |
| 3 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──确认──→ 已确认(1) ──完成──→ 已完成(2)
                              │
                              └──取消──→ 已取消(3)
```

- **创建**（`createWorkOrder`）：创建工单，初始状态为草稿。同时自动根据产品 BOM 生成工单 BOM，并自动生成条码。
- **确认**（`confirmWorkOrder`）：确认前可在编辑模式下同时保存修改并确认（脏检查：若表单有修改则先保存再确认）。确认后工单表头不可再修改。
- **完成**（`finishWorkOrder`）：记录 `finish_date`，同时级联完成所有关联的生产任务。
- **取消**（`cancelWorkOrder`）：记录 `cancel_date`，同时级联取消所有关联的生产任务。取消后不可恢复。

---

该表包含一个子表，在管理后台的修改弹窗中以 Tab 页形式维护：

- `mes_pro_work_order_bom`（工单 BOM）：工单级物料清单，从产品 BOM 复制而来，可微调用料数量。

<a id="article-008-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 生产管理 -> 生产工单] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/pro/workorder` 目录。

<a id="article-008-列表"></a>

##### 列表

采用**树形表格**（`el-table` + `row-key="id"` + `tree-props`）展示父子工单关系，默认全部展开。支持按工单编码、名称、来源单据编号、产品、客户、工单类型、需求日期范围等条件搜索。每行操作列始终显示**「条码」**按钮，点击可查看该工单关联的条码详情。

![管理后台 - 工单列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E5%B7%A5%E5%8D%95/%E5%B7%A5%E5%8D%95%E5%88%97%E8%A1%A8.png)

<a id="article-008-新增"></a>

##### 新增

点击【新增】按钮，弹出工单新增表单。主要填写工单编码、名称、产品、生产数量、工单类型、来源类型、需求日期等。指定产品和数量保存后，系统自动根据产品 BOM 配置生成工单 BOM，并计算出依赖的物资需求数量。新建成功后弹窗自动切换为编辑模式，展示 Tab 页。

![管理后台 - 工单新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E5%B7%A5%E5%8D%95/%E5%B7%A5%E5%8D%95%E6%96%B0%E5%A2%9E.png)

<a id="article-008-修改"></a>

##### 修改

点击编码链接查看工单详情（只读），点击【编辑】按钮进入修改表单（可编辑）。详情模式下弹窗底部还提供**「查看条码」**按钮，可打开该工单的条码详情弹窗。弹窗底部包含以下 Tab 页：

![管理后台 - 工单修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E5%B7%A5%E5%8D%95/%E5%B7%A5%E5%8D%95%E4%BF%AE%E6%94%B9.png)

★ **工单 BOM**（工单详情 Tab）：由 `mes_pro_work_order_bom` 表存储，维护该工单的物料清单。列表展示 BOM 物料编码、名称、规格、单位、预计使用量等。**草稿状态下**支持新增、编辑、删除 BOM 行；**已确认 + 自行生产**的工单中，类型为「产品」的 BOM 行会显示**「生成工单」**按钮，点击后预填并打开子工单新增表单（需用户补充工单编码等信息后手动保存）。由 MesProWorkOrderBomController 提供接口。

> **⚠️ 注意**：草稿态下修改工单的**产品**或**工单数量**并保存时，后端会先删除当前所有工单 BOM 行，再按新的产品 BOM 和数量重新生成。因此，之前手工调整过的 BOM 行和预计使用量不会保留。建议先确定产品和数量，再进行 BOM 微调。

mes_pro_work_order_bom 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_work_order_bom` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `work_order_id` bigint NOT NULL COMMENT '生产工单编号',

  `item_id` bigint NOT NULL COMMENT 'BOM 物料编号',

  `quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '预计使用量',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 生产工单 BOM';
```

① `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段。

② `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识该工单需要消耗的 BOM 物料。

③ `quantity` 为预计使用量。系统自动生成工单 BOM 时，会按 `工单数量 × 产品 BOM 比例` 换算为总量；手工新增 BOM 行时，前端默认带出产品 BOM 的比例值，用户需根据实际需求自行调整，后端会原样保存。

工单 BOM 与产品 BOM 的关系

工单 BOM 通常从产品的 BOM（`mes_md_product_bom`）复制而来，但允许在工单维度微调预计使用量，并按需增删 BOM 子项。需要注意的是，手工新增 BOM 行时，可选物料范围限定在当前产品的产品 BOM 子项内（后端 `validateWorkOrderBomSaveData()` 会校验，非当前产品 BOM 物料将被拒绝）。

工单 BOM 还支持**生成工单**功能：在 BOM 列表中，点击某条 BOM 物料行的「生成工单」按钮，会自动预填并打开子工单新增表单（以该 BOM 物料为产品，同时继承父工单的类型、来源、客户等信息），用户需补充工单编码等必填项后手动保存，并非一键自动落库创建。

![管理后台 - 物料需求](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E5%B7%A5%E5%8D%95/%E5%B7%A5%E5%8D%95%E7%89%A9%E6%96%99%E9%9C%80%E6%B1%82.png)

★ **物料需求**（工单详情 Tab）：以只读方式展示该工单的物料需求汇总（查询时基于当前工单 BOM 逐层展开并汇总得到的叶子物料需求清单）。当前前端在工单弹窗打开时加载一次，后续修改工单 BOM 后不会自动刷新，需关闭并重新打开弹窗才能看到最新结果。由 MesProWorkOrderBomController 提供接口。

<a id="article-008-确认工单"></a>

##### 确认工单

在编辑弹窗中点击【确认】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再确认。确认后工单表头锁定为只读状态。

<a id="article-008-完成工单"></a>

##### 完成工单

在列表页点击【完成】或在弹窗中操作。会自动记录完成时间（`finish_date`）。

<a id="article-008-取消工单"></a>

##### 取消工单

在列表页点击【取消】按钮，需二次确认。取消后不可恢复，记录取消时间（`cancel_date`）。**草稿状态下删除工单时，如果存在子工单则不允许删除**。

<a id="article-008-新增子工单"></a>

##### 新增子工单

新增子工单有两个入口，预填行为不同：

- **列表页【新增】按钮**：仅在**已确认 + 自行生产**的工单行上显示。点击后弹出空白新增表单，自动继承父工单的类型、来源、来源单据编号、客户、供应商、需求日期，`parent_id` 设为父工单 ID。产品、数量、名称等字段需用户自行填写。
- **BOM 行【生成工单】按钮**：在工单 BOM Tab 中，已确认 + 自行生产的工单里，类型为「产品」的 BOM 行会显示此按钮。点击后除继承父工单基础信息外，还会自动预填产品（BOM 物料）、数量（BOM 预计使用量）及名称（`{BOM物料名}【{数量}】{单位}` 格式）。

两种方式创建的子工单均需用户补充工单编码后手动保存。若产成品依赖多个半成品，可为每个半成品分别生成子工单；按此逻辑逐层追溯到原材料级别，即可实现完整的工单分解。子工单在列表中通过树形缩进展示在父工单下方。

![管理后台 - 新增子工单](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E5%B7%A5%E5%8D%95/%E5%B7%A5%E5%8D%95%E6%96%B0%E5%A2%9E%E5%AD%90%E5%B7%A5%E5%8D%95.png)

[上一篇：【生产】工序设置、工艺流程](#article-007) · [下一篇：【生产】生产排产、工序流转卡](#article-009) · [返回目录](#目录)

---

<a id="article-009"></a>

## 9. 【生产】生产排产、工序流转卡

原文：[【生产】生产排产、工序流转卡](https://cloud.iocoder.cn/mes/pro/schedule-card/)

生产排产与工序流转卡模块，由 `my-music-module-mes` 后端模块的 `pro.task` 和 `pro.card` 包实现，是生产管理中承接工单、驱动车间实际执行的核心环节。

- **生产排产（生产任务）**：在实际生产中，同一道工序可能由多个工作站协同完成。生产排产就是将已确认的生产工单按工艺路线中的各道工序，分解为具体可执行的生产任务，指定到对应工作站。每个任务包含工作站、排产数量、开始时间、生产时长等信息，排产结果通过**甘特图**可视化展示，便于对多个工单的时间分布和资源分配进行统筹调整。
- **工序流转卡**：工序流转卡是伴随产品在各道工序之间流转的实物跟踪凭证。一张流转卡关联一张工单和一个产品，记录产品在每道工序中的进出时间、投入/产出数量、不合格品数量、操作人等信息，实现产品在工序间的全程追溯。

本文涉及表如下图所示：

![生产排产与流转卡模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E6%8E%92%E4%BA%A7%E6%B5%81%E8%BD%AC%E5%8D%A1/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-009-_1-生产排产-生产任务"></a>

### 1. 生产排产（生产任务）

生产任务，由 MesProTaskController 提供接口。

<a id="article-009-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_task` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '任务编码',
  `name` varchar(255) NOT NULL COMMENT '任务名称',

  `work_order_id` bigint NOT NULL COMMENT '生产工单编号',
  `workstation_id` bigint NOT NULL COMMENT '工作站编号',
  `route_id` bigint NOT NULL COMMENT '工艺路线编号',
  `process_id` bigint NOT NULL COMMENT '工序编号',
  `item_id` bigint NOT NULL COMMENT '产品物料编号',

  `quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '排产数量',
  `produced_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '已生产数量',
  `qualify_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '合格品数量',
  `unqualify_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '不良品数量',
  `changed_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '调整数量',

  `client_id` bigint DEFAULT NULL COMMENT '客户编号',
  `start_time` datetime DEFAULT NULL COMMENT '开始生产时间',
  `duration` int NOT NULL DEFAULT '1' COMMENT '生产时长（工作日，1=8小时）',
  `end_time` datetime DEFAULT NULL COMMENT '结束生产时间',
  `color_code` char(7) DEFAULT '#00AEF3' COMMENT '甘特图显示颜色',
  `finish_date` datetime DEFAULT NULL COMMENT '完成日期',
  `cancel_date` datetime DEFAULT NULL COMMENT '取消日期',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '任务状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 生产任务';
```

① `name` 为任务名称，创建时由系统自动生成，格式为 `{产品名}【{排产数量}】{单位名}`。修改排产数量或产品后，名称会同步更新。

② `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段，标识该任务属于哪个工单，详见 [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)。

③ `workstation_id` 关联 `mes_md_workstation` 表的 `id` 字段，标识该任务分配到哪个工作站执行，详见 [《【基础】车间设置、工作站设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-005)。

④ `route_id` 关联 `mes_pro_route` 表的 `id` 字段，`process_id` 关联 `mes_pro_process` 表的 `id` 字段，标识该任务所在的工艺路线和对应工序，详见 [《【生产】工序设置、工艺流程》](10-MES%20%E6%89%8B%E5%86%8C.md#article-007)。

⑤ `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识该任务生产的产品物料，详见 [《【基础】物料产品、分类、计量单位》](10-MES%20%E6%89%8B%E5%86%8C.md#article-003)。

⑥ 数量相关字段：

| 字段 | 说明 |
| --- | --- |
| `quantity` | 排产数量（创建任务时填写） |
| `produced_quantity` | 已生产数量（仅关键工序回写：关键非质检工序审批通过时即时累加，关键质检工序在 IPQC 完成后累加；非关键工序不更新） |
| `qualify_quantity` | 合格品数量（回写时机同上） |
| `unqualify_quantity` | 不良品数量（回写时机同上） |
| `changed_quantity` | 调整数量（用于生产过程中的数量变更） |

⑦ `client_id` 关联 `mes_md_client` 表（客户），创建任务时若未指定客户，系统自动从工单中继承，详见 [《【基础】客户管理、供应商管理》](10-MES%20%E6%89%8B%E5%86%8C.md#article-004)。

⑧ `start_time` 为开始生产时间，`duration` 为生产时长（单位：工作日，1 工作日 = 8 小时），`end_time` 为结束生产时间（由前端根据 `start_time + duration × 8小时` 自动计算）。这三个字段用于甘特图展示。

⑨ `color_code` 为甘特图显示颜色，默认值 `#00AEF3`（蓝色），从工艺路线工序配置中继承。用户可在排产时自定义修改颜色以区分不同工序的任务。

⑩ `status` 为任务状态，对应 MesProTaskStatusEnum 枚举：

| 状态值 | 枚举 | 说明 | 触发方式 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 创建任务 |
| 4 | `FINISHED` | 已完成 | 工单完成时级联完成 |
| 5 | `CANCELED` | 已取消 | 工单取消时级联取消 |

任务状态说明

与工单的状态流转不同，**生产任务没有独立的确认/完成/取消操作**。任务的终态由关联工单驱动：

- 工单**完成**时（`finishWorkOrder`），会级联完成该工单下所有未终态的任务。
- 工单**取消**时（`cancelWorkOrder`），会级联取消该工单下所有未终态的任务。

---

该表包含一个关联子表（注意：投料明细目前仅后端有接口实现，前端页面暂未集成）：

- `mes_pro_task_issue`（生产任务投料）：记录生产任务的投料明细，包含投料的物料、批次、数量等信息。

<a id="article-009-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 生产管理 -> 生产排产] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/pro/task` 目录。

排产页面的整体设计思路是：**以工艺路线的工序列表为导航，按工序维度分别管理该工序下的生产任务**。页面由三部分组成：搜索栏 + 甘特图预览 + 待排产工单列表。

<a id="article-009-甘特图预览"></a>

##### 甘特图预览

页面上方展示排产甘特图，以只读模式展示。甘特图在页面初始化时按默认筛选条件（`status=已确认, type=自行生产`）加载一次，后续搜索/重置操作仅刷新下方工单列表，不会联动刷新甘特图。其中工单为 project 行（父级），任务为 task 行（子级），通过不同颜色区分工序。

![管理后台 - 排产甘特图](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E6%8E%92%E4%BA%A7%E6%B5%81%E8%BD%AC%E5%8D%A1/%E6%8E%92%E4%BA%A7%E7%94%98%E7%89%B9%E5%9B%BE.png)

<a id="article-009-待排产工单列表"></a>

##### 待排产工单列表

下方展示已确认且为自行生产类型的工单列表（固定筛选 `status = 已确认, type = 自行生产`），以树形表格呈现父子工单关系。列表展示工单编码、名称、来源类型、来源单据编号、产品信息、工单数量、调整数量、已生产数量、客户信息、需求日期和排产状态。

![管理后台 - 待排产工单列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E6%8E%92%E4%BA%A7%E6%B5%81%E8%BD%AC%E5%8D%A1/%E5%BE%85%E6%8E%92%E4%BA%A7%E5%B7%A5%E5%8D%95%E5%88%97%E8%A1%A8.png)

<a id="article-009-排产"></a>

##### 排产

在工单列表中，点击「排产」按钮（仅在已确认状态的工单上显示），弹出排产对话框。

对话框上半部分以**只读方式**展示工单表头信息（编码、名称、来源、类型、产品、数量、客户、批次号、需求日期、状态等）。

对话框下半部分展示该工单关联产品的**工艺路线工序导航条**，按排序展示所有工序。点击不同工序，切换显示对应工序下的任务列表。用户通过【新增任务】按钮逐条创建生产任务，每次指定一个工作站及其排产参数（排产数量、开始时间、生产时长等）。

![管理后台 - 排产对话框](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E6%8E%92%E4%BA%A7%E6%B5%81%E8%BD%AC%E5%8D%A1/%E6%8E%92%E4%BA%A7%E5%AF%B9%E8%AF%9D%E6%A1%86.png)

工艺路线自动加载

打开排产对话框时，系统自动根据工单的产品编号查询关联的工艺路线及其工序列表。如果产品未配置工艺路线，会提示"当前产品未配置工艺路线，请先在工艺路线中维护"。

<a id="article-009-新增任务"></a>

##### 新增任务

在某道工序的任务列表中，点击【新增任务】按钮，弹出任务新增表单。系统自动带入工单、工艺路线、工序、产品等上下文参数（不在表单中显示），用户只需填写工作站、排产数量、开始时间和生产时长：

- **生产时长**：以工作日为单位（1 工作日 = 8 小时），输入后自动计算结束时间
- **甘特颜色**：默认从工艺路线工序配置继承，用户可按需调整

![管理后台 - 新增任务](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E6%8E%92%E4%BA%A7%E6%B5%81%E8%BD%AC%E5%8D%A1/%E6%96%B0%E5%A2%9E%E4%BB%BB%E5%8A%A1.png)

<a id="article-009-甘特图编辑"></a>

##### 甘特图编辑

在搜索栏右侧点击【甘特图编辑】按钮，跳转到独立的甘特图编辑页面（路由名 `MesProTaskGanttEdit`，源码文件为 `@/views/mes/pro/task/edit/index.vue`），支持通过拖拽方式直接调整任务的开始时间和持续时长，方便对整个工厂的多个工单进行统筹排产、合理分配产能。

![管理后台 - 甘特图编辑](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E6%8E%92%E4%BA%A7%E6%B5%81%E8%BD%AC%E5%8D%A1/%E7%94%98%E7%89%B9%E5%9B%BE%E7%BC%96%E8%BE%91.png)

<a id="article-009-完成工单"></a>

##### 完成工单

在排产对话框底部点击【完成】按钮，确认后会自动完成该工单及其下所有生产任务（级联更新为「已完成」状态）。完成后工单不可再排产。

★ **生产任务投料**（后端接口已实现，前端暂未集成）：由 `mes_pro_task_issue` 表存储，记录生产任务的投料明细。由 MesProTaskIssueController 提供接口。

mes_pro_task_issue 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_task_issue` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `task_id` bigint NOT NULL COMMENT '生产任务编号',
  `work_order_id` bigint DEFAULT NULL COMMENT '生产工单编号',
  `workstation_id` bigint DEFAULT NULL COMMENT '工作站编号',

  `source_doc_type` varchar(64) DEFAULT NULL COMMENT '来源单据类型',
  `source_doc_id` bigint NOT NULL COMMENT '来源单据编号',
  `source_line_id` bigint DEFAULT NULL COMMENT '来源单据行编号',
  `source_doc_code` varchar(64) DEFAULT NULL COMMENT '来源单据编码',

  `batch_code` varchar(64) DEFAULT NULL COMMENT '投料批次',

  `item_id` bigint DEFAULT NULL COMMENT '产品物料编号',
  `unit_measure_id` bigint DEFAULT NULL COMMENT '单位编号',

  `issued_quantity` decimal(12,2) DEFAULT '0.00' COMMENT '总投料数量',
  `available_quantity` decimal(12,2) DEFAULT '0.00' COMMENT '当前可用数量',
  `used_quantity` decimal(12,2) DEFAULT '0.00' COMMENT '当前使用数量',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 生产任务投料';
```

① `task_id` 关联 `mes_pro_task` 表的 `id` 字段，标识该投料记录属于哪个生产任务。

② `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段，冗余工单编号以便快速查询。

③ `source_doc_*` 系列字段记录投料的来源单据信息（如生产领料单），用于追溯物料从仓库到生产线的流转路径。

④ `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识投料的物料产品。`unit_measure_id` 关联 `mes_md_unit_measure` 表的 `id` 字段。

⑤ `issued_quantity` 为总投料数量，`available_quantity` 为当前可用数量，`used_quantity` 为当前已使用数量。业务约定 `available = issued - used`，但当前服务层为普通 CRUD，不会自动维护三者关系，需由调用方保证一致性。

<a id="article-009-_2-工序流转卡"></a>

### 2. 工序流转卡

工序流转卡，由 MesProCardController 提供接口。

<a id="article-009-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_card` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '流转卡编码',

  `work_order_id` bigint NOT NULL COMMENT '生产工单编号',

  `item_id` bigint NOT NULL COMMENT '产品物料编号',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',

  `transfered_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '流转数量',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 生产流转卡';
```

① `code` 为流转卡编码，支持手动输入或通过编码规则自动生成（点击「生成」按钮）。

② `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段，且要求工单处于**已确认**状态才能创建流转卡，详见 [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)。创建时还会校验 `item_id` 必须与工单的产品一致。

③ `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识流转跟踪的产品物料，详见 [《【基础】物料产品、分类、计量单位》](10-MES%20%E6%89%8B%E5%86%8C.md#article-003)。

④ `transfered_quantity` 为本批次的流转数量。

⑤ `status` 复用 MesProWorkOrderStatusEnum 枚举：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 1 | `CONFIRMED` | 已确认 | 完成、取消 |
| 2 | `FINISHED` | 已完成 | — |
| 3 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 已确认(1) ──完成──→ 已完成(2)
              │               │
              └──取消──→ 已取消(3) ←──取消──┘
```

- **创建**（`createCard`）：创建流转卡，初始状态为草稿。同时自动生成条码（`BarcodeBizTypeEnum.PROCARD`）。
- **提交**（`submitCard`）：草稿 → 已确认。校验流转卡为草稿状态后，直接更新状态为已确认。**提交后主表与工序记录均不可再修改**（前后端均校验草稿状态），因此工序记录需要在草稿编辑态维护完成。
- **完成**（`finishCard`）：已确认 → 已完成。
- **取消**（`cancelCard`）：后端支持草稿或已确认状态取消，已完成和已取消状态不允许取消；当前管理后台列表页仅对已确认状态展示【取消】按钮。

---

该表包含一个子表，在管理后台的新增/编辑弹窗中以分隔线下方的列表形式维护，在详情/完成弹窗中只读展示：

- `mes_pro_card_process`（工序记录）：记录产品在每道工序中的流转数据。

<a id="article-009-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 生产管理 -> 工序流转卡] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/pro/card` 目录。

<a id="article-009-列表"></a>

##### 列表

支持按流转卡编码、生产工单、产品、批次号等条件搜索。列表展示流转卡编码、工单编号、工单名称、批次号、产品物料信息、单位、流转数量、单据状态等。

![管理后台 - 流转卡列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E6%8E%92%E4%BA%A7%E6%B5%81%E8%BD%AC%E5%8D%A1/%E6%B5%81%E8%BD%AC%E5%8D%A1%E5%88%97%E8%A1%A8.png)

<a id="article-009-新增"></a>

##### 新增

点击【新增】按钮，弹出流转卡新增表单。主要填写流转卡编码（可点击「生成」按钮自动生成）、生产工单（仅显示已确认状态的工单）、产品、流转数量、批次号。新建成功后弹窗自动切换为编辑模式，并在表单下方展示工序记录列表。

![管理后台 - 流转卡新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E6%8E%92%E4%BA%A7%E6%B5%81%E8%BD%AC%E5%8D%A1/%E6%B5%81%E8%BD%AC%E5%8D%A1%E6%96%B0%E5%A2%9E.png)

<a id="article-009-修改"></a>

##### 修改

点击流转卡编码链接会进入详情弹窗；点击【编辑】按钮（仅草稿状态显示）才会进入修改表单。表单下方通过 `el-divider` 分隔展示**工序记录**列表。

![管理后台 - 流转卡修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E6%8E%92%E4%BA%A7%E6%B5%81%E8%BD%AC%E5%8D%A1/%E6%B5%81%E8%BD%AC%E5%8D%A1%E4%BF%AE%E6%94%B9.png)

★ **工序记录**（流转卡编辑弹窗下方）：由 `mes_pro_card_process` 表存储，记录产品在每道工序中的流转数据。由 MesProCardProcessController 提供接口。

mes_pro_card_process 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_card_process` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `card_id` bigint NOT NULL COMMENT '流转卡编号',

  `sort` int DEFAULT NULL COMMENT '序号',

  `process_id` bigint DEFAULT NULL COMMENT '工序编号',

  `input_time` datetime DEFAULT NULL COMMENT '进入工序时间',
  `output_time` datetime DEFAULT NULL COMMENT '出工序时间',

  `input_quantity` decimal(14,2) DEFAULT NULL COMMENT '投入数量',
  `output_quantity` decimal(14,2) DEFAULT NULL COMMENT '产出数量',
  `unqualified_quantity` decimal(14,2) DEFAULT NULL COMMENT '不合格品数量',

  `workstation_id` bigint DEFAULT NULL COMMENT '工位编号',

  `user_id` bigint DEFAULT NULL COMMENT '操作人编号',

  `ipqc_id` bigint DEFAULT NULL COMMENT '过程检验单编号',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`),
  KEY `idx_card_id` (`card_id`)
) ENGINE=InnoDB COMMENT='MES 流转卡工序记录';
```

① `card_id` 关联 `mes_pro_card` 表的 `id` 字段，标识该工序记录属于哪张流转卡。

② `sort` 为工序序号，决定工序记录在列表中的展示顺序。当前系统无基于该字段的工序执行控制逻辑。

③ `process_id` 关联 `mes_pro_process` 表的 `id` 字段，标识当前工序，详见 [《【生产】工序设置、工艺流程》](10-MES%20%E6%89%8B%E5%86%8C.md#article-007)。

④ `input_time` 为进入工序时间，`output_time` 为出工序时间，用于记录产品在该工序的停留时间。

⑤ `input_quantity` 为投入数量，`output_quantity` 为产出数量，`unqualified_quantity` 为不合格品数量。通过这三个字段追踪每道工序的质量损耗情况。

⑥ `workstation_id` 关联 `mes_md_workstation` 表的 `id` 字段，标识该工序在哪个工作站执行。

⑦ `user_id` 关联 `system_users` 表的 `id` 字段，标识该工序的操作人。

⑧ `ipqc_id` 为过程检验单编号，预留字段，用于后续对接 IPQC 检验模块。当前后端未校验该字段，前端也未提供维护入口，流转卡工序记录尚未与 IPQC 模块打通，详见 [《【质量】过程检验（IPQC）》](10-MES%20%E6%89%8B%E5%86%8C.md#article-026)。

<a id="article-009-提交"></a>

##### 提交

在编辑弹窗底部点击【提交】按钮（仅草稿状态显示）。系统校验流转卡为草稿状态后，直接更新状态为已确认。提交后流转卡主表和工序记录均不可再修改（后端通过 `validateCardExistsAndPrepare` 校验草稿状态）。

<a id="article-009-完成"></a>

##### 完成

流转卡处于已确认状态时，在列表页点击【完成】按钮或在弹窗中操作，将流转卡标记为已完成。

<a id="article-009-取消"></a>

##### 取消

在列表页点击【取消】按钮（当前仅已确认状态显示），需二次确认。取消后不可恢复。

[上一篇：【生产】生产工单](#article-008) · [下一篇：【生产】生产报工](#article-010) · [返回目录](#目录)

---

<a id="article-010"></a>

## 10. 【生产】生产报工

原文：[【生产】生产报工](https://cloud.iocoder.cn/mes/pro/feedback/)

生产报工模块，由 `my-music-module-mes` 后端模块的 `pro.feedback` 包实现，是生产管理中**记录实际产出、驱动库存变更**的核心环节。

生产报工是车间操作人员在完成某道工序的生产后，向系统提交实际生产数据的过程。每张报工单关联一个生产任务，记录本次报工的数量（合格品 + 不良品）、报工人、报工时间等信息，并指定审核人进行审批。审批通过后，系统会根据工序的**关键工序**和**质检工序**标识，执行不同的后续处理。

- **报工类型**：支持「自行报工」和「统一报工」两种方式，用于区分报工来源。当前实现中两种类型仅作为分类标签记录，不影响业务处理逻辑。
- **数量录入规则**：根据工序是否标记为质检工序（`checkFlag`），动态切换数量填写方式——质检工序只需填写报工数量（待质检拆分合格/不合格），非质检工序需分别填写合格品和不良品数量。
- **审批流程**：草稿 → 提交 → 审批中 → 审批通过/驳回。审批通过后，若工序配置了 BOM 则自动扣减物料库存（物料消耗）；关键非质检工序会即时生成产品产出入库并更新任务/工单数量；关键质检工序则先进入「待检验」状态，待 IPQC 完成后再入库和回写数量。
- **质检联动**：**关键质检工序**（`keyFlag` + `checkFlag` 同时为 true）的报工审批通过后进入「待检验」状态，由 IPQC 过程检验完成后回调拆分合格/不合格品，完成产出入库并更新任务/工单数量。非关键工序即使标记为质检工序，审批通过后也直接完结。

本文涉及表如下图所示：

![生产报工模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E6%8A%A5%E5%B7%A5/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-010-_1-生产报工"></a>

### 1. 生产报工

生产报工，由 MesProFeedbackController 提供接口。

<a id="article-010-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_feedback` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '报工单编号',

  `type` tinyint NOT NULL COMMENT '报工类型',
  `channel` varchar(64) DEFAULT NULL COMMENT '报工途径',
  `feedback_time` datetime DEFAULT NULL COMMENT '报工时间',

  `workstation_id` bigint NOT NULL COMMENT '工作站编号',
  `route_id` bigint NOT NULL COMMENT '工艺路线编号',
  `process_id` bigint NOT NULL COMMENT '工序编号',
  `work_order_id` bigint NOT NULL COMMENT '生产工单编号',
  `task_id` bigint NOT NULL COMMENT '生产任务编号',
  `item_id` bigint NOT NULL COMMENT '产品物料编号',

  `expire_date` datetime DEFAULT NULL COMMENT '过期日期',
  `lot_number` varchar(64) DEFAULT NULL COMMENT '生产批号',
  `scheduled_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '排产数量',

  `feedback_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '本次报工数量',
  `qualified_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '合格品数量',
  `unqualified_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '不良品数量',
  `uncheck_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '待检测数量',
  `labor_scrap_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '工废数量',
  `material_scrap_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '料废数量',
  `other_scrap_quantity` decimal(14,2) NOT NULL DEFAULT '0.00' COMMENT '其他废品数量',

  `feedback_user_id` bigint DEFAULT NULL COMMENT '报工用户编号',
  `approve_user_id` bigint DEFAULT NULL COMMENT '审核用户编号',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 生产报工';
```

① `type` 为报工类型，对应字典 `mes_pro_feedback_type`，枚举 MesProFeedbackTypeEnum（1=自行报工，2=统一报工）。当前实现中两种类型仅作为分类标签，不影响报工人指定或审批流程。

② `workstation_id` 关联 `mes_md_workstation` 表的 `id` 字段，标识报工的工作站，详见 [《【基础】车间设置、工作站设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-005)。后端会校验工作站绑定的工序必须与报工的工序一致。

③ `route_id` 关联 `mes_pro_route` 表的 `id` 字段，`process_id` 关联 `mes_pro_process` 表的 `id` 字段，标识报工所在的工艺路线和工序，详见 [《【生产】工序设置、工艺流程》](10-MES%20%E6%89%8B%E5%86%8C.md#article-007)。

④ `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段（要求工单为已确认状态），详见 [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)。

⑤ `task_id` 关联 `mes_pro_task` 表的 `id` 字段，标识报工对应的生产任务（要求任务未终态），详见 [《【生产】生产排产、工序流转卡》](10-MES%20%E6%89%8B%E5%86%8C.md#article-009)。后端还会校验任务的工单、工作站、工艺路线、工序、产品必须与报工一致。

⑥ `item_id` 关联 `mes_md_item` 表的 `id` 字段。前端选择任务后自动回填（`@NotNull` 要求传入），后端创建时会以任务的 `itemId` 覆盖传入值，确保与任务一致。详见 [《【基础】物料产品、分类、计量单位》](10-MES%20%E6%89%8B%E5%86%8C.md#article-003)。

⑦ 数量相关字段——根据工序是否标记为质检工序（`checkFlag`），录入规则不同：

**非质检工序**（`checkFlag = false`）：

| 字段 | 说明 |
| --- | --- |
| `qualified_quantity` | 合格品数量（用户填写） |
| `unqualified_quantity` | 不良品数量（用户填写，或由废品明细自动合计） |
| `feedback_quantity` | 报工数量 = 合格品 + 不良品（前端自动计算，只读） |
| `uncheck_quantity` | 固定为 0 |

不良品可进一步拆分为三种废品分类：

| 字段 | 说明 |
| --- | --- |
| `labor_scrap_quantity` | 工废数量（工艺操作不当导致的废品） |
| `material_scrap_quantity` | 料废数量（原材料质量问题导致的废品） |
| `other_scrap_quantity` | 其他废品数量 |

> 当 `unqualified_quantity > 0` 时，前端自动展开废品分类区域。修改废品明细时，不良品数量 = 工废 + 料废 + 其他，报工数量随之联动。

**质检工序**（`checkFlag = true`）：

| 字段 | 说明 |
| --- | --- |
| `feedback_quantity` | 报工数量（用户填写，必须 > 0） |
| `uncheck_quantity` | 待检测数量 = 报工数量（质检工序提交时自动设置） |
| `qualified_quantity` | 初始为 0，由 IPQC 质检完成后回写 |
| `unqualified_quantity` | 初始为 0，由 IPQC 质检完成后回写 |

⑧ `feedback_user_id` 为报工人编号，关联 `system_users` 表。创建报工时前端默认设置为当前登录用户，可手动修改为其他用户。提交后该字段保持用户指定的值，不会被系统覆盖。

⑨ `approve_user_id` 为审核人编号，关联 `system_users` 表。创建报工时由用户指定，作为该报工单的预设审批人。审批按钮仅对该审核人可见。

⑩ `status` 为报工状态，对应字典 `mes_pro_feedback_status`，枚举 MesProFeedbackStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 2 | `APPROVING` | 审批中 | 审批通过、驳回 |
| 3 | `UNCHECK` | 待检验 | —（等待 IPQC 回调） |
| 4 | `FINISHED` | 已完成 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 审批中(2) ──通过──┬──→ 已完成(4)           [非质检 / 非关键]
                                │       └──→ 待检验(3) ──IPQC回调──→ 已完成(4)  [关键+质检]
                                │
                                └──驳回──→ 草稿(0)
```

- **创建**（`createFeedback`）：创建报工单，初始状态为草稿。自动从任务中复制 `itemId`。
- **提交**（`submitFeedback`）：草稿 → 审批中。提交前若有修改先保存（保存时写入报工人和报工时间），提交仅推进状态。提交后表单主体不可再修改。
- **驳回**（`rejectFeedback`）：审批中 → 草稿。退回后可修改重新提交。
- **审批通过**（`approveFeedback`）：审批中 → 已完成（或待检验）。核心业务逻辑详见下方「审批通过处理流程」。

---

该模块涉及两个关联子表（由审批通过触发自动生成，非用户手动维护）：

- `mes_wm_item_consume_line`（物料消耗行）：审批通过后若工序配置了 BOM，自动生成消耗记录行。详见 [《【仓库】生产领料、生产退料、物料消耗》](10-MES%20%E6%89%8B%E5%86%8C.md#article-016)。
- `mes_wm_product_produce_line`（产品产出行）：关键工序审批通过后自动生成产出记录行。详见 [《【仓库】产品产出、产品入库》](10-MES%20%E6%89%8B%E5%86%8C.md#article-017)。

<a id="article-010-_1-2-审批通过处理流程"></a>

#### 1.2 审批通过处理流程

审批通过（`approveFeedback`）是报工模块最关键的业务方法，采用事务性处理。审批通过时会先查询当前工序的工序级 BOM（`mes_pro_route_product_bom`）：

- **若该工序配置了 BOM**，则自动生成物料消耗记录（`MesWmItemConsumeDO`）并执行库存扣减；
- 若未配置 BOM，则跳过物料消耗步骤。详见 [《【仓库】生产领料、生产退料、物料消耗》](10-MES%20%E6%89%8B%E5%86%8C.md#article-016)。

在此基础上，根据工序的**关键工序**（`keyFlag`）和**质检工序**（`checkFlag`）标识分为三种情况：

**① 关键工序 + 非质检工序**（最常见场景）

1. 生成产品产出单（`MesWmProductProduceDO`），按合格品/不合格品拆分明细行。
2. 自动完成产出入库（执行库存增加）。
3. 累加生产任务的已生产数量、合格品数量、不良品数量。
4. 累加生产工单的已生产数量。
5. 报工状态更新为「已完成」。

**② 关键工序 + 质检工序**

1. 生成产品产出单，质量状态为「待检验」。
2. 报工状态更新为「待检验」（`UNCHECK`），**不立即入库**。
3. 等待 IPQC 过程检验完成后回调（`updateProFeedbackWhenIpqcFinish`），拆分合格/不合格品行并完成入库。
4. 回写合格品/不合格品/废品数量到报工单，更新状态为「已完成」。

详见 [《【质量】过程检验（IPQC）》](10-MES%20%E6%89%8B%E5%86%8C.md#article-026)。

**③ 非关键工序**

不生成产出单，不更新任务/工单数量，直接标记为「已完成」。

关键工序 vs 质检工序

这两个标识定义在工艺路线工序表（`mes_pro_route_process`）上，详见 [《【生产】工序设置、工艺流程》](10-MES%20%E6%89%8B%E5%86%8C.md#article-007)。审批通过后的处理取决于两者的**组合**：

| `keyFlag` | `checkFlag` | 审批通过后行为 |
| --- | --- | --- |
| true | false | 即时生成产出单并入库，累加任务/工单数量，状态 → 已完成 |
| true | true | 生成待检产出行，状态 → 待检验（IPQC 回调后入库并回写数量） |
| false | — | 不生成产出单，不更新任务/工单数量，状态 → 已完成 |

<a id="article-010-_1-3-管理后台"></a>

#### 1.3 管理后台

对应 [MES 系统 -> 生产管理 -> 生产报工] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/pro/feedback` 目录。

<a id="article-010-列表"></a>

##### 列表

支持按报工单号、报工类型、生产工单、产品、状态、报工时间等条件搜索。列表展示报工单号、报工类型、工作站、工序、工单、产品信息、报工数量、报工人、审核人、状态等。

![管理后台 - 报工列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E6%8A%A5%E5%B7%A5/%E6%8A%A5%E5%B7%A5%E5%88%97%E8%A1%A8.png)

<a id="article-010-新增"></a>

##### 新增

点击【新增】按钮，弹出报工新增表单。主要填写报工单号（可点击「生成」自动生成）、报工类型、生产工单（仅已确认状态）、生产任务（根据工单过滤）。选择任务后自动填充工作站、工艺路线、工序、产品等信息。新建成功后弹窗自动切换为编辑模式。

![管理后台 - 报工新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E6%8A%A5%E5%B7%A5/%E6%8A%A5%E5%B7%A5%E6%96%B0%E5%A2%9E.png)

**报工数量**：根据当前工序的 `checkFlag` 标识动态切换录入方式：

- **非质检工序**（`checkFlag = false`）：显示「合格品数量」和「不良品数量」两个输入框，「报工数量」为只读自动合计。当不良品数量 > 0 时，自动展开废品分类区域（工废、料废、其他），修改废品明细会联动更新不良品数量和报工数量。
- **质检工序**（`checkFlag = true`）：只显示「报工数量」一个输入框，合格/不良品数量初始为 0。关键质检工序审批通过后由 IPQC 质检回调拆分；非关键质检工序直接完结，不拆分。

> 下方截图为非质检工序的报工数量区域。质检工序界面仅展示一个「报工数量」输入框，不显示合格品/不良品及废品分类区域。

![管理后台 - 报工数量区域（非质检工序）](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E6%8A%A5%E5%B7%A5/%E6%8A%A5%E5%B7%A5%E6%95%B0%E9%87%8F%E5%8C%BA%E5%9F%9F.png)

报工人/审核人：报工人默认为当前登录用户（可手动修改），审核人由用户手动指定。

<a id="article-010-修改"></a>

##### 修改

点击【编辑】按钮（仅草稿状态可编辑），弹出报工修改表单。弹窗标题为「编辑生产报工」，表单内容与新增一致，可修改所有字段。

![管理后台 - 报工修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E6%8A%A5%E5%B7%A5/%E6%8A%A5%E5%B7%A5%E4%BF%AE%E6%94%B9.png)

<a id="article-010-提交"></a>

##### 提交

在表单弹窗底部点击【提交】按钮（仅草稿状态时显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。提交仅将状态变更为「审批中」，报工人和报工时间在保存阶段已写入。

<a id="article-010-审批"></a>

##### 审批

在列表页点击【审批】按钮（仅审批中状态且审核人为当前用户时显示），弹出审批对话框。弹窗标题为「审批生产报工」，以只读方式展示报工详情，底部提供「通过」和「不通过」两个按钮。审批中状态下不会显示「BOM 物资消耗 / 产品产出」Tab（该 Tab 仅在待检验或已完成状态时出现）。

![管理后台 - 报工审批](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E6%8A%A5%E5%B7%A5/%E6%8A%A5%E5%B7%A5%E5%AE%A1%E6%89%B9.png)

- **通过**：执行审批通过逻辑，按工序标识分为三种结果：

  - **关键非质检工序**：若配置了工序级 BOM，先扣减物料库存；然后生成产品产出单并即时完成入库，累加生产任务和工单的已生产数量，报工状态更新为「已完成」，提示"报工单已审批完成"。
  - **关键质检工序**：若配置了工序级 BOM，先扣减物料库存；然后生成质量状态为「待检验」的产出行，报工状态更新为「待检验」（**不立即入库，不更新任务/工单数量**），提示"报工成功，请等待质量检验完成！"。后续由 IPQC 质检完成后回调拆分并入库。
  - **非关键工序**：若配置了工序级 BOM，扣减物料库存；不生成产出单，不更新任务/工单数量，直接标记为「已完成」。
- **不通过**（驳回）：报工状态回退为草稿，可修改后重新提交。

<a id="article-010-bom-物资消耗-产品产出"></a>

##### BOM 物资消耗 / 产品产出

在报工单处于**已完成**或**待检验**状态时，详情弹窗底部会展示两个 Tab 页：

![管理后台 - BOM物资消耗与产品产出](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E6%8A%A5%E5%B7%A5/%E6%8A%A5%E5%B7%A5%E6%B6%88%E8%80%97%E4%BA%A7%E5%87%BA.png)

★ **BOM 物资消耗**（报工详情 Tab）：以只读列表展示该报工单触发的物料消耗记录行，包含物资编码、名称、规格、消耗数量、单位、批次号等。数据来自 `mes_wm_item_consume_line` 表，详见 [《【仓库】生产领料、生产退料、物料消耗》](10-MES%20%E6%89%8B%E5%86%8C.md#article-016)。由 MesWmItemConsumeLineController 提供接口。

mes_wm_item_consume_line 表结构

```sql
CREATE TABLE `mes_wm_item_consume_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `consume_id` bigint NOT NULL COMMENT '消耗单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(14,2) NOT NULL COMMENT '消耗数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(128) DEFAULT NULL COMMENT '批次号',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 物料消耗行';
```

① `consume_id` 关联主表 `mes_wm_item_consume` 的 `id` 字段。

② `item_id` 为消耗物料，来自 BOM 配置。`quantity` = BOM 用料比例 × 报工数量，**由系统自动计算**。

![管理后台 - 产品产出](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E6%8A%A5%E5%B7%A5/%E6%8A%A5%E5%B7%A5%E4%BA%A7%E5%93%81%E4%BA%A7%E5%87%BA.png)

★ **产品产出**（报工详情 Tab）：以只读列表展示该报工单触发的产品产出记录行，包含物资编码、名称、规格、产出数量、单位、批次号、质量状态（合格/不合格/待检验）等。数据来自 `mes_wm_product_produce_line` 表，详见 [《【仓库】产品产出、产品入库》](10-MES%20%E6%89%8B%E5%86%8C.md#article-017)。由 MesWmProductProduceLineController 提供接口。

mes_wm_product_produce_line 表结构

```sql
CREATE TABLE `mes_wm_product_produce_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `produce_id` bigint NOT NULL COMMENT '产出单ID',
  `feedback_id` bigint NOT NULL COMMENT '报工记录ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '产出数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(255) DEFAULT NULL COMMENT '批次号',
  `expire_date` datetime DEFAULT NULL COMMENT '有效期',
  `lot_number` varchar(128) DEFAULT NULL COMMENT '批号',

  `quality_status` int DEFAULT NULL COMMENT '质量状态',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 产品产出行';
```

① `produce_id` 关联主表 `mes_wm_product_produce` 的 `id` 字段。`feedback_id` 关联报工记录。

② `item_id` 为产出物料（来自报工记录的产品），`quantity` 为产出数量。

③ `quality_status` 为质量状态，枚举 MesWmQualityStatusEnum：不需检验时按合格/不合格生成行（`PASS`/`FAIL`），需要 IPQC 时初始为 `PENDING`。

> 仅**关键工序**（`keyFlag = true`）的报工审批通过后才会生成产品产出数据。非关键工序的报工单虽然也会展示「产品产出」Tab，但该 Tab 内容为空，属于正常业务行为。

[上一篇：【生产】生产排产、工序流转卡](#article-009) · [下一篇：【生产】安灯配置、安灯呼叫](#article-011) · [返回目录](#目录)

---

<a id="article-011"></a>

## 11. 【生产】安灯配置、安灯呼叫

原文：[【生产】安灯配置、安灯呼叫](https://cloud.iocoder.cn/mes/pro/andon/)

安灯（Andon）模块，由 `my-music-module-mes` 后端模块的 `pro.andon` 包实现，是精益生产中用于**异常快速响应**的车间可视化管理工具。

当生产现场发生设备故障、物料短缺、质量异常等问题时，操作人员可通过安灯呼叫功能快速发起报警请求，系统按预设的呼叫原因自动带出**级别**信息，使管理人员能够及时响应并处理异常，减少生产停滞时间。

本模块由两部分组成：

- **安灯配置**：预定义呼叫原因列表及每种原因对应的级别、处置角色/处置人。处置角色和处置人用于配置维护，实际处置时仍需在处置弹窗中确认或填写。
- **安灯呼叫记录**：车间操作人员发起的每一次安灯呼叫，关联工作站、工单、工序等生产上下文信息，记录从发起到处置完成的全过程。

本文涉及表如下图所示：

![安灯模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%AE%89%E7%81%AF/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-011-_1-安灯配置"></a>

### 1. 安灯配置

安灯配置，由 MesProAndonConfigController 提供接口。

<a id="article-011-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_andon_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `reason` varchar(500) NOT NULL COMMENT '呼叫原因',
  `level` tinyint NOT NULL DEFAULT 3 COMMENT '级别',

  `handler_role_id` bigint DEFAULT NULL COMMENT '处置人角色编号',
  `handler_user_id` bigint DEFAULT NULL COMMENT '处置人编号',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 安灯呼叫配置';
```

① `level` 为安灯级别，对应字典 `mes_pro_andon_level`，枚举 MesProAndonLevelEnum（1=一级，2=二级，3=三级）。

② `handler_role_id` 关联 `system_role` 表的 `id` 字段，标识该类问题的处置人所属角色（如维修组长、质量主管等）。

③ `handler_user_id` 关联 `system_users` 表的 `id` 字段，标识该类问题的预设处置人，仅用于安灯配置维护与参考，当前不会在发起呼叫或处置时自动带入记录。当发起安灯呼叫时，由创建人手动选择呼叫原因（配置项），系统自动带出级别信息。

<a id="article-011-_1-2-管理后台"></a>

#### 1.2 管理后台

安灯配置没有独立的菜单页面，而是嵌入在安灯呼叫记录的列表页中，通过搜索栏的【安灯设置】按钮打开配置弹窗。

对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/pro/andon/config` 目录。

<a id="article-011-安灯设置弹窗"></a>

##### 安灯设置弹窗

在安灯呼叫列表页点击【安灯设置】按钮，弹出安灯配置管理弹窗。弹窗内以列表形式展示所有已配置的呼叫原因，支持新增、编辑、删除操作。保存时要求**处置角色和处置人至少填写一项**，否则保存会失败。

![管理后台 - 安灯设置](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%AE%89%E7%81%AF/%E5%AE%89%E7%81%AF%E8%AE%BE%E7%BD%AE.png)

<a id="article-011-_2-安灯呼叫记录"></a>

### 2. 安灯呼叫记录

安灯呼叫记录，由 MesProAndonRecordController 提供接口。

<a id="article-011-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_andon_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `config_id` bigint NOT NULL COMMENT '安灯配置编号',

  `workstation_id` bigint NOT NULL COMMENT '工作站编号',

  `user_id` bigint NOT NULL COMMENT '发起用户编号',

  `work_order_id` bigint DEFAULT NULL COMMENT '生产工单编号',
  `process_id` bigint DEFAULT NULL COMMENT '工序编号',

  `reason` varchar(500) NOT NULL COMMENT '呼叫原因',
  `level` tinyint NOT NULL DEFAULT 3 COMMENT '级别',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '处置状态',
  `handle_time` datetime DEFAULT NULL COMMENT '处置时间',
  `handler_user_id` bigint DEFAULT NULL COMMENT '处置人编号',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 安灯呼叫记录';
```

① `config_id` 关联 `mes_pro_andon_config` 表的 `id` 字段，标识本次呼叫选择的安灯配置。创建时会从配置中**快照** `reason` 和 `level` 到记录中，即使后续修改配置也不会影响已创建的记录。

② `workstation_id` 关联 `mes_md_workstation` 表的 `id` 字段（必填），标识安灯呼叫发生在哪个工作站，详见 [《【基础】车间设置、工作站设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-005)。

③ `user_id` 关联 `system_users` 表的 `id` 字段，标识安灯呼叫的发起人。创建时前端默认填充当前登录用户。

④ `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段（选填），标识呼叫时关联的生产工单（仅显示已确认状态的工单），详见 [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)。

⑤ `process_id` 关联 `mes_pro_process` 表的 `id` 字段（选填，仅显示已启用的工序），标识呼叫时关联的工序，详见 [《【生产】工序设置、工艺流程》](10-MES%20%E6%89%8B%E5%86%8C.md#article-007)。

⑥ `reason` 和 `level` 为快照字段，值从安灯配置中复制而来，不随配置的后续变更而变更，确保历史记录的准确性。

⑦ `status` 为处置状态，对应字典 `mes_pro_andon_status`，枚举 MesProAndonStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `ACTIVE` | 未处置 | 处置（保存/已处置）、删除 |
| 1 | `HANDLED` | 已处置 | — |

状态流转说明

```text
发起呼叫 ──→ 未处置(0) ──保存──→ 未处置(0)
                        │
                        └──已处置──→ 已处置(1)
```

- **发起呼叫**（`createAndonRecord`）：创建安灯记录，初始状态为「未处置」。系统自动从选中的安灯配置快照呼叫原因和级别。
- **保存**：在处置弹窗中填写处置时间、处置人、备注后点击【保存】，更新记录但**不变更状态**，仍保持「未处置」。适用于记录进展但尚未完全解决的场景。
- **已处置**：点击【已处置】按钮，将状态变更为「已处置」。要求必须填写处置时间和处置人。

⑧ `handle_time` 为处置时间，`handler_user_id` 为处置人编号。首次处置或字段为空时，前端默认填充当前时间和当前用户；已保存过的处置信息会保留原值，不会被覆盖。用户可修改。

<a id="article-011-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 生产管理 -> 安灯呼叫] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/pro/andon/record` 目录。

<a id="article-011-列表"></a>

##### 列表

支持按工作站、发起人、处置人、处理状态、发起时间范围等条件搜索。列表展示工作站编码/名称、工单编码、工序名称、发起人、发起时间、呼叫原因、级别、处理时间、处理人、处置状态等信息。

操作列根据状态动态展示按钮：

- **未处置**：处置、详情、删除
- **已处置**：详情

![管理后台 - 安灯呼叫列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%AE%89%E7%81%AF/%E5%AE%89%E7%81%AF%E5%91%BC%E5%8F%AB%E5%88%97%E8%A1%A8.png)

<a id="article-011-新增-发起呼叫"></a>

##### 新增（发起呼叫）

点击【新增】按钮，弹出安灯呼叫新增表单。主要填写工作站（必填）、发起人、生产工单（选填，仅显示已确认状态）、工序（选填）、呼叫原因（必填，选中后自动带出级别）。

![管理后台 - 发起安灯呼叫](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%AE%89%E7%81%AF/%E5%8F%91%E8%B5%B7%E5%AE%89%E7%81%AF%E5%91%BC%E5%8F%AB.png)

<a id="article-011-处置"></a>

##### 处置

在列表中点击【处置】按钮（仅未处置状态可操作），弹出处置弹窗。弹窗上半部分以只读方式展示呼叫信息，下半部分填写处置时间、处置人、备注。底部提供【保存】和【已处置】两个按钮。

![管理后台 - 安灯处置](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%AE%89%E7%81%AF/%E5%AE%89%E7%81%AF%E5%A4%84%E7%BD%AE.png)

[上一篇：【生产】生产报工](#article-010) · [下一篇：【生产】工作记录](#article-012) · [返回目录](#目录)

---

<a id="article-012"></a>

## 12. 【生产】工作记录

原文：[【生产】工作记录](https://cloud.iocoder.cn/mes/pro/work-record/)

工作记录模块，由 `my-music-module-mes` 后端模块的 `pro.workrecord` 包实现，用于管理车间操作人员与工作站之间的**上工/下工绑定关系**。

- 操作人员进入产线前，通过【上工】操作将自己绑定到某个工作站，表示"我现在在这个工位上工作"；离开时通过【下工】操作标记为已下工状态（快照表保留上一次工作站信息，不会清空）。
- 系统会记录每一次上下工事件，形成完整的人员出勤流水，便于管理人员追踪哪些人在哪些工位上工作过、何时上工/下工。

模块采用**快照 + 流水**的双表架构：

- **当前绑定状态**：快照表，每个用户最多一条记录，反映该用户最近一次操作的工作站及当前上工/下工状态。下工后 `workstation_id` **不会被清空**，仍保留上一次工作站信息。
- **上下工记录流水**：流水表，记录每一次上工/下工操作，形成完整的历史时间线。

本文涉及表如下图所示：

![工作记录模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E8%AE%B0%E5%BD%95/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-012-_1-当前绑定状态-快照表"></a>

### 1. 当前绑定状态（快照表）

当前绑定状态表用于存储每个用户**最新的**工作站绑定快照，由 MesProWorkRecordServiceImpl 内部维护，不由前端直接增删改。

<a id="article-012-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_work_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `user_id` bigint NOT NULL COMMENT '用户编号',

  `workstation_id` bigint NOT NULL COMMENT '工作站编号',

  `type` tinyint NOT NULL COMMENT '当前状态（1=上工 2=下工）',

  `clock_in_time` datetime DEFAULT NULL COMMENT '上工时间',
  `clock_out_time` datetime DEFAULT NULL COMMENT '下工时间',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_id` (`user_id`)
) ENGINE=InnoDB COMMENT='MES 当前绑定状态快照';
```

① `user_id` 关联 `system_users` 表的 `id` 字段，通过唯一索引 `uk_user_id` 保证每个用户最多一条记录。首次上工时插入，后续上工/下工均为更新。

② `workstation_id` 关联 `mes_md_workstation` 表的 `id` 字段，记录用户最近一次操作的工作站，详见 [《【基础】车间设置、工作站设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-005)。**下工时不会清空该字段**，仅更新 `type` 和 `clock_out_time`。

③ `type` 为当前状态，枚举 MesProWorkRecordTypeEnum（1=上工，2=下工）。上工时设置为 1，下工时设置为 2。

④ `clock_in_time` 和 `clock_out_time` 记录最近一次上工/下工的时间。**上工时**系统更新 `clock_in_time`，`clock_out_time` 保留上一次下工时间不变；**下工时**系统写入 `clock_out_time`。

<a id="article-012-_2-上下工记录流水"></a>

### 2. 上下工记录流水

上下工记录流水，由 MesProWorkRecordController 提供接口。每一次上工/下工操作都会在流水表中追加一条记录，构成完整的历史时间线。

<a id="article-012-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_pro_work_record_log` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `user_id` bigint NOT NULL COMMENT '用户编号',

  `workstation_id` bigint NOT NULL COMMENT '工作站编号',

  `type` tinyint NOT NULL COMMENT '操作类型（1=上工 2=下工）',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 上下工记录流水';
```

① `user_id` 关联 `system_users` 表的 `id` 字段，标识执行上工/下工操作的用户。

② `workstation_id` 关联 `mes_md_workstation` 表的 `id` 字段，标识本次操作关联的工作站，详见 [《【基础】车间设置、工作站设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-005)。

③ `type` 为操作类型，枚举 MesProWorkRecordTypeEnum（1=上工，2=下工）。

上工/下工业务流程

```text
用户A 上工(工作站X) ──→ 快照表：插入/更新为上工状态
                      流水表：追加一条「上工」记录

用户A 下工 ──────────→ 快照表：更新为下工状态
                      流水表：追加一条「下工」记录

用户A 再次上工(工作站Y) → 快照表：更新工作站为Y，状态为上工
                        流水表：追加一条「上工」记录
```

- **上工**（`clockInWorkRecord`）：校验工作站存在 → 校验用户未处于上工状态（防止重复上工） → 写入上工流水 → 更新快照表（首次则插入，非首次则更新工作站、状态、`clock_in_time`，`clock_out_time` 保留不变）。
- **下工**（`clockOutWorkRecord`）：校验用户处于上工状态 → 写入下工流水 → 更新快照表状态为下工，记录 `clock_out_time`。

<a id="article-012-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 生产管理 -> 工作记录] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/pro/workrecord` 目录。

<a id="article-012-我的工作站状态栏"></a>

##### 我的工作站状态栏

页面顶部有一个横向状态栏（WorkRecordStatusBar.vue），显示当前登录用户的工作站绑定状态：

- **已上工**：显示绑定的工作站编码和名称（绿色标签），以及上工时间。右侧提供【下工】按钮，点击后二次确认即可解绑。
- **未上工**：显示「当前未上工」（灰色标签）。右侧提供【上工】按钮，点击后弹出工作站选择器，选择目标工作站后点击【确认上工】完成绑定。

上工/下工操作完成后，状态栏会自动刷新，同时触发下方流水列表重新加载。

![管理后台 - 工作记录状态栏](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E8%AE%B0%E5%BD%95/%E5%B7%A5%E4%BD%9C%E8%AE%B0%E5%BD%95%E7%8A%B6%E6%80%81%E6%A0%8F.png)

<a id="article-012-列表"></a>

##### 列表

状态栏下方为上下工记录流水列表。支持按用户、工作站、操作类型、操作时间范围等条件搜索。列表展示编号、用户、工作站编码、工作站名称、操作类型（上工/下工）、创建时间等信息。

![管理后台 - 工作记录列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%94%9F%E4%BA%A7%E7%AE%A1%E7%90%86/%E5%B7%A5%E4%BD%9C%E8%AE%B0%E5%BD%95/%E5%B7%A5%E4%BD%9C%E8%AE%B0%E5%BD%95%E5%88%97%E8%A1%A8.png)

[上一篇：【生产】安灯配置、安灯呼叫](#article-011) · [下一篇：【仓库】仓库与库区库位、条码赋码、SN码](#article-013) · [返回目录](#目录)

---

<a id="article-013"></a>

## 13. 【仓库】仓库与库区库位、条码赋码、SN码

原文：[【仓库】仓库与库区库位、条码赋码、SN码](https://cloud.iocoder.cn/mes/wm/warehouse-setup/)

仓库基础设置模块，由 `my-music-module-mes` 后端模块的 `wm.warehouse`、`wm.barcode`、`wm.sn` 包实现，是仓储管理的**基础设施层**，为所有出入库单据和库存管理提供底层支撑。

本文涉及三个子模块：

- **仓库与库区库位**：建立 `仓库 → 库区 → 库位` 的三级空间层次结构。出入库单据通常在单据头指定仓库，具体的库区和库位根据业务场景选填。系统还内置了一个**虚拟线边库**（首次访问时自动初始化），用于生产领料场景的在制品管理。
- **条码赋码**：为仓库、库位、物料、工单等各类业务对象生成条码（二维码/条形码），支持通过配置模板自动或手动赋码，前端根据条码内容渲染条码图片。
- **SN 码**：为产品物料生成唯一的序列号（Serial Number），按批次方式批量生成，支持分组管理和导出。

本文涉及表如下图所示：

![仓库基础设置模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BB%93%E5%BA%93%E5%9F%BA%E7%A1%80/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-013-_1-仓库与库区库位"></a>

### 1. 仓库与库区库位

仓库与库区库位构成 MES 仓储管理的三级空间层次，分别由 MesWmWarehouseController、MesWmWarehouseLocationController、MesWmWarehouseAreaController 提供接口。

仓库三级层次结构

```text
仓库（Warehouse）
  └── 库区（Location）
        └── 库位（Area）
```

- **仓库**：最高级别的空间划分，代表一个物理仓库，如"成品仓"、"原材料仓"。
- **库区**：仓库内的功能区域划分，如"A 区"、"B 区"。
- **库位**：最小的存储单元，对应一个具体的货架/货位，如"A-01-01"。

出入库单据通常在单据头指定**仓库**，具体的**库区**和**库位**根据业务场景选填（部分单据行的 SaveReqVO 并不包含这些字段，校验逻辑也允许为空）。

如果工厂在管理过程中并未细分库区、库位，可约定每个仓库仅维护一个通用库区，每个库区仅维护一个通用库位即可。

<a id="article-013-_1-1-仓库表结构"></a>

#### 1.1 仓库表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_warehouse` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '仓库编码',
  `name` varchar(255) NOT NULL COMMENT '仓库名称',
  `address` varchar(255) DEFAULT NULL COMMENT '仓库地址',
  `area` decimal(14,2) DEFAULT NULL COMMENT '面积',

  `charge_user_id` bigint DEFAULT NULL COMMENT '负责人用户编号',

  `frozen` tinyint(1) NOT NULL DEFAULT '0' COMMENT '是否冻结',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 仓库';
```

① `charge_user_id` 关联 `system_users` 表的 `id` 字段，标识仓库负责人。

② `frozen` 为冻结标识。冻结后该仓库下的所有出入库操作将受到限制。

虚拟线边库

系统内置一个编码为 `WIP_VIRTUAL_WAREHOUSE` 的**虚拟线边库**，在首次按虚拟编码取数时由 MesWmWarehouseServiceImpl 的 `getWarehouseByCode` 方法自动初始化创建，无需 SQL 脚本。

**业务背景**：在线边库模式下，物料从总仓库发放到车间，但未被工序消耗前，这部分物料属于在制品（WIP）。虚拟线边库在不增加物理库位管理复杂度的前提下，防止生产报工被负库存阻塞。

虚拟线边库同时配套虚拟库区（`WIP_VIRTUAL_LOCATION`）和虚拟库位（`WIP_VIRTUAL_AREA`），构成完整的三级层次。 创建时会级联初始化：MesWmWarehouseAreaServiceImpl 的 `getWarehouseAreaByCode` → MesWmWarehouseLocationServiceImpl 的 `getWarehouseLocationByCode` → MesWmWarehouseServiceImpl 的 `getWarehouseByCode`，确保仓库、库区、库位三级结构同时就绪。

<a id="article-013-_1-2-库区表结构"></a>

#### 1.2 库区表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_warehouse_location` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '库区编码',
  `name` varchar(255) NOT NULL COMMENT '库区名称',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',

  `area` decimal(14,2) DEFAULT NULL COMMENT '面积',

  `frozen` tinyint(1) NOT NULL DEFAULT '0' COMMENT '是否冻结',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 库区';
```

① `warehouse_id` 关联 `mes_wm_warehouse` 表的 `id` 字段，标识该库区所属的仓库。库区是仓库的下级层次。

② `frozen` 为冻结标识。冻结后该库区下的所有出入库操作将受到限制。

<a id="article-013-_1-3-库位表结构"></a>

#### 1.3 库位表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_warehouse_area` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '库位编码',
  `name` varchar(255) NOT NULL COMMENT '库位名称',

  `location_id` bigint NOT NULL COMMENT '库区编号',

  `area` decimal(14,2) DEFAULT NULL COMMENT '面积',
  `max_load` decimal(14,2) DEFAULT NULL COMMENT '最大载重',
  `position_x` int DEFAULT NULL COMMENT '位置 X',
  `position_y` int DEFAULT NULL COMMENT '位置 Y',
  `position_z` int DEFAULT NULL COMMENT '位置 Z',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

  `frozen` tinyint(1) NOT NULL DEFAULT '0' COMMENT '是否冻结',

  `allow_item_mixing` tinyint(1) NOT NULL DEFAULT '1' COMMENT '是否允许物料混放',
  `allow_batch_mixing` tinyint(1) NOT NULL DEFAULT '1' COMMENT '是否允许批次混放',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 库位';
```

① `location_id` 关联 `mes_wm_warehouse_location` 表的 `id` 字段，标识该库位所属的库区。库位是库区的下级层次。

② `status` 为库位状态，对应 CommonStatusEnum 枚举。

③ `frozen` 为冻结标识。冻结后该库位的出入库操作将受到限制。

④ `allow_item_mixing` 为是否允许物料混放。关闭时同一个库位只能存放同一种物料。

⑤ `allow_batch_mixing` 为是否允许批次混放。关闭时同一库位只能存放同一批次的物料。

<a id="article-013-_1-4-管理后台"></a>

#### 1.4 管理后台

仓库设置对应 [MES 系统 -> 仓库管理 -> 仓库设置] 菜单，库区和库位页面分别由仓库列表和库区列表的操作列按钮逐级下钻进入（非左侧独立菜单项）。前端对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/warehouse` 目录。

<a id="article-013-仓库列表"></a>

##### 仓库列表

支持按仓库编码、仓库名称等条件搜索。列表展示仓库编码、名称、地址、面积、负责人、冻结状态等信息。新增/修改时填写仓库编码、名称、地址、面积、负责人、是否冻结等。

![管理后台 - 仓库列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BB%93%E5%BA%93%E5%9F%BA%E7%A1%80/%E4%BB%93%E5%BA%93%E5%88%97%E8%A1%A8.png)

<a id="article-013-库区列表"></a>

##### 库区列表

库区页面由仓库列表的操作列【库区】按钮进入，自动定位到当前仓库。支持按库区编码、库区名称等条件搜索。列表展示库区编码、名称、面积、冻结状态等信息。新增/修改时所属仓库由上级上下文自动关联。

![管理后台 - 库区列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BB%93%E5%BA%93%E5%9F%BA%E7%A1%80/%E5%BA%93%E5%8C%BA%E5%88%97%E8%A1%A8.png)

<a id="article-013-库位列表"></a>

##### 库位列表

库位页面由库区列表的操作列【库位】按钮进入，自动定位到当前仓库/库区。支持按库位编码、库位名称、位置 X/Y/Z 等条件搜索。列表展示库位编码、名称、面积、最大载重、位置坐标、状态、冻结标识等信息。新增/修改时所属仓库和库区由上级上下文自动关联，并可设置是否允许物料混放、批次混放。

![管理后台 - 库位列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BB%93%E5%BA%93%E5%9F%BA%E7%A1%80/%E5%BA%93%E4%BD%8D%E5%88%97%E8%A1%A8.png)

<a id="article-013-_2-条码赋码"></a>

### 2. 条码赋码

条码赋码由**条码配置**和**条码清单**两部分组成。条码配置定义各业务类型的条码生成规则，条码清单存储实际生成的每一条条码记录。分别由 MesWmBarcodeConfigController 和 MesWmBarcodeController 提供接口。

<a id="article-013-_2-1-条码配置表结构"></a>

#### 2.1 条码配置表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_barcode_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `format` tinyint NOT NULL COMMENT '条码格式',

  `biz_type` smallint NOT NULL COMMENT '业务类型',

  `content_format` varchar(255) NOT NULL COMMENT '内容格式模板',
  `content_example` varchar(255) DEFAULT NULL COMMENT '内容样例',

  `auto_generate_flag` bit(1) NOT NULL DEFAULT b'1' COMMENT '是否自动生成',

  `default_template` varchar(255) DEFAULT NULL COMMENT '默认打印模板',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 条码配置';
```

① `format` 为条码格式，枚举 BarcodeFormatEnum（1=二维码 QR_CODE，2=EAN13，3=CODE39，4=UPC-A）。

② `biz_type` 为业务类型，枚举 BarcodeBizTypeEnum，定义了可以赋码的业务对象。

同一租户下同一 `biz_type` 只能有一条条码配置（通过 MesWmBarcodeConfigServiceImpl 的 `validateBarcodeConfigBizTypeUnique` 方法在创建和修改时做唯一性校验，数据库同时有唯一索引保证）。涵盖仓库、库区、库位、物料、工单、设备、供应商、客户、工作站等多种业务对象。

③ `content_format` 为内容格式模板，支持 `{BUSINESSCODE}` 占位符。生成条码内容时，系统将 `{BUSINESSCODE}` 替换为实际的业务编码。例如配置 `ITEM-{BUSINESSCODE}`，当物料编码为 `M001` 时，生成的条码内容为 `ITEM-M001`。

④ `auto_generate_flag` 为是否自动生成，默认开启。开启后，当创建相应业务对象（如创建物料）时，系统会自动调用 `autoGenerateBarcode` 方法生成条码记录，无需手动操作。

⑤ `default_template` 为默认打印模板（预留字段，暂未使用）。

⑥ `status` 为启用状态，对应 CommonStatusEnum 枚举。

<a id="article-013-_2-2-条码清单表结构"></a>

#### 2.2 条码清单表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_barcode` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `config_id` bigint DEFAULT NULL COMMENT '条码配置编号',

  `format` tinyint NOT NULL COMMENT '条码格式',

  `biz_type` smallint NOT NULL COMMENT '业务类型',
  `biz_id` bigint NOT NULL COMMENT '业务编号',
  `biz_code` varchar(64) DEFAULT NULL COMMENT '业务编码',
  `biz_name` varchar(255) DEFAULT NULL COMMENT '业务名称',

  `content` varchar(255) NOT NULL COMMENT '条码内容',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 条码清单';
```

① `config_id` 关联 `mes_wm_barcode_config` 表的 `id` 字段，标识生成该条码所使用的配置。创建时自动根据 `biz_type` 匹配对应的条码配置。

② `format` 为条码格式，从条码配置中自动带入。前端根据此字段决定渲染二维码还是条形码。

③ `biz_type`、`biz_id`、`biz_code`、`biz_name` 为关联的业务对象标识。同一 `biz_type + biz_id` 组合唯一，同一 `content` 也全局唯一（均通过 MesWmBarcodeServiceImpl 的 `validateBarcodeUnique` 和 `generateAndValidateContent` 方法在常规流程下由 Service 层校验）。

④ `content` 为条码内容，核心字段。前端根据此内容生成条码图片。如果前端未传递，系统会根据条码配置的 `content_format` 模板和 `biz_code` 自动生成。

⑤ `status` 为启用状态，对应 CommonStatusEnum 枚举。

<a id="article-013-_2-3-管理后台"></a>

#### 2.3 管理后台

条码清单对应 [MES 系统 -> 仓库管理 -> 赋能管理] 菜单，条码配置是一个**隐藏路由**（`visible=0`），通过赋能管理页面工具栏的【条码设置】按钮 `push({ name: 'MesWmBarcodeConfig' })` 进入，左侧菜单不单独展示。

前端分别对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/barcode`（条码清单）和 `@/views/mes/wm/barcode/config`（条码配置）目录。

<a id="article-013-条码配置列表"></a>

##### 条码配置列表

展示所有条码配置，包含条码格式、业务类型、内容格式模板、内容样例、是否自动生成、启用状态等。

![管理后台 - 条码配置列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BB%93%E5%BA%93%E5%9F%BA%E7%A1%80/%E6%9D%A1%E7%A0%81%E9%85%8D%E7%BD%AE%E5%88%97%E8%A1%A8.png)

<a id="article-013-条码清单列表"></a>

##### 条码清单列表

支持按业务类型、业务编码、业务名称、条码内容等条件搜索。列表展示条码格式、业务类型、条码内容、业务编码/名称、状态等信息。

![管理后台 - 条码清单列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BB%93%E5%BA%93%E5%9F%BA%E7%A1%80/%E6%9D%A1%E7%A0%81%E6%B8%85%E5%8D%95%E5%88%97%E8%A1%A8.png)

<a id="article-013-生成条码内容"></a>

##### 生成条码内容

通过 MesWmBarcodeController 的 `generateBarcodeContent` 方法，传入业务类型（`bizType`）和业务编码（`bizCode`），系统使用对应配置的内容格式模板生成条码内容字符串，前端表单在选择业务对象后自动调用该接口。

例如：`bizType=600`（物料）、`bizCode=M001`，若配置模板为 `ITEM-{BUSINESSCODE}`，则返回 `ITEM-M001`。

<a id="article-013-_3-sn-码"></a>

### 3. SN 码

SN 码（Serial Number，序列号），由 MesWmSnController 提供接口。

<a id="article-013-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_sn` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `uuid` varchar(64) DEFAULT NULL COMMENT '批次 UUID',

  `code` varchar(64) NOT NULL COMMENT 'SN 码',

  `item_id` bigint NOT NULL COMMENT '物料编号',

  `batch_code` varchar(100) DEFAULT NULL COMMENT '批次号',

  `work_order_id` bigint DEFAULT NULL COMMENT '生产工单编号',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES SN 码';
```

① `uuid` 为批次 UUID，标记同一批次生成的 SN 码。每次调用生成接口时，系统自动生成一个 UUID 作为批次标识，方便按批次管理（分组展示、按批次导出、按批次删除）。

② `code` 为 SN 码，唯一标识一个产品个体。由编码规则自动生成。

③ `item_id` 关联 `mes_md_item` 表的 `id` 字段（必填），标识该 SN 码对应的产品物料，详见 [《【基础】物料产品、分类、计量单位》](10-MES%20%E6%89%8B%E5%86%8C.md#article-003)。

④ `batch_code` 为批次号（选填），可关联批次管理。

⑤ `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段（选填），标识该 SN 码关联的生产工单。目前仅作为信息标识存储，暂未在业务流程中引用。

<a id="article-013-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [MES 系统 -> 仓库管理 -> SN 码] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/sn` 目录。

<a id="article-013-列表-分组视图"></a>

##### 列表（分组视图）

SN 码列表采用**分组视图**展示，以批次 UUID 为维度聚合显示。每条分组记录展示：物料编码/名称/规格、单位、批次号、SN 数量、生成时间。支持按 SN 码、物料、批次号、创建时间等条件搜索。

操作列提供：导出明细（导出该批次所有 SN 码的 Excel）、删除（按批次 UUID 批量删除）。

![管理后台 - SN码分组列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BB%93%E5%BA%93%E5%9F%BA%E7%A1%80/SN%E7%A0%81%E5%88%97%E8%A1%A8.png)

<a id="article-013-生成-sn-码"></a>

##### 生成 SN 码

点击【生成 SN 码】按钮，弹出生成表单，填写物料（必填）、批次号（选填）、生成数量（1~1000）。

系统在一次事务中批量生成指定数量的 SN 码，所有码共享同一个批次 UUID。每条 SN 码通过编码规则自动生成唯一编号。

![管理后台 - 生成SN码](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BB%93%E5%BA%93%E5%9F%BA%E7%A1%80/%E7%94%9F%E6%88%90SN%E7%A0%81.png)

<a id="article-013-批量删除"></a>

##### 批量删除

按批次 UUID 删除同批次的所有 SN 码。

[上一篇：【生产】工作记录](#article-012) · [下一篇：【仓库】批次管理、库存现有量、库存事务](#article-014) · [返回目录](#目录)

---

<a id="article-014"></a>

## 14. 【仓库】批次管理、库存现有量、库存事务

原文：[【仓库】批次管理、库存现有量、库存事务](https://cloud.iocoder.cn/mes/wm/stock/)

库存核心模块，由 `my-music-module-mes` 后端模块的 `wm.batch`、`wm.materialstock`、`wm.transaction` 包实现，构成仓储管理的**数据引擎层**，为所有出入库单据提供批次追溯、库存增减和事务流水记录能力。

本文涉及三个子模块：

- **批次管理**：为启用批次管理的物料生成唯一的批次编码，记录批次的生产日期、有效期、供应商、生产工单等多维追溯信息。批次编码由编码规则自动生成，批次属性由物料级别的「批次配置」动态控制哪些字段必填。
- **库存现有量**：即库存台账，按 `物料 + 仓库 + 库区 + 库位 + 批次` 五维组合键聚合当前在库数量。不允许手工维护，由库存事务引擎自动增减。
- **库存事务**：记录每一笔库存增减事件的流水日志。所有出入库单据（采购入库、生产领料、销售出库、调拨等）完成时，都通过统一的事务服务写入流水并同步更新库存台账。事务流水只读，不允许人工维护。

本文涉及表如下图所示：

![库存核心模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E6%A0%B8%E5%BF%83/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-014-_1-批次管理"></a>

### 1. 批次管理

批次管理，由 MesWmBatchController 提供接口。

<a id="article-014-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_batch` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '批次ID',
  `code` varchar(64) NOT NULL COMMENT '批次编码',
  `item_id` bigint NOT NULL COMMENT '物料ID',

  `produce_date` datetime DEFAULT NULL COMMENT '生产日期',
  `expire_date` datetime DEFAULT NULL COMMENT '有效期',
  `receipt_date` datetime DEFAULT NULL COMMENT '入库日期',

  `vendor_id` bigint DEFAULT NULL COMMENT '供应商ID',
  `client_id` bigint DEFAULT NULL COMMENT '客户ID',
  `sales_order_code` varchar(64) DEFAULT NULL COMMENT '销售订单编号',
  `purchase_order_code` varchar(64) DEFAULT NULL COMMENT '采购订单编号',

  `work_order_id` bigint DEFAULT NULL COMMENT '生产工单ID',
  `task_id` bigint DEFAULT NULL COMMENT '生产任务ID',
  `workstation_id` bigint DEFAULT NULL COMMENT '工作站ID',
  `tool_id` bigint DEFAULT NULL COMMENT '工具ID',
  `mold_id` bigint DEFAULT NULL COMMENT '模具ID',

  `lot_number` varchar(128) DEFAULT NULL COMMENT '生产批号',
  `quality_status` int DEFAULT NULL COMMENT '质量状态',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 批次管理';
```

① `item_id` 关联 `mes_md_item` 表的 `id` 字段（必填），标识该批次对应的物料，详见 [《【基础】物料产品、分类、计量单位》](10-MES%20%E6%89%8B%E5%86%8C.md#article-003)。

② 日期维度字段：`produce_date`（生产日期）、`expire_date`（有效期）、`receipt_date`（入库日期），`lot_number`（生产批号），用于质量追溯和保质期管理。

③ 供应链维度字段：`vendor_id`（供应商）、`client_id`（客户）、`sales_order_code`（销售订单编号）、`purchase_order_code`（采购订单编号），用于供应链追溯。

④ 生产维度字段：`work_order_id`（生产工单）、`task_id`（生产任务）、`workstation_id`（工作站）、`tool_id`（工具）、`mold_id`（模具），用于生产追溯。

⑤ `quality_status` 为质量状态，对应字典 `mes_wm_quality_status`，枚举 MesWmQualityStatusEnum（0=待检验，1=合格，2=不合格）。

批次配置驱动的动态必填

批次表的字段非常多，但实际使用时**并非所有字段都必填**。哪些字段必填由物料级别的「批次配置」（`mes_md_item_batch_config`）控制。

例如某物料配置了 `produce_date_flag = true`、`vendor_flag = true`，则创建该物料的批次时，生产日期和供应商为必填，其他字段可选。

调用 MesWmBatchServiceImpl 的 `getOrGenerateBatchCode` 方法时，系统会：

1. 检查物料是否启用批次管理（`batch_flag`），未开启则直接返回 null。
2. 读取物料批次配置，根据各 flag 校验必填字段。
3. 通过组合键查询是否已存在匹配的批次，存在则复用；不存在则自动生成新编码并创建，最后为新批次自动生成条码。

这确保了批次的**唯一性**和**可追溯性**，同时避免了重复创建。

<a id="article-014-_1-2-管理后台"></a>

#### 1.2 管理后台

当前前端无独立批次管理列表页；批次详情通过 `BatchForm.vue` 弹窗查看（在库存现有量页面点击批次号链接即可打开）。后端 MesWmBatchController 提供详情查询（`get`）、分页查询（`page`）和正反向追溯查询（`forward-list`/`backward-list`）接口；**批次新增由业务单据调用 `getOrGenerateBatchCode` 自动生成，不提供人工新增/修改/删除入口**。

<a id="article-014-批次追溯"></a>

##### 批次追溯

批次追溯功能的独立菜单在 [MES 系统 -> 质量管理 -> 批次追溯]，对应 `@/views/mes/qc/batchtrace` 目录。通过 MesWmBatchServiceImpl 的 `getForwardBatchList` 和 `getBackwardBatchList` 方法，递归查询关联批次链（最大递归深度 20 层，防止极端场景性能问题）。

![管理后台 - 批次追溯列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E6%A0%B8%E5%BF%83/%E6%89%B9%E6%AC%A1%E8%BF%BD%E6%BA%AF%E5%88%97%E8%A1%A8.png)

选中一条批次记录后，可查看正向追溯和反向追溯结果：

- **正向追溯**（查询下游）：查询当前批次的物料被哪些工单消耗，最终产出了哪些批次的产品。追溯路径：领料明细 → 领料单 → 报工记录 → 生产入库单 → 生产入库行。
- **反向追溯**（查询上游）：查询当前批次的产品在生产过程中使用了哪些批次的原料。追溯路径：生产入库明细 → 生产入库单 → 领料单 → 领料明细。

例如：追溯产品批次 `B2024001`，正向追溯可查到它被用于生产了哪些下游成品批次；反向追溯可查到生产它时消耗了哪些原料批次，从而实现质量问题的全链路定位。

![管理后台 - 批次详情（正向追溯）](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E6%A0%B8%E5%BF%83/%E6%89%B9%E6%AC%A1%E8%AF%A6%E6%83%85-%E6%AD%A3%E5%90%91%E8%BF%BD%E6%BA%AF.png)

![管理后台 - 批次详情（反向追溯）](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E6%A0%B8%E5%BF%83/%E6%89%B9%E6%AC%A1%E8%AF%A6%E6%83%85-%E5%8F%8D%E5%90%91%E8%BF%BD%E6%BA%AF.png)

<a id="article-014-_2-库存现有量"></a>

### 2. 库存现有量

库存现有量（库存台账），由 MesWmMaterialStockController 提供接口。

<a id="article-014-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_material_stock` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `quantity` decimal(14,4) NOT NULL DEFAULT '0.0000' COMMENT '在库数量',
  `receipt_time` datetime DEFAULT NULL COMMENT '入库时间',
  `vendor_id` bigint DEFAULT NULL COMMENT '供应商编号',

  `item_type_id` bigint DEFAULT NULL COMMENT '物料分类编号',
  `item_id` bigint NOT NULL COMMENT '物料编号',

  `batch_id` bigint DEFAULT NULL COMMENT '批次编号',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `location_id` bigint DEFAULT NULL COMMENT '库区编号',
  `area_id` bigint DEFAULT NULL COMMENT '库位编号',

  `frozen` bit(1) DEFAULT b'0' COMMENT '是否冻结',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 库存台账';
```

① `quantity` 为当前在库数量。该字段**只能通过库存事务引擎更新**，不允许手工修改。更新时采用 CAS（Compare and Set）机制防止并发竞争，并可选择是否允许负库存。

② `item_type_id` 关联 `mes_md_item_type` 表的 `id` 字段（冗余字段）；`item_id` 关联 `mes_md_item` 表的 `id` 字段。

③ `batch_id` 关联 `mes_wm_batch` 表的 `id` 字段；`batch_code` 冗余批次编码，方便查询展示。

④ `warehouse_id`、`location_id`、`area_id` 分别关联仓库、库区、库位表，构成库存的空间维度，详见 [《【仓库】仓库与库区库位、条码赋码、SN码》](10-MES%20%E6%89%8B%E5%86%8C.md#article-013)。

⑤ `frozen` 为冻结标识。冻结后该库存记录的出入库操作将被阻止。支持单条冻结和批量冻结。

库存记录的唯一键

库存台账以 `item_id + warehouse_id + location_id + area_id + batch_id` 五维组合作为唯一键。同一物料在同一库位下、同一批次的库存只有一条记录。

通过 MesWmMaterialStockServiceImpl 的 `getOrCreateMaterialStock` 方法确保：

1. 存在匹配记录，则直接返回已有记录。
2. 不存在，则创建新记录（初始数量为 0）。

<a id="article-014-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 库存现有量] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/materialstock` 目录。

<a id="article-014-列表"></a>

##### 列表

页面左侧为物料分类树，右侧为库存列表。当前页面暴露的搜索条件为：**物料、批次号、仓库、库区、是否冻结**。列表展示物料编码/名称/规格、在库数量、单位、批次号（可点击打开批次详情弹窗）、仓库/库区/库位（可点击打开库位详情弹窗）、入库日期、冻结状态等信息。

> 后端分页接口（`MesWmMaterialStockPageReqVO`）已预留 `vendorId`（供应商）、`areaId`（库位）、`virtualFilter`（虚拟仓过滤）等筛选参数，但当前前端页面未暴露这些筛选项。

![管理后台 - 库存现有量列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E6%A0%B8%E5%BF%83/%E5%BA%93%E5%AD%98%E7%8E%B0%E6%9C%89%E9%87%8F%E5%88%97%E8%A1%A8.png)

<a id="article-014-冻结-解冻"></a>

##### 冻结/解冻

通过列表行内的冻结开关（`el-switch`），调用 MesWmMaterialStockController 的 `updateMaterialStockFrozen` 方法，可对单条库存记录执行冻结/解冻操作。冻结后该库存记录的所有出入库事务将被阻止（校验在库存事务服务中执行）。

<a id="article-014-_2-3-库位混放规则"></a>

#### 2.3 库位混放规则

入库事务执行前，系统会调用 MesWmMaterialStockServiceImpl 的 `checkAreaMixingRule` 方法校验库位的混放策略：

| 配置项 | 校验规则 |
| --- | --- |
| `allow_item_mixing = false` | 同一库位不允许存放不同物料 |
| `allow_batch_mixing = false` | 同一库位不允许存放不同批次 |

例如：采购入库上架时，库位 A-01-01 已存放物料「螺丝 M6」且配置了 `allow_item_mixing = false`，此时尝试将物料「螺母 M6」上架到该库位，系统会拒绝并提示混放校验失败。

<a id="article-014-_3-库存事务"></a>

### 3. 库存事务

库存事务流水，通过 MesWmTransactionServiceImpl 提供服务能力，**暂无独立的 Controller 和前端菜单页面**。

当前仅有后端写流水能力，暂无独立查询页面/接口；事务记录由各业务单据执行时自动生成。

核心设计理念

MesWmTransactionServiceImpl 是整个 WMS 模块的**核心引擎**。所有出入库单据（采购入库、生产领料、销售出库、调拨、产品产出、物料消耗等）都通过调用 `createTransaction` 方法来完成库存变更，而非直接操作库存台账。已预留 `ADJUST_IN`/`ADJUST_OUT` 事务类型用于盘盈/盘亏，盘点模块是否接入需以后续实现为准。

每次调用 `createTransaction` 会：

1. 校验事务合法性。
2. 获取或创建库存记录（`mes_wm_material_stock`），更新库存数量。
3. 插入事务流水记录（`mes_wm_transaction`）。

这保证了**库存一致性**和**完整的审计追踪**。

<a id="article-014-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_transaction` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `type` int NOT NULL COMMENT '事务类型',
  `quantity` decimal(14,4) NOT NULL COMMENT '本次变动数量',

  `biz_type` int DEFAULT NULL COMMENT '业务类型',
  `biz_id` bigint DEFAULT NULL COMMENT '来源业务主单ID',
  `biz_code` varchar(64) DEFAULT NULL COMMENT '来源业务单号',
  `biz_line_id` bigint DEFAULT NULL COMMENT '来源业务行ID',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',
  `related_transaction_id` bigint DEFAULT NULL COMMENT '关联事务ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint DEFAULT NULL COMMENT '库区 ID',
  `area_id` bigint DEFAULT NULL COMMENT '库位 ID',

  `transaction_time` datetime DEFAULT NULL COMMENT '事务发生时间',
  `erp_time` datetime DEFAULT NULL COMMENT 'ERP 账期',
  `receipt_time` datetime DEFAULT NULL COMMENT '入库时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 库存事务流水';
```

① `type` 为事务类型，枚举 MesWmTransactionTypeEnum：

| 类型值 | 枚举 | 说明 | 数量方向 |
| --- | --- | --- | --- |
| 1 | `IN` | 入库 | 正数 |
| 2 | `OUT` | 出库 | 负数 |
| 3 | `MOVE_OUT` | 调拨移出 | 负数 |
| 4 | `MOVE_IN` | 调拨移入 | 正数 |
| 5 | `ADJUST_IN` | 盘盈 | 正数 |
| 6 | `ADJUST_OUT` | 盘亏 | 负数 |

② `quantity` 为本次变动数量。**正数表示入库，负数表示出库**。系统会强制校验数量的正负号与事务类型方向一致。

③ `biz_type` 为业务类型，对应 MesBizTypeConstants 中的常量，标识触发该事务的来源业务。例如：采购入库（110）、生产领料（115）、销售出库（118）、调拨出库/入库（111/112）等。完整常量定义详见代码中的 MesBizTypeConstants 类。

④ `biz_id`、`biz_code` 为来源业务主单的 ID 和单号，`biz_line_id` 为来源业务行 ID，用于追溯事务的来源。

⑤ `material_stock_id` 关联 `mes_wm_material_stock` 表的 `id` 字段，标识该事务影响的库存记录。

⑥ `related_transaction_id` 用于关联成对事务，如调拨场景下的移出事务和移入事务互相关联。

⑦ `item_id`、`batch_id`、`batch_code`、`warehouse_id`、`location_id`、`area_id` 为物料和库存位置维度字段，与库存台账保持一致，便于事务流水独立查询。

⑧ `transaction_time` 为事务发生时间（系统自动记录），`erp_time` 为 ERP 账期（预留），`receipt_time` 为入库时间。

<a id="article-014-_3-2-事务处理流程"></a>

#### 3.2 事务处理流程

MesWmTransactionServiceImpl 的 `createTransaction` 方法是库存变更的核心入口，处理流程如下：

```text
1. 基础校验
   1.1 数量正负号与事务类型方向一致性
   1.2 入库时：库位混放规则校验

2. 批次校验（入库时）
   2.1 batchId / batchCode 互补
   2.2 启用批次管理的物料，必须传递批次号

3. 获取或创建库存记录（mes_wm_material_stock）

4. 冻结校验（四层）
   4.1 仓库（mes_wm_warehouse）冻结
   4.2 库区（mes_wm_warehouse_location）冻结
   4.3 库位（mes_wm_warehouse_area）冻结
   4.4 库存记录（mes_wm_material_stock）冻结

5. 更新库存数量（mes_wm_material_stock，CAS 防并发）

6. 插入事务流水记录（mes_wm_transaction）
```

冻结校验四层机制

事务执行前，系统会逐层检查冻结状态，任一层冻结都会阻止事务执行。分为两类四层：

① **空间维度冻结**（影响范围从大到小）：

- 仓库冻结 → 该仓库下**所有**出入库操作被阻止
- 库区冻结 → 该库区下所有出入库操作被阻止
- 库位冻结 → 该库位的出入库操作被阻止

② **库存维度冻结**：

- 库存记录冻结 → 仅该 `物料 + 库位 + 批次` 组合的出入库被阻止

<a id="article-014-_3-3-管理后台"></a>

#### 3.3 管理后台

当前库存事务**暂无独立菜单页面和 Controller**，仅作为后端服务能力存在。各出入库模块执行时自动产生事务记录，事务流水只写不读（无查询接口）。

[上一篇：【仓库】仓库与库区库位、条码赋码、SN码](#article-013) · [下一篇：【仓库】到货通知、采购入库、采购退货](#article-015) · [返回目录](#目录)

---

<a id="article-015"></a>

## 15. 【仓库】到货通知、采购入库、采购退货

原文：[【仓库】到货通知、采购入库、采购退货](https://cloud.iocoder.cn/mes/wm/purchase-in/)

采购入库模块，由 `my-music-module-mes` 后端模块的 `wm.arrivalnotice`、`wm.itemreceipt`、`wm.returnvendor` 包实现，覆盖物料从供应商到货、质检、入库上架到退货出库的**完整采购收货链路**。

本文涉及三个子模块：

- **到货通知**：记录供应商的到货信息，是采购入库的前置环节。到货通知可关联来料检验（IQC），所有需检行完成检验后进入待入库状态。
- **采购入库**：从待入库的到货通知创建采购入库单，将物料入库到指定仓库/库区/库位，采用**行+明细**的双层结构——行表记录物料和入库数量，明细表记录具体上架到哪个库位。
- **供应商退货**：将不合格或多余的采购物料退还给供应商，同样采用行+明细的双层结构。

本文涉及表如下图所示：

![采购入库模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-015-_1-到货通知"></a>

### 1. 到货通知

到货通知，由 MesWmArrivalNoticeController 提供接口。

<a id="article-015-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_arrival_notice` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '通知单编码',
  `name` varchar(255) DEFAULT NULL COMMENT '通知单名称',

  `vendor_id` bigint DEFAULT NULL COMMENT '供应商编号',
  `purchase_order_code` varchar(64) DEFAULT NULL COMMENT '采购订单编号',

  `arrival_date` datetime DEFAULT NULL COMMENT '到货日期',
  `contact_name` varchar(64) DEFAULT NULL COMMENT '联系人',
  `contact_telephone` varchar(128) DEFAULT NULL COMMENT '联系电话',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 到货通知单';
```

① `vendor_id` 关联 `mes_md_vendor` 表的 `id` 字段（必填），标识本次到货的供应商，详见 [《【基础】客户管理、供应商管理》](10-MES%20%E6%89%8B%E5%86%8C.md#article-004)。

② `purchase_order_code` 为采购订单编号（手工填写），用于关联 ERP 侧的采购订单。

③ `status` 为通知单状态，枚举 MesWmArrivalNoticeStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 2 | `PENDING_QC` | 待质检 | 执行质检（跳转提示至质量管理模块） |
| 3 | `PENDING_RECEIPT` | 待入库 | 执行入库（跳转提示至采购入库模块） |
| 4 | `FINISHED` | 已完成 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待质检(2)（需检验的行）
                          │
                          └── 待入库(3)（不需检验，或检验完成时）
                                  │
                                  └── 已完成(4)（采购入库完成后触发）
```

- **创建**（`createArrivalNotice`）：创建到货通知，初始状态为草稿。
- **提交**（`submitArrivalNotice`）：校验到货通知行是否为空。如果到货行中有需要来料检验（`iqc_check_flag = true`）的物料，状态变为「待质检」；否则直接变为「待入库」。提交按钮在编辑弹窗内部（保存后显示）。
- **IQC 完成回调**（`updateArrivalNoticeWhenIqcFinish`）：单行质检完成后，系统回写该行的 `iqc_id` 和 `qualified_quantity`。然后检查所有 `iqc_check_flag = true` 的行是否都已绑定 `iqc_id`——**只有全部需检行都完成后，主单状态才从「待质检」变为「待入库」**；否则主单保持「待质检」不变。
- **已完成**（`finishArrivalNotice`）：采购入库单完成后，系统自动将对应的到货通知标记为已完成。

---

该表包含一个子表，在管理后台的新增/编辑弹窗中维护：

- `mes_wm_arrival_notice_line`（到货通知行）：记录到货物料、数量及来料检验标识。

<a id="article-015-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 到货通知] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/arrivalnotice` 目录。

<a id="article-015-列表"></a>

##### 列表

支持按通知单编码、名称、采购订单编号、供应商、到货日期等条件搜索。列表展示通知单编码/名称、采购订单号、供应商、到货日期、联系人/电话、状态等信息。

![管理后台 - 到货通知列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E5%88%B0%E8%B4%A7%E9%80%9A%E7%9F%A5%E5%88%97%E8%A1%A8.png)

<a id="article-015-新增"></a>

##### 新增

点击【新增】按钮，弹出到货通知新增表单。主要填写通知单编码（可自动生成）、通知单名称、供应商（必填）、采购订单编号、到货日期、联系人/电话。新建成功后弹窗自动切换为编辑模式，在表单下方展示到货行列表。

![管理后台 - 到货通知新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E5%88%B0%E8%B4%A7%E9%80%9A%E7%9F%A5%E6%96%B0%E5%A2%9E.png)

<a id="article-015-修改"></a>

##### 修改

点击编码链接或【编辑】按钮（仅草稿状态可编辑），弹出到货通知修改表单。表单下方通过 `el-divider` 分隔展示**到货行**列表。

![管理后台 - 到货通知修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E5%88%B0%E8%B4%A7%E9%80%9A%E7%9F%A5%E4%BF%AE%E6%94%B9.png)

★ **到货行**（编辑弹窗下方）：由 `mes_wm_arrival_notice_line` 表存储，记录到货物料、数量及来料检验标识。由 MesWmArrivalNoticeLineController 提供接口。

mes_wm_arrival_notice_line 表结构

```sql
CREATE TABLE `mes_wm_arrival_notice_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `notice_id` bigint NOT NULL COMMENT '到货通知单编号',

  `item_id` bigint NOT NULL COMMENT '物料编号',
  `arrival_quantity` decimal(14,2) DEFAULT NULL COMMENT '到货数量',

  `iqc_check_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否需要来料检验',
  `iqc_id` bigint DEFAULT NULL COMMENT '来料检验单编号',
  `qualified_quantity` decimal(14,2) DEFAULT NULL COMMENT '合格数量',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 到货通知单行';
```

① `notice_id` 关联主表 `mes_wm_arrival_notice` 的 `id` 字段。

② `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识到货的物料。`arrival_quantity` 为到货数量。

③ `iqc_check_flag` 标识该行物料是否需要来料检验，**新增时由用户填写**。提交到货通知时，系统根据此标识决定状态：

- 若任意行为 `true`（需检验），状态变为「待质检」；
- 若所有行为 `false`（不需检验），状态直接变为「待入库」。

④ `iqc_id` 关联 `mes_qc_iqc` 表的 `id` 字段，标识关联的来料检验单，**仅在 IQC 完成后由系统通过回调自动回写**。`qualified_quantity` 为合格数量，赋值时机分两种情况：

- **免检行**（`iqc_check_flag = false`）：新增或修改到货行时，系统自动将 `qualified_quantity` 初始化为 `arrival_quantity`（即到货数量 = 合格数量）；
- **需检行**（`iqc_check_flag = true`）：在 IQC 完成后，由系统通过 `updateArrivalNoticeLineWhenIqcFinish` 回调自动回写。

<a id="article-015-提交"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

<a id="article-015-执行质检"></a>

##### 执行质检

在「待质检」状态下，点击【执行质检】按钮，系统提示前往「质量管理 - 待检任务」进行来料检验操作。每完成一个需检行的 IQC，系统通过 MesWmArrivalNoticeServiceImpl 的 `updateArrivalNoticeWhenIqcFinish` 方法回写该行的 `iqc_id` 和 `qualified_quantity`，并检查是否所有需检行都已完成——**只有全部需检行完成后，主单状态才从「待质检」变为「待入库」**。详见 [《【质量】来料检验 IQC》](10-MES%20%E6%89%8B%E5%86%8C.md#article-025)。

<a id="article-015-执行入库"></a>

##### 执行入库

在「待入库」状态下，点击【执行入库】按钮，系统提示前往「仓库管理 - 采购入库」进行入库操作。采购入库单完成后，系统通过 MesWmArrivalNoticeServiceImpl 的 `finishArrivalNotice` 方法自动将对应的到货通知标记为已完成。详见本文「2. 采购入库」小节。

<a id="article-015-_2-采购入库"></a>

### 2. 采购入库

采购入库，由 MesWmItemReceiptController 提供接口。

<a id="article-015-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_item_receipt` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '入库单编码',
  `name` varchar(255) DEFAULT NULL COMMENT '入库单名称',

  `iqc_id` bigint DEFAULT NULL COMMENT '来料检验单编号',

  `notice_id` bigint DEFAULT NULL COMMENT '到货通知单编号',

  `purchase_order_code` varchar(64) DEFAULT NULL COMMENT '采购订单号',
  `vendor_id` bigint DEFAULT NULL COMMENT '供应商编号',

  `receipt_date` datetime DEFAULT NULL COMMENT '入库日期',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 采购入库单';
```

① `iqc_id` 关联 `mes_qc_iqc` 表的 `id` 字段，标识关联的来料检验单（选填）。

② `notice_id` 关联 `mes_wm_arrival_notice` 表的 `id` 字段，标识关联的到货通知单（选填，仅显示待入库状态的通知单）。选择后自动带出供应商、采购订单编号等信息。

③ `vendor_id` 关联 `mes_md_vendor` 表的 `id` 字段（必填），标识入库的供应商。

④ `status` 为入库单状态，枚举 MesWmItemReceiptStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 2 | `APPROVING` | 待上架 | 执行上架、取消 |
| 3 | `APPROVED` | 待执行入库 | 执行入库、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待上架(2) ──上架──→ 待执行入库(3) ──执行入库──→ 已完成(4)
                    │                                              │
                    └──取消──→ 已取消(5)                             └── 到货通知变为已完成
```

- **创建**（`createItemReceipt`）：创建采购入库单，初始状态为草稿。
- **提交**（`submitItemReceipt`）：校验入库行不能为空，状态变为「待上架」。
- **上架**（`stockItemReceipt`）：在「待上架」状态下，为每个入库行添加上架明细（指定仓库/库区/库位和上架数量），校验所有行的上架数量总和等于入库数量后，状态变为「待执行入库」。
- **执行入库**（`finishItemReceipt`）：产生库存事务（IN 入库），更新库存台账（`mes_wm_material_stock`）。同时将关联的到货通知标记为已完成。
- **取消**（`cancelItemReceipt`）：已完成和已取消状态不允许取消，其他状态均可取消。

---

该表包含两个子表：

- `mes_wm_item_receipt_line`（采购入库行）：在新增/编辑弹窗中维护，记录入库物料和数量。
- `mes_wm_item_receipt_detail`（采购入库明细）：在上架操作中维护，记录具体上架到哪个库位。

<a id="article-015-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 采购入库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/itemreceipt` 目录。

<a id="article-015-列表-2"></a>

##### 列表

支持按入库单编码、名称、供应商、入库日期等条件搜索。

![管理后台 - 采购入库列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93%E5%88%97%E8%A1%A8.png)

<a id="article-015-新增-2"></a>

##### 新增

点击【新增】按钮，弹出采购入库新增表单。主要填写入库单编码（可自动生成）、入库单名称、到货通知单（选填，级联带出供应商等信息）、供应商（必填）、入库日期。新建成功后弹窗自动切换为编辑模式，在表单下方展示入库行列表。

![管理后台 - 采购入库新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93%E6%96%B0%E5%A2%9E.png)

<a id="article-015-修改-2"></a>

##### 修改

点击编码链接或【编辑】按钮（仅草稿状态可编辑），弹出采购入库修改表单。表单下方通过 `el-divider` 分隔展示**入库行**列表。

![管理后台 - 采购入库修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93%E4%BF%AE%E6%94%B9.png)

★ **入库行**（编辑弹窗下方）：由 `mes_wm_item_receipt_line` 表存储，记录入库物料、数量和批次信息。由 MesWmItemReceiptLineController 提供接口。同一个物料如果批次号不同，可拆分为多行分别录入。

mes_wm_item_receipt_line 表结构

```sql
CREATE TABLE `mes_wm_item_receipt_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `receipt_id` bigint NOT NULL COMMENT '入库单编号',

  `arrival_notice_line_id` bigint DEFAULT NULL COMMENT '到货通知单行编号',

  `item_id` bigint NOT NULL COMMENT '物料编号',
  `received_quantity` decimal(14,2) DEFAULT NULL COMMENT '入库数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次编号',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次编码',
  `production_date` datetime DEFAULT NULL COMMENT '生产日期',
  `expire_date` datetime DEFAULT NULL COMMENT '有效期',
  `lot_number` varchar(128) DEFAULT NULL COMMENT '生产批号',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 采购入库单行';
```

① `receipt_id` 关联主表 `mes_wm_item_receipt` 的 `id` 字段。`arrival_notice_line_id` 关联 `mes_wm_arrival_notice_line`，用于追溯该入库行源自哪个到货通知行。

② `item_id` 为物料编号，`received_quantity` 为入库数量。

③ `batch_id`、`batch_code` 关联批次管理。`production_date`、`expire_date`、`lot_number` 用于批次生成时的参数输入。

<a id="article-015-提交-2"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

<a id="article-015-上架"></a>

##### 上架

在「待上架」状态下，点击【执行上架】按钮，为每个入库行添加上架明细，指定仓库/库区/库位和上架数量。支持同一物料分配到多个库位。系统校验所有行的上架数量总和等于入库数量后，状态变为「待执行入库」。

![管理后台 - 采购入库上架](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93%E4%B8%8A%E6%9E%B6.png)

★ **上架明细**（上架弹窗中）：由 `mes_wm_item_receipt_detail` 表存储，记录具体上架到哪个库位。由 MesWmItemReceiptDetailController 提供接口。

mes_wm_item_receipt_detail 表结构

```sql
CREATE TABLE `mes_wm_item_receipt_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `line_id` bigint NOT NULL COMMENT '入库单行编号',

  `receipt_id` bigint NOT NULL COMMENT '入库单编号',

  `item_id` bigint NOT NULL COMMENT '物料编号',
  `quantity` decimal(14,2) DEFAULT NULL COMMENT '上架数量',
  `batch_id` bigint DEFAULT NULL COMMENT '批次编号',

  `warehouse_id` bigint DEFAULT NULL COMMENT '仓库编号',
  `location_id` bigint DEFAULT NULL COMMENT '库区编号',
  `area_id` bigint DEFAULT NULL COMMENT '库位编号',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 采购入库明细';
```

① `line_id` 关联入库行 `mes_wm_item_receipt_line` 的 `id` 字段。`receipt_id` 关联主表 `mes_wm_item_receipt` 的 `id` 字段（冗余字段，便于按入库单查询所有明细）。一个入库行可以对应多个明细（同一物料上架到不同库位）。

② `item_id` 为物料编号，从入库行继承。`quantity` 为上架数量。所有明细的 `quantity` 之和必须等于入库行的 `received_quantity`。

③ `batch_id` 为批次编号，从入库行继承。

④ `warehouse_id`、`location_id`、`area_id` 分别关联仓库、库区、库位，指定具体上架位置。

<a id="article-015-执行入库-2"></a>

##### 执行入库

在「待执行入库」状态下，点击【执行入库】按钮。系统通过 MesWmItemReceiptServiceImpl 的 `finishItemReceipt` 方法产生库存事务（IN 入库），更新库存台账，同时将关联的到货通知标记为已完成。

![管理后台 - 采购入库执行入库](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E6%89%A7%E8%A1%8C%E5%85%A5%E5%BA%93.png)

<a id="article-015-取消"></a>

##### 取消

在列表页点击【取消】按钮（已完成和已取消状态不允许取消，其他状态均可取消），需二次确认。取消后不可恢复。

<a id="article-015-_3-供应商退货"></a>

### 3. 供应商退货

供应商退货（采购退货），由 MesWmReturnVendorController 提供接口。

<a id="article-015-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_return_vendor` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) DEFAULT '' COMMENT '退货单编号',
  `name` varchar(255) DEFAULT '' COMMENT '退货单名称',

  `purchase_order_code` varchar(64) DEFAULT '' COMMENT '采购订单编号',
  `vendor_id` bigint DEFAULT NULL COMMENT '供应商ID',

  `return_date` datetime DEFAULT NULL COMMENT '退货日期',
  `return_reason` varchar(255) DEFAULT '' COMMENT '退货原因',
  `transport_code` varchar(128) DEFAULT '' COMMENT '物流单号',
  `transport_telephone` varchar(128) DEFAULT '' COMMENT '物流联系电话',

  `status` int NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 供应商退货单';
```

① `vendor_id` 关联 `mes_md_vendor` 表的 `id` 字段（必填）。

② `status` 为退货单状态，枚举 MesWmReturnVendorStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 2 | `APPROVING` | 待拣货 | 执行拣货、取消 |
| 3 | `APPROVED` | 待执行退货 | 完成退货、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待拣货(2) ──拣货──→ 待执行退货(3) ──执行退货──→ 已完成(4)
                    │
                    └──取消──→ 已取消(5)
```

- **创建**（`createReturnVendor`）：创建供应商退货单，初始状态为草稿。
- **提交**（`submitReturnVendor`）：校验退货行不能为空，状态变为「待拣货」。
- **拣货**（`stockReturnVendor`）：在「待拣货」状态下，为每个退货行添加拣货明细（指定库存记录、仓库/库区/库位和拣货数量）。后端仅校验主表状态，状态变为「待执行退货」。拣货数量匹配校验通过独立接口 `checkReturnVendorQuantity` 在前端完成。
- **执行退货**（`finishReturnVendor`）：产生库存事务（OUT 出库），扣减库存台账（`mes_wm_material_stock`）。
- **取消**（`cancelReturnVendor`）：已完成和已取消状态不允许取消，其他状态均可取消。

---

该表包含两个子表：

- `mes_wm_return_vendor_line`（供应商退货行）：在新增/编辑弹窗中维护，记录退货物料和数量。
- `mes_wm_return_vendor_detail`（供应商退货明细）：在拣货操作中维护，记录从哪个库位拣货。

<a id="article-015-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 供应商退货] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/returnvendor` 目录。

<a id="article-015-列表-3"></a>

##### 列表

支持按退货单编码、名称、采购订单编号、供应商等条件搜索。

![管理后台 - 供应商退货列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E4%BE%9B%E5%BA%94%E5%95%86%E9%80%80%E8%B4%A7%E5%88%97%E8%A1%A8.png)

<a id="article-015-新增-3"></a>

##### 新增

点击【新增】按钮，弹出供应商退货新增表单。主要填写退货单编码（可自动生成）、退货单名称、供应商（必填）、采购订单编号、退货日期、退货原因。新建成功后弹窗自动切换为编辑模式，在表单下方展示退货行列表。

![管理后台 - 供应商退货新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E4%BE%9B%E5%BA%94%E5%95%86%E9%80%80%E8%B4%A7%E6%96%B0%E5%A2%9E.png)

<a id="article-015-修改-3"></a>

##### 修改

点击编码链接或【编辑】按钮（仅草稿状态可编辑），弹出供应商退货修改表单。表单下方通过 `el-divider` 分隔展示**退货行**列表。

![管理后台 - 供应商退货修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E4%BE%9B%E5%BA%94%E5%95%86%E9%80%80%E8%B4%A7%E4%BF%AE%E6%94%B9.png)

★ **退货行**（编辑弹窗下方）：由 `mes_wm_return_vendor_line` 表存储，记录退货物料、数量和批次信息。由 MesWmReturnVendorLineController 提供接口。

mes_wm_return_vendor_line 表结构

```sql
CREATE TABLE `mes_wm_return_vendor_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `return_id` bigint NOT NULL COMMENT '退货单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL DEFAULT '0.00' COMMENT '退货数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 供应商退货单行';
```

① `return_id` 关联主表 `mes_wm_return_vendor` 的 `id` 字段。

② `item_id` 为退货物料，`quantity` 为退货数量。

③ `batch_id`、`batch_code` 关联批次管理。

<a id="article-015-提交-3"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

<a id="article-015-拣货"></a>

##### 拣货

在「待拣货」状态下，点击【执行拣货】按钮，为每个退货行添加拣货明细。从现有库存中选择库存记录（当前弹窗默认按物料过滤，供应商可在库存选择弹窗中手动筛选），指定拣货数量。支持从多个库位拣货。

![管理后台 - 供应商退货拣货](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E4%BE%9B%E5%BA%94%E5%95%86%E9%80%80%E8%B4%A7%E6%8B%A3%E8%B4%A7.png)

★ **拣货明细**（拣货弹窗中）：由 `mes_wm_return_vendor_detail` 表存储，记录从哪个库位拣货。由 MesWmReturnVendorDetailController 提供接口。

mes_wm_return_vendor_detail 表结构

```sql
CREATE TABLE `mes_wm_return_vendor_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `line_id` bigint NOT NULL COMMENT '行ID',
  `return_id` bigint NOT NULL COMMENT '退货单ID',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL DEFAULT '0.00' COMMENT '退货数量',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(255) DEFAULT '' COMMENT '批次号',

  `warehouse_id` bigint DEFAULT NULL COMMENT '仓库ID',
  `location_id` bigint DEFAULT NULL COMMENT '库区ID',
  `area_id` bigint DEFAULT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 供应商退货明细';
```

① `line_id` 关联退货行 `mes_wm_return_vendor_line` 的 `id` 字段。`return_id` 关联主表 `mes_wm_return_vendor` 的 `id` 字段（冗余字段，便于按退货单查询所有明细）。

② `material_stock_id` 关联 `mes_wm_material_stock` 表的 `id` 字段，标识从哪个库存记录中扣减库存。拣货时需要从现有库存中选择。

③ `item_id` 为物料编号，从退货行继承。`quantity` 为拣货数量。`batch_id`、`batch_code` 为批次信息，从退货行继承。

④ `warehouse_id`、`location_id`、`area_id` 指定拣货的仓库/库区/库位位置。

<a id="article-015-完成退货"></a>

##### 完成退货

在「待执行退货」状态下，点击【完成退货】按钮。系统通过 MesWmReturnVendorServiceImpl 的 `finishReturnVendor` 方法产生库存事务（OUT 出库），扣减库存台账。

![管理后台 - 供应商退货完成退货](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93/%E4%BE%9B%E5%BA%94%E5%95%86%E9%80%80%E8%B4%A7%E5%AE%8C%E6%88%90%E9%80%80%E8%B4%A7.png)

<a id="article-015-取消-2"></a>

##### 取消

在列表页点击【取消】按钮（已完成和已取消状态不允许取消，其他状态均可取消），需二次确认。取消后不可恢复。

<a id="article-015-_4-采购收货链路总览"></a>

### 4. 采购收货链路总览

端到端业务流程

```text
供应商到货 → 到货通知(草稿) → 提交
                               │
                 ┌──需检验──→ 待质检 → IQC检验 → 待入库
                 │
                 └──不需检验──→ 待入库
                                    │
                                    └→ 采购入库(草稿) → 提交 → 待上架 → 上架 → 待执行入库 → 执行入库 → 已完成
                                                                                              │
                                                                                              └→ 到货通知 → 已完成
                                                                                              │
                                    ┌────────────────────────────────────────────────
                                    │
退货流程   ← 供应商退货(草稿) → 提交 → 待拣货 → 拣货 → 待执行退货 → 执行退货 → 已完成
```

- **到货通知**是采购入库的前置环节，通过 `notice_id` 关联。
- **IQC 来料检验**是可选环节，由到货行的 `iqc_check_flag` 控制。
- **采购入库**执行入库时，通过库存事务引擎写入 `IN` 类型事务，更新库存台账。
- **供应商退货**执行退货时，通过库存事务引擎写入 `OUT` 类型事务，扣减库存台账。

[上一篇：【仓库】批次管理、库存现有量、库存事务](#article-014) · [下一篇：【仓库】生产领料、生产退料、物料消耗](#article-016) · [返回目录](#目录)

---

<a id="article-016"></a>

## 16. 【仓库】生产领料、生产退料、物料消耗

原文：[【仓库】生产领料、生产退料、物料消耗](https://cloud.iocoder.cn/mes/wm/issue-return/)

生产领退料模块，由 `my-music-module-mes` 后端模块的 `wm.productissue`、`wm.returnissue`、`wm.itemconsume` 包实现，覆盖生产过程中物料从仓库领出到车间、从车间退回仓库、以及报工审批通过后自动消耗线边库存的**完整生产物料流转链路**。

本文涉及三个子模块：

- **生产领料**：将仓库物料领出到车间线边库（虚拟仓库），供生产使用。关联生产工单和工作站。
- **生产退料**：将车间未使用的余料或不良品退回仓库。支持 RQC 退料检验流程。
- **物料消耗**：报工审批通过后，系统根据工序级 BOM 用料配置自动生成消耗记录，按 FIFO 从线边库扣减库存。**当前 my-music 无独立前端入口页面，由报工审批流程自动触发**。

本文涉及表如下图所示：

![生产领退料模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-016-_1-生产领料"></a>

### 1. 生产领料

生产领料，由 MesWmProductIssueController 提供接口。

<a id="article-016-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_product_issue` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '领料单编码',
  `name` varchar(255) DEFAULT NULL COMMENT '领料单名称',

  `work_order_id` bigint NOT NULL COMMENT '生产工单ID',
  `workstation_id` bigint DEFAULT NULL COMMENT '工作站ID',
  `task_id` bigint DEFAULT NULL COMMENT '生产任务ID',

  `issue_date` datetime DEFAULT NULL COMMENT '领料日期',
  `required_time` datetime DEFAULT NULL COMMENT '需求日期',

  `status` int NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 领料出库单';
```

① `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段（必填），标识该领料单为哪个工单服务。创建时校验工单必须为已确认（或更高）状态，详见 [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)。

`workstation_id` 关联 `mes_md_workstation` 表，详见 [《【基础】车间设置、工作站设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-005)。

`task_id` 关联 `mes_pro_task` 表（选填），详见 [《【生产】生产排产、工序流转卡》](10-MES%20%E6%89%8B%E5%86%8C.md#article-009)。

② `issue_date` 为实际领料日期，**完成领料出库时由系统自动回写当前时间**。`required_time` 为需求日期，由用户填写。

③ `status` 为领料单状态，枚举 MesWmProductIssueStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 2 | `APPROVING` | 待拣货 | 执行拣货、取消 |
| 3 | `APPROVED` | 待完成领出 | 完成、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待拣货(2) ──拣货──→ 待完成领出(3) ──完成──→ 已完成(4)
                                                                  │
                                                                  └──取消──→ 已取消(5)
```

- **创建**（`createProductIssue`）：创建领料单，初始状态为草稿。
- **提交**（`submitProductIssue`）：校验领料行不能为空，状态变为「待拣货」。
- **拣货**（`stockProductIssue`）：校验每行的拣货明细数量之和等于行领料数量后，状态变为「待完成领出」。
- **完成**（`finishProductIssue`）：产生库存事务——每条明细产生 **OUT**（实际仓库扣减）+ **IN**（虚拟线边库增加）一对事务，同时回写 `issue_date`。
- **取消**（`cancelProductIssue`）：已完成和已取消状态不允许取消，其他状态均可取消。

虚拟线边库

生产领料不是简单的出库，而是**仓库间转移**。物料从实际仓库出库后，立即入库到虚拟线边库（`WIP_VIRTUAL_WAREHOUSE` / `WIP_VIRTUAL_LOCATION` / `WIP_VIRTUAL_AREA`），代表物料已到达车间。

线边库的库存会在后续「物料消耗」环节被扣减。

---

该表包含两个子表：

- `mes_wm_product_issue_line`（领料行）：在新增/编辑弹窗中维护，记录领料物料和数量。
- `mes_wm_product_issue_detail`（领料明细）：在拣货操作中维护，记录从哪个库位拣货。

<a id="article-016-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 生产领料] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/productissue` 目录。

<a id="article-016-列表"></a>

##### 列表

支持按领料单编码、名称、领料日期、状态等条件搜索。

![管理后台 - 生产领料列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E7%94%9F%E4%BA%A7%E9%A2%86%E6%96%99%E5%88%97%E8%A1%A8.png)

<a id="article-016-新增"></a>

##### 新增

点击【新增】按钮，弹出领料单新增表单。主要填写领料单编码（可自动生成）、领料单名称、生产工单（必填）、工作站、生产任务、需求日期。新建成功后弹窗自动切换为编辑模式，在表单下方展示领料行列表。

![管理后台 - 生产领料新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E7%94%9F%E4%BA%A7%E9%A2%86%E6%96%99%E6%96%B0%E5%A2%9E.png)

<a id="article-016-修改"></a>

##### 修改

点击编码链接或【编辑】按钮（仅草稿状态可编辑），弹出领料单修改表单。表单下方通过 `el-divider` 分隔展示**领料行**列表。

![管理后台 - 生产领料修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E7%94%9F%E4%BA%A7%E9%A2%86%E6%96%99%E4%BF%AE%E6%94%B9.png)

★ **领料行**（编辑弹窗下方）：由 `mes_wm_product_issue_line` 表存储，记录领料物料和数量。由 MesWmProductIssueLineController 提供接口。

mes_wm_product_issue_line 表结构

```sql
CREATE TABLE `mes_wm_product_issue_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `issue_id` bigint NOT NULL COMMENT '领料单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '领料数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 领料出库单行';
```

① `issue_id` 关联主表 `mes_wm_product_issue` 的 `id` 字段。

② `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识领料物料。`quantity` 为领料数量。

③ `batch_id` 关联批次管理（选填）。

<a id="article-016-提交"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

<a id="article-016-拣货"></a>

##### 拣货

在「待拣货」状态下，点击【执行拣货】按钮，为每个领料行添加拣货明细。从现有库存中选择库存记录，指定仓库/库区/库位和拣货数量。支持从多个库位拣货。

![管理后台 - 生产领料拣货](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E7%94%9F%E4%BA%A7%E9%A2%86%E6%96%99%E6%8B%A3%E8%B4%A7.png)

★ **拣货明细**（拣货弹窗中）：由 `mes_wm_product_issue_detail` 表存储，记录从哪个库位拣货。由 MesWmProductIssueDetailController 提供接口。

mes_wm_product_issue_detail 表结构

```sql
CREATE TABLE `mes_wm_product_issue_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `issue_id` bigint NOT NULL COMMENT '领料单ID',
  `line_id` bigint NOT NULL COMMENT '领料单行ID',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '拣货数量',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint NOT NULL COMMENT '库区ID',
  `area_id` bigint NOT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 领料出库明细';
```

① `issue_id` 关联主表（冗余字段，便于按领料单查询所有明细）。`line_id` 关联领料行 `mes_wm_product_issue_line` 的 `id` 字段。

② `material_stock_id` 关联 `mes_wm_material_stock` 表的 `id` 字段，标识从哪个库存记录中扣减库存。

③ `item_id` 从领料行继承。`quantity` 为拣货数量，所有明细的 `quantity` 之和必须等于领料行的 `quantity`。

④ `warehouse_id`、`location_id`、`area_id` 指定拣货来源的仓库/库区/库位。

<a id="article-016-完成领料出库"></a>

##### 完成领料出库

![管理后台 - 完成领料出库](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E7%94%9F%E4%BA%A7%E9%A2%86%E6%96%99%E6%89%A7%E8%A1%8C%E9%A2%86%E5%87%BA.png)

在「待完成领出」状态下，点击【完成】按钮，弹出确认弹窗「完成领料出库」。系统通过 MesWmProductIssueServiceImpl 的 `finishProductIssue` 方法，遍历所有拣货明细，每条明细产生一对库存事务：

1. **OUT 事务**：从实际仓库扣减库存
2. **IN 事务**：入虚拟线边库增加库存，`relatedTransactionId` 关联上述 OUT 事务

同时回写 `issue_date` 为当前时间，状态变为「已完成」。

<a id="article-016-取消"></a>

##### 取消

在列表页点击【取消】按钮（已完成和已取消状态不允许取消，其他状态均可取消），需二次确认。取消后不可恢复。

<a id="article-016-_2-生产退料"></a>

### 2. 生产退料

生产退料，由 MesWmReturnIssueController 提供接口。

<a id="article-016-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_return_issue` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '退料单编号',
  `name` varchar(255) DEFAULT NULL COMMENT '退料单名称',

  `work_order_id` bigint NOT NULL COMMENT '生产工单ID',
  `workstation_id` bigint DEFAULT NULL COMMENT '工作站ID',

  `type` int NOT NULL COMMENT '退料类型',
  `return_date` datetime DEFAULT NULL COMMENT '退料日期',

  `status` int NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 生产退料单';
```

① `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段（必填）。`workstation_id` 关联 `mes_md_workstation` 表。

② `type` 为退料类型，枚举 MesWmReturnIssueTypeEnum：

| 类型值 | 枚举 | 说明 |
| --- | --- | --- |
| 1 | `REMAINDER` | 余料退料 |
| 2 | `DEFECTIVE` | 不良退料 |
| 3 | `OTHER` | 其他退料 |

退料行的质量状态由 `rqc_check_flag`（是否需要质检）和 `type`（退料类型）共同决定，计算逻辑如下（参见 `MesWmReturnIssueLineServiceImpl.calculateQualityStatus`）：

1. 若行勾选了 `rqc_check_flag = true` → **待检验**（PENDING），无论退料类型为何；
2. 若未勾选质检，且退料类型为「余料退料」（REMAINDER）→ **合格**（PASS）；
3. 若未勾选质检，且退料类型为「不良退料」（DEFECTIVE）或「其他退料」（OTHER）→ **不合格**（FAIL）。

修改主表退料类型时，系统会基于上述规则批量刷新所有行的质量状态。

③ `status` 为退料单状态，枚举 MesWmReturnIssueStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 1 | `CONFIRMED` | 待检验 | 执行质检、取消 |
| 2 | `APPROVING` | 待上架 | 执行上架、取消 |
| 3 | `APPROVED` | 待执行退料 | 执行退料、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待检验(1) ──检验完成──→ 待上架(2) ──上架──→ 待执行退料(3) ──执行退料──→ 已完成(4)
                    │                                                                    │
                    └──无待检验行────────────→ 待上架(2)                                        └──取消──→ 已取消(5)
```

- **创建**（`createReturnIssue`）：创建退料单，初始状态为草稿。
- **提交**（`submitReturnIssue`）：校验退料行不能为空。根据行的 `qualityStatus` 决定主表目标状态：

  - 若存在任意行 `qualityStatus` 为「待检验」（PENDING），主表状态变为「待检验」（CONFIRMED）；
  - 若所有行均非「待检验」状态，主表状态直接变为「待上架」（APPROVING）。
- **上架**（`stockReturnIssue`）：校验每行的上架明细数量之和不小于退料数量后，状态变为「待执行退料」。
- **执行退料**（`finishReturnIssue`）：产生库存事务——每条明细产生 **OUT**（虚拟线边库扣减，允许负库存）+ **IN**（实际仓库增加）一对事务。
- **取消**（`cancelReturnIssue`）：已完成和已取消状态不允许取消，其他状态均可取消。

虚拟线边库

生产退料与领料方向相反，是从虚拟线边库出库、到实际仓库入库的**仓库间转移**。线边库端的出库事务设置 `checkFlag=false`，允许负库存（因线边库可能已被消耗但物理上仍有余料）。

---

该表包含两个子表：

- `mes_wm_return_issue_line`（退料行）：在新增/编辑弹窗中维护，记录退料物料、数量和质量状态。
- `mes_wm_return_issue_detail`（退料明细）：在上架操作中维护，记录退料物料上架到哪个库位。

<a id="article-016-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 生产退料] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/returnissue` 目录。

<a id="article-016-列表-2"></a>

##### 列表

支持按退料单编码、名称、生产工单、退料类型等条件搜索。

![管理后台 - 生产退料列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E7%94%9F%E4%BA%A7%E9%80%80%E6%96%99%E5%88%97%E8%A1%A8.png)

<a id="article-016-新增-2"></a>

##### 新增

点击【新增】按钮，弹出退料单新增表单。主要填写退料单编码（可自动生成）、退料单名称、生产工单（必填）、工作站、退料类型（必填：余料退料/不良退料/其他退料）。新建成功后弹窗自动切换为编辑模式，在表单下方展示退料行列表。

![管理后台 - 生产退料新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E7%94%9F%E4%BA%A7%E9%80%80%E6%96%99%E6%96%B0%E5%A2%9E.png)

<a id="article-016-修改-2"></a>

##### 修改

点击编码链接或【编辑】按钮（仅草稿状态可编辑），弹出退料单修改表单。表单下方通过 `el-divider` 分隔展示**退料行**列表。

![管理后台 - 生产退料修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E7%94%9F%E4%BA%A7%E9%80%80%E6%96%99%E4%BF%AE%E6%94%B9.png)

★ **退料行**（编辑弹窗下方）：由 `mes_wm_return_issue_line` 表存储，记录退料物料、数量和 RQC 检验信息。由 MesWmReturnIssueLineController 提供接口。添加退料行时，从线边库（`XBK_VIRTUAL`）中选择物资（当前实现仅限定线边库，不校验工单归属）。

mes_wm_return_issue_line 表结构

```sql
CREATE TABLE `mes_wm_return_issue_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `issue_id` bigint NOT NULL COMMENT '退料单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '退料数量',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(255) DEFAULT NULL COMMENT '批次号',

  `rqc_check_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否需要退料检验',
  `rqc_id` bigint DEFAULT NULL COMMENT '退料检验单ID',
  `quality_status` int DEFAULT NULL COMMENT '质量状态',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 生产退料单行';
```

① `issue_id` 关联主表 `mes_wm_return_issue` 的 `id` 字段。

② `item_id` 为退料物料，`quantity` 为退料数量。

③ `material_stock_id` 关联 `mes_wm_material_stock`（线边库库存记录）。`batch_id`、`batch_code` 为批次信息。

④ `rqc_check_flag` 标识该行是否需要退料检验（RQC）。`quality_status` 为质量状态，枚举 MesWmQualityStatusEnum，由 `rqc_check_flag` 和主表 `type` 共同决定：

- 若 `rqc_check_flag = true` → 「待检验」（PENDING），需 RQC 完成后回写；
- 若 `rqc_check_flag = false` 且 type=1（余料退料）→ 「合格」（PASS）；
- 若 `rqc_check_flag = false` 且 type=2（不良退料）或 type=3（其他退料）→ 「不合格」（FAIL）。
- 修改主表退料类型时，系统会基于上述规则批量刷新所有行的质量状态。

⑤ `rqc_id` 关联 `mes_qc_rqc` 表的 `id` 字段。**在 RQC 完成后由系统通过回调自动回写**。

<a id="article-016-提交-2"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

<a id="article-016-执行质检"></a>

##### 执行质检

在「待检验」状态下，点击【执行质检】按钮，系统提示「请前往【质量管理 - 退货检验（RQC）】中进行退料检验操作」。RQC 完成后状态变为「待上架」。详见 [《【质量】退料检验 RQC》](10-MES%20%E6%89%8B%E5%86%8C.md#article-028)。

<a id="article-016-上架"></a>

##### 上架

在「待上架」状态下，点击【执行上架】按钮，为每个退料行添加上架明细，指定仓库/库区/库位和上架数量。

![管理后台 - 生产退料上架](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E7%94%9F%E4%BA%A7%E9%80%80%E6%96%99%E4%B8%8A%E6%9E%B6.png)

★ **上架明细**（上架弹窗中）：由 `mes_wm_return_issue_detail` 表存储，记录退料物料上架到哪个库位。由 MesWmReturnIssueDetailController 提供接口。

mes_wm_return_issue_detail 表结构

```sql
CREATE TABLE `mes_wm_return_issue_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `issue_id` bigint NOT NULL COMMENT '退料单ID',
  `line_id` bigint NOT NULL COMMENT '退料单行ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '上架数量',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(255) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint NOT NULL COMMENT '库区ID',
  `area_id` bigint NOT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 生产退料明细';
```

① `issue_id` 关联主表（冗余字段）。`line_id` 关联退料行 `mes_wm_return_issue_line` 的 `id` 字段。

② `item_id`、`quantity` 从退料行继承。所有明细的 `quantity` 之和必须不小于退料行的 `quantity`。

③ `material_stock_id` 关联 `mes_wm_material_stock`（线边库库存记录，选填）。`batch_id`、`batch_code` 从退料行继承。

④ `warehouse_id`、`location_id`、`area_id` 指定上架到实际仓库的具体位置。

<a id="article-016-执行退料"></a>

##### 执行退料

![管理后台 - 生产退料执行退料](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E7%94%9F%E4%BA%A7%E9%A2%86%E9%80%80%E6%96%99/%E7%94%9F%E4%BA%A7%E9%80%80%E6%96%99%E6%89%A7%E8%A1%8C%E9%80%80%E6%96%99.png)

在「待执行退料」状态下，点击【执行退料】按钮。系统通过 MesWmReturnIssueServiceImpl 的 `finishReturnIssue` 方法，遍历所有上架明细，每条明细产生一对库存事务：

1. **OUT 事务**：从虚拟线边库扣减库存（`checkFlag=false`，允许负库存）
2. **IN 事务**：入实际仓库增加库存，`relatedTransactionId` 关联上述 OUT 事务

状态变为「已完成」。

<a id="article-016-取消-2"></a>

##### 取消

在列表页点击【取消】按钮（已完成和已取消状态不允许取消，其他状态均可取消），需二次确认。取消后不可恢复。

<a id="article-016-_3-物料消耗"></a>

### 3. 物料消耗

物料消耗，由 MesWmItemConsumeServiceImpl 提供业务逻辑（无独立主表 Controller，仅有 MesWmItemConsumeLineController 提供按报工查询消耗行接口）。

提示

当前 my-music 实现中，物料消耗没有独立的前端入口页面，主记录由报工审批流程自动生成，属于**系统自动触发**的后台模块。报工审批通过后，系统根据工序级 BOM 用料配置自动生成消耗记录并扣减线边库存。详见 [《【生产】生产报工》](10-MES%20%E6%89%8B%E5%86%8C.md#article-010)。

<a id="article-016-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_item_consume` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `work_order_id` bigint NOT NULL COMMENT '生产工单ID',
  `task_id` bigint DEFAULT NULL COMMENT '生产任务ID',
  `workstation_id` bigint DEFAULT NULL COMMENT '工作站ID',
  `process_id` bigint DEFAULT NULL COMMENT '工序ID',
  `feedback_id` bigint NOT NULL COMMENT '报工记录ID',

  `consume_date` datetime DEFAULT NULL COMMENT '消耗日期',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 物料消耗记录';
```

① `work_order_id` 关联 `mes_pro_work_order`，`task_id` 关联 `mes_pro_task`，`workstation_id` 关联 `mes_md_workstation`，`process_id` 关联 `mes_pro_process`。**以上字段均从报工记录继承，由系统自动填充**。

② `feedback_id` 关联 `mes_pro_feedback` 表的 `id` 字段，标识该消耗记录由哪条报工触发。一条报工记录最多对应一条消耗记录。

③ `consume_date` 为消耗日期，**由系统自动设置为当前时间**。

④ `status` 为消耗单状态，枚举 MesWmItemConsumeStatusEnum：

| 状态值 | 枚举 | 说明 |
| --- | --- | --- |
| 0 | `PREPARE` | 草稿 |
| 4 | `FINISHED` | 已完成 |

物料消耗自动化流程

```text
报工审批通过 ──→ 生成消耗单(草稿) + 消耗行 + 消耗明细(FIFO) ──→ 创建库存事务(OUT) ──→ 已完成
```

1. **生成消耗单**（`generateItemConsume`）：报工审批通过后自动触发。根据报工的 `routeId` + `processId` + `itemId` 查询 BOM 用料配置（`mes_pro_route_product_bom`），计算每种物料的消耗数量 = BOM 用料比例 × 报工数量。
2. **生成消耗行**：按 BOM 物料清单批量生成消耗行，每行对应一种物料。
3. **生成消耗明细（FIFO）**：从虚拟线边库按 FIFO（先入先出）分配批次库存：

   - 查询该物料在线边库中的库存记录（按入库时间升序排列）
   - 依次分配，直到消耗量满足
   - 如果线边库无库存或库存不足，剩余数量生成无批次明细（待后续盘库核销）
4. **执行消耗**（`finishItemConsume`）：遍历所有明细，创建 OUT 库存事务扣减线边库存（`checkFlag=false`，允许负库存）。状态变为「已完成」。

---

该表包含两个子表：

- `mes_wm_item_consume_line`（消耗行）：记录每种物料的消耗数量，由系统自动生成。
- `mes_wm_item_consume_detail`（消耗明细）：记录从线边库哪个批次扣减，由系统按 FIFO 自动分配。

<a id="article-016-_3-2-子表结构"></a>

#### 3.2 子表结构

★ **消耗行**：由 `mes_wm_item_consume_line` 表存储。由 MesWmItemConsumeLineController 提供接口。

mes_wm_item_consume_line 表结构

```sql
CREATE TABLE `mes_wm_item_consume_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `consume_id` bigint NOT NULL COMMENT '消耗单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(14,2) NOT NULL COMMENT '消耗数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(128) DEFAULT NULL COMMENT '批次号',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 物料消耗行';
```

① `consume_id` 关联主表 `mes_wm_item_consume` 的 `id` 字段。

② `item_id` 为消耗物料，来自 BOM 配置。`quantity` = BOM 用料比例 × 报工数量，**由系统自动计算**。

★ **消耗明细**：由 `mes_wm_item_consume_detail` 表存储。当前无独立 Controller，消耗明细随消耗单由系统自动生成。

mes_wm_item_consume_detail 表结构

```sql
CREATE TABLE `mes_wm_item_consume_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `consume_id` bigint NOT NULL COMMENT '消耗单ID',
  `line_id` bigint NOT NULL COMMENT '消耗行ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(14,2) NOT NULL COMMENT '消耗数量',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(128) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint NOT NULL COMMENT '库区ID',
  `area_id` bigint NOT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 物料消耗明细';
```

① `consume_id` 关联主表（冗余字段）。`line_id` 关联消耗行 `mes_wm_item_consume_line` 的 `id` 字段。

② `item_id` 从消耗行继承。`quantity` 为 FIFO 分配到的实际消耗数量。

③ `material_stock_id` 关联 `mes_wm_material_stock`（线边库库存记录），FIFO 分配时自动关联。若线边库无库存则为 `null`。`batch_id`、`batch_code` 从库存记录继承。

④ `warehouse_id`、`location_id`、`area_id` 固定为虚拟线边库（`WIP_VIRTUAL_WAREHOUSE` / `WIP_VIRTUAL_LOCATION` / `WIP_VIRTUAL_AREA`），**由系统自动填充**。

<a id="article-016-_4-生产物料流转总览"></a>

### 4. 生产物料流转总览

端到端业务流程

```text
生产领料：仓库 ──OUT──→ 线边库 ──IN──→ 车间可用
                                        │
                        ┌───────────────┘
                        │
物料消耗：线边库 ──OUT──→ 扣减（报工自动触发，FIFO 分配）
                        │
                        │ （若有余料/不良品）
                        │
生产退料：线边库 ──OUT──→ 仓库 ──IN──→ 退回仓库
```

- **生产领料**完成后，物料从实际仓库转移到虚拟线边库，供车间使用。
- **物料消耗**在报工审批通过后自动触发，按 FIFO 从线边库扣减库存，无需人工操作。
- **生产退料**将车间未使用的物料退回实际仓库，支持余料/不良品分类和 RQC 检验。
- 三者通过**虚拟线边库**串联，实现从仓库到车间、车间消耗、车间退回仓库的完整物料流转闭环。

[上一篇：【仓库】到货通知、采购入库、采购退货](#article-015) · [下一篇：【仓库】产品产出、产品入库](#article-017) · [返回目录](#目录)

---

<a id="article-017"></a>

## 17. 【仓库】产品产出、产品入库

原文：[【仓库】产品产出、产品入库](https://cloud.iocoder.cn/mes/wm/product-in/)

产品产出与入库模块，由 `my-music-module-mes` 后端模块的 `wm.productproduce`、`wm.productreceipt` 包实现，覆盖生产完工后产品从车间线边库到实际仓库的**完整产品入库链路**。

本文涉及两个子模块：

- **产品产出**：报工审批通过后，系统自动生成产品产出记录，将产出产品入库到虚拟线边库。支持 IPQC 过程检验后按合格/不合格拆行处理。**无独立前端入口页面，由报工审批流程自动触发**。
- **产品入库**：将线边库中的产品转移到实际仓库上架，采用**行+明细**的双层结构——行表记录入库物料和数量，明细表记录上架到哪个库位。

本文涉及表如下图所示：

![产品产出入库模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BA%A7%E5%93%81%E4%BA%A7%E5%87%BA%E5%85%A5%E5%BA%93/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-017-_1-产品产出"></a>

### 1. 产品产出

产品产出，由 MesWmProductProduceServiceImpl 提供业务逻辑（无独立 Controller，由报工流程内部调用）。

提示

产品产出没有独立的前端入口页面，属于**系统自动触发**的后台模块。当报工审批通过后，系统根据报工数量和质检结果自动生成产出记录并入库到虚拟线边库。详见 [《【生产】生产报工》](10-MES%20%E6%89%8B%E5%86%8C.md#article-010)。

<a id="article-017-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_product_produce` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `work_order_id` bigint NOT NULL COMMENT '生产工单ID',
  `feedback_id` bigint NOT NULL COMMENT '报工记录ID',
  `task_id` bigint DEFAULT NULL COMMENT '生产任务ID',
  `workstation_id` bigint DEFAULT NULL COMMENT '工作站ID',
  `process_id` bigint DEFAULT NULL COMMENT '工序ID',

  `produce_date` datetime DEFAULT NULL COMMENT '产出日期',

  `status` int NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 产品产出单';
```

① `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段，详见 [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)。

`task_id` 关联 `mes_pro_task` 表，详见 [《【生产】生产排产、工序流转卡》](10-MES%20%E6%89%8B%E5%86%8C.md#article-009)。

`workstation_id` 关联 `mes_md_workstation` 表，详见 [《【基础】车间设置、工作站设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-005)。

`process_id` 关联 `mes_pro_process` 表，详见 [《【生产】工序设置、工艺流程》](10-MES%20%E6%89%8B%E5%86%8C.md#article-007)。

**以上字段均从报工记录继承，由系统自动填充**。

② `feedback_id` 关联 `mes_pro_feedback` 表的 `id` 字段，标识该产出记录由哪条报工触发。一条报工记录最多对应一条产出记录。

③ `produce_date` 为产出日期，**由系统自动设置为当前时间**。

④ `status` 为产出单状态，枚举 MesWmProductProduceStatusEnum：

| 状态值 | 枚举 | 说明 |
| --- | --- | --- |
| 0 | `PREPARE` | 草稿 |
| 4 | `FINISHED` | 已完成 |
| 5 | `CANCELED` | 已取消 |

产品产出自动化流程

产品产出是系统自动执行的，有两条分支路径：

**路径 A：不需要 IPQC 检验**（`checkFlag=false`）

```text
报工审批通过 ──→ 生成产出单(草稿) + 按合格/不合格分别生成行+明细 ──→ 执行产出(IN 线边库) ──→ 已完成
```

**路径 B：需要 IPQC 检验**（`checkFlag=true`）

```text
报工审批通过 ──→ 生成产出单(草稿) + 生成待检验行(无明细) ──→ 等待 IPQC ──→ 检验完成 ──→ 按质量结果拆行+生成明细 ──→ 执行产出(IN 线边库) ──→ 已完成
```

**详细步骤：**

1. **生成产出单**（`generateProductProduce`）：报工审批通过后自动触发，同时获取或生成批次号。
2. **分支处理**：

   - **不需检验**：按 `qualifiedQuantity`（合格数）和 `unqualifiedQuantity`（不合格数）各生成一行+明细，质量状态分别为「合格」和「不合格」。
   - **需要检验**：生成一条「待检验」行（质量状态=PENDING），不生成明细，等待 IPQC 完成。
3. **IPQC 回调拆行**（`splitPendingAndFinishProduce`）：IPQC 检验完成后，系统根据质量结果将「待检验」行拆分为合格行+不合格行，并生成对应明细。详见 [《【质量】过程检验 IPQC》](10-MES%20%E6%89%8B%E5%86%8C.md#article-026)。
4. **执行产出**（`finishProductProduce`）：校验每行的明细数量之和等于行数量后，遍历所有明细创建 IN 库存事务，将产品入库到虚拟线边库。

---

该表包含两个子表：

- `mes_wm_product_produce_line`（产出行）：记录产出产品、数量和质量状态，由系统自动生成。
- `mes_wm_product_produce_detail`（产出明细）：记录产出到线边库的具体位置，由系统自动生成。

<a id="article-017-_1-2-子表结构"></a>

#### 1.2 子表结构

★ **产出行**：由 `mes_wm_product_produce_line` 表存储。由 MesWmProductProduceLineController 提供接口。

mes_wm_product_produce_line 表结构

```sql
CREATE TABLE `mes_wm_product_produce_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `produce_id` bigint NOT NULL COMMENT '产出单ID',
  `feedback_id` bigint NOT NULL COMMENT '报工记录ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '产出数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(255) DEFAULT NULL COMMENT '批次号',
  `expire_date` datetime DEFAULT NULL COMMENT '有效期',
  `lot_number` varchar(128) DEFAULT NULL COMMENT '批号',

  `quality_status` int DEFAULT NULL COMMENT '质量状态',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 产品产出行';
```

① `produce_id` 关联主表 `mes_wm_product_produce` 的 `id` 字段。`feedback_id` 关联报工记录。

② `item_id` 为产出物料（来自报工记录的产品），`quantity` 为产出数量。

③ `batch_id`、`batch_code` 为系统自动生成的批次信息。`expire_date` 和 `lot_number` 从报工记录继承。

④ `quality_status` 为质量状态，枚举 MesWmQualityStatusEnum：

- 不需检验时：按合格/不合格数量分别生成行，状态为 `PASS`(1) 或 `FAIL`(2)。
- 需要 IPQC 检验时：初始为 `PENDING`(0)，IPQC 完成后由 `splitPendingAndFinishProduce` 方法拆分更新。

★ **产出明细**：由 `mes_wm_product_produce_detail` 表存储。产出明细由系统自动生成，当前无独立管理接口（由 MesWmProductProduceServiceImpl 内部创建）。

mes_wm_product_produce_detail 表结构

```sql
CREATE TABLE `mes_wm_product_produce_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `produce_id` bigint NOT NULL COMMENT '产出单ID',
  `line_id` bigint NOT NULL COMMENT '产出行ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '产出数量',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(255) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint NOT NULL COMMENT '库区ID',
  `area_id` bigint NOT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 产品产出明细';
```

① `produce_id` 关联主表（冗余字段）。`line_id` 关联产出行 `mes_wm_product_produce_line` 的 `id` 字段。

② `item_id`、`quantity` 从产出行继承。

③ `batch_id`、`batch_code` 从产出行继承。

④ `warehouse_id`、`location_id`、`area_id` 固定为虚拟线边库（`WIP_VIRTUAL_WAREHOUSE` / `WIP_VIRTUAL_LOCATION` / `WIP_VIRTUAL_AREA`），**由系统自动填充**。

<a id="article-017-_2-产品入库"></a>

### 2. 产品入库

产品入库，由 MesWmProductReceiptController 提供接口。

<a id="article-017-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_product_receipt` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '入库单编码',
  `name` varchar(255) DEFAULT NULL COMMENT '入库单名称',

  `work_order_id` bigint DEFAULT NULL COMMENT '生产工单ID',
  `item_id` bigint DEFAULT NULL COMMENT '产品ID',

  `receipt_date` datetime DEFAULT NULL COMMENT '入库日期',

  `status` int NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 产品入库单';
```

① `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段（选填），详见 [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)。

创建时校验工单必须为已确认状态（后端 `validateWorkOrderConfirmed` 只允许 `CONFIRMED`，前端下拉也仅展示已确认工单），同时系统根据工单自动回写 `item_id`（产品 ID，来自 `mes_pro_work_order` 表的 `product_id`）。

② `status` 为入库单状态，枚举 MesWmProductReceiptStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 2 | `APPROVING` | 待上架 | 执行上架、取消 |
| 3 | `APPROVED` | 待执行入库 | 执行入库、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待上架(2) ──上架──→ 待执行入库(3) ──执行入库──→ 已完成(4)
                                                                  │
                                                                  └──取消──→ 已取消(5)
```

- **创建**（`createProductReceipt`）：创建产品入库单，初始状态为草稿。系统根据关联工单自动回写 `item_id`。
- **提交**（`submitProductReceipt`）：校验入库行不能为空，状态变为「待上架」。
- **上架明细维护**：在「待上架」阶段，通过入库明细表单（ProductReceiptDetailForm）为每个入库行添加上架明细，指定目标仓库/库区/库位和上架数量。
- **执行上架**（`stockProductReceipt`）：校验状态为「待上架」后，将状态流转为「待执行入库」。该方法仅负责状态推进，上架明细由前一步单独维护。
- **执行入库**（`finishProductReceipt`）：产生库存事务——每条明细产生 **OUT**（虚拟线边库扣减，允许负库存）+ **IN**（实际仓库增加）一对事务。
- **取消**（`cancelProductReceipt`）：后端不允许已完成和已取消状态取消；当前前端仅在「待上架」和「待执行入库」状态显示【取消】按钮，草稿状态通过【删除】处理。

虚拟线边库

产品入库与生产退料类似，是从虚拟线边库出库、到实际仓库入库的**仓库间转移**。线边库端的出库事务设置 `checkFlag=false`，允许负库存。

产品入库的来源是「产品产出」——报工审批通过后产出的产品先入虚拟线边库，再通过产品入库单转移到实际仓库。

---

该表包含两个子表：

- `mes_wm_product_receipt_line`（入库行）：在新增/编辑弹窗中维护，记录入库物料和数量。
- `mes_wm_product_receipt_detail`（入库明细）：在上架操作中维护，记录上架到哪个库位。

<a id="article-017-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 产品入库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/productreceipt` 目录。

<a id="article-017-列表"></a>

##### 列表

支持按入库单编码、名称、生产工单、产品物料等条件搜索。

![管理后台 - 产品入库列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BA%A7%E5%93%81%E4%BA%A7%E5%87%BA%E5%85%A5%E5%BA%93/%E4%BA%A7%E5%93%81%E5%85%A5%E5%BA%93%E5%88%97%E8%A1%A8.png)

<a id="article-017-新增"></a>

##### 新增

点击【新增】按钮，弹出产品入库新增表单。主要填写入库单编码（可自动生成）、入库单名称、生产工单（选填，选择后系统自动回写产品 ID）、入库日期。新建成功后弹窗自动切换为编辑模式，在表单下方展示入库行列表。

![管理后台 - 产品入库新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BA%A7%E5%93%81%E4%BA%A7%E5%87%BA%E5%85%A5%E5%BA%93/%E4%BA%A7%E5%93%81%E5%85%A5%E5%BA%93%E6%96%B0%E5%A2%9E.png)

<a id="article-017-修改"></a>

##### 修改

在列表页点击入库单编号打开**详情只读弹窗**；草稿状态下可点击【编辑】按钮进入修改表单。表单下方通过 `el-divider` 分隔展示**入库行**列表。

![管理后台 - 产品入库修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BA%A7%E5%93%81%E4%BA%A7%E5%87%BA%E5%85%A5%E5%BA%93/%E4%BA%A7%E5%93%81%E5%85%A5%E5%BA%93%E4%BF%AE%E6%94%B9.png)

★ **入库行**（编辑弹窗下方）：由 `mes_wm_product_receipt_line` 表存储，记录入库物料和数量。由 MesWmProductReceiptLineController 提供接口。

mes_wm_product_receipt_line 表结构

```sql
CREATE TABLE `mes_wm_product_receipt_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `receipt_id` bigint NOT NULL COMMENT '入库单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '入库数量',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(255) DEFAULT NULL COMMENT '批次号',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 产品入库单行';
```

① `receipt_id` 关联主表 `mes_wm_product_receipt` 的 `id` 字段。

② `item_id` 为入库物料（从线边库中选取已产出的产品），`quantity` 为入库数量。

③ `material_stock_id` 关联 `mes_wm_material_stock`（线边库中的库存记录）。`batch_id`、`batch_code` 为批次信息。

<a id="article-017-提交"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

<a id="article-017-上架"></a>

##### 上架

在「待上架」状态下，点击【执行上架】按钮，为每个入库行添加上架明细，指定目标仓库/库区/库位和上架数量。支持同一物料分配到多个库位。

![管理后台 - 产品入库上架](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BA%A7%E5%93%81%E4%BA%A7%E5%87%BA%E5%85%A5%E5%BA%93/%E4%BA%A7%E5%93%81%E5%85%A5%E5%BA%93%E4%B8%8A%E6%9E%B6.png)

★ **上架明细**（上架弹窗中）：由 `mes_wm_product_receipt_detail` 表存储，记录上架到哪个库位。由 MesWmProductReceiptDetailController 提供接口。

mes_wm_product_receipt_detail 表结构

```sql
CREATE TABLE `mes_wm_product_receipt_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `line_id` bigint NOT NULL COMMENT '入库行ID',
  `receipt_id` bigint NOT NULL COMMENT '入库单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '上架数量',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint NOT NULL COMMENT '库区ID',
  `area_id` bigint NOT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 产品入库明细';
```

① `line_id` 关联入库行 `mes_wm_product_receipt_line` 的 `id` 字段。`receipt_id` 关联主表（冗余字段，便于按入库单查询所有明细）。

② `item_id`、`quantity` 信息从入库行继承。所有明细的 `quantity` 之和应等于入库行的 `quantity`（由前端通过 `checkProductReceiptQuantity` 接口校验，后端上架和入库操作不强制此约束）。

③ `batch_id` 从入库行继承。

④ `warehouse_id`、`location_id`、`area_id` 指定上架到实际仓库的具体位置。

<a id="article-017-执行入库"></a>

##### 执行入库

![管理后台 - 产品执行入库](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E4%BA%A7%E5%93%81%E4%BA%A7%E5%87%BA%E5%85%A5%E5%BA%93/%E4%BA%A7%E5%93%81%E6%89%A7%E8%A1%8C%E5%85%A5%E5%BA%93.png)

在「待执行入库」状态下，点击【执行入库】按钮。系统通过 MesWmProductReceiptServiceImpl 的 `finishProductReceipt` 方法，遍历所有上架明细，每条明细产生一对库存事务：

1. **OUT 事务**：从虚拟线边库扣减库存（`checkFlag=false`，允许负库存）
2. **IN 事务**：入实际仓库增加库存，`relatedTransactionId` 关联上述 OUT 事务

状态变为「已完成」。

<a id="article-017-取消"></a>

##### 取消

在列表页点击【取消】按钮（当前前端仅在「待上架」和「待执行入库」状态显示；草稿状态通过【删除】处理），需二次确认。取消后不可恢复。

<a id="article-017-_3-产品入库链路总览"></a>

### 3. 产品入库链路总览

端到端业务流程

```text
生产报工 ──→ 产品产出(自动) ──IN──→ 线边库(虚拟)
                                      │
                                      └──→ 产品入库(人工) ──OUT(线边库)──→ IN(实际仓库) ──→ 上架完成
```

- **产品产出**在报工审批通过后自动触发，将产出产品入库到虚拟线边库。支持两种模式：

  - 不需 IPQC：直接按合格/不合格数量生成行和明细
  - 需要 IPQC：先生成待检验行，IPQC 完成后拆行+生成明细
- **产品入库**由仓库人员手动操作，将线边库中的产品转移到实际仓库上架存放。
- 两者通过**虚拟线边库**衔接，前者负责「报工 → 线边库」的自动化入库，后者负责「线边库 → 实际仓库」的人工上架。

[上一篇：【仓库】生产领料、生产退料、物料消耗](#article-016) · [下一篇：【仓库】发货通知、销售出库、销售退货](#article-018) · [返回目录](#目录)

---

<a id="article-018"></a>

## 18. 【仓库】发货通知、销售出库、销售退货

原文：[【仓库】发货通知、销售出库、销售退货](https://cloud.iocoder.cn/mes/wm/sales-out/)

销售出库模块，由 `my-music-module-mes` 后端模块的 `wm.salesnotice`、`wm.productsales`、`wm.returnsales` 包实现，覆盖产品从发货通知、出厂质检、拣货出库到销售退货入库的**完整销售出库链路**。

本文涉及三个子模块：

- **发货通知**：记录客户的发货需求信息，是销售出库的前置环节。
- **销售出库**：将发货通知中的产品从仓库拣货出库，采用**行+明细**的双层结构——行表记录出库物料和数量，明细表记录从哪个库位拣货。支持 OQC 出货检验流程。
- **销售退货**：客户退回的产品重新入库，同样采用行+明细的双层结构。支持 RQC 退料检验流程。

本文涉及表如下图所示：

![销售出库模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-018-_1-发货通知"></a>

### 1. 发货通知

发货通知，由 MesWmSalesNoticeController 提供接口。

<a id="article-018-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_sales_notice` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '通知单编码',
  `name` varchar(255) NOT NULL COMMENT '通知单名称',

  `sales_order_code` varchar(64) DEFAULT NULL COMMENT '销售订单编号',
  `client_id` bigint DEFAULT NULL COMMENT '客户ID',

  `sales_date` date DEFAULT NULL COMMENT '发货日期',
  `recipient_name` varchar(64) DEFAULT NULL COMMENT '收货人',
  `recipient_telephone` varchar(20) DEFAULT NULL COMMENT '联系方式',
  `recipient_address` varchar(500) DEFAULT NULL COMMENT '收货地址',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 发货通知单';
```

① `client_id` 关联 `mes_md_client` 表的 `id` 字段，DDL 允许为空但**保存接口要求必填**。`sales_date` 为发货日期（`date` 类型），同样 DDL 允许为空但保存接口要求必填。

② `status` 为发货通知单状态，枚举 MesWmSalesNoticeStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 3 | `APPROVED` | 待出库 | —（等待销售出库单关联） |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待出库(3)
```

- **创建**（`createSalesNotice`）：创建发货通知单，初始状态为草稿。
- **提交**（`submitSalesNotice`）：校验发货行不能为空，状态变为「待出库」。提交后不可再修改。

---

该表包含一个子表：

- `mes_wm_sales_notice_line`（发货通知行）：在新增/编辑弹窗中维护，记录发货物料、数量和批次信息。

<a id="article-018-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 发货通知] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/salesnotice` 目录。

<a id="article-018-列表"></a>

##### 列表

支持按通知单编码、名称、销售订单编号、客户等条件搜索。

![管理后台 - 发货通知列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E5%8F%91%E8%B4%A7%E9%80%9A%E7%9F%A5%E5%88%97%E8%A1%A8.png)

<a id="article-018-新增"></a>

##### 新增

点击【新增】按钮，弹出发货通知新增表单。主要填写通知单编码（可自动生成）、通知单名称、客户（必填）、销售订单编号、发货日期、收货人/联系方式/收货地址。**新建成功后弹窗保持打开，自动切换为编辑模式**，下方展示发货行区域可继续维护。

![管理后台 - 发货通知新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E5%8F%91%E8%B4%A7%E9%80%9A%E7%9F%A5%E6%96%B0%E5%A2%9E.png)

<a id="article-018-修改"></a>

##### 修改

在列表的操作列点击【编辑】按钮（仅草稿状态显示），弹出发货通知修改表单。表单下方通过 `el-divider` 分隔展示**发货行**列表（只有保存后、`formData.id` 不为空时才渲染发货行区域）。点击列表中的通知单编码链接则进入**查看**模式（`formType = 'detail'`），只读展示主表信息和发货行列表，不可编辑。

![管理后台 - 发货通知修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E5%8F%91%E8%B4%A7%E9%80%9A%E7%9F%A5%E4%BF%AE%E6%94%B9.png)

★ **发货行**（编辑弹窗下方）：由 `mes_wm_sales_notice_line` 表存储，记录发货物料、数量、批次及 OQC 检验标识。由 MesWmSalesNoticeLineController 提供接口。

mes_wm_sales_notice_line 表结构

```sql
CREATE TABLE `mes_wm_sales_notice_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `notice_id` bigint NOT NULL COMMENT '发货通知单编号',

  `item_id` bigint NOT NULL COMMENT '物料编号',
  `quantity` decimal(12,2) NOT NULL COMMENT '发货数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次编号',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',

  `oqc_check_flag` bit(1) NOT NULL DEFAULT b'1' COMMENT '是否需要出货检验',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 发货通知单行';
```

① `notice_id` 关联主表 `mes_wm_sales_notice` 的 `id` 字段。

② `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识发货的物料。`quantity` 为发货数量。

③ `batch_id`、`batch_code` 关联批次管理。

④ `oqc_check_flag` 标识该行物料是否需要出货检验（OQC），**新增时由用户填写**，默认为 `true`（需要检验）。该标识会传递到销售出库单行，在出库单提交时决定是否进入 OQC 检验流程。

<a id="article-018-提交"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态且 `formData.id` 不为空时显示）。**提交后主表不可再修改**。

<a id="article-018-_2-销售出库"></a>

### 2. 销售出库

销售出库，由 MesWmProductSalesController 提供接口。

<a id="article-018-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_product_sales` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(50) NOT NULL COMMENT '出库单编码',
  `name` varchar(100) NOT NULL COMMENT '出库单名称',

  `client_id` bigint NOT NULL COMMENT '客户ID',
  `sales_order_code` varchar(50) DEFAULT NULL COMMENT '销售订单编号',
  `notice_id` bigint DEFAULT NULL COMMENT '发货通知单ID',

  `sales_date` datetime NOT NULL COMMENT '出库日期',
  `contact_name` varchar(50) DEFAULT NULL COMMENT '联系人',
  `contact_telephone` varchar(20) DEFAULT NULL COMMENT '联系电话',
  `contact_address` varchar(500) DEFAULT NULL COMMENT '收货地址',

  `carrier` varchar(100) DEFAULT NULL COMMENT '承运商',
  `shipping_number` varchar(50) DEFAULT NULL COMMENT '运输单号',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 销售出库单';
```

① `client_id` 关联 `mes_md_client` 表的 `id` 字段（必填）。`notice_id` 关联 `mes_wm_sales_notice` 表的 `id` 字段（选填，级联带出客户等信息）。创建时校验发货通知单必须为「待出库」状态且客户一致。

② `carrier` 为承运商，`shipping_number` 为运输单号，**在「待填写运单」状态下由用户填写**。

③ `status` 为出库单状态，枚举 MesWmProductSalesStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 1 | `CONFIRMED` | 待检测 | 执行质检（跳转至质量管理模块）、取消 |
| 2 | `APPROVING` | 待拣货 | 执行拣货、取消 |
| 10 | `SHIPPING` | 待填写运单 | 填写运单、取消 |
| 3 | `APPROVED` | 待执行出库 | 执行出库、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待检测(1) ──确认检验──→ 待拣货(2) ──拣货──→ 待填写运单(10) ──填写运单──→ 待执行出库(3) ──执行出库──→ 已完成(4)
                    │                                                                                         │
                    └──不需检验─────────────────→ 待拣货(2)                                                       └──取消──→ 已取消(5)
```

- **创建**（`createProductSales`）：创建销售出库单，初始状态为草稿。
- **提交**（`submitProductSales`）：校验出库行不能为空且每行数量 > 0。根据行的 `oqcCheckFlag` 决定状态：

  - 若任意行为 `true`（需 OQC 检验），状态变为「待检测」，同时将需检验行的 `qualityStatus` 初始化为「待检验」；
  - 若所有行为 `false`（不需检验），状态直接变为「待拣货」。
- **OQC 完成回调**（`confirmProductSales`）：OQC 检验完成后由系统自动调用。若所有需检验行都通过，状态从「待检测」变为「待拣货」；若任一行不合格，**直接取消整张出库单**（`cancelProductSales`）。
- **拣货**（`stockProductSales`）：在「待拣货」状态下，为每个出库行添加拣货明细（指定库存记录、仓库/库区/库位和拣货数量），校验每行都有拣货明细后，状态变为「待填写运单」。
- **填写运单**（`shippingProductSales`）：填写承运商和运输单号，状态变为「待执行出库」。
- **执行出库**（`finishProductSales`）：产生库存事务（OUT 出库），扣减库存台账（`mes_wm_material_stock`）。
- **取消**（`cancelProductSales`）：已完成和已取消状态不允许取消，其他状态均可取消。

---

该表包含两个子表：

- `mes_wm_product_sales_line`（销售出库行）：在新增/编辑弹窗中维护，记录出库物料和数量。
- `mes_wm_product_sales_detail`（销售出库明细）：在拣货操作中维护，记录从哪个库位拣货。

<a id="article-018-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 销售出库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/productsales` 目录。

<a id="article-018-列表-2"></a>

##### 列表

支持按出库单编码、名称、销售订单编号、客户、出库日期、状态等条件搜索。

![管理后台 - 销售出库列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93%E5%88%97%E8%A1%A8.png)

<a id="article-018-新增-2"></a>

##### 新增

点击【新增】按钮，弹出销售出库新增表单。主要填写出库单编码（可自动生成）、出库单名称、发货通知单（选填，级联带出客户等信息）、客户（必填）、销售订单编号、出库日期。**新建成功后弹窗保持打开，自动切换为编辑模式**，下方展示出库行区域可继续维护。

![管理后台 - 销售出库新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93%E6%96%B0%E5%A2%9E.png)

<a id="article-018-修改-2"></a>

##### 修改

在列表的操作列点击【编辑】按钮（仅草稿状态显示），弹出销售出库修改表单。表单下方通过 `el-divider` 分隔展示**出库行**列表（只有保存后、`formData.id` 不为空时才渲染出库行区域）。点击列表中的出库单编码链接则进入**查看**模式（`formType = 'detail'`），只读展示主表信息和出库行/明细列表，不可编辑。

![管理后台 - 销售出库修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93%E4%BF%AE%E6%94%B9.png)

★ **出库行**（编辑弹窗下方）：由 `mes_wm_product_sales_line` 表存储，记录出库物料、数量、批次及 OQC 检验信息。由 MesWmProductSalesLineController 提供接口。

关联发货通知单时的出库行约束

当销售出库单通过 `notice_id` 关联了发货通知单后，出库行**受源通知行约束**，不是自由录入。具体校验逻辑见 MesWmProductSalesLineServiceImpl 的 `validateSalesNoticeLine` 方法：

- 出库行**必须**关联 `notice_line_id`（发货通知单行 ID）；
- `item_id`（物料）必须与源通知行一致；
- `quantity`（数量）必须与源通知行一致；
- `batch_code`（批次号）必须与源通知行一致（如果源通知行有批次号）；
- `oqc_check_flag`（OQC 检验标识）必须与源通知行一致。

反之，如果出库单**未关联**发货通知单，则出库行不允许填写 `notice_line_id`。

mes_wm_product_sales_line 表结构

```sql
CREATE TABLE `mes_wm_product_sales_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `sales_id` bigint NOT NULL COMMENT '出库单ID',

  `notice_line_id` bigint DEFAULT NULL COMMENT '发货通知单行ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(20,6) NOT NULL COMMENT '出库数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',
  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',

  `oqc_check_flag` tinyint(1) DEFAULT NULL COMMENT '是否需要出货检验',
  `oqc_id` bigint DEFAULT NULL COMMENT '出货检验单ID',
  `quality_status` int DEFAULT NULL COMMENT '质量状态',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 销售出库单行';
```

① `sales_id` 关联主表 `mes_wm_product_sales` 的 `id` 字段。`notice_line_id` 关联 `mes_wm_sales_notice_line`，用于追溯该出库行源自哪个发货通知行。

② `item_id` 为物料编号，`quantity` 为出库数量。

③ `batch_id`、`batch_code` 关联批次管理。`material_stock_id` 关联 `mes_wm_material_stock`。

④ `oqc_check_flag` 标识该行是否需要 OQC 出货检验，**新增时由用户填写**（可从发货通知行继承）。提交出库单时，系统根据此标识决定状态：

- 若任意行为 `true`（需检验），主表状态变为「待检测」；
- 若所有行为 `false`（不需检验），主表状态直接变为「待拣货」。

⑤ `oqc_id` 关联 `mes_qc_oqc` 表的 `id` 字段，标识关联的出货检验单。`quality_status` 为质量状态，枚举 MesWmQualityStatusEnum（0=待检验，1=合格，2=不合格）。**两者均在 OQC 完成后由系统通过回调自动回写**——回调方法为 MesWmProductSalesLineServiceImpl 的 `updateProductSalesLineWhenOqcFinish`，同时回写 `oqcId` 和 `qualityStatus`。

<a id="article-018-提交-2"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态时显示）。**提交后主表不可再修改**。

<a id="article-018-执行质检"></a>

##### 执行质检

在「待检测」状态下，点击【执行质检】按钮，系统提示前往「质量管理 - 待检任务」进行出货检验操作。OQC 完成后系统通过 MesWmProductSalesLineServiceImpl 的 `updateProductSalesLineWhenOqcFinish` 方法**自动回写并流转**——所有行通过则状态变为「待拣货」，任一行不合格则取消出库单。详见 [《【质量】出货检验 OQC》](10-MES%20%E6%89%8B%E5%86%8C.md#article-027)。

<a id="article-018-拣货"></a>

##### 拣货

在「待拣货」状态下，点击【执行拣货】按钮，为每个出库行添加拣货明细。从库存清单中选择要出货的物资，指定拣货数量。支持从多个库位拣货。

![管理后台 - 销售出库拣货](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93%E6%8B%A3%E8%B4%A7.png)

★ **拣货明细**（拣货弹窗中）：由 `mes_wm_product_sales_detail` 表存储，记录从哪个库位拣货。由 MesWmProductSalesDetailController 提供接口。

mes_wm_product_sales_detail 表结构

```sql
CREATE TABLE `mes_wm_product_sales_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `line_id` bigint NOT NULL COMMENT '出库单行ID',

  `sales_id` bigint NOT NULL COMMENT '出库单ID',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(20,6) NOT NULL COMMENT '拣货数量',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint DEFAULT NULL COMMENT '库区ID',
  `area_id` bigint DEFAULT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 销售出库明细';
```

① `line_id` 关联出库行 `mes_wm_product_sales_line` 的 `id` 字段。`sales_id` 关联主表 `mes_wm_product_sales` 的 `id` 字段（冗余字段，便于按出库单查询所有明细）。

② `material_stock_id` 关联 `mes_wm_material_stock` 表的 `id` 字段，标识从哪个库存记录中扣减库存。拣货时需要从现有库存中选择。

③ `item_id` 为物料编号，从出库行继承。`quantity` 为拣货数量。`batch_id`、`batch_code` 为批次信息，从出库行继承。

④ `warehouse_id`、`location_id`、`area_id` 指定拣货的仓库/库区/库位位置。

<a id="article-018-填写运单"></a>

##### 填写运单

在「待填写运单」状态下，点击【填写运单】按钮，填写承运商和运输单号。系统通过 MesWmProductSalesServiceImpl 的 `shippingProductSales` 方法将状态变为「待执行出库」。

![管理后台 - 销售出库填写运单](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E5%A1%AB%E5%86%99%E8%BF%90%E5%8D%95.png)

<a id="article-018-执行出库"></a>

##### 执行出库

在「待执行出库」状态下，点击【执行出库】按钮。系统通过 MesWmProductSalesServiceImpl 的 `finishProductSales` 方法产生库存事务（OUT 出库），扣减库存台账。

![管理后台 - 销售出库执行出库](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93%E6%89%A7%E8%A1%8C%E5%87%BA%E5%BA%93.png)

<a id="article-018-取消"></a>

##### 取消

在列表页点击【取消】按钮（已完成和已取消状态不允许取消，其他状态均可取消），需二次确认。取消后不可恢复。

<a id="article-018-_3-销售退货"></a>

### 3. 销售退货

销售退货，由 MesWmReturnSalesController 提供接口。

<a id="article-018-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_return_sales` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '退货单编号',
  `name` varchar(255) NOT NULL COMMENT '退货单名称',

  `sales_order_code` varchar(64) DEFAULT NULL COMMENT '销售订单编号',
  `client_id` bigint DEFAULT NULL COMMENT '客户ID',

  `return_date` datetime DEFAULT NULL COMMENT '退货日期',
  `return_reason` varchar(500) DEFAULT NULL COMMENT '退货原因',

  `status` int DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 销售退货单';
```

① `client_id` 关联 `mes_md_client` 表的 `id` 字段，DDL 允许为空但**保存接口要求必填**。

② `status` 为退货单状态，枚举 MesWmReturnSalesStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 1 | `CONFIRMED` | 待检验 | 执行检验、取消 |
| 2 | `APPROVING` | 待执行 | 执行退货、取消 |
| 3 | `APPROVED` | 待上架 | 执行上架、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待检验(1) ──检验完成──→ 待执行(2) ──执行退货──→ 待上架(3) ──上架──→ 已完成(4)
                    │                                                                  │
                    └──不需检验─────────────→ 待执行(2)                                      └──取消──→ 已取消(5)
```

- **创建**（`createReturnSales`）：创建销售退货单，初始状态为草稿。
- **提交**（`submitReturnSales`）：校验退货行不能为空。根据行的 `qualityStatus` 决定状态：

  - 若任意行为「待检验」状态，主表状态变为「待检验」；
  - 若无待检验行，状态直接变为「待执行」。
- **执行退货**（`finishReturnSales`）：校验退货行不为空，状态从「待执行」变为「待上架」。
- **上架**（`stockReturnSales`）：校验每行的上架明细数量之和不小于退货数量后，产生库存事务（IN 入库），增加库存台账（`mes_wm_material_stock`）。
- **取消**（`cancelReturnSales`）：已完成和已取消状态不允许取消，其他状态均可取消。

---

该表包含两个子表：

- `mes_wm_return_sales_line`（销售退货行）：在新增/编辑弹窗中维护，记录退货物料和数量。
- `mes_wm_return_sales_detail`（销售退货明细）：在上架操作中维护，记录退货物料上架到哪个库位。

<a id="article-018-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 销售退货] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/returnsales` 目录。

<a id="article-018-列表-3"></a>

##### 列表

支持按退货单编码、名称、销售订单号、客户、状态等条件搜索。

![管理后台 - 销售退货列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E9%80%80%E8%B4%A7%E5%88%97%E8%A1%A8.png)

<a id="article-018-新增-3"></a>

##### 新增

点击【新增】按钮，弹出销售退货新增表单。主要填写退货单编码（可自动生成）、退货单名称、客户（必填）、销售订单编号、退货日期、退货原因。**新建成功后弹窗保持打开，自动切换为编辑模式**，下方展示退货行区域可继续维护。

![管理后台 - 销售退货新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E9%80%80%E8%B4%A7%E6%96%B0%E5%A2%9E.png)

<a id="article-018-修改-3"></a>

##### 修改

在列表的操作列点击【编辑】按钮（仅草稿状态显示），弹出销售退货修改表单。表单下方通过 `el-divider` 分隔展示**退货行**列表（只有保存后、`formData.id` 不为空时才渲染退货行区域）。点击列表中的退货单编码链接则进入**查看**模式（`formType = 'detail'`），只读展示主表信息和退货行/明细列表，不可编辑。

![管理后台 - 销售退货修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E9%80%80%E8%B4%A7%E4%BF%AE%E6%94%B9.png)

★ **退货行**（编辑弹窗下方）：由 `mes_wm_return_sales_line` 表存储，记录退货物料、数量及 RQC 检验信息。由 MesWmReturnSalesLineController 提供接口。添加退货行时可选择任意物料/产品（不限制为原销售出库物料），以增强适用性。

mes_wm_return_sales_line 表结构

```sql
CREATE TABLE `mes_wm_return_sales_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `return_id` bigint NOT NULL COMMENT '退货单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL DEFAULT 0.00 COMMENT '退货数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(255) DEFAULT NULL COMMENT '批次号',

  `rqc_check_flag` bit(1) DEFAULT b'0' COMMENT '是否需要退料检验',
  `rqc_id` bigint DEFAULT NULL COMMENT '退料检验单ID',
  `quality_status` int DEFAULT NULL COMMENT '质量状态',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 销售退货单行';
```

① `return_id` 关联主表 `mes_wm_return_sales` 的 `id` 字段。

② `item_id` 为退货物料，`quantity` 为退货数量。

③ `batch_id`、`batch_code` 关联批次管理。

④ `rqc_check_flag` 标识该行是否需要退料检验（RQC），**新增时由用户填写**。提交退货单时，系统根据行的 `qualityStatus` 决定状态：

- 若任意行为「待检验」状态，主表状态变为「待检验」；
- 若无待检验行，主表状态直接变为「待执行」。

⑤ `rqc_id` 关联 `mes_qc_rqc` 表的 `id` 字段，标识关联的退料检验单。`quality_status` 为质量状态，枚举 MesWmQualityStatusEnum（0=待检验，1=合格，2=不合格）。RQC 完成后由系统通过回调自动**回写 `quality_status`**——回调方法为 MesWmReturnSalesLineServiceImpl 的 `updateReturnSalesLineWhenRqcFinish`，根据检验结果：

- **全部合格**：将原行 `quality_status` 更新为「合格」；
- **全部不合格**：将原行 `quality_status` 更新为「不合格」；
- **部分合格**：将原行数量更新为合格品数量、状态更新为「合格」，同时**拆分出一行新的不合格品行**。

> 注意：`rqc_id` 由拆分行从源行继承，不会被回调方法主动回写到原行。

<a id="article-018-提交-3"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态且 `id` 不为空时显示）。**提交后主表不可再修改**。

<a id="article-018-执行检验"></a>

##### 执行检验

在「待检验」状态下，点击【执行检验】按钮，系统提示前往「质量管理 - 待检任务」进行退料检验操作。RQC 完成后状态变为「待执行」。详见 [《【质量】退料检验 RQC》](10-MES%20%E6%89%8B%E5%86%8C.md#article-028)。

<a id="article-018-执行退货"></a>

##### 执行退货

在「待执行」状态下，点击【执行退货】按钮。系统通过 MesWmReturnSalesServiceImpl 的 `finishReturnSales` 方法将状态变为「待上架」。

![管理后台 - 销售退货执行退货](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E9%80%80%E8%B4%A7%E6%89%A7%E8%A1%8C%E9%80%80%E8%B4%A7.png)

<a id="article-018-上架"></a>

##### 上架

在「待上架」状态下，点击【执行上架】按钮，为每个退货行添加上架明细，指定仓库/库区/库位和上架数量。支持同一物料分配到多个库位。

![管理后台 - 销售退货上架](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E9%80%80%E8%B4%A7%E4%B8%8A%E6%9E%B6.png)

★ **上架明细**（上架弹窗中）：由 `mes_wm_return_sales_detail` 表存储，记录退货物料上架到哪个库位。由 MesWmReturnSalesDetailController 提供接口。

mes_wm_return_sales_detail 表结构

```sql
CREATE TABLE `mes_wm_return_sales_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `line_id` bigint NOT NULL COMMENT '行ID',

  `return_id` bigint NOT NULL COMMENT '退货单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL DEFAULT 0.00 COMMENT '上架数量',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(255) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint DEFAULT NULL COMMENT '仓库ID',
  `location_id` bigint DEFAULT NULL COMMENT '库区ID',
  `area_id` bigint DEFAULT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 销售退货明细';
```

① `line_id` 关联退货行 `mes_wm_return_sales_line` 的 `id` 字段。`return_id` 关联主表 `mes_wm_return_sales` 的 `id` 字段（冗余字段，便于按退货单查询所有明细）。

② `item_id` 为物料编号，从退货行继承。`quantity` 为上架数量。所有明细的 `quantity` 之和必须不小于退货行的 `quantity`。

③ `batch_id`、`batch_code` 为批次信息，从退货行继承。

④ `warehouse_id`、`location_id`、`area_id` 分别关联仓库、库区、库位，指定具体上架位置。

<a id="article-018-完成上架"></a>

##### 完成上架

系统校验所有行的上架数量后，通过 MesWmReturnSalesServiceImpl 的 `stockReturnSales` 方法产生库存事务（IN 入库），增加库存台账，状态变为「已完成」。

![管理后台 - 销售退货完成上架](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93/%E9%94%80%E5%94%AE%E9%80%80%E8%B4%A7%E5%AE%8C%E6%88%90%E4%B8%8A%E6%9E%B6.png)

<a id="article-018-取消-2"></a>

##### 取消

在列表页点击【取消】按钮（已完成和已取消状态不允许取消，其他状态均可取消），需二次确认。取消后不可恢复。

<a id="article-018-_4-销售出库链路总览"></a>

### 4. 销售出库链路总览

端到端业务流程

```text
客户下单 → 发货通知(草稿) → 提交 → 待出库
                                    │
                                    └→ 销售出库(草稿) → 提交 ──需 OQC──→ 待检测 → 检验完成 → 待拣货
                                                          │                            │
                                                          └──不需 OQC─────────────────→ 待拣货 → 拣货 → 待填写运单 → 填写运单 → 待执行出库 → 执行出库 → 已完成
                                                                                                                                            │
                                    ┌─────────────────────────────────────────────────────────────────────────────────────────────────────────
                                    │
退货流程   ← 销售退货(草稿) → 提交 ──需 RQC──→ 待检验 → 检验完成 → 待执行
                                │                            │
                                └──不需 RQC─────────────────→ 待执行 → 执行退货 → 待上架 → 上架 → 已完成
```

- **发货通知**是销售出库的前置环节，通过 `notice_id` 关联。
- **OQC 出货检验**是可选环节，由出库行的 `oqc_check_flag` 控制。
- **销售出库**执行出库时，通过库存事务引擎写入 `OUT` 类型事务，扣减库存台账。
- **销售退货**执行上架时，通过库存事务引擎写入 `IN` 类型事务，增加库存台账。
- **RQC 退料检验**是可选环节，由退货行的 `rqc_check_flag` 控制。

[上一篇：【仓库】产品产出、产品入库](#article-017) · [下一篇：【仓库】外协发料、外协入库](#article-019) · [返回目录](#目录)

---

<a id="article-019"></a>

## 19. 【仓库】外协发料、外协入库

原文：[【仓库】外协发料、外协入库](https://cloud.iocoder.cn/mes/wm/outsource/)

外协收发料模块，由 `my-music-module-mes` 后端模块的 `wm.outsourceissue`、`wm.outsourcereceipt` 包实现，覆盖外协（代工）场景中原材料从仓库发往外协供应商、以及外协成品从供应商入库的**完整外协物料流转链路**。

本文涉及两个子模块：

- **外协发料**：将仓库物料发给外协供应商加工。关联外协类型的生产工单和供应商。
- **外协入库**：外协供应商加工完成后，将成品入库到仓库。支持 IQC 来料检验流程，入库时自动回写工单已生产数量。

本文涉及表如下图所示：

![外协收发料模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%A4%96%E5%8D%8F%E6%94%B6%E5%8F%91%E6%96%99/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-019-_1-外协发料"></a>

### 1. 外协发料

外协发料，由 MesWmOutsourceIssueController 提供接口。

<a id="article-019-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_outsource_issue` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '发料单编码',
  `name` varchar(255) NOT NULL COMMENT '发料单名称',

  `vendor_id` bigint NOT NULL COMMENT '供应商ID',
  `work_order_id` bigint DEFAULT NULL COMMENT '生产工单ID',

  `issue_date` datetime DEFAULT NULL COMMENT '发料日期',

  `status` int NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 外协发料单';
```

① `vendor_id` 关联 `mes_md_vendor` 表的 `id` 字段（必填），标识外协供应商，详见 [《【基础】客户管理、供应商管理》](10-MES%20%E6%89%8B%E5%86%8C.md#article-004)。

② `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段，详见 [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)。**数据库字段允许 NULL（`DEFAULT NULL`），但当前 API（`@NotNull`）和管理后台表单均设为必填**。创建时校验工单需为已确认（或更高）状态，且工单类型必须为**外协（代工）**（`MesProWorkOrderTypeEnum.OUTSOURCE`）。

③ `status` 为发料单状态，枚举 MesWmOutsourceIssueStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 2 | `APPROVING` | 待拣货 | 执行拣货、取消 |
| 3 | `APPROVED` | 待执行出库 | 执行领出、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELLED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待拣货(2) ──拣货──→ 待执行出库(3) ──执行领出──→ 已完成(4)
                                                                  │
                                                                  └──取消──→ 已取消(5)
```

- **创建**（`createOutsourceIssue`）：创建外协发料单，初始状态为草稿。编码支持自动生成。
- **提交**（`submitOutsourceIssue`）：校验发料行不能为空，状态变为「待拣货」。
- **拣货**（`stockOutsourceIssue`）：校验每行的拣货明细数量之和等于行发料数量后，状态变为「待执行出库」。
- **执行领出**（`finishOutsourceIssue`）：产生库存事务（OUT 出库），扣减库存台账（`mes_wm_material_stock`）。事务中关联 `vendorId`，便于按供应商维度追溯物料去向。
- **取消**（`cancelOutsourceIssue`）：后端允许已完成和已取消以外的状态取消。**当前管理后台仅在「待拣货」和「待执行出库」状态下显示【取消】按钮**。

---

该表包含两个子表：

- `mes_wm_outsource_issue_line`（发料行）：在新增/编辑弹窗中维护，记录发料物料和数量。
- `mes_wm_outsource_issue_detail`（发料明细）：在拣货操作中维护，记录从哪个库位拣货。

<a id="article-019-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 外协发料] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/outsourceissue` 目录。

<a id="article-019-列表"></a>

##### 列表

支持按发料单编码、名称、供应商、发料日期等条件搜索。

![管理后台 - 外协发料列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%A4%96%E5%8D%8F%E6%94%B6%E5%8F%91%E6%96%99/%E5%A4%96%E5%8D%8F%E5%8F%91%E6%96%99%E5%88%97%E8%A1%A8.png)

<a id="article-019-新增"></a>

##### 新增

点击【新增】按钮，弹出外协发料新增表单。主要填写发料单编码（可自动生成）、发料单名称、供应商（必填）、生产工单（必填，需为外协类型）、发料日期。新建成功后弹窗自动切换为编辑模式，在表单下方展示发料行列表。

![管理后台 - 外协发料新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%A4%96%E5%8D%8F%E6%94%B6%E5%8F%91%E6%96%99/%E5%A4%96%E5%8D%8F%E5%8F%91%E6%96%99%E6%96%B0%E5%A2%9E.png)

<a id="article-019-修改"></a>

##### 修改

点击编码链接或【编辑】按钮（仅草稿状态可编辑），弹出外协发料修改表单。表单下方通过 `el-divider` 分隔展示**发料行**列表。

![管理后台 - 外协发料修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%A4%96%E5%8D%8F%E6%94%B6%E5%8F%91%E6%96%99/%E5%A4%96%E5%8D%8F%E5%8F%91%E6%96%99%E4%BF%AE%E6%94%B9.png)

★ **发料行**（编辑弹窗下方）：由 `mes_wm_outsource_issue_line` 表存储，记录发料物料和数量。由 MesWmOutsourceIssueLineController 提供接口。

mes_wm_outsource_issue_line 表结构

```sql
CREATE TABLE `mes_wm_outsource_issue_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `issue_id` bigint NOT NULL COMMENT '发料单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '发料数量',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 外协发料单行';
```

① `issue_id` 关联主表 `mes_wm_outsource_issue` 的 `id` 字段。

② `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识发料物料。`quantity` 为发料数量。

③ `material_stock_id` 关联 `mes_wm_material_stock`（选填）。`batch_id` 关联批次管理（选填）。

<a id="article-019-提交"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

<a id="article-019-拣货"></a>

##### 拣货

在「待拣货」状态下，点击【执行拣货】按钮，为每个发料行添加拣货明细。从现有库存中选择库存记录，指定仓库/库区/库位和拣货数量。支持从多个库位拣货。

![管理后台 - 外协发料拣货](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%A4%96%E5%8D%8F%E6%94%B6%E5%8F%91%E6%96%99/%E5%A4%96%E5%8D%8F%E5%8F%91%E6%96%99%E6%8B%A3%E8%B4%A7.png)

★ **拣货明细**（拣货弹窗中）：由 `mes_wm_outsource_issue_detail` 表存储，记录从哪个库位拣货。由 MesWmOutsourceIssueDetailController 提供接口。

mes_wm_outsource_issue_detail 表结构

```sql
CREATE TABLE `mes_wm_outsource_issue_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `line_id` bigint NOT NULL COMMENT '发料行ID',
  `issue_id` bigint NOT NULL COMMENT '发料单ID',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '拣货数量',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint DEFAULT NULL COMMENT '库区ID',
  `area_id` bigint DEFAULT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 外协发料明细';
```

① `line_id` 关联发料行 `mes_wm_outsource_issue_line` 的 `id` 字段。`issue_id` 关联主表（冗余字段，便于按发料单查询所有明细）。

② `material_stock_id` 关联 `mes_wm_material_stock` 表的 `id` 字段，标识从哪个库存记录中扣减库存。

③ `item_id` 从发料行继承。`quantity` 为拣货数量，所有明细的 `quantity` 之和必须等于发料行的 `quantity`。

④ `warehouse_id`、`location_id`、`area_id` 指定拣货来源的仓库/库区/库位。**数据库字段 `location_id`、`area_id` 允许 NULL，但业务拣货时由前端表单必填**。

<a id="article-019-执行领出"></a>

##### 执行领出

在「待执行出库」状态下，点击【执行领出】按钮。系统通过 MesWmOutsourceIssueServiceImpl 的 `finishOutsourceIssue` 方法，遍历所有拣货明细，批量创建 OUT 库存事务，扣减库存台账。

状态变为「已完成」。

<a id="article-019-取消"></a>

##### 取消

在列表页点击【取消】按钮，需二次确认。取消后不可恢复。**当前管理后台仅在「待拣货」和「待执行出库」状态下显示【取消】按钮**（后端接口层支持已完成和已取消以外的状态取消）。

<a id="article-019-_2-外协入库"></a>

### 2. 外协入库

外协入库，由 MesWmOutsourceReceiptController 提供接口。

<a id="article-019-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_outsource_receipt` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '入库单编码',
  `name` varchar(255) DEFAULT NULL COMMENT '入库单名称',

  `work_order_id` bigint DEFAULT NULL COMMENT '生产工单ID',
  `vendor_id` bigint DEFAULT NULL COMMENT '供应商ID',

  `receipt_date` datetime DEFAULT NULL COMMENT '入库日期',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 外协入库单';
```

① `vendor_id` 关联 `mes_md_vendor` 表的 `id` 字段，标识外协供应商，详见 [《【基础】客户管理、供应商管理》](10-MES%20%E6%89%8B%E5%86%8C.md#article-004)。

② `work_order_id` 关联 `mes_pro_work_order` 表的 `id` 字段，详见 [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)。创建时校验工单需为已确认（或更高）状态。**执行入库时，系统自动统计合格品数量并回写工单的已生产数量**（仅统计 `item_id` 等于工单目标产品 `mes_pro_work_order` 表的 `product_id` 的行，且排除不合格品）。

③ `status` 为入库单状态，枚举 MesWmOutsourceReceiptStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 1 | `CONFIRMED` | 待检验 | —（需前往待检任务处理） |
| 2 | `APPROVING` | 待上架 | 执行上架、取消 |
| 3 | `APPROVED` | 待执行入库 | 完成入库、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待检验(1) ──检验完成──→ 待上架(2) ──上架──→ 待执行入库(3) ──完成入库──→ 已完成(4)
                    │                                                                    │
                    └──不需检验─────────────→ 待上架(2)                                        └──取消──→ 已取消(5)
```

- **创建**（`createOutsourceReceipt`）：创建外协入库单，初始状态为草稿。
- **提交**（`submitOutsourceReceipt`）：校验入库行不能为空。根据行的 `qualityStatus` 决定状态：

  - 若任意行为「待检验」状态（需 IQC 检验），主表状态变为「待检验」；
  - 若无待检验行（不需检验），状态直接变为「待上架」。
- **上架**（`stockOutsourceReceipt`）：校验每行的上架明细数量之和不小于入库数量后，状态变为「待执行入库」。校验不通过时提示具体物料名。
- **完成入库**（`finishOutsourceReceipt`）：产生库存事务（IN 入库），增加库存台账。同时自动回写工单已生产数量。
- **取消**（`cancelOutsourceReceipt`）：后端允许已完成和已取消以外的状态取消。**当前管理后台仅在「待上架」和「待执行入库」状态下显示【取消】按钮**。

---

该表包含两个子表：

- `mes_wm_outsource_receipt_line`（入库行）：在新增/编辑弹窗中维护，记录入库物料、数量和质量状态。
- `mes_wm_outsource_receipt_detail`（入库明细）：在上架操作中维护，记录上架到哪个库位。

<a id="article-019-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 外协入库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/outsourcereceipt` 目录。

<a id="article-019-列表-2"></a>

##### 列表

支持按入库单编码、名称、外协工单号、供应商、状态、入库日期等条件搜索。

![管理后台 - 外协入库列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%A4%96%E5%8D%8F%E6%94%B6%E5%8F%91%E6%96%99/%E5%A4%96%E5%8D%8F%E5%85%A5%E5%BA%93%E5%88%97%E8%A1%A8.png)

<a id="article-019-新增-2"></a>

##### 新增

点击【新增】按钮，弹出外协入库新增表单。主要填写入库单编码（可自动生成）、入库单名称、供应商（必填）、生产工单（必填，需为外协类型）、入库日期（必填）。新建成功后弹窗自动切换为编辑模式，在表单下方展示入库行列表。

![管理后台 - 外协入库新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%A4%96%E5%8D%8F%E6%94%B6%E5%8F%91%E6%96%99/%E5%A4%96%E5%8D%8F%E5%85%A5%E5%BA%93%E6%96%B0%E5%A2%9E.png)

<a id="article-019-修改-2"></a>

##### 修改

点击编码链接或【编辑】按钮（仅草稿状态可编辑），弹出外协入库修改表单。表单下方通过 `el-divider` 分隔展示**入库行**列表。

![管理后台 - 外协入库修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%A4%96%E5%8D%8F%E6%94%B6%E5%8F%91%E6%96%99/%E5%A4%96%E5%8D%8F%E5%85%A5%E5%BA%93%E4%BF%AE%E6%94%B9.png)

★ **入库行**（编辑弹窗下方）：由 `mes_wm_outsource_receipt_line` 表存储，记录入库物料、数量和 IQC 检验信息。由 MesWmOutsourceReceiptLineController 提供接口。

mes_wm_outsource_receipt_line 表结构

```sql
CREATE TABLE `mes_wm_outsource_receipt_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `receipt_id` bigint NOT NULL COMMENT '入库单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(14,2) DEFAULT NULL COMMENT '入库数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',
  `production_date` datetime DEFAULT NULL COMMENT '生产日期',
  `expire_date` datetime DEFAULT NULL COMMENT '有效期',
  `lot_number` varchar(128) DEFAULT NULL COMMENT '批号',

  `iqc_check_flag` bit(1) DEFAULT b'0' COMMENT '是否需要来料检验',
  `iqc_id` bigint DEFAULT NULL COMMENT '来料检验单ID',
  `quality_status` tinyint DEFAULT NULL COMMENT '质量状态',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 外协入库单行';
```

① `receipt_id` 关联主表 `mes_wm_outsource_receipt` 的 `id` 字段。

② `item_id` 为入库物料，`quantity` 为入库数量。

③ `batch_id`、`batch_code` 关联批次管理。`production_date`、`expire_date`、`lot_number` 为批次相关日期和批号信息。

④ `iqc_check_flag` 标识该行是否需要来料检验（IQC），**新增时由用户填写**。`quality_status` 为质量状态，枚举 MesWmQualityStatusEnum（0=待检验，1=合格，2=不合格）。提交入库单时，系统根据行的 `qualityStatus` 决定状态：

- 若任意行为「待检验」状态，主表状态变为「待检验」；
- 若无待检验行，主表状态直接变为「待上架」。

⑤ `iqc_id` 关联 `mes_qc_iqc` 表的 `id` 字段，标识关联的来料检验单。**在 IQC 完成后由系统通过回调自动回写**（`updateOutsourceReceiptWhenIqcFinish`）。IQC 回调时会按合格/不合格数量拆行——合格品更新原行，不合格品新增一行。

<a id="article-019-提交-2"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

<a id="article-019-检验-iqc"></a>

##### 检验（IQC）

提交后若存在待检验行，主表进入「待检验」状态。**当前外协入库单据页没有独立的【执行检验】按钮**，用户需前往 **[质量管理 → 待检任务]** 创建 IQC 来料检验单进行检验操作。IQC 完成后系统通过 `updateOutsourceReceiptWhenIqcFinish` 回调自动回写行的 `iqc_id` 和质量状态，并按合格/不合格数量拆行。

**当前实现为任一行 IQC 完成后即将主表状态推进为「待上架」**（不等待所有需检行全部完成，与到货通知的聚合门槛不同）。详见 [《【质量】来料检验 IQC》](10-MES%20%E6%89%8B%E5%86%8C.md#article-025)。

<a id="article-019-上架"></a>

##### 上架

在「待上架」状态下，点击【执行上架】按钮，为每个入库行添加上架明细，指定仓库/库区/库位和上架数量。

![管理后台 - 外协入库上架](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%A4%96%E5%8D%8F%E6%94%B6%E5%8F%91%E6%96%99/%E5%A4%96%E5%8D%8F%E5%85%A5%E5%BA%93%E4%B8%8A%E6%9E%B6.png)

★ **上架明细**（上架弹窗中）：由 `mes_wm_outsource_receipt_detail` 表存储，记录上架到哪个库位。由 MesWmOutsourceReceiptDetailController 提供接口。

mes_wm_outsource_receipt_detail 表结构

```sql
CREATE TABLE `mes_wm_outsource_receipt_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `line_id` bigint NOT NULL COMMENT '入库行ID',
  `receipt_id` bigint NOT NULL COMMENT '入库单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(14,2) DEFAULT NULL COMMENT '上架数量',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',

  `warehouse_id` bigint DEFAULT NULL COMMENT '仓库ID',
  `location_id` bigint DEFAULT NULL COMMENT '库区ID',
  `area_id` bigint DEFAULT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 外协入库明细';
```

① `line_id` 关联入库行 `mes_wm_outsource_receipt_line` 的 `id` 字段。`receipt_id` 关联主表（冗余字段，便于按入库单查询所有明细）。

② `item_id`、`quantity` 信息从入库行继承。所有明细的 `quantity` 之和必须不小于入库行的 `quantity`。

③ `batch_id` 从入库行继承。

④ `warehouse_id`、`location_id`、`area_id` 指定上架到实际仓库的具体位置。

<a id="article-019-完成入库"></a>

##### 完成入库

在「待执行入库」状态下，点击【完成入库】按钮。系统通过 MesWmOutsourceReceiptServiceImpl 的 `finishOutsourceReceipt` 方法：

![管理后台 - 外协入库完成入库](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%A4%96%E5%8D%8F%E6%94%B6%E5%8F%91%E6%96%99/%E5%A4%96%E5%8D%8F%E5%85%A5%E5%BA%93%E5%AE%8C%E6%88%90%E5%85%A5%E5%BA%93.png)

1. 遍历所有上架明细，批量创建 IN 库存事务，增加库存台账
2. 自动统计合格品数量并回写工单已生产数量（仅统计目标产品的合格行）

状态变为「已完成」。

<a id="article-019-取消-2"></a>

##### 取消

在列表页点击【取消】按钮，需二次确认。取消后不可恢复。**当前管理后台仅在「待上架」和「待执行入库」状态下显示【取消】按钮**（后端接口层支持已完成和已取消以外的状态取消）。

<a id="article-019-_3-外协物料流转总览"></a>

### 3. 外协物料流转总览

端到端业务流程

```text
外协发料：仓库 ──OUT──→ 发往供应商加工
                                │
                        （供应商加工完成）
                                │
外协入库：供应商成品 ──提交──→ 待检验 ──IQC──→ 待上架 ──上架──→ 待执行入库 ──完成入库──→ 仓库入库
                         │                                              │
                         └──不需 IQC──→ 待上架                              └──→ 回写工单已生产数量
```

- **外协发料**将原材料从仓库出库发到外协供应商，通过 OUT 库存事务扣减库存。
- **外协入库**将供应商加工完成的成品入库到仓库，通过 IN 库存事务增加库存。
- **IQC 来料检验**是可选环节，由入库行的 `iqc_check_flag` 控制。IQC 完成后按合格/不合格拆行。
- **工单回写**：外协入库完成时，自动统计合格品数量并回写到工单的已生产数量（`produced_quantity`），用于工单完工进度追踪。

[上一篇：【仓库】发货通知、销售出库、销售退货](#article-018) · [下一篇：【仓库】其他入库、其他出库](#article-020) · [返回目录](#目录)

---

<a id="article-020"></a>

## 20. 【仓库】其他入库、其他出库

原文：[【仓库】其他入库、其他出库](https://cloud.iocoder.cn/mes/wm/misc/)

其他出入库模块，由 `my-music-module-mes` 后端模块的 `wm.miscissue`、`wm.miscreceipt` 包实现，用于处理不属于常规采购、生产、销售、外协链路的**杂项出入库场景**（如库存调整、报废出库、样品入库等）。

本文涉及两个子模块：

- **其他出库**：将仓库物料以非常规原因出库（如库存调整、报废出库）。出库行通过选择库存物资自动关联库位。
- **其他入库**：将物料以非常规原因入库到仓库。入库行中直接指定入库库位。

本文涉及表如下图所示：

![其他出入库模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%85%B6%E4%BB%96%E5%87%BA%E5%85%A5%E5%BA%93/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-020-_1-其他出库"></a>

### 1. 其他出库

其他出库，由 MesWmMiscIssueController 提供接口。

<a id="article-020-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_misc_issue` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '出库单编码',
  `name` varchar(255) DEFAULT NULL COMMENT '出库单名称',
  `type` tinyint DEFAULT NULL COMMENT '出库类型',

  `source_doc_id` bigint DEFAULT NULL COMMENT '来源单据ID',
  `source_doc_code` varchar(64) DEFAULT NULL COMMENT '来源单据编号',
  `source_doc_type` varchar(64) DEFAULT NULL COMMENT '来源单据类型',

  `issue_date` datetime DEFAULT NULL COMMENT '出库日期',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 其他出库单';
```

① `type` 为出库类型，枚举 MesWmMiscIssueTypeEnum（1=库存调整，2=报废出库）。

② `source_doc_id`、`source_doc_code`、`source_doc_type` 为来源单据信息（选填），用于追溯该出库单的业务来源。

③ `status` 为出库单状态，枚举 MesWmMiscIssueStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 3 | `APPROVED` | 待执行出库 | 执行出库、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待执行出库(3) ──执行出库──→ 已完成(4)
                                              │
                                              └──取消──→ 已取消(5)
```

- **创建**（`createMiscIssue`）：创建其他出库单，初始状态为草稿。
- **提交**（`submitMiscIssue`）：校验出库行不能为空，状态变为「待执行出库」。
- **执行出库**（`finishMiscIssue`）：产生库存事务（OUT 出库），扣减库存台账（`mes_wm_material_stock`）。
- **取消**（`cancelMiscIssue`）：已完成和已取消状态不允许取消，其他状态均可取消。

与常规出库的区别

其他出库的流程**没有拣货环节**。出库行通过选择「库存物资」（`WmMaterialStockSelect`），系统自动回填物料、批次号、仓库/库区/库位，并限制出库数量不超过当前库存量。提交后即可执行出库。适用于库存调整、报废等简单出库场景。

---

该表包含两个子表：

- `mes_wm_misc_issue_line`（出库行）：在新增/编辑弹窗中维护，记录出库物料、数量和出库库位。
- `mes_wm_misc_issue_detail`（出库明细）：由系统在创建/更新出库行时自动生成，无独立 UI。

<a id="article-020-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 其他出库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/miscissue` 目录。

<a id="article-020-列表"></a>

##### 列表

支持按出库单编码、名称、业务类型、来源单据类型、来源单据编号、出库日期、状态等条件搜索。

![管理后台 - 其他出库列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%85%B6%E4%BB%96%E5%87%BA%E5%85%A5%E5%BA%93/%E5%85%B6%E4%BB%96%E5%87%BA%E5%BA%93%E5%88%97%E8%A1%A8.png)

<a id="article-020-新增"></a>

##### 新增

点击【新增】按钮，弹出其他出库新增表单。主要填写出库单编码（可自动生成）、出库单名称、出库类型、来源单据信息（选填）、出库日期。新建成功后弹窗自动切换为编辑模式，在表单下方展示出库行列表。

![管理后台 - 其他出库新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%85%B6%E4%BB%96%E5%87%BA%E5%85%A5%E5%BA%93/%E5%85%B6%E4%BB%96%E5%87%BA%E5%BA%93%E6%96%B0%E5%A2%9E.png)

<a id="article-020-修改"></a>

##### 修改

点击编码链接或【编辑】按钮（仅草稿状态可编辑），弹出其他出库修改表单。表单下方通过 `el-divider` 分隔展示**出库行**列表。

![管理后台 - 其他出库修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%85%B6%E4%BB%96%E5%87%BA%E5%85%A5%E5%BA%93/%E5%85%B6%E4%BB%96%E5%87%BA%E5%BA%93%E4%BF%AE%E6%94%B9.png)

★ **出库行**（编辑弹窗下方）：由 `mes_wm_misc_issue_line` 表存储，记录出库物料、数量和出库库位。由 MesWmMiscIssueLineController 提供接口。

mes_wm_misc_issue_line 表结构

```sql
CREATE TABLE `mes_wm_misc_issue_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `issue_id` bigint NOT NULL COMMENT '出库单ID',
  `source_doc_line_id` bigint DEFAULT NULL COMMENT '来源单据行ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(14,2) NOT NULL COMMENT '出库数量',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint NOT NULL COMMENT '库区ID',
  `area_id` bigint NOT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 其他出库单行';
```

① `issue_id` 关联主表 `mes_wm_misc_issue` 的 `id` 字段。`source_doc_line_id` 关联来源单据行（选填）。

② `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识出库物料。`quantity` 为出库数量。

③ `material_stock_id` 关联 `mes_wm_material_stock`。前端通过 `WmMaterialStockSelect` 选择库存物资后，系统自动回填 `item_id`、`batch_code`、`warehouse_id`、`location_id`、`area_id`，并限制 `quantity` 不超过当前库存量。

④ `warehouse_id`、`location_id`、`area_id` 指定出库的仓库/库区/库位。**由选择库存物资时自动回填**（前端置灰不可手动修改），无需单独的拣货明细。

<a id="article-020-提交"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

<a id="article-020-执行出库"></a>

##### 执行出库

在「待执行出库」状态下，点击【执行出库】按钮。系统通过 MesWmMiscIssueServiceImpl 的 `finishMiscIssue` 方法，遍历所有出库行，批量创建 OUT 库存事务（含 `batchId`/`batchCode`），扣减库存台账。

状态变为「已完成」。

<a id="article-020-取消"></a>

##### 取消

在列表页点击【取消】按钮（已完成和已取消状态不允许取消，其他状态均可取消），需二次确认。取消后不可恢复。

<a id="article-020-_2-其他入库"></a>

### 2. 其他入库

其他入库，由 MesWmMiscReceiptController 提供接口。

<a id="article-020-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_misc_receipt` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '入库单编码',
  `name` varchar(255) DEFAULT NULL COMMENT '入库单名称',
  `type` tinyint DEFAULT NULL COMMENT '入库类型',

  `source_doc_id` bigint DEFAULT NULL COMMENT '来源单据ID',
  `source_doc_code` varchar(64) DEFAULT NULL COMMENT '来源单据编号',
  `source_doc_type` varchar(64) DEFAULT NULL COMMENT '来源单据类型',

  `receipt_date` datetime DEFAULT NULL COMMENT '入库日期',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 其他入库单';
```

① `type` 为入库类型（选填），对应字典 `mes_wm_misc_receipt_type`，用于分类标识入库原因（如样品入库、库存调增等）。具体取值由系统字典配置决定。

② `source_doc_id`、`source_doc_code`、`source_doc_type` 为来源单据信息（选填），用于追溯该入库单的业务来源。

③ `status` 为入库单状态，枚举 MesWmMiscReceiptStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 3 | `APPROVED` | 待执行入库 | 执行入库、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 待执行入库(3) ──执行入库──→ 已完成(4)
                                              │
                                              └──取消──→ 已取消(5)
```

- **创建**（`createMiscReceipt`）：创建其他入库单，初始状态为草稿。
- **提交**（`submitMiscReceipt`）：校验入库行不能为空，状态变为「待执行入库」。
- **执行入库**（`finishMiscReceipt`）：产生库存事务（IN 入库），增加库存台账（`mes_wm_material_stock`）。
- **取消**（`cancelMiscReceipt`）：已完成和已取消状态不允许取消，其他状态均可取消。

与常规入库的区别

其他入库的流程**没有上架环节**。入库行中直接指定仓库/库区/库位，提交审批后即可执行入库。适用于样品入库、库存调增等简单入库场景。

---

该表包含两个子表：

- `mes_wm_misc_receipt_line`（入库行）：在新增/编辑弹窗中维护，记录入库物料、数量和入库库位。
- `mes_wm_misc_receipt_detail`（入库明细）：由系统在创建/更新入库行时自动生成，无独立 UI。

<a id="article-020-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 其他入库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/miscreceipt` 目录。

<a id="article-020-列表-2"></a>

##### 列表

支持按入库单编码、名称、杂项类型、来源单据类型、来源单据编号等条件搜索。

![管理后台 - 其他入库列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%85%B6%E4%BB%96%E5%87%BA%E5%85%A5%E5%BA%93/%E5%85%B6%E4%BB%96%E5%85%A5%E5%BA%93%E5%88%97%E8%A1%A8.png)

<a id="article-020-新增-2"></a>

##### 新增

点击【新增】按钮，弹出其他入库新增表单。主要填写入库单编码（可自动生成）、入库单名称、入库类型、来源单据信息（选填）、入库日期。新建成功后弹窗自动切换为编辑模式，在表单下方展示入库行列表。

![管理后台 - 其他入库新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%85%B6%E4%BB%96%E5%87%BA%E5%85%A5%E5%BA%93/%E5%85%B6%E4%BB%96%E5%85%A5%E5%BA%93%E6%96%B0%E5%A2%9E.png)

<a id="article-020-修改-2"></a>

##### 修改

点击编码链接或【编辑】按钮（仅草稿状态可编辑），弹出其他入库修改表单。表单下方通过 `el-divider` 分隔展示**入库行**列表。

![管理后台 - 其他入库修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%85%B6%E4%BB%96%E5%87%BA%E5%85%A5%E5%BA%93/%E5%85%B6%E4%BB%96%E5%85%A5%E5%BA%93%E4%BF%AE%E6%94%B9.png)

★ **入库行**（编辑弹窗下方）：由 `mes_wm_misc_receipt_line` 表存储，记录入库物料、数量和入库库位。由 MesWmMiscReceiptLineController 提供接口。

mes_wm_misc_receipt_line 表结构

```sql
CREATE TABLE `mes_wm_misc_receipt_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `receipt_id` bigint NOT NULL COMMENT '入库单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(14,2) NOT NULL COMMENT '入库数量',

  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint NOT NULL COMMENT '库区ID',
  `area_id` bigint NOT NULL COMMENT '库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 其他入库单行';
```

① `receipt_id` 关联主表 `mes_wm_misc_receipt` 的 `id` 字段。

② `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识入库物料。`quantity` 为入库数量。

③ `batch_code` 为批次号（选填）。前端可手动输入，由用户自行指定。

④ `warehouse_id`、`location_id`、`area_id` 指定入库的仓库/库区/库位。前端支持手动逐级选择（仓库→库区→库位），无需单独的上架明细。

<a id="article-020-提交-2"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

<a id="article-020-执行入库"></a>

##### 执行入库

在「待执行入库」状态下，点击【执行入库】按钮。系统通过 MesWmMiscReceiptServiceImpl 的 `finishMiscReceipt` 方法，遍历所有入库行，批量创建 IN 库存事务，增加库存台账。

当前限制

当前 `finishMiscReceipt` 在构建库存事务请求时，**未将入库行的 `batchCode` 传递给事务服务**，导致生成的 `mes_wm_transaction` 记录丢失批次维度。对于启用批次管理的物料（`batch_flag = true`），入库事务会因缺少批次号而校验失败。待后端补齐批次传递后，此限制将解除。

状态变为「已完成」。

<a id="article-020-取消-2"></a>

##### 取消

在列表页点击【取消】按钮（已完成和已取消状态不允许取消，其他状态均可取消），需二次确认。取消后不可恢复。

<a id="article-020-_3-其他出入库对比"></a>

### 3. 其他出入库对比

与常规出入库的差异

| 差异点 | 常规出入库（采购/生产/销售/外协） | 其他出入库 |
| --- | --- | --- |
| **拣货/上架** | 有独立的拣货或上架环节（行+明细双层结构） | **无**，出库侧选库存物资自动带出库位，入库侧行表直接指定库位 |
| **状态节点** | 4~6 个状态（含检验、拣货、上架等） | 3 个核心状态（草稿→待执行入/出库→已完成） |
| **质检** | 可关联 IQC/OQC/RQC 检验 | 无质检环节 |
| **业务关联** | 关联工单、客户、供应商等 | 仅可选关联来源单据 |
| **适用场景** | 标准业务流程 | 库存调整、报废、样品、赠品等杂项场景 |

[上一篇：【仓库】外协发料、外协入库](#article-019) · [下一篇：【仓库】调拨单、装箱管理](#article-021) · [返回目录](#目录)

---

<a id="article-021"></a>

## 21. 【仓库】调拨单、装箱管理

原文：[【仓库】调拨单、装箱管理](https://cloud.iocoder.cn/mes/wm/transfer/)

调拨与装箱模块，由 `my-music-module-mes` 后端模块的 `wm.transfer`、`wm.packages` 包实现。

本文涉及两个子模块：

- **调拨单**：在仓库/库位之间转移物料，支持内部调拨和外部配送。行表记录来源库位，明细表记录目标库位，执行时产生 MOVE_OUT + MOVE_IN 成对库存事务。
- **装箱管理**：将成品或物料装入箱子，支持多级嵌套（子箱→父箱）。通常用于销售发货前的包装环节。

本文涉及表如下图所示：

![调拨与装箱模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E8%B0%83%E6%8B%A8%E8%A3%85%E7%AE%B1/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-021-_1-调拨单"></a>

### 1. 调拨单

调拨单，由 MesWmTransferController 提供接口。

<a id="article-021-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_transfer` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '调拨单编码',
  `name` varchar(255) DEFAULT NULL COMMENT '调拨单名称',
  `type` tinyint DEFAULT NULL COMMENT '调拨类型',

  `delivery_flag` bit(1) DEFAULT NULL COMMENT '是否需要配送',
  `recipient_name` varchar(64) DEFAULT NULL COMMENT '收货人',
  `recipient_telephone` varchar(30) DEFAULT NULL COMMENT '收货人电话',
  `destination_address` varchar(255) DEFAULT NULL COMMENT '收货地址',
  `carrier` varchar(100) DEFAULT NULL COMMENT '承运商',
  `shipping_number` varchar(100) DEFAULT NULL COMMENT '运单号',
  `confirm_flag` bit(1) DEFAULT NULL COMMENT '是否已确认收货',

  `transfer_date` datetime DEFAULT NULL COMMENT '调拨日期',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 调拨单';
```

① `type` 为调拨类型，枚举 MesWmTransferTypeEnum（1=内部调拨，2=外部调拨）。

② `delivery_flag` 标识是否需要配送（外部调拨场景）。当启用配送时，提交后进入「待确认」状态（等待收货方确认收货），收货确认后才能继续上架。

`recipient_name`、`recipient_telephone`、`destination_address`、`carrier`、`shipping_number` 为配送相关的物流信息。`confirm_flag` 标识是否已确认收货，**提交时由系统初始化为 `false`，确认收货操作时由系统更新为 `true`**。

③ `status` 为调拨单状态，枚举 MesWmTransferStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 1 | `UNCONFIRMED` | 待确认 | 确认收货、取消 |
| 2 | `APPROVING` | 待上架 | 执行上架、取消 |
| 3 | `APPROVED` | 待执行 | 执行转移、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
                      ┌─── 需配送 ───→ 待确认(1) ──确认收货──┐
创建 ──→ 草稿(0) ──提交──┤                                  ├──→ 待上架(2) ──上架──→ 待执行(3) ──执行转移──→ 已完成(4)
                      └─── 不需配送 ──────────────────────┘                                        │
                                                                                                └──取消──→ 已取消(5)
```

- **创建**（`createTransfer`）：创建调拨单，初始状态为草稿。
- **提交**（`submitTransfer`）：校验调拨行不能为空。根据 `deliveryFlag` 决定后续状态：

  - 若启用配送（`deliveryFlag=true`），状态变为「待确认」，同时**冻结来源库存**（调用 `updateMaterialStockFrozen` 防止物料被其他单据消耗）；
  - 若不需配送，状态直接变为「待上架」。
- **确认收货**（`confirmTransfer`）：仅「待确认」状态可操作，标记 `confirmFlag=true`，状态变为「待上架」。
- **上架**（`stockTransfer`）：校验每行的上架明细数量之和等于行调拨数量后，状态变为「待执行」。
- **执行转移**（`finishTransfer`）：遍历所有明细，每条明细产生一对库存事务：MOVE_OUT（从源库位扣减）+ MOVE_IN（向目标库位增加）。配送模式下同时**解除来源库存冻结**。
- **取消**（`cancelTransfer`）：已完成和已取消状态不允许取消。配送模式下取消时同时**解除来源库存冻结**。

---

该表包含两个子表：

- `mes_wm_transfer_line`（调拨行）：在新增/编辑弹窗中维护，记录调拨物料、数量和**来源库位**。
- `mes_wm_transfer_detail`（调拨明细）：在上架操作中维护，记录调拨物料的**目标库位**。

<a id="article-021-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 调拨单] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/transfer` 目录。

<a id="article-021-列表"></a>

##### 列表

支持按调拨单编码、名称、调拨类型、状态等条件搜索。

![管理后台 - 调拨单列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E8%B0%83%E6%8B%A8%E8%A3%85%E7%AE%B1/%E8%B0%83%E6%8B%A8%E5%8D%95%E5%88%97%E8%A1%A8.png)

<a id="article-021-新增"></a>

##### 新增

点击【新增】按钮，弹出调拨单新增表单。主要填写调拨单编码（可自动生成）、调拨单名称、调拨类型、是否需要配送（启用后展示物流信息字段）、调拨日期。新建成功后弹窗自动切换为编辑模式，在表单下方展示调拨行列表。

![管理后台 - 调拨单新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E8%B0%83%E6%8B%A8%E8%A3%85%E7%AE%B1/%E8%B0%83%E6%8B%A8%E5%8D%95%E6%96%B0%E5%A2%9E.png)

<a id="article-021-修改"></a>

##### 修改

点击编码链接进入详情，点击【编辑】按钮进入修改（仅草稿状态显示编辑按钮）。表单下方通过 `el-divider` 分隔展示**调拨行**列表。

![管理后台 - 调拨单修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E8%B0%83%E6%8B%A8%E8%A3%85%E7%AE%B1/%E8%B0%83%E6%8B%A8%E5%8D%95%E4%BF%AE%E6%94%B9.png)

★ **调拨行**（编辑弹窗下方）：由 `mes_wm_transfer_line` 表存储，记录调拨物料、数量和来源库位。由 MesWmTransferLineController 提供接口。

mes_wm_transfer_line 表结构

```sql
CREATE TABLE `mes_wm_transfer_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `transfer_id` bigint NOT NULL COMMENT '调拨单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(14,2) NOT NULL COMMENT '调拨数量',

  `material_stock_id` bigint NOT NULL COMMENT '库存记录ID',
  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',

  `from_warehouse_id` bigint NOT NULL COMMENT '来源仓库ID',
  `from_location_id` bigint NOT NULL COMMENT '来源库区ID',
  `from_area_id` bigint NOT NULL COMMENT '来源库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 调拨单行';
```

① `transfer_id` 关联主表 `mes_wm_transfer` 的 `id` 字段。

② `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识调拨物料。`quantity` 为调拨数量。

③ `material_stock_id` 在当前实现中为必填，用户需先选择库存台账，系统再回填物料、批次及来源仓库/库区/库位；`batch_id` 可随所选库存带出，为空则表示该库存无批次。

④ `from_warehouse_id`、`from_location_id`、`from_area_id` 指定调出的**来源**仓库/库区/库位。

<a id="article-021-提交"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。系统会先检查表单是否有修改（脏检查），有修改则先保存再提交。**提交后主表不可再修改**。

启用配送模式时，提交同时**冻结来源库存**（将 `mes_wm_material_stock` 的 `frozen` 标记为 `true`），防止调拨期间物料被其他单据消耗。

<a id="article-021-确认收货"></a>

##### 确认收货

在「待确认」状态下（仅配送模式），点击【确认收货】按钮。确认后 `confirmFlag` 更新为 `true`，状态变为「待上架」。

<a id="article-021-上架"></a>

##### 上架

在「待上架」状态下，点击【执行上架】按钮，为每个调拨行添加上架明细，指定**目标**仓库/库区/库位和上架数量。

![管理后台 - 调拨单上架](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E8%B0%83%E6%8B%A8%E8%A3%85%E7%AE%B1/%E8%B0%83%E6%8B%A8%E5%8D%95%E4%B8%8A%E6%9E%B6.png)

★ **调拨明细**（上架弹窗中）：由 `mes_wm_transfer_detail` 表存储，记录物料调往哪个目标库位。由 MesWmTransferDetailController 提供接口。

mes_wm_transfer_detail 表结构

```sql
CREATE TABLE `mes_wm_transfer_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `line_id` bigint NOT NULL COMMENT '调拨行ID',
  `transfer_id` bigint NOT NULL COMMENT '调拨单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(14,2) NOT NULL COMMENT '上架数量',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',

  `to_warehouse_id` bigint NOT NULL COMMENT '目标仓库ID',
  `to_location_id` bigint NOT NULL COMMENT '目标库区ID',
  `to_area_id` bigint NOT NULL COMMENT '目标库位ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 调拨单明细';
```

① `line_id` 关联调拨行 `mes_wm_transfer_line` 的 `id` 字段。`transfer_id` 关联主表（冗余字段，便于按调拨单查询所有明细）。

② `item_id`、`quantity` 从调拨行继承。所有明细的 `quantity` 之和必须等于调拨行的 `quantity`。

③ `batch_id` 从调拨行继承。

④ `to_warehouse_id`、`to_location_id`、`to_area_id` 指定调入的**目标**仓库/库区/库位。

<a id="article-021-执行转移"></a>

##### 执行转移

![管理后台 - 调拨单执行转移](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E8%B0%83%E6%8B%A8%E8%A3%85%E7%AE%B1/%E8%B0%83%E6%8B%A8%E5%8D%95%E6%89%A7%E8%A1%8C%E8%BD%AC%E7%A7%BB.png)

在「待执行」状态下，点击【执行转移】按钮。系统通过 MesWmTransferServiceImpl 的 `finishTransfer` 方法：

1. 遍历所有调拨明细，每条明细产生一对库存事务：

   - **MOVE_OUT**：从来源库位扣减库存（数量为负）
   - **MOVE_IN**：向目标库位增加库存（数量为正），并关联对应的 MOVE_OUT 事务（`relatedTransactionId`）
2. 配送模式下解除来源库存冻结

状态变为「已完成」。

<a id="article-021-取消"></a>

##### 取消

在列表页点击【取消】按钮（已完成和已取消状态不允许取消，其他状态均可取消），需二次确认。配送模式下取消同时**解除来源库存冻结**。取消后不可恢复。

<a id="article-021-_2-装箱管理"></a>

### 2. 装箱管理

装箱管理，由 MesWmPackageController 提供接口。用于将成品或物料装入箱子，通常在销售发货前进行包装。

<a id="article-021-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_package` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '装箱单编码',
  `parent_id` bigint NOT NULL DEFAULT '0' COMMENT '父箱ID',
  `package_date` datetime NOT NULL COMMENT '装箱日期',

  `sales_order_code` varchar(64) DEFAULT NULL COMMENT '销售订单编码',
  `invoice_code` varchar(64) DEFAULT NULL COMMENT '发票编码',
  `client_id` bigint DEFAULT NULL COMMENT '客户ID',

  `length` decimal(12,2) DEFAULT NULL COMMENT '长',
  `width` decimal(12,2) DEFAULT NULL COMMENT '宽',
  `height` decimal(12,2) DEFAULT NULL COMMENT '高',
  `size_unit_id` bigint DEFAULT NULL COMMENT '尺寸单位ID',
  `net_weight` decimal(12,2) DEFAULT NULL COMMENT '净重',
  `gross_weight` decimal(12,2) DEFAULT NULL COMMENT '毛重',
  `weight_unit_id` bigint DEFAULT NULL COMMENT '重量单位ID',

  `inspector_user_id` bigint DEFAULT NULL COMMENT '检验员',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 装箱单';
```

① `parent_id` 用于多级嵌套，默认值 `0` 表示顶级箱。子箱通过 `addChildPackage` 方法添加到父箱。添加时校验：子箱必须为「已完成」状态、不能重复挂载、不能形成环路。

② `sales_order_code`、`invoice_code`、`client_id` 为销售关联信息（选填），标识该装箱单关联的销售订单、发票和客户。

③ `length`、`width`、`height`、`size_unit_id`、`net_weight`、`gross_weight`、`weight_unit_id` 为箱体的尺寸和重量信息。

④ `status` 为装箱单状态，枚举 MesWmPackageStatusEnum（0=草稿，4=已完成）。草稿状态下可编辑、添加装箱行和子箱；完成后不可修改，可作为子箱被添加到父箱中。

---

该表包含一个子表：

- `mes_wm_package_line`（装箱行）：在编辑弹窗中维护，记录装入箱子的物料和数量。

<a id="article-021-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 装箱管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/packages` 目录。

<a id="article-021-列表-2"></a>

##### 列表

支持按装箱单编码、销售订单编号、客户、检查员等条件搜索。

![管理后台 - 装箱管理列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E8%B0%83%E6%8B%A8%E8%A3%85%E7%AE%B1/%E8%A3%85%E7%AE%B1%E7%AE%A1%E7%90%86%E5%88%97%E8%A1%A8.png)

<a id="article-021-新增-2"></a>

##### 新增

点击【新增】按钮，弹出装箱单新增表单。主要填写装箱单编码（可自动生成）、装箱日期、销售订单编码、客户、尺寸重量信息等。保存时系统自动生成对应的条形码/二维码。**新增首次保存前不显示子表区域**，保存成功后弹窗自动切换为编辑模式，底部出现 `el-tabs` 展示**子箱**和**装箱清单**两个 Tab 页。

![管理后台 - 装箱管理编辑](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E8%B0%83%E6%8B%A8%E8%A3%85%E7%AE%B1/%E8%A3%85%E7%AE%B1%E7%AE%A1%E7%90%86%E7%BC%96%E8%BE%91.png)

<a id="article-021-修改-2"></a>

##### 修改

点击编码链接进入详情，点击【编辑】按钮进入修改（仅草稿状态显示编辑按钮）。表单下方通过 `el-tabs` 展示两个 Tab 页（子箱 + 装箱清单）：

![管理后台 - 装箱管理修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E8%B0%83%E6%8B%A8%E8%A3%85%E7%AE%B1/%E8%A3%85%E7%AE%B1%E7%AE%A1%E7%90%86%E4%BF%AE%E6%94%B9.png)

★ **装箱行**（编辑弹窗下方）：由 `mes_wm_package_line` 表存储，记录装入箱子的物料和数量。由 MesWmPackageLineController 提供接口。

mes_wm_package_line 表结构

```sql
CREATE TABLE `mes_wm_package_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `package_id` bigint NOT NULL COMMENT '装箱单ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity` decimal(12,2) NOT NULL COMMENT '装箱数量',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',
  `work_order_id` bigint NOT NULL COMMENT '工单ID',
  `expire_date` date DEFAULT NULL COMMENT '有效期',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 装箱单行';
```

① `package_id` 关联主表 `mes_wm_package` 的 `id` 字段。

② `item_id` 关联 `mes_md_item` 表的 `id` 字段，标识装入箱子的物料。`quantity` 为装箱数量。

③ `work_order_id` 为必填，且只能选择已确认的生产工单，用于追溯该物料来源；`material_stock_id` 为选填；`expire_date` 为有效期信息。

<a id="article-021-完成"></a>

##### 完成

在编辑弹窗中点击【完成】按钮（仅草稿状态）。完成后装箱单不可修改，**可作为子箱被添加到其他父箱中**。

<a id="article-021-子箱管理"></a>

##### 子箱管理

在草稿状态的装箱单中，可通过【添加子箱】将其他**已完成**的装箱单作为子箱嵌套进来（支持无限层级），通过【移除子箱】取消关联。添加子箱后，装箱清单中会自动列出当前箱子所包含的所有产品。系统校验不允许自引用和环路。

<a id="article-021-_3-调拨与出入库的区别"></a>

### 3. 调拨与出入库的区别

核心区别

| 维度 | 调拨 | 出库/入库 |
| --- | --- | --- |
| **库存事务** | 一对 MOVE_OUT + MOVE_IN（库存转移） | 单笔 OUT 或 IN（库存增减） |
| **库位信息** | 行表记录来源库位，明细记录目标库位 | 行表或明细只记录一个方向的库位 |
| **库存总量** | 不变（从 A 移到 B） | 变化（增加或减少） |
| **配送模式** | 支持（含库存冻结、确认收货环节） | 不支持 |
| **适用场景** | 仓库间移货、跨厂区配送 | 采购/生产/销售/外协等业务出入库 |

[上一篇：【仓库】其他入库、其他出库](#article-020) · [下一篇：【仓库】库存盘点](#article-022) · [返回目录](#目录)

---

<a id="article-022"></a>

## 22. 【仓库】库存盘点

原文：[【仓库】库存盘点](https://cloud.iocoder.cn/mes/wm/stocktaking/)

库存盘点模块，由 `my-music-module-mes` 后端模块的 `wm.stocktaking` 包实现，覆盖仓库物料的**实物盘点**场景——通过创建盘点方案和盘点任务，将系统账面库存与实际库存进行核对，识别盘盈/盘亏差异。

本文涉及两个子模块：

- **盘点方案**：定义盘点范围（按仓库/库区/库位/物料/批次/质量状态维度筛选），作为盘点任务的模板。
- **盘点任务**：基于盘点方案（必选）生成实际盘点清单；提交后进入「审批中」状态，实盘数量通过**盘点结果接口**录入，系统在写入结果时同步回写盘点行的 `taking_quantity` 和盈亏状态。

本文涉及表如下图所示：

![库存盘点模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-022-_1-盘点方案"></a>

### 1. 盘点方案

盘点方案，由 MesWmStockTakingPlanController 提供接口。盘点方案是盘点任务的**模板**，定义「盘什么」。

<a id="article-022-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_stock_taking_plan` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '方案编码',
  `name` varchar(128) NOT NULL COMMENT '方案名称',
  `type` tinyint NOT NULL COMMENT '盘点类型',

  `start_time` datetime DEFAULT NULL COMMENT '计划开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '计划结束时间',

  `blind_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否盲盘',
  `frozen` bit(1) DEFAULT b'0' COMMENT '是否冻结库存',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 盘点方案';
```

① `type` 为盘点类型，枚举 MesWmStockTakingTypeEnum（1=静态盘点，2=动态盘点）。动态盘点时需填写 `start_time`、`end_time`（有效时间窗口），非动态盘点时系统自动清空时间字段。

② `blind_flag` 标识是否盲盘。**盲盘模式下**，当前前端实现为直接**隐藏「盘点清单」Tab**（即 `blindFlag=false` 时才显示清单 Tab，`true` 时隐藏），盘点人无法看到系统账面数量和清单行。`frozen` 标识是否在盘点期间冻结库存，**冻结后相关库存不可被其他出入库单据消耗**。

③ `status` 使用通用状态 CommonStatusEnum（0=开启，1=关闭）。关闭状态下可编辑和删除，**开启后方可被盘点任务引用**。开启时校验方案参数不能为空。

---

该表包含一个子表：

- `mes_wm_stock_taking_plan_param`（方案参数）：在编辑页面中维护，定义盘点范围的筛选条件。

<a id="article-022-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 盘点方案] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/stocktaking/plan` 目录。盘点方案页面由 `index.vue`（列表）、StockTakingPlanForm.vue（表单弹窗）和 StockTakingPlanParamList.vue（方案参数子组件）组成。

<a id="article-022-列表"></a>

##### 列表

支持按方案编码、名称、盘点类型等条件搜索。

![管理后台 - 盘点方案列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9/%E7%9B%98%E7%82%B9%E6%96%B9%E6%A1%88%E5%88%97%E8%A1%A8.png)

<a id="article-022-新增"></a>

##### 新增

点击【新增】按钮，弹出盘点方案新增表单。主要填写方案编码（可自动生成）、方案名称、盘点类型、是否盲盘、是否冻结库存、时间范围（动态盘点时填写）。新增时仅维护主表字段；**保存后自动切换为编辑模式，表单下方才会出现方案参数区域**（前端 StockTakingPlanParamList.vue 组件仅在 `(formType === 'update' || formType === 'detail') && formData.id` 时渲染）。

![管理后台 - 盘点方案新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9/%E7%9B%98%E7%82%B9%E6%96%B9%E6%A1%88%E6%96%B0%E5%A2%9E.png)

<a id="article-022-修改"></a>

##### 修改

点击编码链接或【编辑】按钮，弹出修改表单。表单下方展示子表数据：

![管理后台 - 盘点方案编辑](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9/%E7%9B%98%E7%82%B9%E6%96%B9%E6%A1%88%E7%BC%96%E8%BE%91.png)

★ **方案参数**（编辑页面下方）：由 `mes_wm_stock_taking_plan_param` 表存储，定义盘点范围的筛选条件。由 MesWmStockTakingPlanParamController 提供接口。

mes_wm_stock_taking_plan_param 表结构

```sql
CREATE TABLE `mes_wm_stock_taking_plan_param` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `plan_id` bigint NOT NULL COMMENT '方案ID',

  `type` smallint NOT NULL COMMENT '参数类型',
  `value_id` bigint NOT NULL COMMENT '参数值ID',
  `value_code` varchar(64) NOT NULL COMMENT '参数值编码',
  `value_name` varchar(128) NOT NULL COMMENT '参数值名称',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 盘点方案参数';
```

① `plan_id` 关联主表 `mes_wm_stock_taking_plan` 的 `id` 字段。

② `type` 为参数类型，枚举 MesWmStockTakingPlanParamTypeEnum（WAREHOUSE=仓库，LOCATION=库区，AREA=库位，ITEM=物料，BATCH=批次，QUALITY_STATUS=质量状态），决定盘点范围按哪个维度筛选。

③ `value_id`、`value_code`、`value_name` 为参数值，分别存储选择的仓库/库区/物料等的 ID、编码、名称。一个方案可以有多个参数，**不同类型参数取交集**。

注意：当前实现中每种参数类型**仅取第一个值**（通过 `CollUtil.findOne` 匹配），即使配置了多个同类型参数也只使用第一条。此外，`QUALITY_STATUS` 虽在枚举中定义，当前生成清单逻辑未使用该维度。

<a id="article-022-开启-关闭"></a>

##### 开启/关闭

在列表页点击状态开关。**开启时校验方案参数不能为空**，开启后方案不可编辑和删除，可被盘点任务引用。

<a id="article-022-_2-盘点任务"></a>

### 2. 盘点任务

盘点任务，由 MesWmStockTakingTaskController 提供接口。盘点任务是实际执行盘点的载体，关联盘点方案并生成盘点清单。

<a id="article-022-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_wm_stock_taking_task` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '任务编码',
  `name` varchar(128) NOT NULL COMMENT '任务名称',
  `taking_date` datetime NOT NULL COMMENT '盘点日期',
  `type` tinyint NOT NULL COMMENT '盘点类型',
  `user_id` bigint DEFAULT NULL COMMENT '盘点人编号',
  `plan_id` bigint NOT NULL COMMENT '盘点方案ID',

  `blind_flag` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否盲盘',
  `frozen` bit(1) DEFAULT b'0' COMMENT '是否冻结库存',

  `start_time` datetime DEFAULT NULL COMMENT '开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '结束时间',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 盘点任务';
```

① `plan_id` 关联 `mes_wm_stock_taking_plan` 表的 `id` 字段（**必填**，`NOT NULL`），标识基于哪个盘点方案创建。创建/编辑时校验方案需为「开启」状态（通过 `validateStockTakingPlanEnabled` 校验），且后端 `MesWmStockTakingTaskSaveReqVO` 使用 `@NotNull` 注解强制必填。关联方案后，系统根据方案参数**自动生成盘点清单行**。

② `user_id` 关联系统用户表，标识盘点人（必填）。`type`、`blind_flag`、`frozen`、`start_time`、`end_time` 可从方案继承或手动填写。

③ `status` 为盘点任务状态，枚举 MesWmStockTakingTaskStatusEnum：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、提交、删除 |
| 2 | `APPROVING` | 审批中 | 执行盘点（录入结果）、取消 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已取消 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 审批中(2) ──录入结果─→─执行盘点──→ 已完成(4)
                                                       │
                                                       └──取消──→ 已取消(5)
```

- **创建**（`createStockTakingTask`）：创建盘点任务，初始状态为草稿。系统根据关联方案的参数**自动查询库存台账并生成盘点清单行**（若库存台账无匹配记录则抛出异常）。
- **提交**（`submitStockTakingTask`）：校验盘点清单行不能为空。状态变为「审批中」。若 `frozen=true`，同时**冻结相关库存**。
- **录入实盘**：提交后，在「执行盘点」弹窗的「盘点结果」Tab 中，通过新增/编辑操作录入实盘数量。系统在写入结果时，**同步回写盘点清单行**的 `taking_quantity` 和盈亏状态（通过 `updateStockTakingTaskLineTakingQuantity`）。
- **执行盘点**（`finishStockTakingTask`）：录入结果完成后，点击弹窗底部【执行盘点】按钮。状态变为「已完成」。若 `frozen=true`，同时**解除库存冻结**。
- **取消**（`cancelStockTakingTask`）：已完成和已取消状态不允许取消。若 `frozen=true`，同时**解除库存冻结**。

---

该表包含两个子表：

- `mes_wm_stock_taking_task_line`（盘点清单行）：根据方案自动生成或手工添加，记录待盘点的物料及系统账面数量。
- `mes_wm_stock_taking_task_result`（盘点结果）：在「审批中」状态下，通过「执行盘点」弹窗录入实盘数量，写入结果时同步回写清单行的盘点数量和盈亏状态。

<a id="article-022-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 仓库管理 -> 盘点任务] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/wm/stocktaking/task` 目录。盘点任务页面由 `index.vue`（列表）、StockTakingForm.vue（表单弹窗）、StockTakingTaskLineList.vue（盘点清单行子组件）和 StockTakingTaskResultList.vue（盘点结果子组件）组成。

<a id="article-022-列表-2"></a>

##### 列表

支持按任务编码、名称、盘点类型、盘点日期、状态等条件搜索。

![管理后台 - 盘点任务列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9/%E7%9B%98%E7%82%B9%E4%BB%BB%E5%8A%A1%E5%88%97%E8%A1%A8.png)

<a id="article-022-新增-2"></a>

##### 新增

点击【新增】按钮，弹出盘点任务新增表单。主要填写任务编码（可自动生成）、任务名称、**盘点方案（必填，且必须选择已启用方案）**、盘点人（必填）、盘点类型、盘点日期、是否盲盘、是否冻结库存。选择盘点方案后，系统自动填充盘点类型、是否盲盘、是否冻结等字段。新建成功后弹窗自动切换为编辑模式，在表单下方展示盘点清单。

![管理后台 - 盘点任务新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9/%E7%9B%98%E7%82%B9%E4%BB%BB%E5%8A%A1%E6%96%B0%E5%A2%9E.png)

<a id="article-022-修改-2"></a>

##### 修改

点击编码链接或【编辑】按钮（仅草稿状态可编辑），弹出盘点任务修改表单。表单下方通过 `el-tabs` 展示子表数据，包含：

- **盘点清单** Tab（仅 `blindFlag=false` 非盲盘时显示）：由 StockTakingTaskLineList.vue 组件渲染，展示盘点清单行列表。
- **盘点结果** Tab（仅非草稿状态或执行盘点模式时显示）：由 StockTakingTaskResultList.vue 组件渲染，展示盘点结果列表。

![管理后台 - 盘点任务修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9/%E7%9B%98%E7%82%B9%E4%BB%BB%E5%8A%A1%E4%BF%AE%E6%94%B9.png)

★ **盘点清单行**（编辑弹窗下方）：由 `mes_wm_stock_taking_task_line` 表存储，记录待盘点的物料、库位和系统账面数量。由 MesWmStockTakingTaskLineController 提供接口。

mes_wm_stock_taking_task_line 表结构

```sql
CREATE TABLE `mes_wm_stock_taking_task_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `task_id` bigint NOT NULL COMMENT '盘点任务ID',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',
  `item_id` bigint NOT NULL COMMENT '物料ID',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(50) DEFAULT NULL COMMENT '批次编码',

  `quantity` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '账面数量',
  `taking_quantity` decimal(24,6) DEFAULT NULL COMMENT '盘点数量（实盘数量）',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint DEFAULT NULL COMMENT '库区ID',
  `area_id` bigint DEFAULT NULL COMMENT '库位ID',

  `status` tinyint NOT NULL COMMENT '盘点状态',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 盘点任务行';
```

① `task_id` 关联主表 `mes_wm_stock_taking_task` 的 `id` 字段。

② `material_stock_id` 关联 `mes_wm_material_stock`，标识对应的库存记录。`item_id` 关联 `mes_md_item` 表的 `id` 字段，标识待盘点物料。

③ `batch_id`、`batch_code` 关联批次信息。

④ `quantity` 为在库数量/系统账面数量（**创建时根据库存台账自动填充**，数据库字段为 `NOT NULL DEFAULT 0.000000`）。`taking_quantity` 为盘点数量/实盘数量（**通过盘点结果接口录入时由 `updateStockTakingTaskLineTakingQuantity` 回写**）。自动生成的清单行会初始化为 0，数据库字段本身允许为空。

⑤ `warehouse_id`、`location_id`、`area_id` 标识待盘点物料所在的仓库/库区/库位。

⑥ `status` 为盘点状态，枚举 MesWmStockTakingTaskLineStatusEnum（1=正常，2=盘盈，3=盘亏）。**系统在盘点结果回写时根据实盘数量与账面数量对比自动计算**（通过 `calculateLineStatus` 方法）：

- `taking_quantity` = `quantity` -> 正常(1)
- `taking_quantity` > `quantity` -> 盘盈(2)
- `taking_quantity` < `quantity` -> 盘亏(3)

注意：清单行创建时默认状态为**盘亏**（`LOSS`），待盘点结果写入后才更新为实际值。

<a id="article-022-提交"></a>

##### 提交

在编辑弹窗中点击【提交】按钮（仅草稿状态下显示）。校验盘点清单行不能为空。提交后进入「审批中」状态，若启用冻结，同时**冻结相关库存记录**。

<a id="article-022-执行盘点"></a>

##### 执行盘点

在「审批中」状态下，列表页显示【执行盘点】按钮。点击后弹出标题为「执行盘点」的弹窗（`formType='execute'`），头部表单只读，默认切到「盘点结果」Tab。

在「盘点结果」Tab 中，可通过【新增】【编辑】【删除】按钮维护盘点结果。新增时可选择已有盘点清单行，系统自动回填物料、批次、仓库/库区/库位等字段，盘点人只需录入实盘数量。

录入完成后，点击弹窗底部【执行盘点】按钮，系统通过 MesWmStockTakingTaskServiceImpl 的 `finishStockTakingTask` 方法将状态变为「已完成」。若启用冻结，同时**解除库存冻结**。

![管理后台 - 盘点结果](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E4%BB%93%E5%BA%93%E7%AE%A1%E7%90%86/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9/%E7%9B%98%E7%82%B9%E7%BB%93%E6%9E%9C.png)

★ **盘点结果**（执行盘点弹窗「盘点结果」Tab 中）：由 `mes_wm_stock_taking_task_result` 表存储，记录每个物料行的实盘数量。由 MesWmStockTakingTaskResultController 提供接口。

mes_wm_stock_taking_task_result 表结构

```sql
CREATE TABLE `mes_wm_stock_taking_task_result` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `task_id` bigint NOT NULL COMMENT '盘点任务ID',
  `line_id` bigint DEFAULT NULL COMMENT '盘点行ID',

  `material_stock_id` bigint DEFAULT NULL COMMENT '库存记录ID',
  `item_id` bigint NOT NULL COMMENT '物料ID',

  `batch_id` bigint DEFAULT NULL COMMENT '批次ID',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库ID',
  `location_id` bigint DEFAULT NULL COMMENT '库区ID',
  `area_id` bigint DEFAULT NULL COMMENT '库位ID',

  `quantity` decimal(10,2) NOT NULL COMMENT '差异数量',
  `taking_quantity` decimal(10,2) NOT NULL COMMENT '盘点数量',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 盘点结果';
```

① `task_id` 关联主表（冗余字段）。`line_id` 关联盘点清单行 `mes_wm_stock_taking_task_line` 的 `id` 字段（`DEFAULT NULL`，创建结果时若未指定 `lineId`，系统会基于 `taskId + itemId + areaId` 查找已有清单行，或自动创建新的清单行）。

② `material_stock_id`、`item_id` 为盘点物料和库存记录。`batch_id`、`batch_code` 关联批次信息。

③ `warehouse_id`、`location_id`、`area_id` 标识物料所在的仓库/库区/库位，从盘点清单行继承。

④ `quantity` 的数据库注释当前写为“差异数量”，但服务实现中实际写入的是清单行的账面数量，若无对应清单行则写入 0；`taking_quantity` 为盘点数量/实盘数量（`NOT NULL`，由盘点人提交）。写入结果时系统同步更新清单行的 `taking_quantity` 和盈亏状态。

<a id="article-022-取消"></a>

##### 取消

在列表页点击【取消】按钮（已完成和已取消状态不允许取消，其他状态均可取消），需二次确认。若启用冻结，同时**解除库存冻结**。取消后不可恢复。

<a id="article-022-_3-盘点业务流程总览"></a>

### 3. 盘点业务流程总览

端到端业务流程

```text
盘点方案：定义盘点范围（仓库/库区/物料/批次等维度筛选）
    |
    | 引用（必选已启用方案）
    v
盘点任务：创建 --> 自动生成清单行（从库存台账匹配） --> 提交（冻结库存）
    |
    | 「执行盘点」弹窗录入实盘数量
    v
盘点结果：写入结果时回写清单行 -> 正常 / 盘盈 / 盘亏
    |
    | 执行盘点（解除冻结）
    v
后续处理：盘盈 -> 通过「其他入库」调增库存
          盘亏 -> 通过「其他出库」调减库存
```

- **盘点方案**定义盘点范围，通过参数组合实现灵活筛选（不同类型取交集，同类型当前仅取第一个值）。
- **盘点任务**必须关联已启用方案，创建时自动生成清单行。提交后进入「审批中」状态，在「执行盘点」弹窗中录入实盘数量，系统在写入结果时同步回写清单行的盘点数量和盈亏状态。录入完毕后点击【执行盘点】完成任务。
- **盲盘模式**：当前前端 `blindFlag=true` 时隐藏整个「盘点清单」Tab（通过 `v-if="!formData.blindFlag"` 判断），盘点人无法看到系统账面数量和清单行。
- **库存冻结**确保盘点期间库存不被其他业务变动，保证盘点结果准确性。
- **差异处理**：盘点模块本身不直接修改库存，盘盈/盘亏需通过「其他入库」或「其他出库」（详见 [《【仓库】其他入库、其他出库》](10-MES%20%E6%89%8B%E5%86%8C.md#article-020)）进行库存调整。

[上一篇：【仓库】调拨单、装箱管理](#article-021) · [下一篇：【质量】检测项设置、常见缺陷](#article-023) · [返回目录](#目录)

---

<a id="article-023"></a>

## 23. 【质量】检测项设置、常见缺陷

原文：[【质量】检测项设置、常见缺陷](https://cloud.iocoder.cn/mes/qc/base/)

质量管理覆盖**来料检验**（IQC）、**过程检验**（IPQC）、**出货检验**（OQC）、**退货检验**（RQC）四个环节，贯穿从原材料入库到成品出货的全流程。本文介绍质量检验的基础数据，由 `my-music-module-mes` 后端模块的 `qc.indicator`、`qc.defect` 包实现。

本文涉及两个子模块：

- **检测项设置**：定义质量检验中的检测项（如外观检查、尺寸测量、硬度测试等），是质检方案的最小检验单元。
- **常见缺陷**：定义生产和检验过程中的常见缺陷项（如划痕、变形、色差等），为后续缺陷记录的快速选择做数据准备（当前缺陷记录仍为手动填写）。

本文涉及表如下图所示：

![质量基础数据模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E9%87%8F%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-023-_1-检测项设置"></a>

### 1. 检测项设置

检测项设置，由 MesQcIndicatorController 提供接口。检测项是质检方案中的最小检验单元，定义「检什么」、「用什么工具检」、「结果是什么类型」。

<a id="article-023-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_qc_indicator` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '检测项编码',
  `name` varchar(255) NOT NULL COMMENT '检测项名称',

  `type` tinyint NOT NULL COMMENT '检测项类型',

  `tool` varchar(255) DEFAULT NULL COMMENT '检测工具',
  `result_type` tinyint NOT NULL COMMENT '结果类型',
  `result_specification` varchar(255) DEFAULT NULL COMMENT '结果值属性',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 质检指标';
```

① `type` 为检测项类型，使用数据字典 `mes_indicator_type`（如外观检测、尺寸检测、性能检测等），可在系统管理中自定义扩展。

② `result_type` 为检测结果的数据类型，枚举 MesQcResultValueTypeEnum（1=浮点，2=整数，3=文本，4=字典，5=文件）。决定了质检时该检测项的结果录入方式。

③ `result_specification` 为结果值属性。当 `result_type` 为字典（4）时填写数据字典类型编码（如 `sys_yes_no`）；为文件（5）时填写 `IMG`（图片）或 `FILE`（文件）。浮点/整数/文本类型不使用此字段。

<a id="article-023-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 质量管理 -> 检测项设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/qc/indicator` 目录。

<a id="article-023-列表"></a>

##### 列表

支持按检测项编码、名称、类型等条件搜索。

![管理后台 - 检测项列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E9%87%8F%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E6%A3%80%E6%B5%8B%E9%A1%B9%E5%88%97%E8%A1%A8.png)

<a id="article-023-新增-修改"></a>

##### 新增/修改

点击【新增】或【编辑】按钮，弹出检测项表单。主要填写检测项编码（可自动生成）、名称、类型、检测工具、结果类型。

![管理后台 - 检测项编辑](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E9%87%8F%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E6%A3%80%E6%B5%8B%E9%A1%B9%E7%BC%96%E8%BE%91.png)

<a id="article-023-_2-常见缺陷"></a>

### 2. 常见缺陷

常见缺陷，由 MesQcDefectController 提供接口。预定义生产和检验过程中的常见缺陷项，为缺陷记录提供基础数据（当前缺陷记录组件尚未接入快速选择，仍为手动填写缺陷描述和等级）。

<a id="article-023-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_qc_defect` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '缺陷编码',
  `name` varchar(500) NOT NULL COMMENT '缺陷描述',

  `type` tinyint NOT NULL COMMENT '检测项类型',
  `level` int NOT NULL COMMENT '缺陷等级',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 缺陷类型表';
```

① `type` 为检测项类型，使用数据字典 `mes_defect_type`（如尺寸、外观、重量、性能、成分等），可在系统管理中自定义扩展。

② `level` 为缺陷等级，枚举 MesQcDefectLevelEnum（1=致命，2=严重，3=轻微），用于评估缺陷的严重程度。

<a id="article-023-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 质量管理 -> 常见缺陷] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/qc/defect` 目录。

<a id="article-023-列表-2"></a>

##### 列表

支持按缺陷编码、名称、类型、等级等条件搜索。

![管理后台 - 常见缺陷列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E9%87%8F%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%B8%B8%E8%A7%81%E7%BC%BA%E9%99%B7%E5%88%97%E8%A1%A8.png)

<a id="article-023-新增-修改-2"></a>

##### 新增/修改

点击【新增】或【编辑】按钮，弹出缺陷表单。主要填写缺陷编码（可自动生成）、缺陷描述、检测项类型、缺陷等级。

![管理后台 - 常见缺陷编辑](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E9%87%8F%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%B8%B8%E8%A7%81%E7%BC%BA%E9%99%B7%E7%BC%96%E8%BE%91.png)

<a id="article-023-_3-质量检验体系概览"></a>

### 3. 质量检验体系概览

基础数据在质量检验体系中的位置

```text
检测项设置 ──→ 质检方案（模板） ──→ 来料检验(IQC) / 过程检验(IPQC) / 出货检验(OQC) / 退货检验(RQC)
                                                    │
常见缺陷   ──→ 缺陷记录（检验过程中引用）──────────────┘
```

- **检测项**是质检方案的组成单元。一个质检方案包含多个检测项（通过 `mes_qc_template_indicator` 关联），每个检测项定义检测内容和结果类型。详见 [《【质量】质检方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-024)。
- **常见缺陷**为质检过程中的缺陷记录提供基础数据。当前缺陷记录组件（DefectRecordInlineList.vue）采用手动填写缺陷描述和选择等级的方式，尚未接入常见缺陷快速选择功能（`getDefectSimpleList` API 已定义但未被页面调用）。

[上一篇：【仓库】库存盘点](#article-022) · [下一篇：【质量】质检方案](#article-024) · [返回目录](#目录)

---

<a id="article-024"></a>

## 24. 【质量】质检方案

原文：[【质量】质检方案](https://cloud.iocoder.cn/mes/qc/template/)

质检方案模块，由 `my-music-module-mes` 后端模块的 `qc.template` 包实现，定义质量检验的**模板**——规定「用哪些检测项检验」、「各检测项的标准值和阈值」、「哪些物料适用该方案」。

质检方案是连接基础数据（检测项、物料）与质检业务（IQC/IPQC/OQC/RQC）的桥梁。IQC/IPQC 等质检单创建时，系统根据被检物料 + 检验类型**自动匹配**适用的质检方案，并从方案中克隆检验行。

本文涉及表如下图所示：

![质检方案模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E6%A3%80%E6%96%B9%E6%A1%88/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-024-_1-质检方案"></a>

### 1. 质检方案

质检方案，由 MesQcTemplateController 提供接口。

<a id="article-024-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_qc_template` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '方案编码',
  `name` varchar(255) NOT NULL COMMENT '方案名称',
  `types` varchar(255) NOT NULL COMMENT '检验类型',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 质检方案';
```

① `types` 为检验类型列表（多选），枚举 MesQcTypeEnum（IQC=来料检验，IPQC=过程检验，OQC=出货检验，RQC=退货检验）。一个方案可适用于多种检验类型。

② `status` 使用通用状态 CommonStatusEnum（0=开启，1=关闭）。方案需开启后才能被质检单自动匹配。

---

该表包含两个子表：

- `mes_qc_template_indicator`（方案检测项）：定义该方案包含哪些检测项及其标准值/阈值。
- `mes_qc_template_item`（方案适用物料）：定义该方案适用于哪些物料。

<a id="article-024-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 质量管理 -> 质检方案] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/qc/template` 目录。

<a id="article-024-列表"></a>

##### 列表

支持按方案编码、名称、检验类型、状态等条件搜索。

![管理后台 - 质检方案列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E6%A3%80%E6%96%B9%E6%A1%88/%E8%B4%A8%E6%A3%80%E6%96%B9%E6%A1%88%E5%88%97%E8%A1%A8.png)

<a id="article-024-新增"></a>

##### 新增

点击【新增】按钮，弹出质检方案表单。主要填写方案编码（可自动生成）、方案名称、检验类型（多选）、状态。保存成功后弹窗自动关闭，刷新列表。

![管理后台 - 质检方案新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E6%A3%80%E6%96%B9%E6%A1%88/%E8%B4%A8%E6%A3%80%E6%96%B9%E6%A1%88%E6%96%B0%E5%A2%9E.png)

<a id="article-024-修改"></a>

##### 修改

点击操作列的【编辑】按钮，弹出修改表单。点击编码链接打开的是**详情**（只读模式）。编辑弹窗下方展示子表数据（需先保存主表后才会显示子表 Tab）：

![管理后台 - 质检方案修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E6%A3%80%E6%96%B9%E6%A1%88/%E8%B4%A8%E6%A3%80%E6%96%B9%E6%A1%88%E4%BF%AE%E6%94%B9.png)

★ **方案检测项**（编辑弹窗下方）：由 `mes_qc_template_indicator` 表存储，定义该方案包含的检测项及其标准值、阈值。由 MesQcTemplateIndicatorController 提供接口。

mes_qc_template_indicator 表结构

```sql
CREATE TABLE `mes_qc_template_indicator` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `template_id` bigint NOT NULL COMMENT '质检方案ID',

  `indicator_id` bigint NOT NULL COMMENT '检测项ID',

  `check_method` varchar(500) DEFAULT NULL COMMENT '检测方法',
  `standard_value` decimal(12,4) DEFAULT NULL COMMENT '标准值',
  `unit_measure_id` bigint DEFAULT NULL COMMENT '计量单位ID',
  `threshold_max` decimal(12,4) DEFAULT NULL COMMENT '上限值',
  `threshold_min` decimal(12,4) DEFAULT NULL COMMENT '下限值',
  `doc_url` varchar(255) DEFAULT NULL COMMENT '说明图',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 质检方案检测项';
```

① `template_id` 关联主表 `mes_qc_template` 的 `id` 字段。

② `indicator_id` 关联 `mes_qc_indicator` 表的 `id` 字段（详见 [《【质量】检测项设置、常见缺陷》](10-MES%20%E6%89%8B%E5%86%8C.md#article-023)）。

③ 创建质检单时，以下字段会被克隆到检验行：`check_method`、`standard_value`、`threshold_max`/`threshold_min`、`unit_measure_id`。`doc_url` 仅在方案模板中维护，**不会**被克隆到检验行。

![管理后台 - 产品关联](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E6%A3%80%E6%96%B9%E6%A1%88/%E4%BA%A7%E5%93%81%E5%85%B3%E8%81%94.png)

★ **适用物料**（编辑弹窗下方）：由 `mes_qc_template_item` 表存储，定义该方案适用于哪些物料。由 MesQcTemplateItemController 提供接口。

mes_qc_template_item 表结构

```sql
CREATE TABLE `mes_qc_template_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `template_id` bigint NOT NULL COMMENT '质检方案ID',

  `item_id` bigint NOT NULL COMMENT '物料ID',
  `quantity_check` int NOT NULL DEFAULT '1' COMMENT '抽检数量',
  `quantity_unqualified` int NOT NULL DEFAULT '0' COMMENT '最大不合格数',

  `critical_rate` decimal(12,2) NOT NULL DEFAULT '0.00' COMMENT '致命缺陷率阈值',
  `major_rate` decimal(12,2) NOT NULL DEFAULT '0.00' COMMENT '严重缺陷率阈值',
  `minor_rate` decimal(12,2) NOT NULL DEFAULT '100.00' COMMENT '轻微缺陷率阈值',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 质检方案适用物料';
```

① `template_id` 关联主表 `mes_qc_template` 的 `id` 字段。

② `item_id` 关联 `mes_md_item` 表的 `id` 字段。

③ 其余字段为**模板维护字段（参考阈值）**，当前版本仅在前端页面中展示供检验员参考，**后端不参与自动判定逻辑**：

| 字段 | 说明 |
| --- | --- |
| `quantity_check` | 最低检测数（抽检时建议的最少检验数量，默认 1） |
| `quantity_unqualified` | 最大不合格数参考阈值（0=不启用，默认 0） |
| `critical_rate`/`major_rate`/`minor_rate` | 各等级缺陷率参考阈值（默认 0/0/100，单位 %） |

<a id="article-024-开启-关闭"></a>

##### 开启/关闭

在新增或编辑弹窗的「状态」字段中维护（列表页状态列为只读标签）。**开启后方案可被 IQC/IPQC/OQC/RQC 自动匹配**。

<a id="article-024-_2-方案自动匹配机制"></a>

### 2. 方案自动匹配机制

自动匹配流程

创建质检单（如 IQC）时，系统自动执行以下匹配：

```text
被检物料 ID + 检验类型(IQC/IPQC/OQC/RQC)
    │
    │ 查询 mes_qc_template_item
    ↓
找到 item_id 匹配的记录 → 获取 template_id
    │
    │ 验证方案已开启 + types 包含该检验类型
    ↓
从方案的检测项（mes_qc_template_indicator）克隆 → 生成质检单的检验行
```

- 匹配规则：通过 MesQcTemplateItemServiceImpl 的 `getRequiredTemplateByItemIdAndType` 方法实现。
- 如果找不到匹配的方案，创建质检单时会报错。
- **多方案命中时**：当同一物料 + 同一检验类型存在多个已启用方案时，系统取查询结果中的**第一条**（`findFirst`），不保证确定性。建议业务上保持「同一物料 + 同一检验类型」只启用一个方案。

[上一篇：【质量】检测项设置、常见缺陷](#article-023) · [下一篇：【质量】来料检验（IQC）](#article-025) · [返回目录](#目录)

---

<a id="article-025"></a>

## 25. 【质量】来料检验（IQC）

原文：[【质量】来料检验（IQC）](https://cloud.iocoder.cn/mes/qc/iqc/)

来料检验（IQC，Incoming Quality Control）模块，由 `my-music-module-mes` 后端模块的 `qc.iqc` 包实现，覆盖采购物料到货后的质量检验场景。

IQC 检验单关联**来源单据**（到货通知单或外协入库单），创建时系统根据被检物料 + IQC 类型**自动匹配质检方案**并生成检验行。检验完成后，**若关联了来源单据则自动回写**相关质检字段；若为独立创建的检验单，则仅更新自身状态。

本文涉及表如下图所示：

![来料检验模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E6%9D%A5%E6%96%99%E6%A3%80%E9%AA%8C/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-025-_1-来料检验单-iqc"></a>

### 1. 来料检验单（IQC）

来料检验单，由 MesQcIqcController 提供接口。

<a id="article-025-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_qc_iqc` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '检验单编号',
  `name` varchar(500) NOT NULL COMMENT '检验单名称',
  `template_id` bigint NOT NULL COMMENT '检验模板ID',

  `source_doc_type` tinyint DEFAULT NULL COMMENT '来源单据类型',
  `source_doc_id` bigint DEFAULT NULL COMMENT '来源单据ID',
  `source_line_id` bigint DEFAULT NULL COMMENT '来源单据行ID',
  `source_doc_code` varchar(64) DEFAULT NULL COMMENT '来源单据编号（冗余）',

  `vendor_id` bigint NOT NULL COMMENT '供应商ID',
  `vendor_batch` varchar(64) DEFAULT NULL COMMENT '供应商批次号',
  `item_id` bigint NOT NULL COMMENT '产品物料ID',

  `received_quantity` decimal(14,2) NOT NULL COMMENT '本次接收数量',
  `check_quantity` decimal(14,2) DEFAULT NULL COMMENT '本次检测数量',
  `qualified_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '合格品数量',
  `unqualified_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '不合格品数量',

  `critical_rate` decimal(14,2) DEFAULT '0.00' COMMENT '致命缺陷率',
  `major_rate` decimal(14,2) DEFAULT '0.00' COMMENT '严重缺陷率',
  `minor_rate` decimal(14,2) DEFAULT '0.00' COMMENT '轻微缺陷率',
  `critical_quantity` int DEFAULT '0' COMMENT '致命缺陷数量',
  `major_quantity` int DEFAULT '0' COMMENT '严重缺陷数量',
  `minor_quantity` int DEFAULT '0' COMMENT '轻微缺陷数量',

  `check_result` tinyint DEFAULT NULL COMMENT '检测结果',

  `receive_date` datetime DEFAULT NULL COMMENT '来料日期',
  `inspect_date` datetime DEFAULT NULL COMMENT '检测日期',
  `inspector_user_id` bigint DEFAULT NULL COMMENT '检测人员用户 ID',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 来料检验单（IQC）';
```

① `template_id` 关联 `mes_qc_template` 表，**创建时由系统自动匹配**（根据 `item_id` + IQC 类型查找适用的质检方案）。详见 [《【质量】质检方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-024)。

② `source_doc_type` 为来源单据类型（选填），枚举 MesQcSourceDocTypeEnum（ARRIVAL_NOTICE=到货通知单，OUTSOURCE_RECPT=外协入库单）。`source_doc_id`、`source_line_id`、`source_doc_code` 标识来源单据及行信息。

来源单据不是必填项，可以独立创建 IQC 检验单；但如果填写了来源单据，检验完成后会自动回写。创建后不可修改来源单据。

③ `vendor_id` 关联供应商。`item_id` 关联被检物料。`received_quantity` 为本次接收数量。`qualified_quantity`（合格数量）和 `unqualified_quantity`（不合格数量）由检验员填写。

`check_quantity`（检验数量）为系统自动计算字段，**在创建和更新时由系统根据 `qualified_quantity` + `unqualified_quantity` 自动计算赋值**，无需人工填写。

保存时后端还会校验 `qualified_quantity + unqualified_quantity = received_quantity`，否则不允许提交。

④ `critical_rate`/`major_rate`/`minor_rate` 和 `critical_quantity`/`major_quantity`/`minor_quantity` 为缺陷统计数据，**由系统根据缺陷记录自动汇总更新**（通过 `recalculateDefectStats` 方法）。

⑤ `check_result` 为检验结果，枚举 MesQcCheckResultEnum（1=检验通过，2=检验不通过）。由检验员手动填写。

⑥ `status` 为检验单状态，枚举 MesQcStatusEnum（0=草稿，4=已完成）：

| 状态值 | 枚举名 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | DRAFT | 草稿 | 编辑、删除、录入检测结果/缺陷记录、填写检验结论、完成 |
| 4 | FINISHED | 已完成 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──录入检测结果──→ (按需)录入缺陷记录 ──→ 填写检验结论 ──完成──→ 已完成(4)
                                                                            ├── 有来源单据 → 回写来源单据
                                                                            └── 无来源单据 → 仅更新自身状态
```

检测结果、缺陷记录均可在草稿阶段按需维护，缺陷记录不是完成前的必经步骤。

- **创建**（`createIqc`）：校验供应商、物料、检验员存在。通过 `item_id` + IQC 类型自动匹配质检方案，从方案检测项克隆生成检验行。
- **完成**（`finishIqc`）：校验 `checkResult` 已填写，且至少存在一条检测结果。状态变为「已完成」，随后按来源单据分两种情况处理：

  - **有来源单据**（`sourceDocType` 非空）：**回写来源单据**：

    - 来源为到货通知 → 回写到货通知行的 `iqcId` + 合格数量（`qualifiedQuantity`），并在全部待检行完成后把主单从「待质检」推进到「待入库」
    - 来源为外协入库 → 合格品更新原行数量并置质量状态为 PASS，不合格品拆新行并置质量状态为 FAIL，同时把主单推进到「待上架」
  - **无来源单据**（`sourceDocType` 为空）：仅更新自身状态为已完成，**不触发任何来源回写**。

---

该表包含一个子表：

- `mes_qc_iqc_line`（IQC 检验行）：由方案自动生成，记录每个检测项的检测方法和标准值/阈值。

<a id="article-025-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 质量管理 -> 来料检验] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/qc/iqc` 目录。

<a id="article-025-列表"></a>

##### 列表

支持按检验单编码、供应商、供应商批次、产品物料、检测结果、来料日期、检测日期、检测人员等条件搜索。

![管理后台 - 来料检验列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E6%9D%A5%E6%96%99%E6%A3%80%E9%AA%8C/%E6%9D%A5%E6%96%99%E6%A3%80%E9%AA%8C%E5%88%97%E8%A1%A8.png)

<a id="article-025-新增"></a>

##### 新增

IQC 检验单有两个创建入口，预填行为不同：

- **从待检任务创建**（推荐）：在 [待检任务](10-MES%20%E6%89%8B%E5%86%8C.md#article-029) 页面点击「来料检验」按钮，系统自动预填并锁定来源单据（来源类型、来源单据编号）、供应商、物料、本次接收数量，并自动带出检验单名称和来料日期。来源单据区域、供应商、物料、本次接收数量在此场景下均为**禁用不可修改**状态。检验员继续填写供应商批次、合格/不合格数量、检测人员、检测日期、检测结果等。
- **从 IQC 菜单独立创建**：在来料检验列表页点击【新增】按钮，弹出空白新增表单。此时无来源单据信息，需手动填写供应商（必填）、物料（必填）、检验员（必填）、到货数量、检验日期等。独立创建的 IQC 完成后不会触发来源回写。

> 注意：来源单据区域（来源类型、来源编号）仅在有预填来源时显示，且始终为只读禁用状态，不支持用户手动填写。

保存成功后关闭弹窗并刷新列表；需要查看检验行时，再从列表进入详情或编辑弹窗。

![管理后台 - 来料检验新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E6%9D%A5%E6%96%99%E6%A3%80%E9%AA%8C/%E6%9D%A5%E6%96%99%E6%A3%80%E9%AA%8C%E6%96%B0%E5%A2%9E.png)

<a id="article-025-修改"></a>

##### 修改

点击编码链接查看只读详情，点击【编辑】按钮（仅草稿状态可见）进入可编辑的修改表单。表单上方展示基本信息和缺陷统计（只读汇总），下方通过 `el-divider` 分隔展示两个 Tab 页：**「检验项」**和**「检测结果」**。缺陷记录不是独立的第三个 Tab，而是在「检验项」Tab 的每一行检验项上提供「缺陷列表」按钮，点击后弹出 `DefectRecordInlineList.vue` 弹窗进行逐行维护。

![管理后台 - 来料检验修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E6%9D%A5%E6%96%99%E6%A3%80%E9%AA%8C/%E6%9D%A5%E6%96%99%E6%A3%80%E9%AA%8C%E4%BF%AE%E6%94%B9.png)

★ **检验行**（编辑弹窗下方）：由 `mes_qc_iqc_line` 表存储，从质检方案自动生成。由 MesQcIqcLineController 提供接口。

mes_qc_iqc_line 表结构

```sql
CREATE TABLE `mes_qc_iqc_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `iqc_id` bigint NOT NULL COMMENT '来料检验单ID',

  `indicator_id` bigint NOT NULL COMMENT '检测指标ID',
  `tool` varchar(255) DEFAULT NULL COMMENT '检测工具',
  `check_method` varchar(500) DEFAULT NULL COMMENT '检测方法',
  `standard_value` decimal(14,4) DEFAULT NULL COMMENT '标准值',
  `unit_measure_id` bigint DEFAULT NULL COMMENT '计量单位ID',
  `max_threshold` decimal(14,4) DEFAULT NULL COMMENT '误差上限',
  `min_threshold` decimal(14,4) DEFAULT NULL COMMENT '误差下限',

  `critical_quantity` int DEFAULT '0' COMMENT '致命缺陷数量',
  `major_quantity` int DEFAULT '0' COMMENT '严重缺陷数量',
  `minor_quantity` int DEFAULT '0' COMMENT '轻微缺陷数量',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 来料检验单行';
```

① `iqc_id` 关联主表 `mes_qc_iqc` 的 `id` 字段。

② `indicator_id` 关联 `mes_qc_indicator` 表的 `id` 字段（详见 [《【质量】检测项设置、常见缺陷》](10-MES%20%E6%89%8B%E5%86%8C.md#article-023)）。

其余字段（`tool`、`check_method`、`standard_value`、`unit_measure_id`、`max_threshold`、`min_threshold`）均为**说明性字段**，从质检方案检测项克隆而来（详见 [《【质量】质检方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-024)），后端不参与业务逻辑判定，供检验员在前端页面中参考。

③ `critical_quantity`、`major_quantity`、`minor_quantity` 为该检测项维度的缺陷数统计，**由系统根据缺陷记录自动汇总**。

<a id="article-025-检测结果"></a>

##### 检测结果

在编辑弹窗中录入每个检测项的实际检测结果值。检测结果采用“主表 + 明细表”两层存储：**样品头信息**存 `mes_qc_indicator_result` 表（记录样品编号、关联质检单、物料等），**每个检测项的实际检测值**存 `mes_qc_indicator_result_detail` 表（关联检验结果主表和检测项，记录具体检测值）。详见 [《【质量】待检任务、检验结果、缺陷记录》](10-MES%20%E6%89%8B%E5%86%8C.md#article-029)。

<a id="article-025-缺陷记录"></a>

##### 缺陷记录

在编辑弹窗中记录检验过程中发现的缺陷。选择缺陷类型（来自常见缺陷）、缺陷等级（致命/严重/轻微）、缺陷数量。

缺陷记录变更时，系统通过 MesQcIqcServiceImpl 的 `recalculateDefectStats` 方法自动按等级汇总缺陷数量和缺陷率到检验行和主表。

<a id="article-025-完成"></a>

##### 完成

在编辑弹窗中填写检验结论（通过/不通过）后，点击【完成】按钮。系统校验至少存在一条检测结果，状态变为「已完成」。**仅当关联了来源单据时才自动回写来源单据**：到货通知单回写合格数量并在全部待检行完成后推进主单状态（待质检 → 待入库）；外协入库单按合格/不合格拆分行并更新质量状态，再把主单推进到「待上架」。独立创建的 IQC 完成后仅更新自身状态。

[上一篇：【质量】质检方案](#article-024) · [下一篇：【质量】过程检验（IPQC）](#article-026) · [返回目录](#目录)

---

<a id="article-026"></a>

## 26. 【质量】过程检验（IPQC）

原文：[【质量】过程检验（IPQC）](https://cloud.iocoder.cn/mes/qc/ipqc/)

过程检验（IPQC，In-Process Quality Control）模块，由 `my-music-module-mes` 后端模块的 `qc.ipqc` 包实现，覆盖生产过程中的质量检验场景——在生产报工后、产品入库前，对产出品进行质量抽检。

IPQC 检验单关联**生产工单和工作站**，创建时系统根据工单产品 + IPQC 类型**自动匹配质检方案**。检验完成后，**若存在来源单据则回写报工单据**，触发产出行的质量状态更新和库存入库；若为独立创建的检验单，则仅更新自身状态为已完成。

本文涉及表如下图所示：

![过程检验模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%BF%87%E7%A8%8B%E6%A3%80%E9%AA%8C/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-026-_1-过程检验单-ipqc"></a>

### 1. 过程检验单（IPQC）

过程检验单，由 MesQcIpqcController 提供接口。

<a id="article-026-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_qc_ipqc` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '检验单编码',
  `name` varchar(500) NOT NULL COMMENT '检验单名称',
  `type` tinyint NOT NULL COMMENT '检验类型',
  `template_id` bigint NOT NULL COMMENT '质检方案ID',

  `source_doc_type` int DEFAULT NULL COMMENT '来源单据类型',
  `source_doc_id` bigint DEFAULT NULL COMMENT '来源单据ID',
  `source_line_id` bigint DEFAULT NULL COMMENT '来源单据行ID',
  `source_doc_code` varchar(64) DEFAULT NULL COMMENT '来源单据编码',

  `work_order_id` bigint NOT NULL COMMENT '生产工单ID',
  `task_id` bigint DEFAULT NULL COMMENT '生产任务ID',
  `workstation_id` bigint NOT NULL COMMENT '工作站ID',
  `process_id` bigint DEFAULT NULL COMMENT '工序ID',
  `item_id` bigint NOT NULL COMMENT '产品ID',

  `check_quantity` decimal(14,2) DEFAULT NULL COMMENT '检验数量',
  `qualified_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '合格数量',
  `unqualified_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '不合格数量',
  `labor_scrap_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '人工报废数量',
  `material_scrap_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '材料报废数量',
  `other_scrap_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '其他报废数量',

  `critical_rate` decimal(14,2) DEFAULT '0.00' COMMENT '致命缺陷率',
  `major_rate` decimal(14,2) DEFAULT '0.00' COMMENT '严重缺陷率',
  `minor_rate` decimal(14,2) DEFAULT '0.00' COMMENT '轻微缺陷率',
  `critical_quantity` int DEFAULT '0' COMMENT '致命缺陷数',
  `major_quantity` int DEFAULT '0' COMMENT '严重缺陷数',
  `minor_quantity` int DEFAULT '0' COMMENT '轻微缺陷数',

  `check_result` tinyint DEFAULT NULL COMMENT '检验结果',

  `inspect_date` datetime DEFAULT NULL COMMENT '检验日期',
  `inspector_user_id` bigint DEFAULT NULL COMMENT '检验员',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 过程检验单';
```

① `template_id` 关联 `mes_qc_template` 表，**创建时由系统根据工单产品 + IPQC 类型自动匹配**。详见 [《【质量】质检方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-024)。

② `source_doc_type` 为来源单据类型（选填），枚举 MesQcSourceDocTypeEnum（PRO_FEEDBACK=生产报工）。`source_doc_id` 关联报工单，`source_line_id` 关联报工产出行（`mes_wm_product_produce_line`），标识对哪行产出品进行检验。

来源单据整体不是必填项，可以独立创建 IPQC 检验单。当 `source_doc_type` 和 `source_doc_id` 同时非空时，系统会校验来源单据：**`source_line_id` 必须提供**，且对应的产出行必须归属该报工单、质量状态为「待检验」；若 `source_doc_type` 非空但 `source_doc_id` 为空，则视为无来源，不会拦截。如果填写了完整的来源单据，检验完成后会自动回写产出行的质量状态。创建后不可修改来源。

③ `work_order_id` 关联生产工单（必填，详见 [《【生产】生产工单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-008)）。`workstation_id` 关联工作站（必填，详见 [《【基础】车间设置、工作站设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-005)）。`task_id` 关联生产任务（选填）。

`process_id` 为工序 ID，**由系统自动推导**：先通过工单产品查询关联的工艺路线，再校验工作站关联的工序是否在该路线中——若匹配则取工作站的工序 ID，若工序不在路线中或产品未配置工艺路线则为 `null`。详见 [《【生产】工序设置、工艺流程》](10-MES%20%E6%89%8B%E5%86%8C.md#article-007)。

`item_id` 为产品 ID，**由系统从工单自动取 `product_id`**。

④ `check_quantity` 为检验数量。`qualified_quantity`（合格数量）和 `unqualified_quantity`（不合格数量）**由检验员在前端手动填写**，检验完成后随主表一起回写给报工服务。后端强制校验：**`check_quantity` 必须等于 `qualified_quantity + unqualified_quantity`**。

`labor_scrap_quantity`、`material_scrap_quantity`、`other_scrap_quantity` 为不同原因的报废数量，IPQC 完成后回写给报工单。后端强制校验：**三类报废数量之和不能超过不合格品数量**。

⑤ `critical_rate`/`major_rate`/`minor_rate` 和 `critical_quantity`/`major_quantity`/`minor_quantity` 为缺陷统计数据，**由系统根据缺陷记录自动汇总更新**（通过 `recalculateDefectStats` 方法）。

⑥ `check_result` 为检验结果，枚举 MesQcCheckResultEnum（1=通过，2=不通过）。由检验员手动填写。

⑦ `status` 为检验单状态，枚举 MesQcStatusEnum（0=草稿，4=已完成）：

| 状态值 | 枚举名 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | DRAFT | 草稿 | 编辑、删除、录入检测结果/缺陷记录、填写检验结论、完成 |
| 4 | FINISHED | 已完成 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──录入检测结果──→ (按需)录入缺陷记录 ──→ 填写检验结论 ──完成──→ 已完成(4)
                                                                      ├── 有来源单据 → 回写报工单据
                                                                      └── 无来源单据 → 仅更新自身状态
```

检测结果、缺陷记录均可在草稿阶段按需维护，缺陷记录不是完成前的必经步骤。

- **创建**（`createIpqc`）：校验工单已确认、工位存在、检验员存在。通过工单产品 + IPQC 类型自动匹配质检方案。校验来源产出行为「待检验」状态。从方案检测项克隆生成检验行。
- **完成**（`finishIpqc`）：校验 `checkResult` 已填写，且至少存在一条检测结果。状态变为「已完成」，随后按来源单据分两种情况处理：

  - **有来源单据**（`sourceDocType` 非空，即从待检任务创建的 IPQC）：**回写报工单据**——将合格数量、不合格数量、各类报废数量回传给报工服务，触发：产出行质量状态更新（待检验 → 合格/不合格）、合格品自动完成产出入库（入虚拟线边库）、报工状态和工单/任务进度更新。
  - **无来源单据**（`sourceDocType` 为空，即从 IPQC 菜单独立创建的检验单）：仅更新自身状态为已完成，**不触发任何来源回写**。

---

该表包含一个子表：

- `mes_qc_ipqc_line`（IPQC 检验行）：由方案自动生成，记录每个检测项的检测方法和标准值/阈值。

<a id="article-026-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 质量管理 -> 过程检验] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/qc/ipqc` 目录。

<a id="article-026-列表"></a>

##### 列表

支持按检验单编码、检验类型、生产工单、产品物料、检测结果等条件搜索。

![管理后台 - 过程检验列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%BF%87%E7%A8%8B%E6%A3%80%E9%AA%8C/%E8%BF%87%E7%A8%8B%E6%A3%80%E9%AA%8C%E5%88%97%E8%A1%A8.png)

<a id="article-026-新增"></a>

##### 新增

IPQC 检验单有两个创建入口，预填行为不同：

- **从待检任务创建**（推荐）：在 [待检任务](10-MES%20%E6%89%8B%E5%86%8C.md#article-029) 页面点击「过程检验」按钮，系统自动预填来源单据信息（来源类型、来源单据编号）、生产关联（工单、工位、任务）、检测数量、检验日期和检验单名称。预填后，**来源单据区域、生产关联字段（工单、工位、任务）和检测数量均为禁用状态**，不可修改；检验员仍需手动选择**检验类型（`type`）**、检验单编码、检测人员、合格/不合格品数量、检测结果等。
- **从 IPQC 菜单独立创建**：在过程检验列表页点击【新增】按钮，弹出空白新增表单。此时无来源单据信息，需手动填写生产工单（必填）、工作站（必填）、检验类型（必填）、检验单编码、检验单名称、检测人员、检测数量、报废数量、检验日期等。独立创建的 IPQC 完成后不会触发来源回写。

> 注意：来源单据区域（来源类型、来源编号）仅在有预填来源时显示，且始终为只读禁用状态，不支持用户手动填写。

![管理后台 - 过程检验新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%BF%87%E7%A8%8B%E6%A3%80%E9%AA%8C/%E8%BF%87%E7%A8%8B%E6%A3%80%E9%AA%8C%E6%96%B0%E5%A2%9E.png)

<a id="article-026-修改"></a>

##### 修改

点击编码链接查看只读详情，点击【编辑】按钮（仅草稿状态可见）进入可编辑的修改表单。表单上方展示基本信息、生产关联、检测情况和缺陷统计（只读汇总），下方通过 `el-divider` 分隔展示两个 Tab 页：**「检验项」**和**「检测结果」**。缺陷记录不是独立的第三个 Tab，而是在「检验项」Tab 的每一行检验项上提供「缺陷列表」按钮，点击后弹出 `DefectRecordInlineList.vue` 弹窗进行逐行维护。

![管理后台 - 过程检验修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%BF%87%E7%A8%8B%E6%A3%80%E9%AA%8C/%E8%BF%87%E7%A8%8B%E6%A3%80%E9%AA%8C%E4%BF%AE%E6%94%B9.png)

★ **检验行**（编辑弹窗下方）：由 `mes_qc_ipqc_line` 表存储，从质检方案自动生成。由 MesQcIpqcLineController 提供接口。

mes_qc_ipqc_line 表结构

```sql
CREATE TABLE `mes_qc_ipqc_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `ipqc_id` bigint NOT NULL COMMENT '检验单ID',

  `indicator_id` bigint NOT NULL COMMENT '检测项ID',
  `tool` varchar(255) DEFAULT NULL COMMENT '检测工具',
  `check_method` varchar(500) DEFAULT NULL COMMENT '检测方法',

  `standard_value` decimal(14,4) DEFAULT NULL COMMENT '标准值',
  `unit_measure_id` bigint DEFAULT NULL COMMENT '计量单位ID',
  `max_threshold` decimal(14,4) DEFAULT NULL COMMENT '上限值',
  `min_threshold` decimal(14,4) DEFAULT NULL COMMENT '下限值',

  `critical_quantity` int DEFAULT '0' COMMENT '致命缺陷数',
  `major_quantity` int DEFAULT '0' COMMENT '严重缺陷数',
  `minor_quantity` int DEFAULT '0' COMMENT '轻微缺陷数',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 过程检验行';
```

① `ipqc_id` 关联主表 `mes_qc_ipqc` 的 `id` 字段。

② `indicator_id` 关联 `mes_qc_indicator` 表的 `id` 字段（详见 [《【质量】检测项设置、常见缺陷》](10-MES%20%E6%89%8B%E5%86%8C.md#article-023)）。

其余字段（`tool`、`check_method`、`standard_value`、`unit_measure_id`、`max_threshold`、`min_threshold`）均为**说明性字段**，从质检方案检测项克隆而来（详见 [《【质量】质检方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-024)），后端不参与业务逻辑判定，供检验员在前端页面中参考。

③ `critical_quantity`、`major_quantity`、`minor_quantity` 为该检测项维度的缺陷数统计，**由系统根据缺陷记录自动汇总**。

<a id="article-026-检测结果"></a>

##### 检测结果

在编辑弹窗中录入每个检测项的实际检测结果值。检测结果采用“主表 + 明细表”两层存储：**样品头信息**存 `mes_qc_indicator_result` 表（记录样品编号、关联质检单、物料等），**每个检测项的实际检测值**存 `mes_qc_indicator_result_detail` 表（关联检验结果主表和检测项，记录具体检测值）。详见 [《【质量】待检任务、检验结果、缺陷记录》](10-MES%20%E6%89%8B%E5%86%8C.md#article-029)。

<a id="article-026-缺陷记录"></a>

##### 缺陷记录

在编辑弹窗中记录检验过程中发现的缺陷。选择缺陷类型（来自常见缺陷）、缺陷等级（致命/严重/轻微）、缺陷数量。

缺陷记录变更时，系统通过 MesQcIpqcServiceImpl 的 `recalculateDefectStats` 方法自动按等级汇总缺陷数量和缺陷率到检验行和主表。

<a id="article-026-完成"></a>

##### 完成

在编辑弹窗中填写检验结论（通过/不通过）后，点击【完成】按钮。系统校验至少存在一条检测结果，状态变为「已完成」。**仅当存在来源单据时**，才会回写报工单据，触发产出入库和进度更新；独立创建的检验单仅更新自身状态，不触发任何来源回写。

[上一篇：【质量】来料检验（IQC）](#article-025) · [下一篇：【质量】出货检验（OQC）](#article-027) · [返回目录](#目录)

---

<a id="article-027"></a>

## 27. 【质量】出货检验（OQC）

原文：[【质量】出货检验（OQC）](https://cloud.iocoder.cn/mes/qc/oqc/)

出货检验（OQC，Outgoing Quality Control）模块，由 `my-music-module-mes` 后端模块的 `qc.oqc` 包实现，覆盖销售出库前对产品的质量检验场景。

OQC 检验单关联**来源单据**（销售出库单），创建时系统根据被检物料 + OQC 类型**自动匹配质检方案**并生成检验行。检验完成后，**若关联了来源单据则自动回写销售出库行**的检验结果；若为独立创建的检验单，则仅更新自身状态。

本文涉及表如下图所示：

![出货检验模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E5%87%BA%E8%B4%A7%E6%A3%80%E9%AA%8C/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-027-_1-出货检验单-oqc"></a>

### 1. 出货检验单（OQC）

出货检验单，由 MesQcOqcController 提供接口。在销售出库流程的「待检测」阶段执行。

<a id="article-027-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_qc_oqc` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '检验单编码',
  `name` varchar(500) NOT NULL COMMENT '检验单名称',
  `template_id` bigint NOT NULL COMMENT '质检方案ID',

  `source_doc_type` tinyint DEFAULT NULL COMMENT '来源单据类型',
  `source_doc_id` bigint DEFAULT NULL COMMENT '来源单据ID',
  `source_line_id` bigint DEFAULT NULL COMMENT '来源单据行ID',
  `source_doc_code` varchar(64) DEFAULT NULL COMMENT '来源单据编码',

  `client_id` bigint NOT NULL COMMENT '客户ID',
  `batch_code` varchar(64) DEFAULT NULL COMMENT '批次编码',
  `item_id` bigint NOT NULL COMMENT '物料ID',

  `min_check_quantity` int DEFAULT 1 COMMENT '最低检验数量（预留字段）',
  `max_unqualified_quantity` int DEFAULT 0 COMMENT '最大不合格数量（预留字段）',
  `out_quantity` decimal(14,2) NOT NULL COMMENT '出库数量',
  `check_quantity` decimal(14,2) DEFAULT NULL COMMENT '检验数量',
  `qualified_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '合格数量',
  `unqualified_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '不合格数量',

  `critical_rate` decimal(14,2) DEFAULT '0.00' COMMENT '致命缺陷率',
  `major_rate` decimal(14,2) DEFAULT '0.00' COMMENT '严重缺陷率',
  `minor_rate` decimal(14,2) DEFAULT '0.00' COMMENT '轻微缺陷率',
  `critical_quantity` int DEFAULT '0' COMMENT '致命缺陷数',
  `major_quantity` int DEFAULT '0' COMMENT '严重缺陷数',
  `minor_quantity` int DEFAULT '0' COMMENT '轻微缺陷数',

  `check_result` tinyint DEFAULT NULL COMMENT '检验结果',

  `out_date` datetime DEFAULT NULL COMMENT '出库日期',
  `inspect_date` datetime DEFAULT NULL COMMENT '检验日期',
  `inspector_user_id` bigint DEFAULT NULL COMMENT '检验员',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 出货检验单';
```

① `template_id` 关联 `mes_qc_template` 表，**创建时由系统根据 `item_id` + OQC 类型自动匹配**。详见 [《【质量】质检方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-024)。

② `source_doc_type` 为来源单据类型（选填），枚举 MesQcSourceDocTypeEnum（PRODUCT_SALES=销售出库单）。`source_doc_id`、`source_line_id`、`source_doc_code` 标识来源单据及行信息。

来源单据不是必填项，可以独立创建 OQC 检验单；但如果填写了来源单据，检验完成后会自动回写。**创建后来源单据、物料（`item_id`）和质检方案（`template_id`）均不可修改**，选错需删除后重建。

③ `client_id` 关联客户。`item_id` 为被检物料。

`out_quantity` 为出库数量（必填）。`min_check_quantity` 为最低检验数量，`max_unqualified_quantity` 为最大不合格数量（两者为预留字段，当前代码不会从质检方案自动克隆赋值）。

`check_quantity` 为实际检验数量、`qualified_quantity`（合格数量）和 `unqualified_quantity`（不合格数量）均由检验员手动填写，系统校验 `check_quantity = qualified_quantity + unqualified_quantity` 一致性。

④ `critical_rate`/`major_rate`/`minor_rate` 和 `critical_quantity`/`major_quantity`/`minor_quantity` 为缺陷统计数据，**由系统根据缺陷记录自动汇总更新**（通过 `recalculateDefectStats` 方法）。

⑤ `check_result` 为检验结果，枚举 MesQcCheckResultEnum（1=检验通过，2=检验不通过）。由检验员手动填写。

⑥ `status` 为检验单状态，枚举 MesQcStatusEnum（0=草稿，4=已完成）：

| 状态值 | 枚举名 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | DRAFT | 草稿 | 编辑、删除、录入检测结果/缺陷记录、填写检验结论、完成 |
| 4 | FINISHED | 已完成 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──录入检测结果──→ (按需)录入缺陷记录 ──→ 填写检验结论 ──完成──→ 已完成(4)
                                                                      ├── 有来源单据 → 回写销售出库行
                                                                      └── 无来源单据 → 仅更新自身状态
```

检测结果、缺陷记录均可在草稿阶段按需维护，缺陷记录不是完成前的必经步骤。

- **创建**（`createOqc`）：校验客户、物料、检验员存在。通过 `item_id` + OQC 类型自动匹配质检方案，从方案检测项克隆生成检验行。
- **完成**（`finishOqc`）：校验 `checkResult` 已填写，且至少存在一条检测结果。状态变为「已完成」，随后按来源单据分两种情况处理：

  - **有来源单据**（`sourceDocType` 非空）：**回写销售出库行**（`mes_wm_product_sales_line`）：
  - 将 `oqc_id` 和 `quality_status`（检验结果映射的质量状态）写入出库行
  - 若任一出库行质检不合格，**直接取消整张销售出库单**（`cancelProductSales`）
  - 若所有需 OQC 检验的行均已通过，销售出库单自动流转为「待拣货」（`confirmProductSales`）
  - **无来源单据**（`sourceDocType` 为空）：仅更新自身状态为已完成，**不触发任何来源回写**。

---

该表包含一个子表：

- `mes_qc_oqc_line`（OQC 检验行）：由方案自动生成，记录每个检测项的检测方法和标准值/阈值。

<a id="article-027-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 质量管理 -> 出货检验] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/qc/oqc` 目录。

<a id="article-027-列表"></a>

##### 列表

支持按检验单编码、客户、批次号、产品物料、检测结果等条件搜索。

![管理后台 - 出货检验列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E5%87%BA%E8%B4%A7%E6%A3%80%E9%AA%8C/%E5%87%BA%E8%B4%A7%E6%A3%80%E9%AA%8C%E5%88%97%E8%A1%A8.png)

<a id="article-027-新增"></a>

##### 新增

OQC 检验单有两个创建入口，预填行为不同：

- **从待检任务创建**（推荐）：在 [待检任务](10-MES%20%E6%89%8B%E5%86%8C.md#article-029) 页面点击「出货检验」按钮，系统自动预填来源单据信息（来源类型、来源单据编号）以及物料、客户、发货数量、出货日期、检验单名称等字段。其中物料、客户、发货数量为**只读禁用**状态；出货日期和检验单名称虽已预填但仍可修改。检验员还需填写检验单编码、检测数量、合格品数量、不合格品数量、检测人员、检测日期等。
- **从 OQC 菜单独立创建**：在出货检验列表页点击【新增】按钮，弹出空白新增表单。此时无来源单据信息，需手动填写客户、物料（必填）、检验员（必填）、出库数量、检验数量、检验日期等。独立创建的 OQC 完成后不会触发来源回写。

> 注意：来源单据区域（来源类型、来源编号）仅在有预填来源时显示，且始终为只读禁用状态，不支持用户手动填写。

新建成功后弹窗关闭并刷新列表。如需录入检验行和检测结果，需在列表中点击【编辑】按钮进入编辑模式（编码链接打开的是详情模式，不可编辑）。

![管理后台 - 出货检验新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E5%87%BA%E8%B4%A7%E6%A3%80%E9%AA%8C/%E5%87%BA%E8%B4%A7%E6%A3%80%E9%AA%8C%E6%96%B0%E5%A2%9E.png)

<a id="article-027-修改"></a>

##### 修改

点击编码链接查看只读详情，点击【编辑】按钮（仅草稿状态可见）进入可编辑的修改表单。表单上方展示基本信息和缺陷统计（只读汇总），下方通过 `el-divider` 分隔展示两个 Tab 页：**「检验项」**和**「检测结果」**。缺陷记录不是独立的第三个 Tab，而是在「检验项」Tab 的每一行检验项上提供「缺陷列表」按钮，点击后弹出 `DefectRecordInlineList.vue` 弹窗进行逐行维护。

> **不可修改字段**：保存后仅可调整数量、日期、检验结果、检验员、备注等；来源单据（`source_doc_type`/`source_doc_id`/`source_line_id`）、物料（`item_id`）、质检方案（`template_id`）均不可修改，选错需删除后重建。

![管理后台 - 出货检验修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E5%87%BA%E8%B4%A7%E6%A3%80%E9%AA%8C/%E5%87%BA%E8%B4%A7%E6%A3%80%E9%AA%8C%E4%BF%AE%E6%94%B9.png)

★ **检验行**（编辑弹窗下方）：由 `mes_qc_oqc_line` 表存储，从质检方案自动生成。由 MesQcOqcLineController 提供接口。

mes_qc_oqc_line 表结构

```sql
CREATE TABLE `mes_qc_oqc_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `oqc_id` bigint NOT NULL COMMENT '检验单ID',

  `indicator_id` bigint NOT NULL COMMENT '检测项ID',
  `tool` varchar(255) DEFAULT NULL COMMENT '检测工具',
  `check_method` varchar(500) DEFAULT NULL COMMENT '检测方法',

  `standard_value` decimal(14,4) DEFAULT NULL COMMENT '标准值',
  `unit_measure_id` bigint DEFAULT NULL COMMENT '计量单位ID',
  `max_threshold` decimal(14,4) DEFAULT NULL COMMENT '上限值',
  `min_threshold` decimal(14,4) DEFAULT NULL COMMENT '下限值',

  `critical_quantity` int DEFAULT '0' COMMENT '致命缺陷数',
  `major_quantity` int DEFAULT '0' COMMENT '严重缺陷数',
  `minor_quantity` int DEFAULT '0' COMMENT '轻微缺陷数',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 出货检验行';
```

① `oqc_id` 关联主表 `mes_qc_oqc` 的 `id` 字段。

② `indicator_id` 关联 `mes_qc_indicator` 表的 `id` 字段（详见 [《【质量】检测项设置、常见缺陷》](10-MES%20%E6%89%8B%E5%86%8C.md#article-023)）。

其余字段（`tool`、`check_method`、`standard_value`、`unit_measure_id`、`max_threshold`、`min_threshold`）均为**说明性字段**，从质检方案检测项克隆而来（详见 [《【质量】质检方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-024)），后端不参与业务逻辑判定，供检验员在前端页面中参考。

③ `critical_quantity`、`major_quantity`、`minor_quantity` 为该检测项维度的缺陷数统计，**由系统根据缺陷记录自动汇总**。

<a id="article-027-检测结果"></a>

##### 检测结果

在编辑弹窗中录入每个检测项的实际检测结果值。检测结果采用“主表 + 明细表”两层存储：**样品头信息**存 `mes_qc_indicator_result` 表（记录样品编号、关联质检单、物料等），**每个检测项的实际检测值**存 `mes_qc_indicator_result_detail` 表（关联检验结果主表和检测项，记录具体检测值）。详见 [《【质量】待检任务、检验结果、缺陷记录》](10-MES%20%E6%89%8B%E5%86%8C.md#article-029)。

<a id="article-027-缺陷记录"></a>

##### 缺陷记录

在编辑弹窗中记录检验过程中发现的缺陷。选择缺陷类型（来自常见缺陷）、缺陷等级（致命/严重/轻微）、缺陷数量。

缺陷记录变更时，系统通过 MesQcOqcServiceImpl 的 `recalculateDefectStats` 方法自动按等级汇总缺陷数量和缺陷率到检验行和主表。

<a id="article-027-完成"></a>

##### 完成

在编辑弹窗中填写检验结论（通过/不通过）后，点击【完成】按钮。系统校验至少存在一条检测结果，状态变为「已完成」。**仅当关联了来源单据时才自动回写销售出库行**；独立创建的 OQC 完成后仅更新自身状态。

[上一篇：【质量】过程检验（IPQC）](#article-026) · [下一篇：【质量】退货检验（RQC）](#article-028) · [返回目录](#目录)

---

<a id="article-028"></a>

## 28. 【质量】退货检验（RQC）

原文：[【质量】退货检验（RQC）](https://cloud.iocoder.cn/mes/qc/rqc/)

退货检验（RQC，Return Quality Control）模块，由 `my-music-module-mes` 后端模块的 `qc.rqc` 包实现，覆盖退回物料的质量检验场景——包括生产退料和销售退货两种来源。

RQC 检验单关联**来源单据**（生产退料单或销售退货单），创建时系统根据被检物料 + RQC 类型**自动匹配质检方案**并生成检验行。检验完成后，**若关联了来源单据则自动回写**质量状态；若为独立创建的检验单，则仅更新自身状态。

本文涉及表如下图所示：

![退货检验模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E9%80%80%E8%B4%A7%E6%A3%80%E9%AA%8C/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-028-_1-退货检验单-rqc"></a>

### 1. 退货检验单（RQC）

退货检验单，由 MesQcRqcController 提供接口。

<a id="article-028-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_qc_rqc` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '检验单编码',
  `name` varchar(500) NOT NULL COMMENT '检验单名称',
  `template_id` bigint NOT NULL COMMENT '质检方案ID',

  `source_doc_type` tinyint DEFAULT NULL COMMENT '来源单据类型',
  `source_doc_id` bigint DEFAULT NULL COMMENT '来源单据ID',
  `source_line_id` bigint DEFAULT NULL COMMENT '来源单据行ID',
  `source_doc_code` varchar(64) DEFAULT NULL COMMENT '来源单据编码',

  `type` int DEFAULT NULL COMMENT '退货检验类型',
  `item_id` bigint NOT NULL COMMENT '物料ID',
  `batch_code` varchar(128) DEFAULT NULL COMMENT '批次编码',

  `check_quantity` decimal(14,2) DEFAULT NULL COMMENT '检验数量',
  `qualified_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '合格数量',
  `unqualified_quantity` decimal(14,2) DEFAULT '0.00' COMMENT '不合格数量',

  `critical_rate` decimal(5,2) DEFAULT '0.00' COMMENT '致命缺陷率',
  `major_rate` decimal(5,2) DEFAULT '0.00' COMMENT '严重缺陷率',
  `minor_rate` decimal(5,2) DEFAULT '0.00' COMMENT '轻微缺陷率',
  `critical_quantity` int DEFAULT '0' COMMENT '致命缺陷数',
  `major_quantity` int DEFAULT '0' COMMENT '严重缺陷数',
  `minor_quantity` int DEFAULT '0' COMMENT '轻微缺陷数',

  `check_result` tinyint DEFAULT NULL COMMENT '检验结果',

  `inspect_date` datetime DEFAULT NULL COMMENT '检验日期',
  `inspector_user_id` bigint DEFAULT NULL COMMENT '检验员',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 退货检验单';
```

① `template_id` 关联 `mes_qc_template` 表，**创建时由系统根据 `item_id` + RQC 类型自动匹配**。详见 [《【质量】质检方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-024)。

② `source_doc_type` 为来源单据类型（选填），枚举 MesQcSourceDocTypeEnum（RETURN_ISSUE=生产退料单，RETURN_SALES=销售退货单）。`source_doc_id`、`source_line_id`、`source_doc_code` 标识来源单据及行信息。

来源单据不是必填项，可以独立创建 RQC 检验单；但如果填写了来源单据，检验完成后会自动回写。创建后不可修改来源单据。

③ `item_id` 为被检物料。

`check_quantity`（检验数量）、`qualified_quantity`（合格数量）和 `unqualified_quantity`（不合格数量）三者均为必填字段，系统校验 `check_quantity = qualified_quantity + unqualified_quantity` 一致性。独立创建时由检验员手动填写；从待检任务创建时，`check_quantity` 由系统预填并禁用，`qualified_quantity` 和 `unqualified_quantity` 仍需检验员手动填写。`batch_code` 为批次编码（选填）。

④ `critical_rate`/`major_rate`/`minor_rate` 和 `critical_quantity`/`major_quantity`/`minor_quantity` 为缺陷统计数据，**由系统根据缺陷记录自动汇总更新**（通过 MesQcRqcServiceImpl 的 `recalculateDefectStats` 方法）。

⑤ `check_result` 为检验结果，枚举 MesQcCheckResultEnum（1=检验通过，2=检验不通过）。由检验员手动填写。

⑥ `status` 为检验单状态，枚举 MesQcStatusEnum（0=草稿，4=已完成）：

| 状态值 | 枚举名 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | DRAFT | 草稿 | 编辑、删除、录入检测结果/缺陷记录、填写检验结论、完成 |
| 4 | FINISHED | 已完成 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──录入检测结果──→ (按需)录入缺陷记录 ──→ 填写检验结论 ──完成──→ 已完成(4)
                                                                            ├── 有来源单据 → 回写来源单据
                                                                            └── 无来源单据 → 仅更新自身状态
```

检测结果、缺陷记录均可在草稿阶段按需维护，缺陷记录不是完成前的必经步骤。

- **创建**（`createRqc`）：校验物料、检验员存在。通过 `item_id` + RQC 类型自动匹配质检方案，从方案检测项克隆生成检验行。
- **完成**（`finishRqc`）：校验以下三个条件，全部满足后状态变为「已完成」：

  1. `checkResult`（检验结论）已填写；
  2. `合格品数量 + 不合格品数量 = 检测数量`（数量一致性）；
  3. 至少存在一条检测结果。

  随后按来源单据分情况处理：

  - **有来源单据**（`sourceDocType` 非空）：**回写来源单据**：

    - 来源为生产退料 → 回写退料行的质量状态（合格/不合格），拆分行并联动主单状态。详见 [《【仓库】生产领料、生产退料、物料消耗》](10-MES%20%E6%89%8B%E5%86%8C.md#article-016)。
    - 来源为销售退货 → 回写退货行的质量状态（合格/不合格），拆分行并联动主单状态。详见 [《【仓库】发货通知、销售出库、销售退货》](10-MES%20%E6%89%8B%E5%86%8C.md#article-018)。
  - **无来源单据**（`sourceDocType` 为空）：仅更新自身状态为已完成，**不触发任何来源回写**。

---

该表包含一个子表：

- `mes_qc_rqc_line`（RQC 检验行）：由方案自动生成，记录每个检测项的检测方法和标准值/阈值。

<a id="article-028-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 质量管理 -> 退货检验] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/qc/rqc` 目录。

<a id="article-028-列表"></a>

##### 列表

支持按检验单编码、来源单据类型、来源单据编号、产品物料、批次号、检测结果、检测人员等条件搜索。

![管理后台 - 退货检验列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E9%80%80%E8%B4%A7%E6%A3%80%E9%AA%8C/%E9%80%80%E8%B4%A7%E6%A3%80%E9%AA%8C%E5%88%97%E8%A1%A8.png)

<a id="article-028-新增"></a>

##### 新增

RQC 检验单有两个创建入口，预填行为不同：

- **从待检任务创建**（推荐）：在 [待检任务](10-MES%20%E6%89%8B%E5%86%8C.md#article-029) 页面点击「退料检验」按钮，系统自动预填来源单据信息（来源类型、来源单据编号）、产品物料（**禁用不可改**）、检验数量（**禁用不可改**）、检验日期和检验单名称。检验员需补录检验单编码、检验类型（必填）、检测人员、合格品数量、不合格品数量、检测结果等，以及可选的批次号和备注。
- **从 RQC 菜单独立创建**：在退货检验列表页点击【新增】按钮，弹出空白新增表单。此时无来源单据信息，需手动填写产品物料（必填）、检验类型（必填）、检验员（必填）、检测数量、合格品数量、不合格品数量、检验日期等。独立创建的 RQC 完成后不会触发来源回写。

> 注意：来源单据区域（来源类型、来源编号）仅在有预填来源时显示，且始终为只读禁用状态，不支持用户手动填写。

新建成功后弹窗自动切换为编辑模式，在表单下方展示检验行列表。

![管理后台 - 退货检验新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E9%80%80%E8%B4%A7%E6%A3%80%E9%AA%8C/%E9%80%80%E8%B4%A7%E6%A3%80%E9%AA%8C%E6%96%B0%E5%A2%9E.png)

<a id="article-028-修改"></a>

##### 修改

点击编码链接查看只读详情，点击【编辑】按钮（仅草稿状态可见）进入可编辑的修改表单。表单上方展示基本信息和缺陷统计（只读汇总），下方通过 `el-divider` 分隔展示两个 Tab 页：**「检验项」**和**「检测结果」**。缺陷记录不是独立的第三个 Tab，而是在「检验项」Tab 的每一行检验项上提供「缺陷列表」按钮，点击后弹出 `DefectRecordInlineList.vue` 弹窗进行逐行维护。

![管理后台 - 退货检验修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E9%80%80%E8%B4%A7%E6%A3%80%E9%AA%8C/%E9%80%80%E8%B4%A7%E6%A3%80%E9%AA%8C%E4%BF%AE%E6%94%B9%EF%BC%88%E6%A3%80%E9%AA%8C%E9%A1%B9%EF%BC%89.png)

★ **检验行**（编辑弹窗下方）：由 `mes_qc_rqc_line` 表存储，从质检方案自动生成。由 MesQcRqcLineController 提供接口。

mes_qc_rqc_line 表结构

```sql
CREATE TABLE `mes_qc_rqc_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `rqc_id` bigint NOT NULL COMMENT '检验单ID',

  `indicator_id` bigint NOT NULL COMMENT '检测项ID',
  `tool` varchar(255) DEFAULT NULL COMMENT '检测工具',
  `check_method` varchar(500) DEFAULT NULL COMMENT '检测方法',

  `standard_value` decimal(14,4) DEFAULT NULL COMMENT '标准值',
  `unit_measure_id` bigint DEFAULT NULL COMMENT '计量单位ID',
  `max_threshold` decimal(14,4) DEFAULT NULL COMMENT '上限值',
  `min_threshold` decimal(14,4) DEFAULT NULL COMMENT '下限值',

  `critical_quantity` int DEFAULT '0' COMMENT '致命缺陷数',
  `major_quantity` int DEFAULT '0' COMMENT '严重缺陷数',
  `minor_quantity` int DEFAULT '0' COMMENT '轻微缺陷数',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 退货检验行';
```

① `rqc_id` 关联主表 `mes_qc_rqc` 的 `id` 字段。

② `indicator_id` 关联 `mes_qc_indicator` 表的 `id` 字段（详见 [《【质量】检测项设置、常见缺陷》](10-MES%20%E6%89%8B%E5%86%8C.md#article-023)）。

其余字段（`tool`、`check_method`、`standard_value`、`unit_measure_id`、`max_threshold`、`min_threshold`）均为**说明性字段**，从质检方案检测项克隆而来（详见 [《【质量】质检方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-024)），后端不参与业务逻辑判定，供检验员在前端页面中参考。

③ `critical_quantity`、`major_quantity`、`minor_quantity` 为该检测项维度的缺陷数统计，**由系统根据缺陷记录自动汇总**。

<a id="article-028-检测结果"></a>

##### 检测结果

在编辑弹窗中录入每个检测项的实际检测结果值。检测结果采用“主表 + 明细表”两层存储：**样品头信息**存 `mes_qc_indicator_result` 表（记录样品编号、关联质检单、物料等），**每个检测项的实际检测值**存 `mes_qc_indicator_result_detail` 表（关联检验结果主表和检测项，记录具体检测值）。详见 [《【质量】待检任务、检验结果、缺陷记录》](10-MES%20%E6%89%8B%E5%86%8C.md#article-029)。

<a id="article-028-缺陷记录"></a>

##### 缺陷记录

在编辑弹窗中记录检验过程中发现的缺陷。选择缺陷类型（来自常见缺陷）、缺陷等级（致命/严重/轻微）、缺陷数量。

缺陷记录变更时，系统通过 MesQcRqcServiceImpl 的 `recalculateDefectStats` 方法自动按等级汇总缺陷数量和缺陷率到检验行和主表。

<a id="article-028-完成"></a>

##### 完成

在编辑弹窗中填写检验结论（通过/不通过）后，点击【完成】按钮。系统校验：

- ① 检验结论已填写；
- ② 合格品数量 + 不合格品数量 = 检测数量；
- ③ 至少存在一条检测结果。校验通过后状态变为「已完成」。

**仅当关联了来源单据时才自动回写来源单据**；独立创建的 RQC 完成后仅更新自身状态。

[上一篇：【质量】出货检验（OQC）](#article-027) · [下一篇：【质量】待检任务、检验结果、缺陷记录](#article-029) · [返回目录](#目录)

---

<a id="article-029"></a>

## 29. 【质量】待检任务、检验结果、缺陷记录

原文：[【质量】待检任务、检验结果、缺陷记录](https://cloud.iocoder.cn/mes/qc/pending-inspect/)

质量辅助模块，由 `my-music-module-mes` 后端模块的 `qc.pendinginspect`、`qc.indicatorresult`、`qc.defectrecord` 包实现，为 IQC/IPQC/OQC/RQC 四类质检单提供共享的辅助功能。

本文涉及三个子模块：

- **待检任务**：聚合查询视图，汇总所有来源业务单据中处于「待检验」状态的行，方便检验员从统一入口快速发起质检。列表中每行代表一条待检来源行，检验员点击操作按钮后会打开对应质检模块的新增弹窗（IQC/IPQC/OQC/RQC），并自动预填来源单据信息及业务字段。
- **检验结果**：记录每次检验中各检测项的实际检测值，支持多次录入（如批量抽检）。
- **缺陷记录**：记录检验过程中发现的缺陷，系统自动按等级汇总到质检单和检验行。

本文涉及表如下图所示：

![质量辅助模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E9%87%8F%E8%BE%85%E5%8A%A9/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-029-_1-待检任务"></a>

### 1. 待检任务

待检任务，由 MesQcPendingInspectController 提供接口。**不是实体表，而是聚合查询视图**——通过 SQL UNION ALL 将六类来源业务单据中状态为「待检验」的行合并展示：

| 序号 | 来源业务表 | 质检类型 | 筛选条件 |
| --- | --- | --- | --- |
| 1 | 到货通知行（`mes_wm_arrival_notice_line`） | IQC | 单据状态=待检验，行 `iqc_check_flag=1` 且 `iqc_id IS NULL` |
| 2 | 外协入库行（`mes_wm_outsource_receipt_line`） | IQC | 单据状态=已确认，行 `iqc_check_flag=1` 且 `iqc_id IS NULL` |
| 3 | 产品产出行（`mes_wm_product_produce_line`） | IPQC | 产出行 `quality_status=PENDING`（通过产出单头→报工关联，`sourceDocType` 记为 `PRO_FEEDBACK`） |
| 4 | 销售出库行（`mes_wm_product_sales_line`） | OQC | 单据状态=已确认，行 `oqc_check_flag=1` 且 `oqc_id IS NULL` |
| 5 | 生产退料行（`mes_wm_return_issue_line`） | RQC | 单据状态=已确认，行 `rqc_check_flag=1` 且 `rqc_id IS NULL` 且 `quality_status=PENDING` |
| 6 | 销售退货行（`mes_wm_return_sales_line`） | RQC | 单据状态=已确认，行 `rqc_check_flag=1` 且 `rqc_id IS NULL` 且 `quality_status=PENDING` |

> 注意：IPQC 来源在 SQL 中只有**一类**（待检验的产品产出行），通过 JOIN 产出单头和报工记录获取关联信息。

<a id="article-029-_1-1-管理后台"></a>

#### 1.1 管理后台

对应 [MES 系统 -> 质量管理 -> 待检任务] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/qc/pendinginspect` 目录。

支持按来源单据编码、检验类型、物料等条件搜索。列表统一展示所有待检来源行，每行根据质检类型显示对应的操作按钮：

![管理后台 - 待检任务列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E9%87%8F%E8%BE%85%E5%8A%A9/%E5%BE%85%E6%A3%80%E4%BB%BB%E5%8A%A1%E5%88%97%E8%A1%A8.png)

点击操作按钮（「来料检验」/「过程检验」/「退料检验」/「出货检验」），系统会**打开对应质检模块的新增弹窗**（IqcForm/IpqcForm/RqcForm/OqcForm），并自动预填来源单据信息及各业务所需字段；哪些字段只读、哪些字段可继续补录，以对应质检表单实现为准。保存成功后关闭弹窗并刷新列表。检验完成后，系统自动回写来源单据：

| 质检类型 | 来源单据 | 完成后回写 |
| --- | --- | --- |
| [IQC](10-MES%20%E6%89%8B%E5%86%8C.md#article-025) | 到货通知单 / 外协入库单 | 到货通知回写 `iqcId` + 合格数量；外协入库按合格/不合格拆行并推进单据状态 |
| [IPQC](10-MES%20%E6%89%8B%E5%86%8C.md#article-026) | 生产报工单（产品产出行） | 回写合格/缺损/各类报废数量，触发产出入库和进度更新 |
| [OQC](10-MES%20%E6%89%8B%E5%86%8C.md#article-027) | 销售出库单 | 回写行的 `quality_status` 和 `oqc_id` |
| [RQC](10-MES%20%E6%89%8B%E5%86%8C.md#article-028) | 生产退料单 / 销售退货单 | 回写行的 `quality_status`，拆分行并联动主单状态 |

<a id="article-029-_2-检验结果"></a>

### 2. 检验结果

检验结果，由 MesQcIndicatorResultController 提供接口。记录质检过程中每个检测项的实际检测值，支持同一质检单多次录入（如抽检多个样本）。

<a id="article-029-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_qc_indicator_result` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) DEFAULT NULL COMMENT '样品编号',
  `qc_id` bigint NOT NULL COMMENT '关联质检单ID（IQC/IPQC/OQC/RQC 的 id）',
  `qc_type` tinyint NOT NULL COMMENT '质检类型',

  `item_id` bigint DEFAULT NULL COMMENT '产品物料ID',
  `sn` varchar(255) DEFAULT NULL COMMENT '物资SN',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 检验结果记录';
```

① `qc_id` + `qc_type` 关联质检单。`qc_type` 枚举 MesQcTypeEnum（IQC/IPQC/OQC/RQC），用于区分关联到哪张质检表。

② `item_id` 为被检物料。`sn` 为样品的 SN 码（选填），用于追溯具体是哪个样品的检测结果。

---

该表包含一个子表：

- `mes_qc_indicator_result_detail`（检验结果明细）：记录每个检测项的实际检测值。

<a id="article-029-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/qc/indicatorresult` 目录。**当前该目录无独立的 `index.vue` 列表页面**，`QcIndicatorResultForm.vue` 和 `QcIndicatorResultList.vue` 作为嵌入式组件在 IQC/IPQC/OQC/RQC 各质检单编辑表单中复用。后端 MesQcIndicatorResultController 已提供完整的 CRUD + 分页查询接口。

![管理后台 - 检验结果列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E9%87%8F%E8%BE%85%E5%8A%A9/%E6%A3%80%E9%AA%8C%E7%BB%93%E6%9E%9C%E5%88%97%E8%A1%A8.png)

★ **检验结果明细**：由 `mes_qc_indicator_result_detail` 表存储，记录每个检测项的实际值。明细表无独立 Controller，对外接口由 MesQcIndicatorResultController 统一承载（`get-detail`/`create`/`update`/`delete`），明细持久化由 MesQcIndicatorResultServiceImpl 内部调用 MesQcIndicatorResultDetailServiceImpl 完成。

mes_qc_indicator_result_detail 表结构

```sql
CREATE TABLE `mes_qc_indicator_result_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `result_id` bigint NOT NULL COMMENT '关联检验结果ID',

  `indicator_id` bigint DEFAULT NULL COMMENT '检测指标ID',
  `value` varchar(500) DEFAULT NULL COMMENT '检测值（统一存为字符串）',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 检验结果明细记录';
```

① `result_id` 关联主表 `mes_qc_indicator_result` 的 `id` 字段。

② `indicator_id` 关联检测项。`value` 为实际检测值（文本存储，适配不同结果类型：浮点、整数、文本、字典、文件）。

<a id="article-029-_3-缺陷记录"></a>

### 3. 缺陷记录

缺陷记录，由 MesQcDefectRecordController 提供接口。记录质检过程中发现的缺陷，关联到质检单和具体的检验行。

<a id="article-029-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_qc_defect_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `qc_type` int NOT NULL DEFAULT '1' COMMENT '质检类型',
  `qc_id` bigint NOT NULL COMMENT '质检单ID',
  `line_id` bigint NOT NULL COMMENT '检验行ID',

  `name` varchar(500) NOT NULL COMMENT '缺陷描述',
  `level` int NOT NULL COMMENT '缺陷等级',
  `quantity` int DEFAULT '1' COMMENT '缺陷数量',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 缺陷记录';
```

① `qc_type` + `qc_id` 关联质检单（IQC/IPQC/OQC/RQC）。`line_id` 关联具体检验行（**NOT NULL**，后端 `@NotNull` 校验），用于细粒度的缺陷定位和检验行级别的缺陷统计。

② `name` 为缺陷描述。当前前端弹窗通过手工填写缺陷描述的方式录入，未集成常见缺陷下拉选择。

`level` 为缺陷等级，枚举 MesQcDefectLevelEnum（1=致命，2=严重，3=轻微）。

`quantity` 为缺陷数量，`DEFAULT '1'`（后端 `@NotNull` 校验）。前端新增缺陷时默认初始化为 1。

③ 如需维护参考缺陷库，可详见 [《【质量】检测项设置、常见缺陷》](10-MES%20%E6%89%8B%E5%86%8C.md#article-023)；但当前缺陷记录弹窗不会直接从该表下拉选择。

<a id="article-029-_3-2-缺陷自动汇总"></a>

#### 3.2 缺陷自动汇总

缺陷记录发生变更时（新增/修改/删除），系统通过 `recalculateDefectStats` 方法**自动汇总**缺陷数据：

1. **行级汇总**：按检验行（`line_id`）分组统计各等级缺陷数量，更新检验行的 `critical_quantity`、`major_quantity`、`minor_quantity`。
2. **主表汇总**：汇总所有缺陷记录的各等级总数量，计算缺陷率（缺陷数 × 100 / 检验数量），更新主表的缺陷数和缺陷率。

<a id="article-029-_3-3-管理后台"></a>

#### 3.3 管理后台

缺陷记录在各质检单（IQC/IPQC/OQC/RQC）的编辑弹窗中**内联维护**：在「检验项」Tab 的每一行检验项上提供「缺陷列表」按钮，点击后弹出 `DefectRecordInlineList.vue` 弹窗，可新增、编辑、删除该检验行的缺陷记录。

![管理后台 - 缺陷记录列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86/%E8%B4%A8%E9%87%8F%E8%BE%85%E5%8A%A9/%E7%BC%BA%E9%99%B7%E8%AE%B0%E5%BD%95%E5%88%97%E8%A1%A8.png)

**当前前端没有独立的缺陷记录管理页面**（`@/views/mes/qc/defectrecord` 目录下仅有内联弹窗组件），后端 MesQcDefectRecordController 已提供完整的 CRUD 接口。

[上一篇：【质量】退货检验（RQC）](#article-028) · [下一篇：【设备】设备类型、设备台账](#article-030) · [返回目录](#目录)

---

<a id="article-030"></a>

## 30. 【设备】设备类型、设备台账

原文：[【设备】设备类型、设备台账](https://cloud.iocoder.cn/mes/dv/device/)

设备是工厂重要的生产要素，保证设备安全、稳定、高效持续运行是工厂运营的必要条件。设备管理模块由 `my-music-module-mes` 后端模块的 `dv` 包实现，从设备台账、设备保养、设备点检、设备维修几方面实现设备管理的信息化。其中，本文涉及的设备类型和设备台账位于 `dv.machinery` 子包。

本文涉及两个子模块：

- **设备类型**：以树形结构维护设备的分类，用户可根据工厂实际情况自定义配置。
- **设备台账**：记录每台设备的基本信息（编号、名称、品牌、规格型号）、所属车间、运行状态、最近点检/保养时间等。

本文涉及表如下图所示：

![设备基础数据模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-030-_1-设备类型"></a>

### 1. 设备类型

设备类型，由 MesDvMachineryTypeController 提供接口。

<a id="article-030-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_dv_machinery_type` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '类型编码',
  `name` varchar(255) NOT NULL COMMENT '类型名称',
  `parent_id` bigint NOT NULL DEFAULT 0 COMMENT '父类型编号',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `sort` int NOT NULL DEFAULT 0 COMMENT '显示排序',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 设备类型';
```

① `parent_id` 为父级类型 ID，关联自身 `id` 字段，支持树形层级结构。根节点的 `parent_id` 为 0。

② `status` 为通用启用/禁用状态，枚举 CommonStatusEnum（0=开启，1=关闭）。

<a id="article-030-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 设备管理 -> 设备类型] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/dv/machinery/type` 目录。

设备类型提供**独立的树形管理页面**（`index.vue`），支持搜索、树表展示、展开折叠、新增子类型、编辑、删除等完整管理能力。同时，设备台账页面左侧通过 `MachineryTypeTree.vue` 组件复用设备类型树作为筛选条件。

以树形列表展示设备类型层级关系，用户可根据工厂实际情况自定义配置。支持新增、修改、删除操作。

![管理后台 - 设备类型](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%AE%BE%E5%A4%87%E7%B1%BB%E5%9E%8B.png)

> **删除限制**：删除设备类型前，系统会校验该类型下无子类型且无关联设备，否则禁止删除。 此外，修改父类型时，系统会校验父类型不能指向自身或自身的子孙节点，以防止形成环路。

<a id="article-030-_2-设备台账"></a>

### 2. 设备台账

设备台账，由 MesDvMachineryController 提供接口。

<a id="article-030-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_dv_machinery` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(64) NOT NULL COMMENT '设备编码',
  `name` varchar(255) NOT NULL COMMENT '设备名称',
  `brand` varchar(255) DEFAULT NULL COMMENT '品牌',
  `specification` varchar(255) DEFAULT NULL COMMENT '规格型号',

  `machinery_type_id` bigint NOT NULL COMMENT '设备类型ID',

  `workshop_id` bigint NOT NULL COMMENT '所属车间ID',

  `status` tinyint NOT NULL DEFAULT '1' COMMENT '设备状态',

  `last_mainten_time` datetime DEFAULT NULL COMMENT '最近保养时间',
  `last_check_time` datetime DEFAULT NULL COMMENT '最近点检时间',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 设备台账';
```

① `machinery_type_id` 关联 `mes_dv_machinery_type` 表的 `id` 字段。

② `workshop_id` 关联所属车间（详见 [《【基础】车间设置、工作站设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-005)）。

③ `status` 为设备运行状态，枚举 MesDvMachineryStatusEnum（1=停机，2=生产中，3=维护中）。

④ `last_mainten_time` 和 `last_check_time` 记录设备最近一次保养/点检时间，当前页面仅在详情模式下只读展示。

<a id="article-030-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 设备管理 -> 设备台账] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/dv/machinery` 目录。

<a id="article-030-列表"></a>

##### 列表

支持按设备编码、名称、所属车间、设备状态等条件搜索，同时通过左侧设备类型树过滤。点击设备编码链接可进入“查看设备”详情模式（只读），操作列还提供“条码”按钮可查看该设备的条码信息（设备创建时自动生成）。

![管理后台 - 设备台账列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%AE%BE%E5%A4%87%E5%8F%B0%E8%B4%A6%E5%88%97%E8%A1%A8.png)

<a id="article-030-新增"></a>

##### 新增

点击【新增】按钮，弹出设备信息表单。主要填写设备编码（可自动生成）、设备名称、品牌、规格型号、设备类型、所属车间、设备状态。

<a id="article-030-修改"></a>

##### 修改

点击【编辑】按钮，弹出设备信息表单，字段与新增相同。非新增模式下，底部额外展示“点检记录”、“保养记录”、“维修记录（对应维修单列表）”三个关联列表 Tab，可快速查看该设备的历史记录（详见 [《【设备】点检记录、保养记录、维修单》](10-MES%20%E6%89%8B%E5%86%8C.md#article-032)）。详情模式下，弹窗底部还提供“查看条码”按钮。

![管理后台 - 设备台账修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%AE%BE%E5%A4%87%E5%8F%B0%E8%B4%A6%E4%BF%AE%E6%94%B9.png)

> **删除限制**：删除设备前，系统会校验该设备无关联的点检方案、点检记录、保养记录、维修记录，否则禁止删除。

[上一篇：【质量】待检任务、检验结果、缺陷记录](#article-029) · [下一篇：【设备】点检保养项目、点检保养方案](#article-031) · [返回目录](#目录)

---

<a id="article-031"></a>

## 31. 【设备】点检保养项目、点检保养方案

原文：[【设备】点检保养项目、点检保养方案](https://cloud.iocoder.cn/mes/dv/check-plan/)

设备点检及保养一般都是周期性的任务，区别在于点检的项目内容和保养的项目内容不同。点检保养配置模块由 `my-music-module-mes` 后端模块的 `dv.subject`、`dv.checkplan` 包实现，通过「项目 → 方案 → 记录」三层结构，实现设备点检和保养任务的标准化管理。

本文涉及两个子模块：

- **点检保养项目**：对具体的检查内容进行统一维护（如温度检测、润滑检查、紧固检测等），是方案的最小执行单元。
- **点检保养方案**：主要为用户提供一个模板功能，用于设置指定设备在指定周期内的点检保养项目。

本文涉及表如下图所示：

![点检保养配置模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E7%82%B9%E6%A3%80%E4%BF%9D%E5%85%BB%E9%85%8D%E7%BD%AE/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-031-_1-点检保养项目"></a>

### 1. 点检保养项目

点检保养项目，由 MesDvSubjectController 提供接口。

<a id="article-031-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_dv_subject` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '项目编码',
  `name` varchar(255) DEFAULT NULL COMMENT '项目名称',

  `type` tinyint NOT NULL COMMENT '项目类型',

  `content` varchar(500) NOT NULL COMMENT '项目内容',
  `standard` varchar(255) DEFAULT NULL COMMENT '标准',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 点检保养项目';
```

① `type` 为项目类型，字典 `mes_dv_subject_type`（点检项目/保养项目）。同一个项目只能属于一种类型。

② `content` 为项目的具体检查内容说明，`standard` 为判定标准（如"温度 ≤ 80℃"）。均为**说明性字段**，后端不参与业务逻辑判定，供点检/保养人员在前端参考。

③ `status` 为通用启用/禁用状态，枚举 CommonStatusEnum（0=开启，1=关闭）。

<a id="article-031-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 设备管理 -> 点检保养项目] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/dv/subject` 目录。

支持按项目编码、名称、类型等条件搜索，以及新增、修改、删除操作。

> **删除限制**：如果该项目已被某个点检保养方案引用（即 `mes_dv_check_plan_subject` 中存在关联记录），则不允许删除，后端会抛出 `DV_SUBJECT_USED_BY_CHECK_PLAN` 异常。需先从方案中移除该项目，再执行删除。

![管理后台 - 点检保养项目](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E7%82%B9%E6%A3%80%E4%BF%9D%E5%85%BB%E9%85%8D%E7%BD%AE/%E7%82%B9%E6%A3%80%E4%BF%9D%E5%85%BB%E9%A1%B9%E7%9B%AE.png)

<a id="article-031-_2-点检保养方案"></a>

### 2. 点检保养方案

点检保养方案，由 MesDvCheckPlanController 提供接口。

<a id="article-031-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_dv_check_plan` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '方案编码',
  `name` varchar(255) NOT NULL COMMENT '方案名称',

  `type` tinyint NOT NULL COMMENT '方案类型',

  `start_date` datetime DEFAULT NULL COMMENT '开始日期',
  `end_date` datetime DEFAULT NULL COMMENT '结束日期',
  `cycle_type` tinyint NOT NULL COMMENT '频次类型',
  `cycle_count` int NOT NULL DEFAULT '1' COMMENT '频次',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 点检保养方案';
```

① `type` 为方案类型，枚举 MesDvCheckPlanTypeEnum（1=点检，2=保养）。

② `start_date`、`end_date` 定义方案的生效时间范围。`cycle_type` 为执行频次类型，`cycle_count` 为频次数值（默认值为 1）。均为**说明性字段**，后端不基于这些字段自动触发任务，供用户规划参考。

③ `status` 为方案状态，枚举 MesDvCheckPlanStatusEnum（0=草稿，1=已启用）。

---

该表包含两个子表：

- `mes_dv_check_plan_machinery`（方案关联设备）：定义该方案适用于哪些设备。
- `mes_dv_check_plan_subject`（方案关联项目）：定义该方案包含哪些点检/保养项目。

<a id="article-031-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 设备管理 -> 点检保养方案] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/dv/checkplan` 目录。

<a id="article-031-列表"></a>

##### 列表

支持按方案编码、名称、类型、状态等条件搜索。

![管理后台 - 点检保养方案列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E7%82%B9%E6%A3%80%E4%BF%9D%E5%85%BB%E9%85%8D%E7%BD%AE/%E7%82%B9%E6%A3%80%E4%BF%9D%E5%85%BB%E6%96%B9%E6%A1%88%E5%88%97%E8%A1%A8.png)

<a id="article-031-新增"></a>

##### 新增

点击【新增】按钮，弹出方案新增表单。用户需要填写方案编码、名称、类型、周期数量、周期类型等主表字段，还可以选填开始/结束日期和备注。

新增保存后**直接关闭弹窗**并刷新列表，方案初始状态为"草稿"。此时尚不能维护关联设备和关联项目，需先保存方案后再通过【编辑】进入方案详情来维护子表。

<a id="article-031-修改"></a>

##### 修改

点击编码链接可查看方案详情；点击【编辑】按钮可进入修改表单。**仅草稿状态的方案可以编辑**，已启用的方案不允许修改。

编辑表单上方为主表字段，下方通过 `el-tabs` 展示**设备清单**和**保养项目**两个 Tab 页（仅方案已保存后才显示）：

![管理后台 - 点检保养方案修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E7%82%B9%E6%A3%80%E4%BF%9D%E5%85%BB%E9%85%8D%E7%BD%AE/%E7%82%B9%E6%A3%80%E4%BF%9D%E5%85%BB%E6%96%B9%E6%A1%88%E4%BF%AE%E6%94%B9.png)

★ **设备清单**（编辑弹窗 Tab）：由 `mes_dv_check_plan_machinery` 表存储，定义适用设备。由 MesDvCheckPlanMachineryController 提供接口。

mes_dv_check_plan_machinery 表结构

```sql
CREATE TABLE `mes_dv_check_plan_machinery` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `plan_id` bigint NOT NULL COMMENT '方案ID',

  `machinery_id` bigint NOT NULL COMMENT '设备ID',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 方案关联设备';
```

① `plan_id` 关联主表 `mes_dv_check_plan` 的 `id` 字段。

② `machinery_id` 关联 `mes_dv_machinery` 表的 `id` 字段（详见 [《【设备】设备类型、设备台账》](10-MES%20%E6%89%8B%E5%86%8C.md#article-030)）。系统在添加时会做两层唯一性校验：**同一方案内设备不可重复**；**同一设备不可同时归属多个同类型方案**（例如不能把同一台设备加入两个点检方案）。

![管理后台 - 点检保养方案修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E7%82%B9%E6%A3%80%E4%BF%9D%E5%85%BB%E9%85%8D%E7%BD%AE/%E7%82%B9%E6%A3%80%E4%BF%9D%E5%85%BB%E6%96%B9%E6%A1%88%E4%BF%AE%E6%94%B9.png)

★ **保养项目**（编辑弹窗 Tab）：由 `mes_dv_check_plan_subject` 表存储，定义包含的点检/保养项目。由 MesDvCheckPlanSubjectController 提供接口。

mes_dv_check_plan_subject 表结构

```sql
CREATE TABLE `mes_dv_check_plan_subject` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `plan_id` bigint NOT NULL COMMENT '方案ID',

  `subject_id` bigint NOT NULL COMMENT '项目ID',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 方案关联项目';
```

① `plan_id` 关联主表 `mes_dv_check_plan` 的 `id` 字段。

② `subject_id` 关联 `mes_dv_subject` 表的 `id` 字段。添加时后端会校验：项目必须存在且状态为已启用；同一方案内项目不可重复。

> **注意**：设备清单和保养项目的添加/删除操作，同样要求方案处于**草稿**状态。已启用的方案不允许增删关联设备和项目。

<a id="article-031-启用-停用-删除限制"></a>

##### 启用/停用/删除限制

方案采用"草稿 → 已启用"两阶段状态管理，各操作的前置条件如下：

| 操作 | 前置条件 | 说明 |
| --- | --- | --- |
| **编辑** | 状态 = 草稿 | 已启用的方案不可修改主表字段 |
| **删除** | 状态 = 草稿 | 已启用的方案不可删除；删除时级联清除关联设备和项目 |
| **启用** | 状态 = 草稿 + 至少关联 1 台设备 + 至少关联 1 个项目 | 启用后方案开始生效，可用于生成点检/保养记录 |
| **停用** | 状态 = 已启用 | 停用后方案回到草稿状态，可重新编辑 |
| **增删关联设备/项目** | 状态 = 草稿 | 在编辑弹窗的 Tab 中操作，已启用的方案不允许变更 |

[上一篇：【设备】设备类型、设备台账](#article-030) · [下一篇：【设备】点检记录、保养记录、维修单](#article-032) · [返回目录](#目录)

---

<a id="article-032"></a>

## 32. 【设备】点检记录、保养记录、维修单

原文：[【设备】点检记录、保养记录、维修单](https://cloud.iocoder.cn/mes/dv/check-record/)

设备执行记录模块，由 `my-music-module-mes` 后端模块的 `dv.checkrecord`、`dv.maintenrecord`、`dv.repair` 包实现。基于点检保养方案，记录每次设备点检、保养的执行结果；同时提供独立的维修工单管理。

本文涉及三个子模块：

- **点检记录**：记录某台设备的一次点检执行结果，相关人员可直接填写实际执行的结果，以及登记在点检过程中发现的缺陷异常信息。
- **保养记录**：记录某台设备的一次保养执行结果，包含各保养项目的逐项结果。
- **维修单**：当设备需要维修时，可直接起草维修单。内容主要包括维修项目及故障描述，维修完成后由验收人填写维修结果。

本文涉及表如下图所示：

![设备执行记录模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-032-_1-点检记录"></a>

### 1. 点检记录

点检记录，由 MesDvCheckRecordController 提供接口。

<a id="article-032-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_dv_check_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `plan_id` bigint DEFAULT NULL COMMENT '方案ID',
  `machinery_id` bigint NOT NULL COMMENT '设备ID',

  `check_time` datetime NOT NULL COMMENT '点检时间',
  `user_id` bigint DEFAULT NULL COMMENT '点检人',

  `status` tinyint NOT NULL DEFAULT '10' COMMENT '状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 点检记录';
```

① `plan_id` 关联 `mes_dv_check_plan` 表的 `id` 字段（详见 [《【设备】点检保养项目、点检保养方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-031)）。选填，若指定了方案，创建时系统会根据方案自动生成点检项目明细行。

② `machinery_id` 关联 `mes_dv_machinery` 表的 `id` 字段（详见 [《【设备】设备类型、设备台账》](10-MES%20%E6%89%8B%E5%86%8C.md#article-030)），必填。

③ `check_time` 为点检时间，必填。`user_id` 关联系统用户（AdminUserDO），为执行点检的人员，选填。

④ `status` 为记录状态。当前页面字典显示为（10=待点检，20=已完成），后端枚举名为 MesDvCheckRecordStatusEnum（DRAFT / FINISHED）。

---

该表包含一个子表：

- `mes_dv_check_record_line`（点检记录行）：每个检查项目的逐项结果。

<a id="article-032-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 设备管理 -> 点检记录] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/dv/checkrecord` 目录。

<a id="article-032-列表"></a>

##### 列表

支持按点检计划、设备、点检人、状态、点检时间等条件搜索。

![管理后台 - 点检记录列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E7%82%B9%E6%A3%80%E8%AE%B0%E5%BD%95%E5%88%97%E8%A1%A8.png)

<a id="article-032-新增"></a>

##### 新增

点击【新增】按钮，弹出点检记录表单。填写设备、点检计划（选填）、点检人、点检时间等主单信息后，点击【保存】。保存成功后，弹窗自动切换为编辑态，下方出现**点检项目明细**区域；如果已选择点检方案，系统会根据方案自动生成点检项目明细行。

![管理后台 - 点检记录新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E7%82%B9%E6%A3%80%E8%AE%B0%E5%BD%95%E6%96%B0%E5%A2%9E.png)

<a id="article-032-修改"></a>

##### 修改

待点检状态下点击【编辑】按钮，弹出修改表单；点击设备编码链接可查看详情。修改表单下方通过 `el-divider` 分隔展示**点检项目明细**列表。若变更了点检方案，旧明细会被删除并按新方案重新生成。

![管理后台 - 点检记录修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E7%82%B9%E6%A3%80%E8%AE%B0%E5%BD%95%E4%BF%AE%E6%94%B9.png)

★ **检查项目行**（编辑弹窗下方）：由 `mes_dv_check_record_line` 表存储。由 MesDvCheckRecordLineController 提供接口。

mes_dv_check_record_line 表结构

```sql
CREATE TABLE `mes_dv_check_record_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `record_id` bigint NOT NULL COMMENT '记录ID',

  `subject_id` bigint NOT NULL COMMENT '项目ID',

  `check_status` tinyint NOT NULL DEFAULT '1' COMMENT '检查结果',
  `check_result` varchar(500) DEFAULT NULL COMMENT '异常描述',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 点检记录行';
```

① `record_id` 关联主表 `mes_dv_check_record` 的 `id` 字段。

② `subject_id` 关联 `mes_dv_subject` 表的 `id` 字段（详见 [《【设备】点检保养项目、点检保养方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-031)）。

③ `check_status` 为检查结果，枚举 MesDvCheckResultEnum（1=正常，2=异常），自动生成时默认为"正常"。`check_result` 为异常描述，仅当检查结果为"异常"时填写。

<a id="article-032-提交"></a>

##### 提交

点检完毕后点击【提交】（`submitCheckRecord`），状态变为「已完成」。仅待点检状态可提交，且必须至少存在一条点检项目明细。

<a id="article-032-_2-保养记录"></a>

### 2. 保养记录

保养记录，由 MesDvMaintenRecordController 提供接口。用于记录每次设备保养的执行结果。

<a id="article-032-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_dv_mainten_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `plan_id` bigint DEFAULT NULL COMMENT '方案ID',

  `machinery_id` bigint NOT NULL COMMENT '设备ID',

  `mainten_time` datetime NOT NULL COMMENT '保养时间',
  `user_id` bigint DEFAULT NULL COMMENT '保养人',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 保养记录';
```

① `plan_id` 关联 `mes_dv_check_plan` 表的 `id` 字段（详见 [《【设备】点检保养项目、点检保养方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-031)），选填。

② `machinery_id` 关联 `mes_dv_machinery` 表的 `id` 字段（详见 [《【设备】设备类型、设备台账》](10-MES%20%E6%89%8B%E5%86%8C.md#article-030)），必填。

③ `mainten_time` 为保养时间，必填。`user_id` 关联系统用户（AdminUserDO），为保养人，选填（新增时默认填充当前登录用户）。

④ `status` 为记录状态，枚举 MesDvMaintenRecordStatusEnum（引用 MesOrderStatusConstants 常量）。当前页面字典显示为（0=待保养，4=已完成）。

---

该表包含一个子表：

- `mes_dv_mainten_record_line`（保养记录行）：每个保养项目的逐项结果。

<a id="article-032-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 设备管理 -> 保养记录] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/dv/maintenrecord` 目录。

<a id="article-032-列表-2"></a>

##### 列表

支持按保养计划、设备、保养人、保养时间等条件搜索。

![管理后台 - 保养记录列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E4%BF%9D%E5%85%BB%E8%AE%B0%E5%BD%95%E5%88%97%E8%A1%A8.png)

<a id="article-032-新增-2"></a>

##### 新增

点击【新增】按钮，弹出保养记录表单。填写设备、保养计划（选填）、保养人、保养时间等主单信息后，点击【保存】。保存成功后，弹窗自动切换为编辑态，下方出现**保养项目明细**区域。

> 注意：当前实现不会根据保养方案自动生成明细行，需在编辑态手工添加保养项目明细。

![管理后台 - 保养记录新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E4%BF%9D%E5%85%BB%E8%AE%B0%E5%BD%95%E6%96%B0%E5%A2%9E.png)

<a id="article-032-修改-2"></a>

##### 修改

点击设备编码链接可查看详情；待保养状态下点击【编辑】按钮进入修改表单。下图展示详情弹窗，表单下方通过 `el-divider` 分隔展示**保养项目**列表：

111

![管理后台 - 保养记录修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E4%BF%9D%E5%85%BB%E8%AE%B0%E5%BD%95%E4%BF%AE%E6%94%B9.png)

★ **保养项目行**（编辑弹窗下方）：由 `mes_dv_mainten_record_line` 表存储。由 MesDvMaintenRecordLineController 提供接口。

mes_dv_mainten_record_line 表结构

```sql
CREATE TABLE `mes_dv_mainten_record_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `record_id` bigint NOT NULL COMMENT '记录ID',
  `subject_id` bigint NOT NULL COMMENT '项目ID',

  `status` tinyint NOT NULL COMMENT '保养结果',
  `result` varchar(500) DEFAULT NULL COMMENT '异常描述',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 保养记录行';
```

① `record_id` 关联主表 `mes_dv_mainten_record` 的 `id` 字段。

② `subject_id` 关联 `mes_dv_subject` 表的 `id` 字段（详见 [《【设备】点检保养项目、点检保养方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-031)）。

③ `status` 为保养结果。当前页面字典显示为（0=异常，1=正常）。`result` 为异常描述，仅当结果为"异常"时填写。

<a id="article-032-提交-2"></a>

##### 提交

保养完毕后点击【提交】（`submitMaintenRecord`），状态变为「已完成」。仅待保养状态可提交，且必须至少存在一条保养项目明细。

<a id="article-032-_3-维修单"></a>

### 3. 维修单

维修单，由 MesDvRepairController 提供接口。用于设备故障时创建维修工单，记录故障描述、维修过程和验收结果。维修人员填写维修描述与完成日期；验收人完成验收并写入维修结果。

<a id="article-032-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_dv_repair` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '维修工单编码',
  `name` varchar(255) DEFAULT NULL COMMENT '维修工单名称',

  `machinery_id` bigint NOT NULL COMMENT '设备ID',

  `require_date` datetime DEFAULT NULL COMMENT '报修日期',
  `finish_date` datetime DEFAULT NULL COMMENT '维修完成日期',
  `confirm_date` datetime DEFAULT NULL COMMENT '验收日期',

  `result` tinyint DEFAULT NULL COMMENT '维修结果',
  `accepted_user_id` bigint DEFAULT NULL COMMENT '维修人',
  `confirm_user_id` bigint DEFAULT NULL COMMENT '验收人',

  `source_doc_type` tinyint DEFAULT NULL COMMENT '来源单据类型',
  `source_doc_id` bigint DEFAULT NULL COMMENT '来源单据ID',
  `source_doc_code` varchar(64) DEFAULT NULL COMMENT '来源单据编码',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 维修工单';
```

① `machinery_id` 关联 `mes_dv_machinery` 表的 `id` 字段（详见 [《【设备】设备类型、设备台账》](10-MES%20%E6%89%8B%E5%86%8C.md#article-030)），必填。

② `result` 为维修结果。当前页面字典显示为（1=修复成功，2=报废），由验收人在验收阶段（`finishRepair`）写入；创建和维修阶段该字段为空。

③ `accepted_user_id` 为维修人，提交时由系统自动写入当前操作人。`confirm_user_id` 为验收人，验收时由系统自动写入当前操作人。

④ `source_doc_type`、`source_doc_id`、`source_doc_code` 为来源单据预留字段，暂未使用。

⑤ `status` 为维修单状态，枚举 MesDvRepairStatusEnum（引用 MesOrderStatusConstants 常量）：

| 状态值 | 枚举名 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | PREPARE | 草稿 | 提交 |
| 1 | CONFIRMED | 维修中 | 完成维修 |
| 2 | APPROVING | 待验收 | 验收通过 / 报废 |
| 4 | FINISHED | 已确认 | — |

状态流转说明

```text
创建 ──→ 草稿(0) ──提交──→ 维修中(1) ──完成维修──→ 待验收(2) ──验收──→ 已确认(4)
```

- **创建**（`createRepair`）：填写维修单编码、名称、设备、报修日期等，创建草稿。
- **提交**（`submitRepair`）：当前操作人自动写入 `accepted_user_id` 作为维修人，状态变为"维修中"。
- **完成维修**（`confirmRepair`）：维修人填写维修完成日期（`finish_date`），状态变为"待验收"。
- **验收**（`finishRepair`）：验收人选择维修结果（修复成功/报废），系统自动写入验收人（`confirm_user_id`）和验收日期（`confirm_date`），状态变为"已确认"。

---

该表包含一个子表：

- `mes_dv_repair_line`（维修行）：记录具体的故障项。

<a id="article-032-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [MES 系统 -> 设备管理 -> 维修工单] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/dv/repair` 目录。

<a id="article-032-列表-3"></a>

##### 列表

支持按维修单编码、名称、设备、维修结果、状态等条件搜索。

![管理后台 - 维修单列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E7%BB%B4%E4%BF%AE%E5%8D%95%E5%88%97%E8%A1%A8.png)

<a id="article-032-新增-3"></a>

##### 新增

点击【新增】按钮，弹出维修单表单。填写维修单编码（可点击"生成"自动生成）、名称、设备、报修日期等主单信息后，点击【保存】。保存成功后，弹窗自动切换为编辑态，下方出现**维修项目明细**区域，可添加维修项目、故障描述等明细。

![管理后台 - 维修单新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E7%BB%B4%E4%BF%AE%E5%8D%95%E6%96%B0%E5%A2%9E.png)

<a id="article-032-修改-3"></a>

##### 修改

点击维修单编码链接可查看详情；草稿状态下点击【编辑】按钮进入修改表单。下图展示编辑表单，表单下方通过 `el-divider` 分隔展示**维修项目明细**列表：

![管理后台 - 维修单修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E7%BB%B4%E4%BF%AE%E5%8D%95%E4%BF%AE%E6%94%B9.png)

★ **故障行**（编辑弹窗下方）：由 `mes_dv_repair_line` 表存储。由 MesDvRepairLineController 提供接口。

mes_dv_repair_line 表结构

```sql
CREATE TABLE `mes_dv_repair_line` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `repair_id` bigint NOT NULL COMMENT '维修单ID',

  `subject_id` bigint DEFAULT NULL COMMENT '项目ID',

  `malfunction` varchar(500) NOT NULL COMMENT '故障描述',
  `malfunction_url` varchar(1000) DEFAULT NULL COMMENT '故障图片URL',
  `description` varchar(500) DEFAULT NULL COMMENT '维修说明',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 维修行';
```

① `repair_id` 关联主表 `mes_dv_repair` 的 `id` 字段。

② `subject_id` 关联 `mes_dv_subject` 表的 `id` 字段（选填，可关联具体的点检/保养项目，详见 [《【设备】点检保养项目、点检保养方案》](10-MES%20%E6%89%8B%E5%86%8C.md#article-031)）。

③ `malfunction` 为故障现象描述，`malfunction_url` 为故障照片。`description` 为维修说明。均为**说明性字段**，后端不参与业务逻辑判定。

<a id="article-032-提交-3"></a>

##### 提交

草稿状态下，点击列表中的【提交】按钮（或编辑弹窗内的【提交】），调用 `submitRepair`。系统自动将当前操作人写入 `accepted_user_id`（维修人），状态变为「维修中」。

<a id="article-032-完成维修"></a>

##### 完成维修

维修中状态下，列表操作列出现【完成维修】按钮。点击后弹出表单，维修人填写**维修完成日期**（`finish_date`），调用 `confirmRepair`，状态变为「待验收」。

![管理后台 - 维修单完成维修](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E7%BB%B4%E4%BF%AE%E5%8D%95%E5%AE%8C%E6%88%90%E7%BB%B4%E4%BF%AE.png)

<a id="article-032-验收"></a>

##### 验收

待验收状态下，列表操作列出现【验收】按钮。点击后弹出表单，验收人选择**维修结果**（修复成功 / 报废），调用 `finishRepair`。系统自动写入验收人（`confirm_user_id`）和验收日期（`confirm_date`），状态变为「已确认」。

![管理后台 - 维修单验收](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%89%A7%E8%A1%8C%E8%AE%B0%E5%BD%95/%E7%BB%B4%E4%BF%AE%E5%8D%95%E9%AA%8C%E6%94%B6.png)

[上一篇：【设备】点检保养项目、点检保养方案](#article-031) · [下一篇：【工具】工具类型、工装夹具台账](#article-033) · [返回目录](#目录)

---

<a id="article-033"></a>

## 33. 【工具】工具类型、工装夹具台账

原文：[【工具】工具类型、工装夹具台账](https://cloud.iocoder.cn/mes/tm/tool/)

工具管理模块，由 `my-music-module-mes` 后端模块的 `tm.tool` 包实现。管理生产过程中使用的工装夹具（如模具、治具、刀具等），跟踪工具的使用数量、可用数量和保养周期。

本文涉及两个子模块：

- **工具类型**：对工装夹具进行分类管理，并可配置该类工具的默认保养方式和保养周期。
- **工装夹具台账**：记录每件工具的基本信息、库存数量、保养状态等。

本文涉及表如下图所示：

![工具管理模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%B7%A5%E5%85%B7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%85%B7%E7%AE%A1%E7%90%86/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-033-_1-工具类型"></a>

### 1. 工具类型

工具类型，由 MesTmToolTypeController 提供接口。

<a id="article-033-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_tm_tool_type` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '类型编码',
  `name` varchar(255) NOT NULL COMMENT '类型名称',

  `code_flag` bit(1) NOT NULL DEFAULT b'1' COMMENT '是否编码管理',

  `mainten_type` tinyint DEFAULT NULL COMMENT '保养方式',
  `mainten_period` int DEFAULT NULL COMMENT '保养周期',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 工具类型';
```

① `code_flag` 标识该类型的工具**是否编码管理**。为 `true` 时，表示每一件工具独立编码追踪：前端创建工具时数量锁定为 1，工具类型表单中会展示保养配置字段（保养方式、保养周期）。为 `false` 时，工具可以批量管理（数量可大于 1），保养配置字段在工具类型表单中隐藏。注意：工具编码始终由用户手动填写或手动点击【生成】按钮调用自动编码规则生成，`code_flag` 不控制编码生成方式或只读状态。

② `mainten_type` 为默认保养方式，枚举 MesTmMaintenTypeEnum（1=定期维护，2=按使用次数维护）。`mainten_period` 为默认保养周期（定期维护时单位为天，按使用次数维护时单位为次）。工具类型表可存储默认保养配置，但当前代码未在创建工具时自动继承这两个默认值，需由用户在工具表单中手动填写。

<a id="article-033-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 工具管理 -> 工具类型设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/tm/tool/type` 目录。工具类型提供**独立的管理页面**（`index.vue`），支持搜索、分页列表、新增、编辑、删除、导出等完整管理能力。

同时，工装夹具台账页面左侧通过 `TmToolTypeList` 组件复用工具类型列表作为筛选条件。

支持新增、修改、删除操作。删除时会校验该类型是否被工具（`mes_tm_tool`）或工作站工装资源引用，若存在引用则不允许删除。

![管理后台 - 工具类型](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%B7%A5%E5%85%B7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%85%B7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%85%B7%E7%B1%BB%E5%9E%8B.png)

<a id="article-033-_2-工装夹具台账"></a>

### 2. 工装夹具台账

工装夹具台账，由 MesTmToolController 提供接口。

<a id="article-033-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_tm_tool` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) DEFAULT NULL COMMENT '工具编码',
  `name` varchar(255) NOT NULL COMMENT '工具名称',
  `brand` varchar(255) DEFAULT NULL COMMENT '品牌',
  `specification` varchar(255) DEFAULT NULL COMMENT '规格型号',

  `tool_type_id` bigint NOT NULL COMMENT '工具类型编号',

  `quantity` int NOT NULL DEFAULT '1' COMMENT '数量',
  `available_quantity` int DEFAULT NULL COMMENT '可用数量',

  `mainten_type` tinyint DEFAULT NULL COMMENT '保养维护类型',
  `next_mainten_period` int DEFAULT NULL COMMENT '下次保养周期（次数）',
  `next_mainten_date` datetime DEFAULT NULL COMMENT '下次保养日期',

  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 工具台账';
```

① `tool_type_id` 关联 `mes_tm_tool_type` 表的 `id` 字段，不可为空。`code` 为工具编码，数据库层允许为空，但应用层通过 VO 校验强制要求非空。

② `quantity` 为总数量（不可为空，默认值为 1），`available_quantity` 为当前可用数量（业务语义上表示可用库存，当前由表单直接维护，数据库层允许为空）。当工具类型的 `code_flag` 为 `true` 时，前端数量锁定为 1，新增时可用数量与数量同步。

③ `mainten_type` 为保养方式。这三个保养相关字段由表单直接维护，系统不会自动从工具类型继承或计算：使用"按使用次数维护"时填写 `next_mainten_period`（下次保养的剩余次数），使用"定期维护"时填写 `next_mainten_date`（下次保养日期）。更新时，后端会按保养方式互斥清空另一个字段（定期维护时清空 `next_mainten_period`，按次数维护时清空 `next_mainten_date`）。

④ `status` 为工具生命周期状态，枚举 MesTmToolStatusEnum（1=在库，2=领用中，3=维修中，4=报废）。新建时默认为「在库」。

<a id="article-033-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 工具管理 -> 工装夹具台账] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/tm/tool` 目录。页面左侧通过 `TmToolTypeList` 组件展示工具类型列表作为筛选条件，右侧展示工具台账列表。

<a id="article-033-列表"></a>

##### 列表

支持按工具编码、名称、品牌、型号规格、状态等条件搜索，同时可通过左侧工具类型树筛选。

![管理后台 - 工装夹具列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%B7%A5%E5%85%B7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%85%B7%E7%AE%A1%E7%90%86/%E5%B7%A5%E8%A3%85%E5%A4%B9%E5%85%B7%E5%88%97%E8%A1%A8.png)

<a id="article-033-新增-修改"></a>

##### 新增/修改

点击【新增】或【编辑】按钮，弹出工具信息表单。主要填写工具编码（可手动点击【生成】按钮调用自动编码规则生成）、名称、品牌、规格型号、工具类型、数量、保养信息等。创建成功后系统会自动生成条码。

![管理后台 - 工装夹具编辑](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E5%B7%A5%E5%85%B7%E7%AE%A1%E7%90%86/%E5%B7%A5%E5%85%B7%E7%AE%A1%E7%90%86/%E5%B7%A5%E8%A3%85%E5%A4%B9%E5%85%B7%E7%BC%96%E8%BE%91.png)

删除工具时，会校验该工具是否被批次（`mes_wm_batch`）引用，若存在引用则不允许删除。

[上一篇：【设备】点检记录、保养记录、维修单](#article-032) · [下一篇：【排班】班组设置、节假日设置](#article-034) · [返回目录](#目录)

---

<a id="article-034"></a>

## 34. 【排班】班组设置、节假日设置

原文：[【排班】班组设置、节假日设置](https://cloud.iocoder.cn/mes/cal/team/)

排班管理主要用于工厂人员的工作任务计划安排。排班基础数据模块由 `my-music-module-mes` 后端模块的 `cal.team`、`cal.holiday` 包实现，主要内容为班组人员的配置和节假日设置。

本文涉及两个子模块：

- **班组设置**：班组是具有相同岗位、工作性质和工作内容的一组人的集合，是排班计划的最小排班单位。
- **节假日设置**：用户可根据工厂的实际节假日安排设置对应年月的“上班”和“休假”状态。

本文涉及表如下图所示：

![排班基础数据模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-034-_1-班组设置"></a>

### 1. 班组设置

班组设置，由 MesCalTeamController 提供接口。

<a id="article-034-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_cal_team` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '班组编码',
  `name` varchar(255) NOT NULL COMMENT '班组名称',

  `calendar_type` tinyint NOT NULL COMMENT '班组类型',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 班组';
```

① `calendar_type` 为班组类型，字典 `mes_cal_calendar_type`，用于区分不同的排班场景。

用户可在系统的数据字典中自定义配置班组类型，然后根据实际人员情况配置每个班组的人员清单。

---

该表包含一个子表：

- `mes_cal_team_member`（班组成员）：记录班组包含的人员。

<a id="article-034-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 排班管理 -> 班组设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/cal/team` 目录。

<a id="article-034-列表"></a>

##### 列表

支持按班组编码、名称等条件搜索。

![管理后台 - 班组列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%8F%AD%E7%BB%84%E5%88%97%E8%A1%A8.png)

<a id="article-034-新增"></a>

##### 新增

点击【新增】按钮，弹出新增弹窗，仅维护班组基础信息（编码、名称、班组类型、备注），不显示班组成员 Tab。

![管理后台 - 班组新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%8F%AD%E7%BB%84%E6%96%B0%E5%A2%9E.png)

<a id="article-034-修改与详情"></a>

##### 修改与详情

点击列表中的【编辑】按钮，弹出编辑弹窗（可修改）；点击编码链接，弹出详情弹窗（只读）。编辑/详情弹窗中，表单下方通过 `el-tabs` 展示**班组成员** Tab：

![管理后台 - 班组修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E7%8F%AD%E7%BB%84%E4%BF%AE%E6%94%B9.png)

★ **班组成员**（编辑/详情弹窗下方）：由 `mes_cal_team_member` 表存储。由 MesCalTeamMemberController 提供接口。

mes_cal_team_member 表结构

```sql
CREATE TABLE `mes_cal_team_member` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `team_id` bigint NOT NULL COMMENT '班组ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 班组成员';
```

① `team_id` 关联主表 `mes_cal_team` 的 `id` 字段。

② `user_id` 关联系统用户表（AdminUserDO）。

<a id="article-034-_2-节假日设置"></a>

### 2. 节假日设置

节假日设置，由 MesCalHolidayController 提供接口。

<a id="article-034-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_cal_holiday` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `day` datetime NOT NULL COMMENT '日期',
  `type` tinyint NOT NULL COMMENT '类型',

  `remark` varchar(500) DEFAULT '' COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 节假日';
```

① `day` 为特殊日期，用于标记需要特殊处理的日期（如法定节假日、调休工作日）。排班日历生成时会结合此设置进行调整。

② `type` 为日期类型，枚举 MesCalHolidayTypeEnum（1=工作日，2=节假日）。用于标记法定节假日和调休工作日。

<a id="article-034-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 排班管理 -> 节假日设置] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/cal/holiday` 目录。

以日历视图（`el-calendar`）展示当前月份的日期，每个日期右上角标注"班"（工作日）或"休"（假期）状态。

![管理后台 - 节假日设置](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%8A%82%E5%81%87%E6%97%A5%E8%AE%BE%E7%BD%AE.png)

点击当前月份的某个日期，弹出"假期设置"弹窗，可选择该日的类型（假期 / 工作日）并填写备注。系统通过 `save` 接口（upsert 语义）保存或更新当天的类型。

![管理后台 - 节假日设置修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E8%8A%82%E5%81%87%E6%97%A5%E8%AE%BE%E7%BD%AE%E4%BF%AE%E6%94%B9.png)

[上一篇：【工具】工具类型、工装夹具台账](#article-033) · [下一篇：【排班】排班计划、排班日历](#article-035) · [返回目录](#目录)

---

<a id="article-035"></a>

## 35. 【排班】排班计划、排班日历

原文：[【排班】排班计划、排班日历](https://cloud.iocoder.cn/mes/cal/calendar/)

排班执行模块由 `my-music-module-mes` 后端模块的 `cal.plan`、`cal.calendar` 包实现。基于班组和节假日配置，编排具体的排班计划和工厂日历。

本文涉及两个子模块：

- **排班计划**：用户需要设置每个班组类型的排班方式，包括计划时间范围、轮班方式（单白班/两班倒/三班倒）、倒班周期、每个班次的开始和结束时间、参与的班组。确认后自动生成排班日历。
- **排班日历**：系统根据排班计划自动生成**班组级**的排班记录（`mes_cal_team_shift`），并以日历方式展示。页面提供「按分类」「按班组」「按个人」三种查询视图，其中"按个人"视图是根据用户所属班组投影查询该班组的排班记录，并非生成独立的个人排班表。节假日设置独立维护，当前不参与排班日历生成逻辑，仅影响查询展示时的过滤。

本文涉及表如下图所示：

![排班执行模块](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E6%89%A7%E8%A1%8C/%E8%A1%A8%E5%85%B3%E7%B3%BB.svg)

<a id="article-035-_1-排班计划"></a>

### 1. 排班计划

排班计划，由 MesCalPlanController 提供接口。

<a id="article-035-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `mes_cal_plan` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '计划编码',
  `name` varchar(255) DEFAULT NULL COMMENT '计划名称',

  `calendar_type` tinyint DEFAULT NULL COMMENT '日历类型',

  `start_date` datetime DEFAULT NULL COMMENT '开始日期',
  `end_date` datetime DEFAULT NULL COMMENT '结束日期',

  `shift_type` tinyint DEFAULT NULL COMMENT '轮班方式',
  `shift_method` tinyint DEFAULT NULL COMMENT '倒班方式',
  `shift_count` int DEFAULT NULL COMMENT '班次数量',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 排班计划';
```

① `calendar_type` 为班组类型（**管理后台必填**），用于标识该排班计划所属的班组分类。后端 `MesCalPlanSaveReqVO` 通过 `@NotNull` 校验必填，分页查询 `MesCalPlanMapper` 支持按此字段筛选，前端列表和新增/编辑表单均使用此字段。

② `start_date`、`end_date` 定义排班的生效时间范围。

③ `shift_type` 为轮班方式，枚举 MesCalShiftTypeEnum：

| 枚举值 | 名称 | 默认班次 |
| --- | --- | --- |
| 1 | 单白班 | 白班 08:00-18:00 |
| 2 | 两班倒 | 白班 08:00-20:00、夜班 20:00-08:00 |
| 3 | 三班倒 | 白班 08:00-16:00、中班 16:00-00:00、夜班 00:00-08:00 |

创建计划时，选择轮班方式后系统会自动生成默认班次设置，用户可在此基础上修改。

④ `shift_method` 为倒班方式，枚举 MesCalShiftMethodEnum（1=按季度，2=按月，3=按周，4=按天）。`shift_count` 为按天倒班时的倒班天数（如值为 2 表示每 2 天轮换一次班次）。

⑤ `status` 为计划状态，枚举 MesCalPlanStatusEnum（0=草稿，1=已确认）。确认后自动生成排班日历。

---

该表包含两个子表：

- `mes_cal_plan_shift`（班次设置）：定义每个班次的名称和时间段。
- `mes_cal_plan_team`（参与班组）：定义参与该排班计划的班组。

<a id="article-035-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [MES 系统 -> 排班管理 -> 排班计划] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/cal/plan` 目录。

<a id="article-035-列表"></a>

##### 列表

支持按计划编码、名称、状态等条件搜索。

![管理后台 - 排班计划列表](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E6%89%A7%E8%A1%8C/%E6%8E%92%E7%8F%AD%E8%AE%A1%E5%88%92%E5%88%97%E8%A1%A8.png)

<a id="article-035-新增"></a>

##### 新增

点击【新增】按钮，弹出排班计划表单。用户需要设置"计划编码"、"计划名称"、"班组类型"、"计划的开始/结束日期"、"轮班方式"、"倒班周期"。**新增时表单中不显示班次和班组 Tab**（需要先保存主表获得 `planId` 后才可见）。填写完成后点击【确定】保存主表。

![管理后台 - 排班计划新增](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E6%89%A7%E8%A1%8C/%E6%8E%92%E7%8F%AD%E8%AE%A1%E5%88%92%E6%96%B0%E5%A2%9E.png)

<a id="article-035-修改"></a>

##### 修改

保存成功后，在列表中点击编码链接查看详情，或点击【编辑】按钮进入修改态。修改弹窗下方通过 `el-tabs` 展示**班次**和**班组**两个 Tab 页，用户在此维护班次设置和参与班组：

![管理后台 - 排班计划修改](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E6%89%A7%E8%A1%8C/%E6%8E%92%E7%8F%AD%E8%AE%A1%E5%88%92%E4%BF%AE%E6%94%B9.png)

★ **班次设置**（编辑弹窗下方）：由 `mes_cal_plan_shift` 表存储，定义每个班次的具体时间。由 MesCalPlanShiftController 提供接口。

mes_cal_plan_shift 表结构

```sql
CREATE TABLE `mes_cal_plan_shift` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `plan_id` bigint NOT NULL COMMENT '计划ID',

  `sort` int DEFAULT NULL COMMENT '排序',
  `name` varchar(64) DEFAULT NULL COMMENT '班次名称',
  `start_time` varchar(10) DEFAULT NULL COMMENT '开始时间',
  `end_time` varchar(10) DEFAULT NULL COMMENT '结束时间',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 班次设置';
```

① `plan_id` 关联主表 `mes_cal_plan` 的 `id` 字段。

② `name` 为班次名称（如白班、夜班、中班）。`start_time`、`end_time` 为时间字符串（如 "08:00"、"18:00"）。

![管理后台 - 排班计划参与班组](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E6%89%A7%E8%A1%8C/%E6%8E%92%E7%8F%AD%E8%AE%A1%E5%88%92%E5%8F%82%E4%B8%8E%E7%8F%AD%E7%BB%84.png)

★ **参与班组**（编辑弹窗下方）：由 `mes_cal_plan_team` 表存储，定义哪些班组参与该计划。由 MesCalPlanTeamController 提供接口。

mes_cal_plan_team 表结构

```sql
CREATE TABLE `mes_cal_plan_team` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `plan_id` bigint NOT NULL COMMENT '计划ID',
  `team_id` bigint NOT NULL COMMENT '班组ID',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 排班参与班组';
```

① `plan_id` 关联主表 `mes_cal_plan` 的 `id` 字段。

② `team_id` 关联 `mes_cal_team` 表的 `id` 字段（详见 [《【排班】班组设置、节假日设置》](10-MES%20%E6%89%8B%E5%86%8C.md#article-034)）。

<a id="article-035-确认"></a>

##### 确认

在修改弹窗中，草稿状态的排班计划会显示【确认计划】按钮。点击后，前端会**先自动保存当前主表**（调用 `updatePlan`），再弹出二次确认框；用户确认后调用后端 `confirmPlan` 接口，该接口校验班组数量与轮班方式是否匹配（如两班倒至少需要 2 个班组），校验通过后更新状态为「已确认」，并调用 `generateTeamShiftRecords` **自动生成排班日历**（`mes_cal_team_shift`）——根据时间范围逐日循环，按倒班周期分配班组与班次的对应关系。

<a id="article-035-_2-排班日历"></a>

### 2. 排班日历

排班日历，由 MesCalCalendarController 提供接口。由排班计划确认后自动生成，展示每天、每个班组对应的班次安排。

<a id="article-035-_2-1-表结构"></a>

#### 2.1 表结构

```sql
CREATE TABLE `mes_cal_team_shift` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `plan_id` bigint NOT NULL COMMENT '计划ID',
  `team_id` bigint NOT NULL COMMENT '班组ID',
  `shift_id` bigint NOT NULL COMMENT '班次ID',

  `day` datetime NOT NULL COMMENT '日期',
  `sort` int DEFAULT NULL COMMENT '排序',

  `remark` varchar(500) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='MES 排班日历';
```

① `plan_id` 关联排班计划，`team_id` 关联班组，`shift_id` 关联班次设置。

② `day` 为具体日期。一条记录表示"某一天某个班组执行某个班次"。

<a id="article-035-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [MES 系统 -> 排班管理 -> 排班日历] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/mes/cal/calendar` 目录。

页面通过「按分类」「按班组」「按个人」三个 Tab 展示排班结果，以日历视图呈现每天的班次安排。其中"按个人"视图是根据用户所属班组查询该班组的排班记录，底层数据仍为班组级 `mes_cal_team_shift`。

![管理后台 - 排班日历](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E6%8E%92%E7%8F%AD%E7%AE%A1%E7%90%86/%E6%8E%92%E7%8F%AD%E6%89%A7%E8%A1%8C/%E6%8E%92%E7%8F%AD%E6%97%A5%E5%8E%86.png)

[上一篇：【排班】班组设置、节假日设置](#article-034) · [下一篇：移动端 MES](#article-036) · [返回目录](#目录)

---

<a id="article-036"></a>

## 36. 移动端 MES

原文：[移动端 MES](https://cloud.iocoder.cn/mes/mobile/)

友情提示

本文讲解 my-music 移动端（uni-app 版）的 MES 系统，重点说清楚两件事：MES 模块**已经提供手机端**、当前支持的**主要功能**。

- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-uniapp](https://github.com/my-musiccode/my-music-ui-admin-uniapp)，基于 `uni-app` + `Vue3` + `wot-ui` 实现，支持 H5、微信小程序等多端。
- 后端：复用 PC 端同一套 `my-music-module-mes` 模块与 `/mes/**` 接口，移动端只是换了一层 UI。

<a id="article-036-_1-移动端功能"></a>

### 1. 移动端功能

- 基础与生产：物料、客户、供应商、车间、工单、排产、报工、工艺等。
- 仓储与质量：入出库、领退料、库存、条码、批次、IQC、IPQC、OQC、RQC 等。
- 设备与排班：设备台账、点检保养、维修、班组、排班计划、工具台账等。

![MES 移动端](https://cloud.iocoder.cn/img/MES%E6%89%8B%E5%86%8C/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-036-_2-启动与发布"></a>

### 2. 启动与发布

- 启动：参考 [《快速启动【前端】》](01-%E8%90%8C%E6%96%B0%E5%BF%85%E8%AF%BB.md#article-006) 文档的「1.4 Vue3 + uni-app 版本」小节。
- 发布：参考 [《运行发布》](https://cloud.iocoder.cn/admin-uniapp/deploy) 文档。

启动完成后，在工作台选择「MES 系统」即可进入。

<a id="article-036-_3-代码位置"></a>

### 3. 代码位置

- 页面：`src/pages-mes/`、`src/pages-statistics/mes/`
- 接口：`src/api/mes/`

[上一篇：【排班】排班计划、排班日历](#article-035) · [返回目录](#目录)

