# WMS 手册

来源：[my-music-cloud 开发指南](https://cloud.iocoder.cn/)

整理日期：2026-11-03。按原站主题内文章顺序整理；图片与附件保留原站链接，联网查看。版权归原作者所有。

[返回总目录](README.md)

## 目录

1. [WMS 演示](#article-001)
2. [功能开启](#article-002)
3. [【基础】仓库](#article-003)
4. [【基础】商品、SKU、分类、品牌](#article-004)
5. [【基础】往来企业（供应商、客户）](#article-005)
6. [【库存】库存记录、流水、统计](#article-006)
7. [【单据】入库](#article-007)
8. [【单据】出库](#article-008)
9. [【单据】移库](#article-009)
10. [【单据】盘库](#article-010)
11. [【其它】WMS、MES、ERP 对比](#article-011)
12. [移动端 WMS](#article-012)


---

<a id="article-001"></a>

## 1. WMS 演示

原文：[WMS 演示](https://cloud.iocoder.cn/wms-preview/)

<a id="article-001-_1-演示地址"></a>

### 1. 演示地址

<a id="article-001-_1-1-wms-管理后台"></a>

#### 1.1 WMS 管理后台

- 演示地址：[http://dashboard-vue3.my-music.iocoder.cn/](http://dashboard-vue3.my-music.iocoder.cn/)
- 菜单："WMS 系统"下的「基础数据」「库存管理」「入库管理」「出库管理」「移库管理」「盘库管理」
- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-vue3](https://github.com/my-musiccode/my-music-ui-admin-vue3) 的 `wms` 目录，基于 Vue3 + Element Plus 实现

![管理后台](https://cloud.iocoder.cn/img/common/wms-preview.png)

<a id="article-001-_1-2-wms-后端"></a>

#### 1.2 WMS 后端

支持 Spring Boot 单体、Spring Cloud 微服务架构

- 单体仓库： [https://github.com/YunaiV/ruoyi-vue-pro](https://github.com/YunaiV/ruoyi-vue-pro) 的 `my-music-module-wms` 模块
- 微服务仓库： [https://github.com/YunaiV/my-music-cloud](https://github.com/YunaiV/my-music-cloud) 的 `my-music-module-wms` 服务

<a id="article-001-_2-wms-启动"></a>

### 2. WMS 启动

参见 [《WMS 手册 —— 功能开启》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-002) 文档，一般 3 分钟就可以启动完成。

<a id="article-001-_3-wms-交流"></a>

### 3. WMS 交流

专属交流社区，欢迎扫码加入。

![交流群](https://cloud.iocoder.cn/img/ad/zsxq_wms.png)

<a id="article-001-_4-功能描述"></a>

### 4. 功能描述

主要包含：基础数据、库存管理，以及入库 / 出库 / 移库 / 盘库四类业务单据。

![WMS 功能列表](https://cloud.iocoder.cn/img/common/wms-feature.png)

<a id="article-001-_5-表结构"></a>

### 5. 表结构

WMS 共 **16** 张表，覆盖物料主数据、库存台账与流水、出入库 / 移库 / 盘库四类业务单据，表名统一以 `wms_` 为前缀：

![WMS 全表关系](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

| 模块 | 子前缀 | 表数量 | 核心职责 |
| --- | --- | --- | --- |
| 基础数据 | `wms_warehouse` / `wms_item*` / `wms_merchant` | 6 | 仓库、商品体系（分类 / 品牌 / 商品 / SKU）、往来企业 |
| 库存管理 | `wms_inventory*` | 2 | 当前库存数量记录（按 `仓库 + SKU` 聚合）+ 库存变更流水 |
| 入库单 | `wms_receipt_order*` | 2 | 生产 / 采购 / 退货 / 归还 四类入库，共主表 + 明细 |
| 出库单 | `wms_shipment_order*` | 2 | 退货 / 销售 / 生产 三类出库，共主表 + 明细 |
| 移库单 | `wms_movement_order*` | 2 | 同公司内不同仓库间转移物料（主表 + 明细） |
| 盘库单 | `wms_check_order*` | 2 | 实物盘点后调整账面库存差异（主表 + 明细） |

<a id="article-001-_5-1-基础数据"></a>

#### 5.1 基础数据

为库存与单据业务提供主数据支撑，包括仓库、商品体系（分类、品牌、商品、SKU）、往来企业（供应商、客户）。

- [《【基础】仓库》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-003)
- [《【基础】商品、SKU、分类、品牌》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-004)
- [《【基础】往来企业（供应商、客户）》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-005)

<a id="article-001-_5-2-库存管理"></a>

#### 5.2 库存管理

按 `仓库 + SKU` 维度记录当前库存数量，所有出入库 / 移库 / 盘库单据完成时通过库存事务统一写入流水。首页报表基于库存记录与流水聚合关键指标。

- [《【库存】库存记录、流水、统计》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006)

<a id="article-001-_5-3-单据管理"></a>

#### 5.3 单据管理

四类业务单据：

- **入库单**（`wms_receipt_order*`）：生产 / 采购 / 退货 / 归还四类，共用主表 + 明细。
- **出库单**（`wms_shipment_order*`）：退货 / 销售 / 生产三类，共用主表 + 明细。
- **移库单**（`wms_movement_order*`）：同公司内不同仓库间转移物料，完成时一次性写入 OUT + IN 两笔库存事务。
- **盘库单**（`wms_check_order*`）：实物盘点对比账面后，按差异写入 ADJUST 库存事务对齐账实。
- [《【单据】入库》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-007)
- [《【单据】出库》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-008)
- [《【单据】移库》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-009)
- [《【单据】盘库》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-010)

<a id="article-001-_6-选型参考"></a>

### 6. 选型参考

my-music 体系内 WMS、MES、ERP 三个模块均涉及"库存"与"出入库单据"，业务边界与技术深度差异较大。选型纠结时可参阅：

- [《【其它】WMS、MES、ERP 对比》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-011)

[下一篇：功能开启](#article-002) · [返回目录](#目录)

---

<a id="article-002"></a>

## 2. 功能开启

原文：[功能开启](https://cloud.iocoder.cn/wms/build/)

进度说明：

- 管理后台，请使用 [https://gitee.com/my-musiccode/my-music-ui-admin-vue3](https://gitee.com/my-musiccode/my-music-ui-admin-vue3) 仓库的 `master` 分支
- 后端项目，请使用 [https://gitee.com/zhijiantianya/my-music-cloud](https://gitee.com/zhijiantianya/my-music-cloud) 仓库的 `master`（JDK8）、`master-jdk17`（JDK17/21）或 `master-jdk25`（JDK25）分支

WMS 系统，后端由 `my-music-module-wms` 模块实现，前端由 `my-music-ui-admin-vue3` 的 `wms` 目录实现。

只需要启动 `my-music-module-wms` 服务，就可以使用 WMS 的功能。步骤如下：

- 第一步，导入 WMS 系统的 SQL 数据库脚本
- 第二步，启动服务，确认功能是否生效

<a id="article-002-_1-1-第一步-导入-sql"></a>

### 1.1 第一步，导入 SQL

点击 [`wms.sql.zip`](https://t.zsxq.com/bq609) 下载附件，解压出 SQL 文件，然后导入到数据库中。如下图所示：

友情提示：↑↑↑ wms.sql 是可以点击下载的！ ↑↑↑

重要说明：该 SQL 仅芋道星球成员可使用和商用，否则视为侵权（索赔 100 万，永久追溯）【下载即视为同意】。

![导入数据库](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

以 `wms_` 作为前缀的表，就是 WMS 模块的表，一共 **16** 张，按业务模块分为：

| 子前缀 | 模块 | 表数量 |
| --- | --- | --- |
| `wms_warehouse` / `wms_item*` / `wms_merchant` | 基础数据 | 6 |
| `wms_inventory*` | 库存管理 | 2 |
| `wms_receipt_order*` | 入库单 | 2 |
| `wms_shipment_order*` | 出库单 | 2 |
| `wms_movement_order*` | 移库单 | 2 |
| `wms_check_order*` | 盘库单 | 2 |

<a id="article-002-_1-2-第二步-启动服务"></a>

### 1.2 第二步，启动服务

① 运行该服务的 `WmsServerApplication` 启动类，看到 `"Started WmsServerApplication in 5.963 seconds (JVM running for 6.253)"` 说明开启成功。

② 然后，访问前端的 WMS 菜单，确认功能是否生效。如下图所示：

![确认功能是否生效](https://cloud.iocoder.cn/img/common/wms-preview.png)

至此，我们就成功开启了 WMS 的功能 🙂

<a id="article-002-_2-全局说明"></a>

### 2. 全局说明

① 入库 / 出库 / 移库 / 盘库四类业务单据的**单据编号**，由前端在新增时按 `前缀 + 月日 + 4 位随机数` 默认生成（入库 `RK`、出库 `CK`、移库 `YK`、盘库 `PK`，如 `RK05151234`），允许用户手动修改，由后端校验唯一性。

② 上述四类单据均为「**主子表**」结构。先新增主表记录，保存后弹窗自动切换为编辑模式，再在弹窗中维护明细子表。

③ 单据统一采用「**草稿 → 已完成 / 已作废**」两阶段状态流转：草稿阶段为单据起草，可自由编辑；**"完成"操作**才触发库存事务，将变更写入 `wms_inventory`（当前库存）与 `wms_inventory_history`（流水），同时把单据状态置为"已完成"。

④ 首页基础报表（`WMS 系统 -> 首页`）由 WmsHomeStatisticsController 提供，**直接聚合** `wms_inventory` 与 `wms_inventory_history` 的关键指标输出，不写入新表。

[上一篇：WMS 演示](#article-001) · [下一篇：【基础】仓库](#article-003) · [返回目录](#目录)

---

<a id="article-003"></a>

## 3. 【基础】仓库

原文：[【基础】仓库](https://cloud.iocoder.cn/wms/md/warehouse/)

仓库是 WMS 的最基础主数据，库存与所有出入库 / 移库 / 盘库单据都挂载在仓库上。当前版本库存维度仅到 `仓库 + SKU`，不引入库区与库位（详见 [《功能开启》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-002) ⑤）。

仓库模块由 `my-music-module-wms` 后端模块的 `md.warehouse` 包实现，前端实现在 `@/views/wms/md/warehouse` 目录。

<a id="article-003-_1-仓库"></a>

### 1. 仓库

仓库，由 WmsWarehouseController 提供接口。

<a id="article-003-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_warehouse` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(20) NOT NULL COMMENT '仓库编号',
  `name` varchar(50) NOT NULL COMMENT '仓库名称',

  `sort` int NOT NULL COMMENT '排序',
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 仓库';
```

① `code` 仓库编号，**新增时由用户填写**，**全局唯一**。前端表单提供【生成】按钮，调用工具函数 `generateWmsCode('W')`（`@/views/wms/utils/constants.ts`）按 `W + 8 位随机数字` 默认填充（如 `W12345678`），允许手动修改。后端 WmsWarehouseServiceImpl 的 `validateWarehouseCodeUnique` 方法校验唯一。

为什么编号在前端生成

工具注释说明："由前端在表单【生成】按钮上调用，避免后端兜底生成造成编号不可控。" 同一工具函数还为商品（`I`）、SKU（`S`）、往来企业（`M`）等基础数据提供前缀化编号，详见 [《【基础】商品、SKU、分类、品牌》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-004)。

② `name` 仓库名称，**全局唯一**，由 WmsWarehouseServiceImpl 的 `validateWarehouseNameUnique` 方法校验。

<a id="article-003-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [WMS 系统 -> 基础数据 -> 仓库管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/wms/md/warehouse` 目录。

支持按「仓库名称」「仓库编号」筛选；列表展示仓库名称、仓库编号、备注、排序、创建时间，以及修改 / 删除操作。

![仓库列表](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E4%BB%93%E5%BA%93/%E4%BB%93%E5%BA%93%E5%88%97%E8%A1%A8.png)

<a id="article-003-新增-修改"></a>

##### 新增 / 修改

新增 / 修改通过弹窗 `WarehouseForm.vue` 完成，表单仅 4 个字段：仓库名称、仓库编号（带【生成】按钮）、排序、备注。

![仓库表单](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E4%BB%93%E5%BA%93/%E4%BB%93%E5%BA%93%E8%A1%A8%E5%8D%95.png)

<a id="article-003-_1-3-仓库选择器"></a>

#### 1.3 仓库选择器

`WarehouseSelect.vue`（`@/views/wms/md/warehouse/components/WarehouseSelect.vue`）是单据主单与明细行选择仓库的**统一下拉组件**，通过 `/wms/warehouse/simple-list` 接口加载全量仓库，本地按"仓库名称"模糊过滤。入库 / 出库 / 移库 / 盘库各篇文档不再重复说明此组件。

[上一篇：功能开启](#article-002) · [下一篇：【基础】商品、SKU、分类、品牌](#article-004) · [返回目录](#目录)

---

<a id="article-004"></a>

## 4. 【基础】商品、SKU、分类、品牌

原文：[【基础】商品、SKU、分类、品牌](https://cloud.iocoder.cn/wms/md/item/)

WMS 物料体系由 4 张表组成，对应 3 个独立菜单 + 1 张子表：

- **商品**（`wms_item`）+ **SKU**（`wms_item_sku`，子表）：一个商品对应至少 1 个 SKU，在商品管理弹窗中同步维护。
- **商品分类**（`wms_item_category`）：树形结构，作为商品左侧筛选树和分类下拉来源。
- **商品品牌**（`wms_item_brand`）：单表 CRUD，作为商品下拉来源。

物料体系模块由 `my-music-module-wms` 后端模块的 `md.item` 包实现，前端实现在 `@/views/wms/md/item` 目录。

<a id="article-004-_1-商品-与-sku"></a>

### 1. 商品 与 SKU

商品由 WmsItemController 提供接口，SKU 子表由 WmsItemSkuController 提供接口。SKU 没有独立菜单，统一在商品管理弹窗下方的子表中维护。

<a id="article-004-_1-1-商品表结构"></a>

#### 1.1 商品表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(20) NOT NULL COMMENT '商品编号',
  `name` varchar(60) NOT NULL COMMENT '商品名称',
  `unit` varchar(20) DEFAULT NULL COMMENT '商品单位',

  `category_id` bigint NOT NULL COMMENT '商品分类编号',
  `brand_id` bigint DEFAULT NULL COMMENT '商品品牌编号',

  `remark` varchar(255) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 商品';
```

① `code` 商品编号，**全局唯一**。前端表单提供【生成】按钮，调用 `generateWmsCode('I')` 按 `I + 8 位随机数字` 默认填充（如 `I12345678`），允许手动修改。

② `name` 商品名称，**全局唯一**。

③ `category_id` 关联 `wms_item_category` 表，**必填**；`brand_id` 关联 `wms_item_brand` 表，**可空**。两者均在保存时由 WmsItemServiceImpl 校验存在。

---

该表包含一个子表：

- `wms_item_sku`（SKU 子表）：在新增 / 编辑弹窗中同步维护，**每个商品至少 1 个 SKU**（由 WmsItemSkuServiceImpl 的 `validateItemSkuList` 强校验）。

<a id="article-004-_1-2-sku-子表表结构"></a>

#### 1.2 SKU 子表表结构

```sql
CREATE TABLE `wms_item_sku` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `item_id` bigint NOT NULL COMMENT '商品编号',

  `name` varchar(255) NOT NULL COMMENT '规格名称',
  `code` varchar(64) DEFAULT NULL COMMENT '规格编号',
  `bar_code` varchar(64) DEFAULT NULL COMMENT '条码',

  `length` decimal(10,2) DEFAULT NULL COMMENT '长（cm）',
  `width` decimal(10,2) DEFAULT NULL COMMENT '宽（cm）',
  `height` decimal(10,2) DEFAULT NULL COMMENT '高（cm）',

  `gross_weight` decimal(14,3) DEFAULT NULL COMMENT '毛重（kg）',
  `net_weight` decimal(14,3) DEFAULT NULL COMMENT '净重（kg）',

  `cost_price` decimal(14,2) DEFAULT NULL COMMENT '成本价（元）',
  `selling_price` decimal(14,2) DEFAULT NULL COMMENT '销售价（元）',

  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 商品 SKU';
```

① `item_id` 关联 `wms_item` 表的 `id` 字段。

② `name` 规格名称（如"黑色 / XL"），**同一商品下不重复**（由 `validateItemSkuList` 校验）。

③ `code` 规格编号，前端【生成】按钮调 `generateWmsCode('S')`（如 `S12345678`）；`bar_code` 条码可选，前端【生成】按钮调 `generateWmsCode()`（无前缀，纯 8 位随机数字，符合条码业务习惯）。

④ 长 / 宽 / 高 / 毛重 / 净重 / 成本价 / 销售价均**可空**，未填值则列表中该字段不展示。

<a id="article-004-_1-3-管理后台"></a>

#### 1.3 管理后台

对应 [WMS 系统 -> 基础数据 -> 商品管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/wms/md/item` 目录。

页面左侧是商品分类树（`ItemCategoryTree.vue`），点击节点筛选**该分类及其所有子分类**下的商品（递归收集分类 id 由 WmsItemCategoryServiceImpl 的 `getSelfAndChildItemCategoryIdList` 实现）；右侧是搜索栏 + 列表。支持按「商品编号」「商品名称」「商品品牌」筛选。

列表按 **SKU** 维度展开 —— 同一商品的多个 SKU 共享同一行的"商品信息"列（通过前端 `spanMethod` 合并单元格），便于一眼看清单个商品下的全部规格、价格、尺寸。

![商品列表](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%95%86%E5%93%81/%E5%95%86%E5%93%81%E5%88%97%E8%A1%A8.png)

<a id="article-004-新增-修改"></a>

##### 新增 / 修改

新增 / 修改通过弹窗 `ItemForm.vue` 完成（宽 1200px）：上半部分是商品基础信息（名称、分类、编号 + 生成、单位、品牌、备注），下半部分是**可增删的 SKU 子表**（每行：规格名称、编号 + 生成、条码 + 生成、长宽高、毛净重、成本价 / 销售价）。整单提交时，WmsItemServiceImpl 在同一事务内处理商品与 SKU：

- **新增**：先插入商品主表，再批量插入 SKU 列表。
- **修改**：先更新商品主表，再用 `diffList` 对比新老 SKU 列表，分别执行新增 / 修改 / 删除。

![商品表单](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%95%86%E5%93%81/%E5%95%86%E5%93%81%E8%A1%A8%E5%8D%95.png)

> 无论是用户在弹窗里删 SKU 行、还是整商品被删除，WmsItemSkuServiceImpl 的 `validateItemSkuUnused` 都会校验 SKU 未被库存或入库 / 出库 / 移库 / 盘库单据明细引用，否则拒绝删除。

<a id="article-004-_1-4-sku-选择器"></a>

#### 1.4 SKU 选择器

`ItemSkuSelect.vue`（`@/views/wms/md/item/sku/components/ItemSkuSelect.vue`）是入库 / 出库 / 盘库单据明细行选择 SKU 的**统一弹窗组件**（不是下拉，而是宽 80% 的 Dialog 表格），通过 `/wms/item-sku/page` 接口服务端分页 + 服务端筛选加载，支持按"商品名称 / 商品编号 / 规格名称 / 规格编号 / 条码"5 个字段搜索。

打开方式：`open(selectedIds, options)`，其中：

- `selectedIds`：已在业务明细中使用的 SKU 编号数组，**勾选框置灰禁用**，避免重复添加同一 SKU 到同一单据。
- `options.multiple`：`true`（默认）多选；`false` 单选 —— 单选时双击行直接 emit 并关闭弹窗。
- `options.preselectDisabled`：是否回显已禁用 SKU 的勾选状态。

跨页勾选状态通过组件内部 `selectedMap` 维护，翻页 / 搜索后仍保留之前页面的勾选。入库 / 出库 / 盘库各篇文档不再重复说明此组件。

<a id="article-004-_2-商品分类"></a>

### 2. 商品分类

商品分类是**树形**结构（自关联 `parent_id`），由 WmsItemCategoryController 提供接口。商品管理菜单左侧的分类树即来源于此。

<a id="article-004-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_item_category` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `parent_id` bigint NOT NULL DEFAULT '0' COMMENT '父级编号（0 = 根）',

  `code` varchar(64) NOT NULL COMMENT '分类编号',
  `name` varchar(64) NOT NULL COMMENT '分类名称',
  `sort` int NOT NULL DEFAULT '0' COMMENT '排序',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 商品分类';
```

① `parent_id` 父级编号，`0` 表示根节点；递归层级不限。WmsItemCategoryServiceImpl 的 `validateParentCategory` 在保存时校验：不能把自己设为父分类、父分类必须存在、修改时不能让父分类变成自己的子分类（防止环路）。

② `code` 分类编号，**全局唯一**；`name` 分类名称，**同 `parent_id` 下唯一**（兄弟节点之间不重，跨父节点允许同名）。

③ 枚举 `status`（`CommonStatusEnum`：0 = 开启，1 = 关闭）。

<a id="article-004-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [WMS 系统 -> 基础数据 -> 商品分类] 菜单，对应 `@/views/wms/md/item/category` 目录。

支持按「分类编号」「分类名称」「分类状态」筛选。

![商品分类列表](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%95%86%E5%93%81/%E5%95%86%E5%93%81%E5%88%86%E7%B1%BB%E5%88%97%E8%A1%A8.png)

新增 / 修改通过弹窗 `ItemCategoryForm.vue` 完成，表单字段：上级分类、分类编号、分类名称、显示排序、状态。

![商品分类表单](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%95%86%E5%93%81/%E5%95%86%E5%93%81%E5%88%86%E7%B1%BB%E8%A1%A8%E5%8D%95.png)

> 删除分类需同时满足：**无子分类** + **该分类下无商品**，否则拒绝删除。

<a id="article-004-_2-3-分类选择器与分类树"></a>

#### 2.3 分类选择器与分类树

商品分类对外暴露两个前端组件，都通过 `/wms/item-category/simple-list` 接口加载全量数据并按 `parentId` 在前端构建树：

- `ItemCategorySelect.vue`（`@/views/wms/md/item/category/components/ItemCategorySelect.vue`）：树形**下拉**（`el-tree-select`），默认展开全部、`check-strictly` 允许只选父节点，用于**商品表单**选所属分类。
- `ItemCategoryTree.vue`（`@/views/wms/md/item/category/components/ItemCategoryTree.vue`）：左侧**树面板**（`el-tree`），带名称搜索框、支持点击同一节点取消选中、暴露 `reset` / `setCurrent` 方法，用于**商品列表**左侧筛选树。

两者均无需在使用方写额外加载代码，挂载即用。

<a id="article-004-_3-商品品牌"></a>

### 3. 商品品牌

商品品牌由 WmsItemBrandController 提供接口，是物料体系里最简单的基础数据：单表 3 个业务字段。

<a id="article-004-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_item_brand` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `code` varchar(64) NOT NULL COMMENT '品牌编号',
  `name` varchar(64) NOT NULL COMMENT '品牌名称',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 商品品牌';
```

① `code` 品牌编号 与 `name` 品牌名称均**全局唯一**。

<a id="article-004-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [WMS 系统 -> 基础数据 -> 商品品牌] 菜单，对应 `@/views/wms/md/item/brand` 目录。

支持按「品牌编号」「品牌名称」筛选。

![商品品牌列表](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%95%86%E5%93%81/%E5%95%86%E5%93%81%E5%93%81%E7%89%8C%E5%88%97%E8%A1%A8.png)

新增 / 修改通过弹窗 `ItemBrandForm.vue` 完成，表单仅品牌编号（带【生成】按钮）、品牌名称 2 个字段。

![商品品牌表单](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%95%86%E5%93%81/%E5%95%86%E5%93%81%E5%93%81%E7%89%8C%E8%A1%A8%E5%8D%95.png)

> 删除品牌时若有商品引用该品牌，拒绝删除。

<a id="article-004-_3-3-品牌选择器"></a>

#### 3.3 品牌选择器

`ItemBrandSelect.vue`（`@/views/wms/md/item/brand/components/ItemBrandSelect.vue`）是品牌下拉的**统一组件**（`el-select`），挂载时通过 `/wms/item-brand/simple-list` 加载全量品牌，本地按"品牌名称"模糊过滤。用于商品搜索栏、商品表单，以及后续入库 / 出库等单据搜索时的品牌筛选。

[上一篇：【基础】仓库](#article-003) · [下一篇：【基础】往来企业（供应商、客户）](#article-005) · [返回目录](#目录)

---

<a id="article-005"></a>

## 5. 【基础】往来企业（供应商、客户）

原文：[【基础】往来企业（供应商、客户）](https://cloud.iocoder.cn/wms/md/merchant/)

往来企业是 WMS 与外部往来对象（供应商、客户）的统一主数据，由一张表承载两种角色：

- **入库**类单据（采购入库、退货入库等）关联**供应商**。
- **出库**类单据（销售出库等）关联**客户**。
- 实际业务中存在**既是客户又是供应商**的对象（如外协厂商），通过 `type` 字段第三个枚举值"客户/供应商"覆盖。

往来企业模块由 `my-music-module-wms` 后端模块的 `md.merchant` 包实现，前端实现在 `@/views/wms/md/merchant` 目录。

<a id="article-005-_1-往来企业"></a>

### 1. 往来企业

往来企业，由 WmsMerchantController 提供接口。

<a id="article-005-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_merchant` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `code` varchar(20) NOT NULL COMMENT '往来企业编号',
  `name` varchar(60) NOT NULL COMMENT '往来企业名称',
  `type` tinyint NOT NULL COMMENT '往来企业类型',

  `level` varchar(10) DEFAULT NULL COMMENT '级别',

  `bank_name` varchar(255) DEFAULT NULL COMMENT '开户行',
  `bank_account` varchar(40) DEFAULT NULL COMMENT '银行账户',

  `address` varchar(200) DEFAULT NULL COMMENT '地址',
  `contact` varchar(30) DEFAULT NULL COMMENT '联系人',
  `mobile` varchar(13) DEFAULT NULL COMMENT '手机号',
  `telephone` varchar(13) DEFAULT NULL COMMENT '座机号',
  `email` varchar(50) DEFAULT NULL COMMENT 'Email',

  `remark` varchar(255) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 往来企业';
```

① `code` 往来企业编号，**全局唯一**。前端表单提供【生成】按钮，调用 `generateWmsCode('M')` 按 `M + 8 位随机数字` 默认填充（如 `M12345678`），允许手动修改。

② `name` 往来企业名称，**全局唯一**。

③ 枚举 `WmsMerchantTypeEnum`（1 = 客户，2 = 供应商，3 = 客户/供应商）。`type = 3` 用于既是采购供应商又是销售客户的对象（如外协厂商）。

<a id="article-005-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [WMS 系统 -> 基础数据 -> 往来企业] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/wms/md/merchant` 目录。

支持按「往来企业编号」「往来企业名称」「往来企业类型」筛选；列表展示编号、名称、类型、级别、联系人、备注，以及修改 / 删除操作。

![往来企业列表](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%BE%80%E6%9D%A5%E4%BC%81%E4%B8%9A/%E5%BE%80%E6%9D%A5%E4%BC%81%E4%B8%9A%E5%88%97%E8%A1%A8.png)

<a id="article-005-新增-修改"></a>

##### 新增 / 修改

新增 / 修改通过弹窗 `MerchantForm.vue` 完成（宽 1000px），按 6 行 × 2 列布局展示 12 个字段：往来企业编号（带【生成】按钮）、往来企业名称、往来企业类型、级别、开户行、银行账户、地址、联系人、手机号、座机号、Email、备注。除编号 / 名称 / 类型必填外，其余字段均可空。

![往来企业表单](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%9F%BA%E7%A1%80%E6%95%B0%E6%8D%AE/%E5%BE%80%E6%9D%A5%E4%BC%81%E4%B8%9A/%E5%BE%80%E6%9D%A5%E4%BC%81%E4%B8%9A%E8%A1%A8%E5%8D%95.png)

> 删除时若该企业被任何入库 / 出库单据引用过，拒绝删除（WmsMerchantServiceImpl 的 `validateMerchantUnused` 通过 `@Lazy` 反查 ReceiptOrderService / ShipmentOrderService）。

<a id="article-005-_1-3-往来企业选择器"></a>

#### 1.3 往来企业选择器

`MerchantSelect.vue`（`@/views/wms/md/merchant/components/MerchantSelect.vue`）是单据选择往来企业的**统一下拉组件**，通过 `/wms/merchant/simple-list?types=` 接口加载可选列表，本地按"企业名称"模糊过滤。

通过 `supplier` / `customer` 两个 props 控制可选范围（基于 `@/views/wms/utils/constants.ts` 的 `SupplierMerchantTypeList` / `CustomerMerchantTypeList`）：

| 调用方 | props | types 过滤 | 可选范围 |
| --- | --- | --- | --- |
| 入库单据 | `supplier` | `[2, 3]` | 供应商、客户/供应商 |
| 出库单据 | `customer` | `[1, 3]` | 客户、客户/供应商 |
| 其他场景 | 都不传 | 不过滤 | 全部 |

后端在保存出 / 入库单据时，分别由 WmsMerchantServiceImpl 的 `validateSupplierMerchantExists` / `validateCustomerMerchantExists` 二次校验所选往来企业的 `type` 满足要求，避免前端绕过类型限制。入库 / 出库各篇文档不再重复说明此组件。

[上一篇：【基础】商品、SKU、分类、品牌](#article-004) · [下一篇：【库存】库存记录、流水、统计](#article-006) · [返回目录](#目录)

---

<a id="article-006"></a>

## 6. 【库存】库存记录、流水、统计

原文：[【库存】库存记录、流水、统计](https://cloud.iocoder.cn/wms/inventory/)

库存模块由 **2 张数据表** + 1 个事务服务组成，对应下文 3 节：

- §1 **库存记录**（`wms_inventory` 表）：按 `仓库 + SKU` 聚合的**实时**数量。用户**只读**，无直接 CRUD 接口。
- §2 **库存流水**（`wms_inventory_history` 表）：每次库存变更明细，记录变化前 / 后 / 差量 + 来源单据。
- §3 **库存事务**（WmsInventoryServiceImpl）：统一封装库存变更逻辑，对外暴露两个核心方法 `changeInventory` 与 `checkInventory`，被入库 / 出库 / 移库 / 盘库各类单据完成时调用，**同事务**写库存记录 + 流水。

库存模块由 `my-music-module-wms` 后端模块的 `inventory` 与 `home` 包实现，前端实现在 `@/views/wms/inventory` 与 `@/views/wms/home` 目录。文末另有 §4 [首页统计](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_4-首页统计)，基于上述两张表聚合输出 dashboard 指标，不写入新表。

<a id="article-006-_1-库存记录"></a>

### 1. 库存记录

库存记录，由 WmsInventoryController 提供接口（`/wms/inventory`）。仅暴露 `/page` 与 `/list` 两个**只读**查询接口，没有 create / update / delete —— 库存数量统一由库存事务在单据完成时写入。

<a id="article-006-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_inventory` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `sku_id` bigint NOT NULL COMMENT '商品 SKU 编号',
  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',

  `quantity` decimal(14,3) NOT NULL DEFAULT '0.000' COMMENT '库存数量',

  `remark` varchar(255) DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_sku_warehouse` (`sku_id`, `warehouse_id`)
) ENGINE=InnoDB COMMENT='WMS 库存';
```

① `sku_id` + `warehouse_id` 组合**唯一索引**：每个 SKU 在每个仓库下只有一行库存记录。首次出现的组合，由库存事务自动插入 `quantity = 0` 的行（详见 [§3 库存事务](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_3-库存事务)）。

② `quantity` 库存数量，**系统自动维护**，用户无法直接修改。仅由库存事务在单据完成时批量更新。

<a id="article-006-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [WMS 系统 -> 库存管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/wms/inventory/index` 目录。

页面提供「仓库」「商品」两种**统计维度**切换（`el-radio-group`），切换后列表的列顺序随之调整：

- **仓库维度**：仓库 → 商品 → 规格 → 库存（合并仓库 / 商品的重复单元格）。
- **商品维度**：商品 → 规格 → 仓库 → 库存。

支持按仓库、商品名 / 编号、规格名 / 编号筛选，并提供「过滤掉库存为 0 的商品」复选框（接口参数 `onlyPositiveQuantity`）。

![库存记录列表（仓库维度）](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98/%E5%BA%93%E5%AD%98%E8%AE%B0%E5%BD%95%E5%88%97%E8%A1%A8-%E4%BB%93%E5%BA%93%E7%BB%B4%E5%BA%A6.png)

![库存记录列表（商品维度）](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98/%E5%BA%93%E5%AD%98%E8%AE%B0%E5%BD%95%E5%88%97%E8%A1%A8-%E5%95%86%E5%93%81%E7%BB%B4%E5%BA%A6.png)

<a id="article-006-_1-3-库存选择器"></a>

#### 1.3 库存选择器

`InventorySelect.vue`（`@/views/wms/inventory/components/InventorySelect.vue`）是**出库 / 移库**单据明细行选择"可用库存"的统一弹窗组件（宽 80% Dialog）。与商品 SKU 选择器（[§1.4 SKU 选择器](11-WMS%20%E6%89%8B%E5%86%8C.md#article-004-_1-4-sku-选择器)）的关键差异：

| 维度 | SKU 选择器（`ItemSkuSelect.vue`） | 库存选择器（`InventorySelect.vue`） |
| --- | --- | --- |
| 数据源 | `wms_item_sku`（全量 SKU） | `wms_inventory`（按 `仓库 + SKU` 的库存行，且仅取 `quantity > 0`） |
| 使用场景 | 入库（加库存）、盘库（手工添加首次出现的 SKU 行） | 出库、移库 —— 必须基于现有库存的"扣减 / 转移"类操作 |
| props | 无强制依赖 | `warehouseId` **必填**，未传则提示"请先选择仓库" |
| 返回字段 | SKU 全属性 | SKU + 仓库 + `availableQuantity`（可用库存） |

> 盘库另有「**导入仓库库存**」按钮（调 `InventoryApi.getInventoryList`）一次性拉取仓库全部余额作为账面快照，详见 [《【单据】盘库》§1.4 新增](11-WMS%20%E6%89%8B%E5%86%8C.md#article-010-新增)。

出库 / 移库篇文档不再重复说明此组件。

<a id="article-006-_2-库存流水"></a>

### 2. 库存流水

库存流水，由 WmsInventoryHistoryController 提供接口。每次库存变更（无论入 / 出 / 移 / 盘）都会写一条流水；盘库无盈亏时**不写流水**。

<a id="article-006-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_inventory_history` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `sku_id` bigint NOT NULL COMMENT '商品 SKU 编号',
  `quantity` decimal(14,3) NOT NULL COMMENT '库存变化数量',
  `before_quantity` decimal(14,3) NOT NULL COMMENT '变化前数量',
  `after_quantity` decimal(14,3) NOT NULL COMMENT '变化后数量',

  `price` decimal(14,2) DEFAULT NULL COMMENT '单价',
  `total_price` decimal(14,2) DEFAULT NULL COMMENT '变化金额',
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',

  `order_id` bigint NOT NULL COMMENT '单据编号',
  `order_no` varchar(64) NOT NULL COMMENT '单据号',
  `order_type` tinyint NOT NULL COMMENT '单据类型',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 库存流水';
```

① **库存维度**字段：`warehouse_id` + `sku_id` 锁定变更目标；`quantity` 为本次变化量（出库为负、入库为正），`before_quantity` / `after_quantity` 为变化前后数量，方便审计与对账。

② **单价备注**字段：`price` 是本次变更时的单价（入库取采购价、出库取销售价等，由单据传入），`total_price` 是本次变更金额（`price × quantity`），便于聚合金额维度报表。

③ **来源单据**字段：`order_id` / `order_no` / `order_type` 三元组定位流水来自哪张单据。`order_type` 枚举 `WmsOrderTypeEnum`（1 = 入库，2 = 出库，3 = 移库，4 = 盘库）。**移库**单据完成时会写**两条**流水（OUT 源仓库 + IN 目标仓库），通过相同的 `order_id` 关联。

<a id="article-006-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [WMS 系统 -> 库存管理 -> 库存流水] 菜单，对应 `@/views/wms/inventory/history` 目录。

支持按单据类型、单据号、仓库、商品名 / 编号、规格名 / 编号、操作时间范围筛选；列表展示单据号、单据类型、商品 / 规格信息、仓库、变化前后数量、单价、金额。

![库存流水列表](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98/%E5%BA%93%E5%AD%98%E6%B5%81%E6%B0%B4%E5%88%97%E8%A1%A8.png)

<a id="article-006-_3-库存事务"></a>

### 3. 库存事务

库存事务是 WMS 的核心机制，所有库存变更都必须经过它，保证「库存记录」与「库存流水」**强一致**。由 WmsInventoryServiceImpl 统一实现，对外暴露两个方法：

- `changeInventory(reqDTO)`：通用变更，被入库 / 出库 / 移库单据完成时调用。
- `checkInventory(reqDTO)`：盘库专用调整，被盘库单据完成时调用。

两个方法都在 `@Transactional` 内执行，单据完成 / 库存写入 / 流水追加同一事务保证原子性。

<a id="article-006-_3-1-通用变更-changeinventory"></a>

#### 3.1 通用变更：`changeInventory`

入库 / 出库 / 移库的单据明细统一打包为 `WmsInventoryChangeReqDTO`（含 `orderId` / `orderNo` / `orderType` + 明细列表），明细传入正负 `quantity`（入库为正、出库为负）。流程：

1. **库存行按需创建**（`getOrCreateInventoryList`）：按明细的 `(sku_id, warehouse_id)` 去重后，查询已存在的库存行；缺失的行执行 `INSERT quantity = 0`，并发冲突（`DuplicateKeyException` 命中唯一索引）时回查已存在的行。
2. **行锁加锁**（`SELECT ... FOR UPDATE`）：按库存行 `id` 批量加锁，避免 `quantity` 并发计算错乱。
3. **内存计算 + 充足校验**：逐条 `afterQuantity = beforeQuantity + quantity`，若结果 `< 0` 抛 `INVENTORY_QUANTITY_NOT_ENOUGH` 异常（异常消息携带商品名、规格名、仓库、当前库存、试图扣减数量）。
4. **批量写库存**：`updateBatch` 一次性覆盖所有变更后的 `quantity`。
5. **批量写流水**：每条明细生成一条 `wms_inventory_history`，由 `WmsInventoryHistoryServiceImpl.createInventoryHistoryList` 批量插入。

> 移库单据是**同一次调用**传入两条明细：源仓库 `quantity` 为负 + 目标仓库 `quantity` 为正，因此自然写两条流水。

<a id="article-006-_3-2-盘库调整-checkinventory"></a>

#### 3.2 盘库调整：`checkInventory`

盘库单据"完成"时，将实物盘点数量调整为账面新值。流程：

1. **账面快照校验**：盘库明细在草稿阶段已抓取的账面 `quantity`，完成时通过 `SELECT ... FOR UPDATE` 重新读取，对比传入的快照值。如果账面在草稿期间被其他单据改动过，抛 `CHECK_ORDER_INVENTORY_CHANGED`，提示用户重新盘库（避免覆盖期间他人正常入 / 出的差量）。
2. **无盈亏跳过**：`beforeQuantity == checkQuantity` 时不更新库存、也不写流水。
3. **有盈亏写流水**：`afterQuantity = checkQuantity`，差量 `quantity = afterQuantity - beforeQuantity` 写入 `wms_inventory_history`（`order_type = 4`），同时批量 `UPDATE` 库存为新值。

<a id="article-006-_4-首页统计"></a>

### 4. 首页统计

「首页统计」是 [WMS 系统 -> WMS 首页] 的 dashboard 报表，基于 §1 §2 两张表聚合输出，**不写入新表**；与左侧「库存管理」菜单的 `wms_inventory` 列表查询不是同一个东西。

首页统计由 WmsHomeStatisticsController 提供（`/wms/home-statistics`），对应 `@/views/wms/home` 目录。页面顶部提供仓库下拉（`WarehouseSelect.vue`）+ 刷新按钮，下方分 3 块组件展示。

![首页统计](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98/%E9%A6%96%E9%A1%B5%E7%BB%9F%E8%AE%A1.png)

<a id="article-006-_4-1-单据汇总"></a>

#### 4.1 单据汇总

接口 `/wms/home-statistics/order-summary?warehouseId=`，按入库 / 出库 / 移库 / 盘库 4 类单据汇总当日 / 当月数量。前端组件 `WmsHomeOrderSummaryCards.vue`，渲染为 4 张卡片。

<a id="article-006-_4-2-单据趋势"></a>

#### 4.2 单据趋势

接口 `/wms/home-statistics/order-trend?days=7&warehouseId=`，参数 `days` 校验范围 `[1, 90]`，默认 7。返回每天每种单据的完成数量。前端组件 `WmsHomeOrderTrendChart.vue`，渲染为多折线图。

<a id="article-006-_4-3-库存汇总"></a>

#### 4.3 库存汇总

接口 `/wms/home-statistics/inventory-summary?goodsLimit=5&warehouseLimit=8&warehouseId=`，参数 `goodsLimit`（默认 5，范围 `[1, 20]`）控制商品 TOP N，`warehouseLimit`（默认 8，范围 `[1, 20]`）控制仓库 TOP N。前端组件 `WmsHomeInventoryCharts.vue`，渲染为两张图（商品 TOP / 仓库 TOP）。

[上一篇：【基础】往来企业（供应商、客户）](#article-005) · [下一篇：【单据】入库](#article-007) · [返回目录](#目录)

---

<a id="article-007"></a>

## 7. 【单据】入库

原文：[【单据】入库](https://cloud.iocoder.cn/wms/order/receipt/)

入库单是 WMS 接收物料入库的业务凭证，由主表 + 明细子表两张表实现，通过 `type` 字段区分 4 种入库场景，所有类型共用同一套状态机与库存事务逻辑（详见 [《【库存】库存记录、流水、统计》§3 库存事务](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_3-库存事务)）。

入库单模块由 `my-music-module-wms` 后端模块的 `order.receipt` 包实现，前端实现在 `@/views/wms/order/receipt` 目录。

<a id="article-007-_1-入库单"></a>

### 1. 入库单

入库单，由 WmsReceiptOrderController 提供接口（`/wms/receipt-order`）；明细子表由 WmsReceiptOrderDetailController 提供接口。

<a id="article-007-_1-1-主表表结构"></a>

#### 1.1 主表表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_receipt_order` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `no` varchar(64) NOT NULL COMMENT '入库单号',

  `type` tinyint NOT NULL COMMENT '入库类型',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '入库状态',

  `merchant_id` bigint DEFAULT NULL COMMENT '供应商编号',

  `order_time` datetime NOT NULL COMMENT '单据日期',
  `biz_order_no` varchar(64) DEFAULT NULL COMMENT '业务单号',
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',

  `total_quantity` decimal(14,3) DEFAULT NULL COMMENT '总数量',
  `total_price` decimal(14,2) DEFAULT NULL COMMENT '总金额',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_no` (`no`)
) ENGINE=InnoDB COMMENT='WMS 入库单';
```

① `no` 入库单号，**新增时由前端默认按 `RK + 月日 + 4 位随机数` 生成**（详见 [《功能开启》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-002) ①），允许手动修改，由后端 `validateReceiptOrderNoUnique` 校验全局唯一。

② 枚举 `type` 入库类型（`WmsReceiptOrderTypeEnum`），4 个值共用同一套状态机与库存事务逻辑：

| 值 | 类型 | 业务场景 |
| --- | --- | --- |
| 100 | 生产入库 | 产线产出半成品 / 成品入库 |
| 101 | 采购入库 | 从供应商采购物料入库（最常见） |
| 102 | 退货入库 | 客户退货回到仓库 |
| 103 | 归还入库 | 借出 / 暂存物料归还入库 |

③ 枚举 `status` 入库状态（`WmsOrderStatusEnum`：0 = 草稿，4 = 已完成，5 = 已作废）。详见 [§1.3 状态流转](11-WMS%20%E6%89%8B%E5%86%8C.md#article-007-_1-3-状态流转)。

④ `merchant_id` 关联 `wms_merchant` 表，**可空**（如生产入库无供应商）。传入时由 WmsMerchantServiceImpl 的 `validateSupplierMerchantExists` 校验类型必须为供应商或客户/供应商（详见 [《【基础】往来企业》§1.3](11-WMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-3-往来企业选择器)）。

⑤ `total_quantity` / `total_price` 总数量与总金额，**保存时由后端 `fillReceiptOrderTotal` 按明细自动汇总写入**，不需要前端传入。

---

该表包含一个子表：

- `wms_receipt_order_detail`（入库明细）：在新增 / 编辑弹窗的明细 Tab 中维护，至少 1 条（完成入库时由 `validateReceiptOrderDetailListExists` 强校验，抛 `RECEIPT_ORDER_DETAIL_REQUIRED`）。

<a id="article-007-_1-2-明细子表结构"></a>

#### 1.2 明细子表结构

```sql
CREATE TABLE `wms_receipt_order_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `order_id` bigint NOT NULL COMMENT '入库单编号',
  `sku_id` bigint NOT NULL COMMENT '商品 SKU 编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',

  `quantity` decimal(14,3) NOT NULL COMMENT '入库数量',
  `price` decimal(14,2) DEFAULT NULL COMMENT '单价',
  `total_price` decimal(14,2) DEFAULT NULL COMMENT '行金额',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 入库单明细';
```

① `order_id` 关联主表的 `id` 字段。

② `sku_id` 入库 SKU，**新增时由用户从 SKU 选择器选择**（详见 [《【基础】商品、SKU、分类、品牌》§1.4](11-WMS%20%E6%89%8B%E5%86%8C.md#article-004-_1-4-sku-选择器)），保存时由 WmsItemSkuServiceImpl 校验 SKU 存在。

③ `warehouse_id` 仓库编号，**从主表继承的冗余字段**（保存时由 `buildReceiptOrderDetailList` 直接取主表 `warehouseId` 写入），便于按仓库聚合明细查询。

④ `quantity` 入库数量，必填且 `> 0`。`price` 单价、`total_price` 行金额均可空：若前端未传 `total_price`，由 `fillDetailTotalPrice` 自动按 `price × quantity` 计算填回。

<a id="article-007-_1-3-状态流转"></a>

#### 1.3 状态流转

入库单生命周期由 WmsReceiptOrderServiceImpl 控制，所有状态迁移使用乐观锁（`updateByIdAndStatus(id, expectedStatus, newStatus)`）防止并发。状态枚举 `WmsOrderStatusEnum`：

| 状态值 | 枚举 | 说明 | 可执行操作 |
| --- | --- | --- | --- |
| 0 | `PREPARE` | 草稿 | 编辑、完成入库、作废、删除 |
| 4 | `FINISHED` | 已完成 | — |
| 5 | `CANCELED` | 已作废 | 删除 |

状态流转说明

```text
创建 ──→ 草稿(0) ──完成入库──→ 已完成(4)（终态，写库存 + 流水）
              │
              └──作废──→ 已作废(5)（终态，不动库存）
```

- **创建**（`createReceiptOrder`）：创建入库单，初始状态为草稿；同事务内插入明细。
- **修改**（`updateReceiptOrder`）：仅草稿可改；明细通过 `diffList` 对比新老列表，分别 insert / update / delete。
- **完成入库**（`completeReceiptOrder`）：草稿 → 已完成。校验明细存在、CAS 翻状态、调用 [WmsInventoryServiceImpl 的 `changeInventory`](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_3-1-通用变更-changeinventory) 写入库存（明细 `quantity` 取正数 → 入库）并批量写流水（`order_type = 1` 入库单）。
- **作废**（`cancelReceiptOrder`）：草稿 → 已作废。CAS 翻状态，不动库存。
- **删除**（`deleteReceiptOrder`）：仅 **草稿** 或 **已作废** 可删；已完成单据不可删，避免破坏流水审计链。

<a id="article-007-_1-4-管理后台"></a>

#### 1.4 管理后台

对应 [WMS 系统 -> 入库管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/wms/order/receipt` 目录。

<a id="article-007-列表"></a>

##### 列表

支持按入库单号、业务单号、单据状态、仓库、供应商、单据日期、入库类型、数量范围、总金额范围、创建 / 更新人、创建 / 更新时间共 11 类条件筛选。列表展示入库单号、入库类型、单据日期、仓库、供应商、总数量、总金额、状态、创建 / 更新人，以及修改 / 删除 / 打印操作（完成入库 / 作废按钮在编辑弹窗底部，详见下方小节）。

仓库下拉用 [`WarehouseSelect.vue`](11-WMS%20%E6%89%8B%E5%86%8C.md#article-003-_1-3-仓库选择器)，供应商下拉用 [`MerchantSelect.vue supplier`](11-WMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-3-往来企业选择器)（限定为供应商或客户/供应商）。

![入库单列表](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%85%A5%E5%BA%93/%E5%85%A5%E5%BA%93%E5%8D%95%E5%88%97%E8%A1%A8.png)

<a id="article-007-新增"></a>

##### 新增

通过弹窗 `ReceiptOrderForm.vue` 完成。表单上半部分是单据基础信息（入库单号 + 自动生成、入库类型、单据日期、仓库、供应商、业务单号、备注），下半部分是明细子表（SKU 选择器 + 入库数量 + 单价 + 行金额，可增删行）。保存成功后弹窗自动切换为编辑模式（参考 [《功能开启》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-002) ②）。

![入库单新增](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%85%A5%E5%BA%93/%E5%85%A5%E5%BA%93%E5%8D%95%E6%96%B0%E5%A2%9E.png)

<a id="article-007-修改"></a>

##### 修改

弹窗结构与新增相同，仅在草稿状态下可打开。提交时仅修改主表的明细 diff，主表通过乐观锁防止并发踩到已完成 / 已作废状态（抛 `RECEIPT_ORDER_STATUS_NOT_PREPARE`）。

<a id="article-007-完成入库"></a>

##### 完成入库

编辑弹窗底部的「完成入库」按钮触发（仅草稿状态显示）。前端先做脏检查：若表单有改动则先调 `updateReceiptOrder` 保存，再调 `/wms/receipt-order/complete?id=`。后端在同一事务内：① CAS 翻状态为已完成；② 调用 `changeInventory` 写入库存与流水（详见 [《【库存】库存记录、流水、统计》§3.1](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_3-1-通用变更-changeinventory)）。完成后单据进入终态，不能再编辑 / 作废。

<a id="article-007-作废"></a>

##### 作废

编辑弹窗底部的「作废」按钮触发（仅草稿状态显示），二次确认后调 `/wms/receipt-order/cancel?id=`。作废后单据进入终态，但可被删除。

<a id="article-007-_1-5-库存影响"></a>

#### 1.5 库存影响

完成入库时调用 `inventoryService.changeInventory` 写入库存与流水：

- **库存记录**：按明细的 `(sku_id, warehouse_id)` 找到或创建 `wms_inventory` 行，`quantity` 增加明细入库数量。
- **库存流水**：每条明细写一条 `wms_inventory_history`，`order_type = 1`（入库单），`quantity` 为正数，关联 `order_id` / `order_no`。

库存事务的并发安全（行锁、按需创建库存行）由库存事务统一处理，本篇不重复说明。

<a id="article-007-_2-网页打印"></a>

### 2. 网页打印

`ReceiptOrderPrint.vue`（`@/views/wms/order/receipt/ReceiptOrderPrint.vue`）通过 `v-print` 指令将单据渲染为可打印 HTML：

- **页头**：标题"入库单" + 右上角的入库单号 **CODE39 条码**（`Barcode` 组件）。
- **基础信息**：3 列网格展示入库单号、入库类型、仓库、状态、单据日期、供应商、业务单号、总数量、总金额，以及创建 / 更新人 + 时间、备注。
- **明细表格**：商品信息、规格信息、数量、单价、金额 5 列。

通过列表行 "打印" 按钮触发，仅渲染当前单据，不依赖单据状态。

![入库单网页打印](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%85%A5%E5%BA%93/%E5%85%A5%E5%BA%93%E5%8D%95%E7%BD%91%E9%A1%B5%E6%89%93%E5%8D%B0.png)

[上一篇：【库存】库存记录、流水、统计](#article-006) · [下一篇：【单据】出库](#article-008) · [返回目录](#目录)

---

<a id="article-008"></a>

## 8. 【单据】出库

原文：[【单据】出库](https://cloud.iocoder.cn/wms/order/shipment/)

出库单是 WMS 发出物料的业务凭证，由主表 + 明细子表两张表实现，通过 `type` 字段区分 3 种出库场景，所有类型共用同一套状态机与库存事务逻辑（详见 [《【库存】库存记录、流水、统计》§3 库存事务](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_3-库存事务)）。

整体结构与 [《【单据】入库》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-007) 高度同构，差异点：

- **关联往来企业**：出库关联**客户**（`type` 为客户或客户/供应商），入库关联供应商。
- **明细选 SKU**：出库必须基于已有库存，用 [`InventorySelect.vue` 库存选择器](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_1-3-库存选择器)（仅含 `quantity > 0` 的库存行）；入库可用 [`ItemSkuSelect.vue` SKU 选择器](11-WMS%20%E6%89%8B%E5%86%8C.md#article-004-_1-4-sku-选择器)。
- **库存事务方向**：完成出库时明细 `quantity` 取**负数**写入库存事务，触发扣减并由库存事务在内存计算时校验 `afterQuantity ≥ 0`。

出库单模块由 `my-music-module-wms` 后端模块的 `order.shipment` 包实现，前端实现在 `@/views/wms/order/shipment` 目录。

<a id="article-008-_1-出库单"></a>

### 1. 出库单

出库单，由 WmsShipmentOrderController 提供接口（`/wms/shipment-order`）；明细子表由 WmsShipmentOrderDetailController 提供接口。

<a id="article-008-_1-1-主表表结构"></a>

#### 1.1 主表表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_shipment_order` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `no` varchar(64) NOT NULL COMMENT '出库单号',

  `type` tinyint NOT NULL COMMENT '出库类型',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '出库状态',

  `merchant_id` bigint DEFAULT NULL COMMENT '客户编号',

  `order_time` datetime NOT NULL COMMENT '单据日期',
  `biz_order_no` varchar(64) DEFAULT NULL COMMENT '业务单号',
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',

  `total_quantity` decimal(14,3) DEFAULT NULL COMMENT '总数量',
  `total_price` decimal(14,2) DEFAULT NULL COMMENT '总金额',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_no` (`no`)
) ENGINE=InnoDB COMMENT='WMS 出库单';
```

① `no` 出库单号，**新增时由前端默认按 `CK + 月日 + 4 位随机数` 生成**（详见 [《功能开启》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-002) ①），允许手动修改，由后端 `validateShipmentOrderNoUnique` 校验全局唯一。

② 枚举 `type` 出库类型（`WmsShipmentOrderTypeEnum`），3 个值共用同一套状态机与库存事务逻辑：

| 值 | 类型 | 业务场景 |
| --- | --- | --- |
| 200 | 退货出库 | 给供应商退货 |
| 201 | 销售出库 | 销售发货给客户（最常见） |
| 202 | 生产出库 | 领料给产线消耗 |

③ `status` 与入库单共用 `WmsOrderStatusEnum`（0 = 草稿，4 = 已完成，5 = 已作废）。

④ `merchant_id` 关联 `wms_merchant` 表，**可空**（如生产出库无客户）。传入时由 WmsMerchantServiceImpl 的 `validateCustomerMerchantExists` 校验类型必须为客户或客户/供应商。

⑤ `total_quantity` / `total_price` 保存时由后端 `fillShipmentOrderTotal` 按明细自动汇总写入。

---

该表包含一个子表：

- `wms_shipment_order_detail`（出库明细）：在新增 / 编辑弹窗中维护，至少 1 条（完成出库时由 `validateShipmentOrderDetailListExists` 强校验）。

<a id="article-008-_1-2-明细子表结构"></a>

#### 1.2 明细子表结构

```sql
CREATE TABLE `wms_shipment_order_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `order_id` bigint NOT NULL COMMENT '出库单编号',
  `sku_id` bigint NOT NULL COMMENT '商品 SKU 编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',

  `quantity` decimal(14,3) NOT NULL COMMENT '出库数量',
  `price` decimal(14,2) DEFAULT NULL COMMENT '单价',
  `total_price` decimal(14,2) DEFAULT NULL COMMENT '行金额',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 出库单明细';
```

字段结构与 [入库明细表](11-WMS%20%E6%89%8B%E5%86%8C.md#article-007-_1-2-明细子表结构) 完全一致：`order_id` 关联主表、`sku_id` 出库 SKU、`warehouse_id` 从主表继承的冗余字段、`quantity` / `price` / `total_price` 数量金额。

唯一差异在前端：SKU 必须**从库存选择器中选择**（仅 `quantity > 0` 的 SKU + 仓库行），且 `quantity` 不能超过可用库存。

<a id="article-008-_1-3-状态流转"></a>

#### 1.3 状态流转

与入库单 [§1.3](11-WMS%20%E6%89%8B%E5%86%8C.md#article-007-_1-3-状态流转) **完全一致**（共用 `WmsOrderStatusEnum`，4 个操作方法签名同形）：

| 状态 | 值 | 可执行操作 |
| --- | --- | --- |
| 草稿 | 0 | 编辑、完成出库、作废、删除 |
| 已完成 | 4 | — |
| 已作废 | 5 | 删除 |

四个核心操作方法：**创建**（`createShipmentOrder`）、**修改**（`updateShipmentOrder`）、**完成出库**（`completeShipmentOrder`）、**作废**（`cancelShipmentOrder`）。状态机迁移全部使用 `updateByIdAndStatus(id, expectedStatus, newStatus)` 乐观锁。

删除操作 `deleteShipmentOrder` 只允许在 **草稿** 或 **已作废** 状态下执行。

<a id="article-008-_1-4-管理后台"></a>

#### 1.4 管理后台

对应 [WMS 系统 -> 出库管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/wms/order/shipment` 目录。

<a id="article-008-列表"></a>

##### 列表

搜索条件、列表展示结构与入库单一致，仅"供应商"换为"客户"（用 [`MerchantSelect.vue customer`](11-WMS%20%E6%89%8B%E5%86%8C.md#article-005-_1-3-往来企业选择器) 限定为客户或客户/供应商）、"入库类型"换为"出库类型"。

![出库单列表](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%87%BA%E5%BA%93/%E5%87%BA%E5%BA%93%E5%8D%95%E5%88%97%E8%A1%A8.png)

<a id="article-008-新增"></a>

##### 新增

通过弹窗 `ShipmentOrderForm.vue` 完成。表单上半部分是单据基础信息（出库单号 + 自动生成、出库类型、单据日期、仓库、客户、业务单号、备注），下半部分是明细子表。

明细行的 SKU 选择通过 [`InventorySelect.vue` 库存选择器](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_1-3-库存选择器)弹出，**必须先选仓库**才能打开（否则提示"请先选择仓库"），所选 SKU 自动带入"可用库存"作为出库数量上限。

![出库单新增](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%87%BA%E5%BA%93/%E5%87%BA%E5%BA%93%E5%8D%95%E6%96%B0%E5%A2%9E.png)

<a id="article-008-修改"></a>

##### 修改

弹窗结构与新增相同，仅在草稿状态下可打开。明细的 SKU 选择器同样必须先有仓库；切换仓库会清空已有明细。

<a id="article-008-完成出库"></a>

##### 完成出库

编辑弹窗底部的「完成出库」按钮触发（仅草稿状态显示）。前端先做脏检查：若表单有改动则先调 `updateShipmentOrder` 保存，再调 `/wms/shipment-order/complete?id=`。后端在同一事务内：① CAS 翻状态为已完成；② 调用 `changeInventory` **扣减库存**（明细 `quantity` 取负、`total_price` 同步取负）。若库存不足，库存事务抛 `INVENTORY_QUANTITY_NOT_ENOUGH` 异常并整单回滚，单据保持草稿状态。

<a id="article-008-作废"></a>

##### 作废

编辑弹窗底部的「作废」按钮触发（仅草稿状态显示），二次确认后调 `/wms/shipment-order/cancel?id=`。作废后单据进入终态，可被删除。

<a id="article-008-_1-5-库存影响"></a>

#### 1.5 库存影响

完成出库时调用 `inventoryService.changeInventory` 写入库存与流水：

- **库存记录**：按明细的 `(sku_id, warehouse_id)` 锁定 `wms_inventory` 行，`quantity` 扣减明细出库数量。若 `afterQuantity < 0` 抛错回滚。
- **库存流水**：每条明细写一条 `wms_inventory_history`，`order_type = 2`（出库单），`quantity` 为**负数**，`total_price` 同步取负。

<a id="article-008-_2-网页打印"></a>

### 2. 网页打印

`ShipmentOrderPrint.vue`（`@/views/wms/order/shipment/ShipmentOrderPrint.vue`）通过 `v-print` 指令将单据渲染为可打印 HTML：

- **页头**：标题"出库单" + 右上角的出库单号 **CODE39 条码**。
- **基础信息**：3 列网格展示出库单号、出库类型、仓库、状态、单据日期、客户、业务单号、总数量、总金额，以及创建 / 更新人 + 时间、备注。
- **明细表格**：商品信息、规格信息、数量、单价、金额 5 列。

![出库单网页打印](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E5%87%BA%E5%BA%93/%E5%87%BA%E5%BA%93%E5%8D%95%E7%BD%91%E9%A1%B5%E6%89%93%E5%8D%B0.png)

[上一篇：【单据】入库](#article-007) · [下一篇：【单据】移库](#article-009) · [返回目录](#目录)

---

<a id="article-009"></a>

## 9. 【单据】移库

原文：[【单据】移库](https://cloud.iocoder.cn/wms/order/movement/)

移库单用于将物料从**源仓库**转移到**目标仓库**，由主表 + 明细子表两张表实现。与入库 / 出库的关键差异：

- **双仓库**：主表同时记录 `source_warehouse_id`（源）和 `target_warehouse_id`（目标），源 ≠ 目标由后端 `validateMovementOrderSaveData` 校验（抛 `MOVEMENT_ORDER_WAREHOUSE_SAME`）。
- **库存事务一次两条流水**：完成移库时一条单据明细拆为 OUT（源仓库负数）+ IN（目标仓库正数）两条 `WmsInventoryChangeReqDTO.Item` 一并提交，库存事务在同一事务内写入两条 `wms_inventory_history`（同 `order_id`、同 `order_no`、`order_type = 3`）。
- **无往来企业**：移库是内部库存调拨，无需关联供应商或客户。

移库单模块由 `my-music-module-wms` 后端模块的 `order.movement` 包实现，前端实现在 `@/views/wms/order/movement` 目录。

<a id="article-009-_1-移库单"></a>

### 1. 移库单

移库单，由 WmsMovementOrderController 提供接口（`/wms/movement-order`）；明细子表由 WmsMovementOrderDetailController 提供接口。

<a id="article-009-_1-1-主表表结构"></a>

#### 1.1 主表表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_movement_order` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `no` varchar(64) NOT NULL COMMENT '移库单号',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '移库状态',

  `order_time` datetime NOT NULL COMMENT '单据日期',
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',

  `source_warehouse_id` bigint NOT NULL COMMENT '来源仓库编号',
  `target_warehouse_id` bigint NOT NULL COMMENT '目标仓库编号',

  `total_quantity` decimal(14,3) DEFAULT NULL COMMENT '总数量',
  `total_price` decimal(14,2) DEFAULT NULL COMMENT '总金额',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_no` (`no`)
) ENGINE=InnoDB COMMENT='WMS 移库单';
```

① `no` 移库单号，**新增时由前端默认按 `YK + 月日 + 4 位随机数` 生成**（详见 [《功能开启》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-002) ①），允许手动修改，由后端校验全局唯一。

② `source_warehouse_id` / `target_warehouse_id` 分别关联 `wms_warehouse` 表，**保存时校验两者不相等**（同仓库内的物料调整不算移库，应由其他单据处理）。两个仓库的存在性也都会校验。

③ `status` 共用 `WmsOrderStatusEnum`（0 = 草稿，4 = 已完成，5 = 已作废）。

④ `total_quantity` / `total_price` 保存时由后端 `fillMovementOrderTotal` 按明细自动汇总写入。

---

该表包含一个子表：

- `wms_movement_order_detail`（移库明细）：在新增 / 编辑弹窗中维护，至少 1 条（完成移库时由 `validateMovementOrderDetailListExists` 强校验）。

<a id="article-009-_1-2-明细子表结构"></a>

#### 1.2 明细子表结构

```sql
CREATE TABLE `wms_movement_order_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `order_id` bigint NOT NULL COMMENT '移库单编号',
  `sku_id` bigint NOT NULL COMMENT '商品 SKU 编号',

  `source_warehouse_id` bigint NOT NULL COMMENT '来源仓库编号',
  `target_warehouse_id` bigint NOT NULL COMMENT '目标仓库编号',

  `quantity` decimal(14,3) NOT NULL COMMENT '移库数量',
  `price` decimal(14,2) DEFAULT NULL COMMENT '单价',
  `total_price` decimal(14,2) DEFAULT NULL COMMENT '行金额',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 移库单明细';
```

① `order_id` 关联主表的 `id` 字段。

② `sku_id` 移库 SKU，**新增时由用户从库存选择器选择**（详见 [《【库存】库存记录、流水、统计》§1.3](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_1-3-库存选择器)），且必须基于**源仓库**的可用库存，不能超过库存余量。

③ `source_warehouse_id` / `target_warehouse_id` 均为**从主表继承的冗余字段**，便于按仓库聚合明细查询。

<a id="article-009-_1-3-状态流转"></a>

#### 1.3 状态流转

与入库 / 出库单一致，共用 `WmsOrderStatusEnum`：

| 状态 | 值 | 可执行操作 |
| --- | --- | --- |
| 草稿 | 0 | 编辑、完成移库、作废、删除 |
| 已完成 | 4 | — |
| 已作废 | 5 | 删除 |

四个核心操作方法：**创建**（`createMovementOrder`）、**修改**（`updateMovementOrder`）、**完成移库**（`completeMovementOrder`）、**作废**（`cancelMovementOrder`）。

<a id="article-009-_1-4-管理后台"></a>

#### 1.4 管理后台

对应 [WMS 系统 -> 移库管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/wms/order/movement` 目录。

<a id="article-009-列表"></a>

##### 列表

支持按移库单号、单据状态、来源仓库、目标仓库、单据日期、数量范围、总金额范围、创建 / 更新人、创建 / 更新时间筛选。列表展示移库单号、来源仓库、目标仓库、单据日期、总数量、总金额、状态等。

![移库单列表](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E7%A7%BB%E5%BA%93/%E7%A7%BB%E5%BA%93%E5%8D%95%E5%88%97%E8%A1%A8.png)

<a id="article-009-新增"></a>

##### 新增

通过弹窗 `MovementOrderForm.vue` 完成。表单上半部分是单据基础信息（移库单号 + 自动生成、单据日期、来源仓库、目标仓库、备注），下半部分是明细子表（SKU + 移库数量 + 单价 + 行金额）。

明细的 SKU 通过 [`InventorySelect.vue` 库存选择器](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_1-3-库存选择器) 选择，弹窗传入**来源仓库**作为 `warehouseId`，只能选源仓库下 `quantity > 0` 的 SKU。

![移库单新增](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E7%A7%BB%E5%BA%93/%E7%A7%BB%E5%BA%93%E5%8D%95%E6%96%B0%E5%A2%9E.png)

<a id="article-009-修改"></a>

##### 修改

弹窗结构与新增相同，仅在草稿状态下可打开。切换来源 / 目标仓库会清空已有明细，避免数据错位。

<a id="article-009-完成移库"></a>

##### 完成移库

编辑弹窗底部的「完成移库」按钮触发（仅草稿状态显示）。前端先做脏检查：若表单有改动则先调 `updateMovementOrder` 保存，再调 `/wms/movement-order/complete?id=`。后端在同一事务内：① CAS 翻状态为已完成；② 调用 `changeInventory` 提交 OUT + IN 两笔事务，源仓库扣减、目标仓库增加。若源仓库库存不足整单回滚。

<a id="article-009-作废"></a>

##### 作废

编辑弹窗底部的「作废」按钮触发（仅草稿状态显示），二次确认后调 `/wms/movement-order/cancel?id=`。作废后单据进入终态，可被删除。

<a id="article-009-_1-5-库存影响"></a>

#### 1.5 库存影响

完成移库时调用 `inventoryService.changeInventory` 一次性写入**两条** `wms_inventory_history`：

- **OUT 流水**：`warehouse_id = source_warehouse_id`，`quantity` 为**负数**，扣减源仓库 `wms_inventory`。
- **IN 流水**：`warehouse_id = target_warehouse_id`，`quantity` 为**正数**，增加目标仓库 `wms_inventory`。

两条流水通过相同的 `order_id` / `order_no` / `order_type = 3` 关联同一张移库单。

> 实现细节：service 的 `changeInventory` 方法把每条明细在内存中拆成两个 `WmsInventoryChangeReqDTO.Item` 一并入参，库存事务按统一流程处理（详见 [《【库存】库存记录、流水、统计》§3.1](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_3-1-通用变更-changeinventory)）。

<a id="article-009-_2-网页打印"></a>

### 2. 网页打印

`MovementOrderPrint.vue`（`@/views/wms/order/movement/MovementOrderPrint.vue`）通过 `v-print` 指令将单据渲染为可打印 HTML：

- **页头**：标题"移库单" + 右上角的移库单号 **CODE39 条码**。
- **基础信息**：3 列网格展示移库单号、来源仓库、目标仓库、状态、单据日期、总数量、总金额、创建 / 更新人 + 时间、备注。
- **明细表格**：商品信息、规格信息、数量、单价、金额 5 列。

![移库单网页打印](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E7%A7%BB%E5%BA%93/%E7%A7%BB%E5%BA%93%E5%8D%95%E7%BD%91%E9%A1%B5%E6%89%93%E5%8D%B0.png)

[上一篇：【单据】出库](#article-008) · [下一篇：【单据】盘库](#article-010) · [返回目录](#目录)

---

<a id="article-010"></a>

## 10. 【单据】盘库

原文：[【单据】盘库](https://cloud.iocoder.cn/wms/order/check/)

盘库单用于实物盘点后调整账面库存差异，由主表 + 明细子表两张表实现。与入库 / 出库 / 移库的关键差异：

- **明细带账面快照**：每条明细同时保存"账面数量"（草稿期抓取的 `wms_inventory.quantity`）和"实盘数量"（用户填入），并通过 `inventory_id` 关联当时的库存记录行，用于完成时的快照校验。
- **库存事务走 `checkInventory` 而非 `changeInventory`**：完成盘库时由库存事务按差量写 ADJUST 流水（`order_type = 4`），无盈亏的明细**不写流水也不更新库存**。
- **完成时校验账面未变**：如果草稿期间他人通过其他单据改动过库存，盘库完成会抛 `CHECK_ORDER_INVENTORY_CHANGED` 并整单回滚（详见 [《【库存】库存记录、流水、统计》§3.2](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_3-2-盘库调整-checkinventory)）。
- **三个汇总字段**：除了总数量（盈亏量）、总金额（账面金额），额外保存"实际金额"（实盘金额）便于盘点报表对账。

盘库单模块由 `my-music-module-wms` 后端模块的 `order.check` 包实现，前端实现在 `@/views/wms/order/check` 目录。

<a id="article-010-_1-盘库单"></a>

### 1. 盘库单

盘库单，由 WmsCheckOrderController 提供接口（`/wms/check-order`）；明细子表由 WmsCheckOrderDetailController 提供接口。

<a id="article-010-_1-1-主表表结构"></a>

#### 1.1 主表表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `wms_check_order` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `no` varchar(64) NOT NULL COMMENT '盘库单号',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '盘库状态',

  `order_time` datetime NOT NULL COMMENT '单据日期',
  `remark` varchar(255) DEFAULT NULL COMMENT '备注',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',

  `total_quantity` decimal(14,3) DEFAULT NULL COMMENT '盈亏数量（实盘 - 账面）',
  `total_price` decimal(14,2) DEFAULT NULL COMMENT '总金额（账面）',
  `actual_price` decimal(14,2) DEFAULT NULL COMMENT '实际金额（实盘）',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_no` (`no`)
) ENGINE=InnoDB COMMENT='WMS 盘库单';
```

① `no` 盘库单号，**新增时由前端默认按 `PK + 月日 + 4 位随机数` 生成**（详见 [《功能开启》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-002) ①），允许手动修改，由后端校验全局唯一。

② `status` 共用 `WmsOrderStatusEnum`（0 = 草稿，4 = 已完成，5 = 已作废）。

③ 汇总字段三件套，保存时由后端 `fillCheckOrderTotal` 按明细自动计算：

- `total_quantity` **盈亏数量**：`Σ(实盘数量 - 账面数量)`，可正可负。
- `total_price` **总金额（账面）**：`Σ(账面数量 × 单价)`。
- `actual_price` **实际金额（实盘）**：`Σ(实盘数量 × 单价)`。

---

该表包含一个子表：

- `wms_check_order_detail`（盘库明细）：在新增 / 编辑弹窗中维护，至少 1 条（完成盘库时由 `validateCheckOrderDetailListExists` 强校验）。

<a id="article-010-_1-2-明细子表结构"></a>

#### 1.2 明细子表结构

```sql
CREATE TABLE `wms_check_order_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `order_id` bigint NOT NULL COMMENT '盘库单编号',
  `sku_id` bigint NOT NULL COMMENT '商品 SKU 编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `inventory_id` bigint DEFAULT NULL COMMENT '库存编号',

  `receipt_time` datetime DEFAULT NULL COMMENT '入库时间',

  `quantity` decimal(14,3) NOT NULL COMMENT '账面数量',
  `check_quantity` decimal(14,3) DEFAULT NULL COMMENT '实盘数量',
  `price` decimal(14,2) DEFAULT NULL COMMENT '单价',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB COMMENT='WMS 盘库单明细';
```

① `order_id` 关联主表的 `id` 字段。

② `sku_id` 待盘点的 SKU；`warehouse_id` 从主表继承的冗余字段。

③ `inventory_id` 关联 `wms_inventory` 表的 `id`，**草稿期由前端抓取**当时的库存记录主键，完成时用于快照校验：

- 若 `inventory_id` 非空：`checkInventory` 通过 `SELECT ... FOR UPDATE` 重读该库存行，**对比 `quantity` 是否仍等于明细抓取的账面数量**，不等则抛 `CHECK_ORDER_INVENTORY_CHANGED`。
- 若 `inventory_id` 为空（盘库首次出现的 SKU + 仓库 组合）：尝试 `INSERT` 一行 `quantity = checkQuantity` 的新库存记录，若被并发 INSERT 抢先（命中唯一索引）也按 `CHECK_ORDER_INVENTORY_CHANGED` 处理。

④ `receipt_time` **入库时间**，可空，由用户填入用于备注盘点时的入库参考。

⑤ `quantity` 账面数量（**草稿期抓取的快照**），`check_quantity` 实盘数量（用户填入），差量在完成时计算并写流水。

<a id="article-010-_1-3-状态流转"></a>

#### 1.3 状态流转

与入库 / 出库 / 移库一致，共用 `WmsOrderStatusEnum`：

| 状态 | 值 | 可执行操作 |
| --- | --- | --- |
| 草稿 | 0 | 编辑、完成盘库、作废、删除 |
| 已完成 | 4 | — |
| 已作废 | 5 | 删除 |

四个核心操作方法：**创建**（`createCheckOrder`）、**修改**（`updateCheckOrder`）、**完成盘库**（`completeCheckOrder`）、**作废**（`cancelCheckOrder`）。

<a id="article-010-_1-4-管理后台"></a>

#### 1.4 管理后台

对应 [WMS 系统 -> 盘库管理] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/wms/order/check` 目录。

<a id="article-010-列表"></a>

##### 列表

支持按盘库单号、单据状态、仓库、单据日期、盈亏数量范围、总金额范围、创建 / 更新人、创建 / 更新时间筛选。列表展示盘库单号、仓库、单据日期、盈亏数量、账面金额、实盘金额、状态等。

![盘库单列表](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E7%9B%98%E5%BA%93/%E7%9B%98%E5%BA%93%E5%8D%95%E5%88%97%E8%A1%A8.png)

<a id="article-010-新增"></a>

##### 新增

① 点击列表「新增」按钮，先弹出「选择盘库仓库」前置框，选定仓库后才会进入新增弹窗 —— 因为盘库要按仓库拉取库存当账面快照，仓库不确定就无法初始化明细。

![盘库单新增 - 选仓库](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E7%9B%98%E5%BA%93/%E7%9B%98%E5%BA%93%E5%8D%95%E6%96%B0%E5%A2%9E-%E9%80%89%E4%BB%93%E5%BA%93.png)

② 进入新增弹窗 `CheckOrderForm.vue` 后：表单上半部分是单据基础信息（盘库单号 + 自动生成、单据日期、仓库、备注），下半部分是明细子表。

明细通过弹窗顶部的【**导入仓库库存**】按钮一次性拉取该仓库的全部库存余额（调 `InventoryApi.getInventoryList({ warehouseId })`）作为盘点对象，自动填充 `inventory_id` + 账面数量 + 单价。用户在明细行直接修改实盘数量；也支持通过 [SKU 选择器](11-WMS%20%E6%89%8B%E5%86%8C.md#article-004-_1-4-sku-选择器) 手工添加"盘库首次出现"的新 SKU 行（`inventory_id` 留空）。

![盘库单新增](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E7%9B%98%E5%BA%93/%E7%9B%98%E5%BA%93%E5%8D%95%E6%96%B0%E5%A2%9E.png)

<a id="article-010-修改"></a>

##### 修改

弹窗结构与新增相同，仅在草稿状态下可打开。建议在完成盘库之前不要切换仓库，避免明细的 `inventory_id` 与新仓库不匹配。

<a id="article-010-完成盘库"></a>

##### 完成盘库

编辑弹窗底部的「完成盘库」按钮触发（仅草稿状态显示）。前端先做脏检查：若表单有改动则先调 `updateCheckOrder` 保存，再调 `/wms/check-order/complete?id=`。后端在同一事务内：① CAS 翻状态为已完成；② 调用 `inventoryService.checkInventory`，传入明细列表（含 `inventory_id` / `quantity` / `check_quantity`）。

`checkInventory` 内部逐条处理：

1. **快照校验**：用 `inventory_id` 重读库存行，对比 `quantity` 是否变动。变动则整单抛 `CHECK_ORDER_INVENTORY_CHANGED` 回滚。
2. **无盈亏跳过**：`quantity == check_quantity` 时不更新库存、不写流水。
3. **有盈亏写流水**：按差量写 `wms_inventory_history`（`order_type = 4` 盘库单），同时更新 `wms_inventory.quantity` 为新值。

详细机制见 [《【库存】库存记录、流水、统计》§3.2](11-WMS%20%E6%89%8B%E5%86%8C.md#article-006-_3-2-盘库调整-checkinventory)。

<a id="article-010-作废"></a>

##### 作废

编辑弹窗底部的「作废」按钮触发（仅草稿状态显示），二次确认后调 `/wms/check-order/cancel?id=`。作废后单据进入终态，可被删除。

<a id="article-010-_1-5-库存影响"></a>

#### 1.5 库存影响

完成盘库时调用 `inventoryService.checkInventory` 写入库存与流水：

- **库存记录**：按明细的 `inventory_id` 锁定 `wms_inventory` 行，将 `quantity` 直接覆盖为 `check_quantity`；首次盘点的 SKU + 仓库 组合通过 `INSERT` 创建新行。
- **库存流水**：每条**有盈亏**的明细写一条 `wms_inventory_history`，`order_type = 4`，`quantity` 为盈亏差量（`check_quantity - quantity`），`total_price` 按差量与单价计算。

<a id="article-010-_2-网页打印"></a>

### 2. 网页打印

`CheckOrderPrint.vue`（`@/views/wms/order/check/CheckOrderPrint.vue`）通过 `v-print` 指令将单据渲染为可打印 HTML：

- **页头**：标题"盘库单" + 右上角的盘库单号 **CODE39 条码**。
- **基础信息**：3 列网格展示盘库单号、仓库、状态、单据日期、盈亏数量、账面金额、实盘金额、创建 / 更新人 + 时间、备注。
- **明细表格**：商品信息、规格信息、账面数量、实盘数量、盈亏、单价 6 列。

![盘库单网页打印](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E7%9B%98%E5%BA%93/%E7%9B%98%E5%BA%93%E5%8D%95%E7%BD%91%E9%A1%B5%E6%89%93%E5%8D%B0.png)

[上一篇：【单据】移库](#article-009) · [下一篇：【其它】WMS、MES、ERP 对比](#article-011) · [返回目录](#目录)

---

<a id="article-011"></a>

## 11. 【其它】WMS、MES、ERP 对比

原文：[【其它】WMS、MES、ERP 对比](https://cloud.iocoder.cn/wms/compare/)

my-music 体系内 WMS、MES、ERP 三个模块都涉及"库存"与"出入库单据"，业务边界与技术深度差异较大。本文用一张总览表 + 几条选型建议，帮你判断当前业务该用哪个模块。

<a id="article-011-_1-三者总览"></a>

### 1. 三者总览

| 维度 | WMS | MES | ERP |
| --- | --- | --- | --- |
| 后端模块 | `my-music-module-wms` | `my-music-module-mes` | `my-music-module-erp` |
| 前端目录 | `@/views/wms` | `@/views/mes` | `@/views/erp` |
| 业务定位 | **纯仓储管理** | **制造执行**（生产 + 仓储 + 质量 + 设备） | **企业资源计划**（采购 + 销售 + 库存 + 财务） |
| 表数量 | 16 张 | 133 张 | 30+ 张 |
| 核心维度 | 仓库 + SKU | 仓库 + 库区 + 库位 + 批次 + SN（五维聚合） | 仓库 + 产品 |
| 单据形态 | 入 / 出 / 移 / 盘 4 类（共 8 张表） | 10+ 类（采购入库、销售出库、生产领退料、外协…） | 采购订单 → 入库 / 退货、销售订单 → 出库 / 退货等 |
| 库存事务 | **统一服务**（`changeInventory` / `checkInventory`） | 库存事务 + 虚拟线边库 + 主子表批次拆分 | 直接在各单据 Service 内变更 |
| 上下游 | 不联动 | 关联工序 / 工单 / 质检 / 设备 | 关联供应商付款 / 客户收款 |
| 适合企业 | 仅需"管库存进出"的中小仓储 | 离散制造业全链路落地 | 销售型企业（电商 / 零售 等） |

<a id="article-011-_2-模块能力地图"></a>

### 2. 模块能力地图

<a id="article-011-_2-1-wms"></a>

#### 2.1 WMS

只做仓储管理，3 大块：

- **基础数据**：仓库、商品（含 SKU / 分类 / 品牌）、往来企业（供应商 / 客户）。
- **库存台账**：库存记录 + 库存流水 + 库存事务。
- **业务单据**：入库（采购 / 生产 / 退货 / 归还）、出库（销售 / 退货 / 生产）、移库（仓间转移）、盘库（差异调整）。

**不涉及**：采购订单 / 销售订单 / 应收应付 / 财务结算 / 生产工单 / 工序工艺 / 质检 / 设备 / 工具 / 排班；也**不涉及**库区库位、批次、生产日期、过期日期、SN 一物一码（详见 [《功能开启》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-002)）。

详见 [《WMS 演示》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-001)。

<a id="article-011-_2-2-mes"></a>

#### 2.2 MES

制造执行系统，覆盖 7 大模块：

- **基础数据**：物料、客户 / 供应商、车间、工作站、编码规则。
- **生产管理**：工序、工艺、工单、排产、报工、安灯。
- **仓库管理**（最重）：62 张表。仓库 → 库区 → 库位三级结构、批次管理、SN 码、虚拟线边库、到货通知、采购入库 / 退货、生产领退料 / 物料消耗、产品产出 / 入库、销售发货 / 出库 / 退货、外协发料 / 入库、调拨装箱、盘点等。
- **质量管理**：IQC / IPQC / OQC / RQC 四类质检 + 检测项 + 缺陷管理。
- **设备管理**：设备台账、点检保养、维修单。
- **工具管理**：工装夹具台账。
- **排班管理**：班组、排班计划、排班日历。

详见 [《MES 手册》](10-MES%20%E6%89%8B%E5%86%8C.md#article-001)。

<a id="article-011-_2-3-erp"></a>

#### 2.3 ERP

企业资源计划，5 大模块：

- **产品管理**：产品信息、分类、单位。
- **采购管理**：采购订单 → 采购入库 / 退货。
- **销售管理**：销售订单 → 销售出库 / 退货。
- **库存管理**：产品库存、库存明细、其它入 / 出库、库存调拨、库存盘点。
- **财务管理**：采购付款、销售收款。

详见 [《ERP 手册》](https://cloud.iocoder.cn/erp-preview)。

<a id="article-011-_3-选型建议"></a>

### 3. 选型建议

简单分流：

- **只管库存进出**（仓储型公司、电商仓、生产辅料仓）→ **WMS**。开箱可用，结构最轻。
- **需要采购订单 / 销售订单 / 应收应付 / 财务对账**（销售型企业，如电商 / 零售）→ **ERP**。WMS 不带这套。
- **离散制造业上下游全链路**（带工艺、工单、报工、质检、设备）→ **MES**。覆盖最广，但学习成本最高。

边界场景：

- **既要 WMS 的轻量仓储 + ERP 的销售订单链路**：当前 my-music 没提供"WMS + ERP 联动包"。临时方案是各开各的模块，业务系统内手动同步主数据；后续如有官方联动需求请提 Issue。
- **需要批次 / 库位 / SN 一物一码**：当前 WMS **不支持**，请评估是否切换到 MES（MES 仓库管理模块原生支持）。
- **库存口径要"按月 / 按品类"做财务结算**：WMS 库存流水保留单价 + 金额字段（每笔变更都记），但**不提供**结算报表。需要的话可基于 `wms_inventory_history` 自建报表，或切换到 ERP。

<a id="article-011-_4-库存模型对比"></a>

### 4. 库存模型对比

三者库存的核心维度差异最大，单独对比一下。

<a id="article-011-_4-1-维度与能力"></a>

#### 4.1 维度与能力

| 维度 | WMS | MES | ERP |
| --- | --- | --- | --- |
| 聚合粒度 | `仓库 + SKU` | `仓库 + 库区 + 库位 + 物料 + 批次` | `仓库 + 产品` |
| 物料抽象 | 商品 + SKU 两级（SKU 含尺寸/重量/价格） | 物料 + 批次属性 +（库位、SN）等多维 | 产品（单级，无 SKU） |
| 明细 / 拆分表 | 不支持 | 有 `mes_wm_material_stock_detail`（5 维拆分） | 不支持 |
| 虚拟仓 | 不支持 | 内置 `WIP_VIRTUAL_WAREHOUSE` 线边库 | 不支持 |
| SN 序列号 | **不支持** | 支持（按批次批量生成、可分组管理 / 导出） | **不支持** |
| 批次属性 | **不支持** | 支持生产日期、过期日期、到期提醒 | **不支持** |
| 写入路径 | 统一服务 2 个核心方法 | 事务服务（细分类型：外协、生产消耗、归还等） | `ErpStockRecordService` 由各单据 Service 直接调用 |
| 出入两阶段 | 草稿 → 已完成 / 已作废 | 多状态（草稿 → 待上架 → 待执行入库 → 已完成 等） | **无两阶段**，单据直接出入 |

如果业务确实需要批次 / 库位 / SN 这套精细化库存管理，建议**直接选 MES**，不要在 WMS / ERP 上自行扩展。

<a id="article-011-_4-2-相关表映射"></a>

#### 4.2 相关表映射

按角色对齐 WMS / MES / ERP 同类表，便于跨模块迁移时一一对照：

| 角色 / 概念 | WMS | MES | ERP |
| --- | --- | --- | --- |
| 库存主表 | `wms_inventory` | `mes_wm_material_stock` | `erp_stock` |
| 库存流水 | `wms_inventory_history` | `mes_wm_transaction` | `erp_stock_record` |
| 仓库 | `wms_warehouse` | `mes_wm_warehouse`（+ `_area` + `_location` 三级） | `erp_warehouse` |
| 物料 / 商品 | `wms_item` + `wms_item_sku` | `mes_md_item`（+ `mes_wm_batch` 等扩展） | `erp_product` |
| 商品分类 | `wms_item_category` | `mes_md_item_type` | `erp_product_category` |
| 商品品牌 | `wms_item_brand` | —（无独立品牌维度） | — |
| 供应商 | `wms_merchant`（`type = 2 / 3`） | `mes_md_vendor` | `erp_supplier` |
| 客户 | `wms_merchant`（`type = 1 / 3`） | `mes_md_client` | `erp_customer` |
| 入库单 | `wms_receipt_order` + `_detail` | `mes_wm_item_receipt` + `_line` + `_detail` | `erp_stock_in` + `_item` / `erp_purchase_in*` |
| 出库单 | `wms_shipment_order` + `_detail` | （销售出库 / 生产消耗 等多张单据） | `erp_stock_out` + `_item` / `erp_sale_out*` |
| 移库 / 调拨 | `wms_movement_order` + `_detail` | `mes_wm_transfer` | `erp_stock_move` + `_item` |
| 盘库 | `wms_check_order` + `_detail` | `mes_wm_stock_taking_plan` + `_task` + 多张子表 | `erp_stock_check` + `_item` |

> WMS 的"往来企业"是一表两用（`wms_merchant` 通过 `type` 区分客户 / 供应商），MES 和 ERP 都是**客户、供应商分两张表**。如果业务里"客户/供应商"经常重叠（如外协厂商），WMS 的设计更省事。

<a id="article-011-_4-3-mes-erp-的扩展能力"></a>

#### 4.3 MES / ERP 的扩展能力

WMS 聚焦"管库存进出"，以下能力 WMS **不涉及**，从 WMS 切换到 MES / ERP 即可获得：

| 能力 | MES（仓储 / 制造侧） | ERP（销售 / 采购 / 财务侧） |
| --- | --- | --- |
| 三级仓库（库区 / 库位） | `mes_wm_warehouse_area` + `mes_wm_warehouse_location` | — |
| 批次（生产日期 / 过期日期 / 提醒） | `mes_wm_batch` + `mes_md_item_batch_config` | — |
| SN 一物一码 | `mes_wm_sn` | — |
| 条码赋码 | `mes_wm_barcode` + `mes_wm_barcode_config` | — |
| 到货 / 发货通知（预约） | `mes_wm_arrival_notice*` + `mes_wm_sales_notice*` | —（采购 / 销售订单直串入 / 出库） |
| 上架明细（按库位 PutAway） | `mes_wm_item_receipt_detail` | — |
| 装箱管理 | `mes_wm_package` + `_line` | — |
| 生产领退料 / 物料消耗 | `mes_wm_item_consume*` + `mes_wm_product_issue*` | — |
| 产品产出 / 入库 | `mes_wm_product_produce*` + `mes_wm_product_receipt*` | — |
| 外协发料 / 入库 | `mes_wm_outsource_issue*` + `mes_wm_outsource_receipt*` | — |
| 退货系列 | `mes_wm_return_issue*` / `_sales*` / `_vendor*` | `erp_purchase_return` + `_items` / `erp_sale_return` + `_items` |
| 编码规则（自动编号） | `mes_md_auto_code_rule` / `_part` / `_record` | — |
| BOM / SIP / SOP | `mes_md_product_bom` / `_sip` / `_sop` | — |
| 计量单位 | `mes_md_unit_measure` | `erp_product_unit` |
| 采购订单链 | —（依赖到货通知串联） | `erp_purchase_order` + `_items` → `erp_purchase_in` + `_items` |
| 销售订单链 | —（依赖发货通知串联） | `erp_sale_order` + `_items` → `erp_sale_out` + `_items` |
| 财务付款（采购） | — | `erp_finance_payment` + `_item` |
| 财务收款（销售） | — | `erp_finance_receipt` + `_item` |
| 资金账户 | — | `erp_account` |

> MES 仓储域共 **62 张表**，本表只列与 WMS 形成直接对比的关键扩展能力；质量管理 `mes_qc_*`、设备管理 `mes_dv_*`、生产 / 工艺 / 工单 `mes_pro_*`、排班 `mes_cal_*` 与"库存"无直接耦合，不在本表展开（详见 [§2.2 MES](11-WMS%20%E6%89%8B%E5%86%8C.md#article-011-_2-2-mes)）。

<a id="article-011-_5-落地步骤参考"></a>

### 5. 落地步骤参考

- 选 WMS：参考 [《功能开启》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-002)，3 分钟开起来；后续按 [《WMS 演示》](11-WMS%20%E6%89%8B%E5%86%8C.md#article-001) 的 5 节表结构按需读模块文档。
- 选 MES：参考 [《MES 手册 —— 功能开启》](10-MES%20%E6%89%8B%E5%86%8C.md#article-002)。
- 选 ERP：参考 [《ERP 手册 —— 功能开启》](08-ERP%20%E6%89%8B%E5%86%8C.md#article-002)。

[上一篇：【单据】盘库](#article-010) · [下一篇：移动端 WMS](#article-012) · [返回目录](#目录)

---

<a id="article-012"></a>

## 12. 移动端 WMS

原文：[移动端 WMS](https://cloud.iocoder.cn/wms/mobile/)

友情提示

本文讲解 my-music 移动端（uni-app 版）的 WMS 系统，重点说清楚两件事：WMS 模块**已经提供手机端**、当前支持的**主要功能**。

- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-uniapp](https://github.com/my-musiccode/my-music-ui-admin-uniapp)，基于 `uni-app` + `Vue3` + `wot-ui` 实现，支持 H5、微信小程序等多端。
- 后端：复用 PC 端同一套 `my-music-module-wms` 模块与 `/wms/**` 接口，移动端只是换了一层 UI。

<a id="article-012-_1-移动端功能"></a>

### 1. 移动端功能

- 工作台：库存概览、单据汇总等常用信息。
- 主数据与库存：仓库、往来企业、商品、库存统计、库存流水。
- 仓库单据：入库、出库、移库、盘库。

![WMS 移动端](https://cloud.iocoder.cn/img/WMS%E6%89%8B%E5%86%8C/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-012-_2-启动与发布"></a>

### 2. 启动与发布

- 启动：参考 [《快速启动【前端】》](01-%E8%90%8C%E6%96%B0%E5%BF%85%E8%AF%BB.md#article-006) 文档的「1.4 Vue3 + uni-app 版本」小节。
- 发布：参考 [《运行发布》](https://cloud.iocoder.cn/admin-uniapp/deploy) 文档。

启动完成后，在工作台选择「WMS 系统」即可进入。

<a id="article-012-_3-代码位置"></a>

### 3. 代码位置

- 页面：`src/pages-wms/`、`src/pages-statistics/wms/`
- 接口：`src/api/wms/`

[上一篇：【其它】WMS、MES、ERP 对比](#article-011) · [返回目录](#目录)

