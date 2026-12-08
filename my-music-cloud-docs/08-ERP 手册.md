# ERP 手册

来源：[my-music-cloud 开发指南](https://cloud.iocoder.cn/)

整理日期：2026-11-03。按原站主题内文章顺序整理；图片与附件保留原站链接，联网查看。版权归原作者所有。

[返回总目录](README.md)

## 目录

1. [ERP 演示](#article-001)
2. [功能开启](#article-002)
3. [【产品】产品信息、分类、单位](#article-003)
4. [【库存】产品库存、库存明细](#article-004)
5. [【库存】其它入库、其它出库](#article-005)
6. [【库存】库存调拨、库存盘点](#article-006)
7. [【采购】采购订单、入库、退货](#article-007)
8. [【销售】销售订单、出库、退货](#article-008)
9. [【财务】采购付款、销售收款](#article-009)
10. [移动端 ERP](#article-010)


---

<a id="article-001"></a>

## 1. ERP 演示

原文：[ERP 演示](https://cloud.iocoder.cn/erp-preview/)

<a id="article-001-_1-演示地址"></a>

### 1. 演示地址

<a id="article-001-_1-1-erp-管理后台"></a>

#### 1.1 ERP 管理后台

- 演示地址：[http://dashboard-vue3.my-music.iocoder.cn/](http://dashboard-vue3.my-music.iocoder.cn/)
- 菜单：“ERP 系统”下的「采购管理」「销售管理」「库存管理」「产品管理」「财务管理」
- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-vue3](https://github.com/my-musiccode/my-music-ui-admin-vue3) 的 `erp` 目录，基于 Vue3 + Element Plus 实现

![管理后台](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E7%AE%A1%E7%90%86%E5%90%8E%E5%8F%B0.png)

<a id="article-001-_1-2-erp-后端"></a>

#### 1.2 ERP 后端

支持 Spring Boot 单体、Spring Cloud 微服务架构

- 单体仓库： [https://github.com/YunaiV/ruoyi-vue-pro](https://github.com/YunaiV/ruoyi-vue-pro) 的 `my-music-module-erp` 模块
- 微服务仓库： [https://github.com/YunaiV/my-music-cloud](https://github.com/YunaiV/my-music-cloud) 的 `my-music-module-erp` 服务

<a id="article-001-_2-erp-启动"></a>

### 2. ERP 启动

参见 [《ERP 手册 —— 功能开启》](08-ERP%20%E6%89%8B%E5%86%8C.md#article-002) 文档，一般 3 分钟就可以启动完成。

<a id="article-001-_3-erp-交流"></a>

### 3. ERP 交流

专属交流社区，欢迎扫码加入。

![交流群](https://cloud.iocoder.cn/img/ad/zsxq_erp.png)

<a id="article-001-_4-功能描述"></a>

### 4. 功能描述

主要分为 5 个核心模块：采购、销售、库存、产品、财务。

![ERP 功能列表](https://cloud.iocoder.cn/img/common/erp-feature.png)

<a id="article-001-_5-表结构"></a>

### 5. 表结构

ERP 一共有 **30+** 张表，具备一定的业务复杂度，对提升技术能力会有不错的帮助，平时做项目也可以参考参考。

<a id="article-001-_5-1-采购管理"></a>

#### 5.1 采购管理

以 `erp_purchase_` 作为前缀的表，表结构如下：

![采购表](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E9%87%87%E8%B4%AD%E8%A1%A8.png)

- [《【采购】采购订单、入库、退货》](08-ERP%20%E6%89%8B%E5%86%8C.md#article-007)

<a id="article-001-_5-2-销售管理"></a>

#### 5.2 销售管理

以 `erp_sale_` 作为前缀的表，表结构如下：

![销售表](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E9%94%80%E5%94%AE%E8%A1%A8.png)

- [《【销售】销售订单、出库、退货》](08-ERP%20%E6%89%8B%E5%86%8C.md#article-008)

<a id="article-001-_5-3-库存管理"></a>

#### 5.3 库存管理

以 `erp_stock_` 作为前缀的表，表结构如下：

![库存表](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E5%BA%93%E5%AD%98%E8%A1%A8.png)

- [《【库存】产品库存、库存明细》](08-ERP%20%E6%89%8B%E5%86%8C.md#article-004)
- [《【库存】其它入库、其它出库》](08-ERP%20%E6%89%8B%E5%86%8C.md#article-005)
- [《【库存】库存调拨、库存盘点》](08-ERP%20%E6%89%8B%E5%86%8C.md#article-006)

<a id="article-001-_5-4-产品管理"></a>

#### 5.4 产品管理

以 `erp_product_` 作为前缀的表，表结构如下：

![产品表](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E4%BA%A7%E5%93%81%E8%A1%A8.png)

- [《【产品】产品信息、分类、单位》](08-ERP%20%E6%89%8B%E5%86%8C.md#article-003)

<a id="article-001-_5-5-财务管理"></a>

#### 5.5 财务管理

以 `erp_finance_` 作为前缀的表，表结构如下：

![财务表](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E8%B4%A2%E5%8A%A1%E8%A1%A8.png)

- [《【财务】采购付款、销售收款》](https://cloud.iocoder.cn/erp/finance-payment-receipt/)

[下一篇：功能开启](#article-002) · [返回目录](#目录)

---

<a id="article-002"></a>

## 2. 功能开启

原文：[功能开启](https://cloud.iocoder.cn/erp/build/)

进度说明：

- 管理后台，请使用 [https://gitee.com/my-musiccode/my-music-ui-admin-vue3](https://gitee.com/my-musiccode/my-music-ui-admin-vue3) 仓库的 `master` 分支
- 后端项目，请使用 [https://gitee.com/zhijiantianya/my-music-cloud](https://gitee.com/zhijiantianya/my-music-cloud) 仓库的 `master`（JDK8）、`master-jdk17`（JDK17/21）或 `master-jdk25`（JDK25）分支

ERP 系统，后端由 `my-music-module-erp` 模块实现，前端由 `my-music-ui-admin-vue3` 的 `erp` 目录实现。

只需要启动 `my-music-module-erp` 服务，就可以使用 ERP 的功能。步骤如下：

- 第一步，导入 ERP 系统的 SQL 数据库脚本
- 第二步，启动服务，确认功能是否生效

<a id="article-002-_1-1-第一步-导入-sql"></a>

### 1.1 第一步，导入 SQL

点击 [`erp-2024-05-03.sql.zip`](https://t.zsxq.com/17iEOp1oE) 下载附件，解压出 SQL 文件，然后导入到数据库中。 如下图所示：

友情提示：↑↑↑ erp.sql 是可以点击下载的！ ↑↑↑

重要说明：该 SQL 仅芋道星球成员可使用和商用，否则视为侵权（索赔 100 万，永久追溯）【下载即视为同意】。

![导入数据库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E5%BC%80%E5%90%AF/%E7%AC%AC%E4%BA%8C%E6%AD%A5-01.png)

以 `erp_` 作为前缀的表，就是 ERP 模块的表。

<a id="article-002-_1-2-第二步-启动服务"></a>

### 1.2 第二步，启动服务

① 运行该服务的 ErpServerApplication 启动类，看到 `"Started ErpServerApplication in 5.963 seconds (JVM running for 6.253)"` 说明开启成功。

② 然后，访问前端的 ERP 菜单，确认功能是否生效。如下图所示：

![确认功能是否生效](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E7%AE%A1%E7%90%86%E5%90%8E%E5%8F%B0.png)

至此，我们就成功开启了 ERP 的功能 🙂

[上一篇：ERP 演示](#article-001) · [下一篇：【产品】产品信息、分类、单位](#article-003) · [返回目录](#目录)

---

<a id="article-003"></a>

## 3. 【产品】产品信息、分类、单位

原文：[【产品】产品信息、分类、单位](https://cloud.iocoder.cn/erp/product/)

友情提示：

不同 ERP 系统，产品可能也会叫做物料、商品等，我们项目统一都叫产品。

产品模块，由 `my-music-module-erp` 后端模块的 `product` 包实现，主要有产品信息、产品分类、产品单位等功能。如下图所示：

![产品模块](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E4%BA%A7%E5%93%81%E6%A8%A1%E5%9D%97/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-003-_1-产品分类"></a>

### 1. 产品分类

产品分类，由 ErpProductCategoryController 提供接口。

<a id="article-003-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_product_category` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '分类编号',
  `parent_id` bigint NOT NULL COMMENT '父分类编号',
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '分类名称',
  `code` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '分类编码',
  `sort` int DEFAULT '0' COMMENT '分类排序',
  `status` tinyint NOT NULL COMMENT '开启状态',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=87 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 产品分类';
```

分类目前支持无限层级，其中 `parent_id` 为 0 的是一级分类。

<a id="article-003-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [ERP 系统 -> 产品管理 -> 产品分类] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/product/category` 目录。

![管理后台 - 产品分类](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E4%BA%A7%E5%93%81%E6%A8%A1%E5%9D%97/%E4%BA%A7%E5%93%81%E5%88%86%E7%B1%BB.png)

<a id="article-003-_2-产品单位"></a>

### 2. 产品单位

产品单位，由 ErpProductUnitController 提供接口。

<a id="article-003-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_product_unit` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '单位编号',
  `name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '单位名字',
  `status` tinyint NOT NULL COMMENT '单位状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 产品单位表';
```

<a id="article-003-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [ERP 系统 -> 产品管理 -> 产品单位] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/product/unit` 目录。

![管理后台 - 产品单位](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E4%BA%A7%E5%93%81%E6%A8%A1%E5%9D%97/%E4%BA%A7%E5%93%81%E5%8D%95%E4%BD%8D.png)

<a id="article-003-_3-产品-物料"></a>

### 3. 产品（物料）

产品信息，由 ErpProductCategoryController 提供接口。

<a id="article-003-_3-1-表结构"></a>

#### 3.1 表结构

```sql
CREATE TABLE `erp_product` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '产品编号',
  `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '产品名称',
  `bar_code` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '产品条码',
  `category_id` bigint NOT NULL COMMENT '产品分类编号',
  `unit_id` int NOT NULL COMMENT '单位编号',
  `status` tinyint NOT NULL COMMENT '产品状态',
  `standard` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '产品规格',
  `remark` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '产品备注',
  `expiry_day` int DEFAULT NULL COMMENT '保质期天数',
  `weight` decimal(24,6) DEFAULT NULL COMMENT '基础重量（kg）',
  `purchase_price` decimal(24,6) DEFAULT NULL COMMENT '采购价格，单位：元',
  `sale_price` decimal(24,6) DEFAULT NULL COMMENT '销售价格，单位：元',
  `min_price` decimal(24,6) DEFAULT NULL COMMENT '最低价格，单位：元',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 产品表';
```

① `bar_code` 为产品条码，可用于 [MALL 商城系统](https://cloud.iocoder.cn/mall-preview) 的商品 SKU 的打通。

② `category_id` 为产品分类编号，关联 `erp_product_category` 表的 `id` 字段。

③ `unit_id` 为单位编号，关联 `erp_product_unit` 表的 `id` 字段。

④ `status` 为产品状态，0 开启、1 禁用。

⑤ `purchase_price` 为采购价格，单位：元，默认只有 2 位小数。目前它可用于采购订单的价格计算，稍后可以看到。

`sale_price` 为销售价格，单位：元，默认只有 2 位小数。目前它可用于销售订单的价格计算，稍后可以看到。

⑥ `standard`、`expiry_day`、`weight` 只是一些信息字段，仅仅用于展示，没有什么特殊逻辑。

<a id="article-003-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [ERP 系统 -> 产品管理 -> 产品信息] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/product/product` 目录。

![管理后台 - 产品信息](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E4%BA%A7%E5%93%81%E6%A8%A1%E5%9D%97/%E4%BA%A7%E5%93%81%E4%BF%A1%E6%81%AF.png)

[上一篇：功能开启](#article-002) · [下一篇：【库存】产品库存、库存明细](#article-004) · [返回目录](#目录)

---

<a id="article-004"></a>

## 4. 【库存】产品库存、库存明细

原文：[【库存】产品库存、库存明细](https://cloud.iocoder.cn/erp/stock/)

库存模块，由 `my-music-module-erp` 后端模块的 `stock` 包实现，主要包括如下菜单：

![库存管理](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9701/%E5%BA%93%E5%AD%98%E7%AE%A1%E7%90%86.png)

本文，我们主要讲解仓库、产品库存、库存明细三个功能。它们的表关系如下图所示：

![表关系](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9701/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-004-_1-仓库"></a>

### 1. 仓库

仓库，由 ErpWarehouseController 提供接口。

<a id="article-004-_1-表结构"></a>

#### 1. 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_warehouse` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '仓库编号',
  `name` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '仓库名称',
  `address` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '仓库地址',
  `sort` bigint NOT NULL COMMENT '排序',
  `remark` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  `principal` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '负责人',
  `warehouse_price` decimal(24,6) DEFAULT NULL COMMENT '仓储费，单位：元',
  `truckage_price` decimal(24,6) DEFAULT NULL COMMENT '搬运费，单位：元',
  `status` tinyint NOT NULL COMMENT '开启状态',
  `default_status` bit(1) DEFAULT b'0' COMMENT '是否默认',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 仓库表';
```

都是一些信息字段，仅仅用于展示，没有什么特殊逻辑。

<a id="article-004-_2-管理后台"></a>

#### 2. 管理后台

对应 [ERP 系统 -> 库存管理 -> 仓库信息] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/stock/warehouse` 目录。

![管理后台 - 仓库信息](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9701/%E4%BB%93%E5%BA%93%E4%BF%A1%E6%81%AF.png)

<a id="article-004-_2-产品库存"></a>

### 2. 产品库存

产品库存，由 ErpProductStockController 提供接口。

<a id="article-004-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_stock` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `product_id` bigint NOT NULL COMMENT '产品编号',
  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `count` decimal(24,6) NOT NULL COMMENT '库存数量',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 产品库存表';
```

① `product_id` 和 `warehouse_id` 分别关联对应的产品和仓库。本质上，它就是记录一个产品在某个仓库的库存数量。

② `count` 是库存数量，注意它使用的是 `decimal` 类型，默认保留 3 位小数，并不是一个整数。

<a id="article-004-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [ERP 系统 -> 库存管理 -> 产品库存] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/stock/product-stock` 目录。

![管理后台 - 产品库存](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9701/%E4%BA%A7%E5%93%81%E5%BA%93%E5%AD%98.png)

<a id="article-004-_3-库存明细"></a>

### 3. 库存明细

库存明细，由 ErpStockRecordController 提供接口。

<a id="article-004-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_stock_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `product_id` bigint NOT NULL COMMENT '产品编号',
  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',

  `count` decimal(24,6) NOT NULL COMMENT '出入库数量',
  `total_count` decimal(24,6) NOT NULL COMMENT '总库存量',

  `biz_type` tinyint NOT NULL COMMENT '业务类型',
  `biz_id` bigint NOT NULL COMMENT '业务编号',
  `biz_item_id` bigint NOT NULL COMMENT '业务项编号',
  `biz_no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '业务单号',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=41 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 产品库存明细表';
```

① `product_id` 和 `warehouse_id` 分别关联对应的产品和仓库。`count` 是出入库数量，`total_count` 是总库存量。

本质上，它是记录一个产品在某个仓库的库存变化（出入库）数量。其中 `count` 为正数表示入库，为负数表示出库。

② `biz_type` 是业务类型，比如采购入库、销售出库等。由 ErpStockRecordBizTypeEnum 枚举，如下图所示：

![业务类型](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9701/ErpStockRecordBizTypeEnum.png)

`biz_id` 和 `biz_item_id`、`biz_no` 用于关联对应的业务单据信息。

有一点要注意，每个出入库操作是可以取消的，所以在 `biz_type` 都有一个 `_CANCEL` 的对应类型。例如说采购入库 `PURCHASE_IN` 对应的取消类型是 `PURCHASE_IN_CANCEL`。此时，会有两条记录：

- 一条是 `PURCHASE_IN` 的 `count` 正数入库
- 一条是 `PURCHASE_IN_CANCEL` 的 `count` 负数出库

它的具体实现，可见 ErpStockRecordService 的 `#createStockRecord(...)` 方法，如下图所示：

![创建库存明细](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9701/createStockRecord.png)

<a id="article-004-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [ERP 系统 -> 库存管理 -> 库存明细] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/stock/record` 目录。

![管理后台 - 库存明细](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9701/%E5%BA%93%E5%AD%98%E6%98%8E%E7%BB%86.png)

[上一篇：【产品】产品信息、分类、单位](#article-003) · [下一篇：【库存】其它入库、其它出库](#article-005) · [返回目录](#目录)

---

<a id="article-005"></a>

## 5. 【库存】其它入库、其它出库

原文：[【库存】其它入库、其它出库](https://cloud.iocoder.cn/erp/stock-in-out/)

本文接 [《【库存】仓库、产品库存、库存明细》](08-ERP%20%E6%89%8B%E5%86%8C.md#article-004)，主要讲解库存管理的其它入库、其它出库。它们的表关系如下图所示：

![表关系](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-005-_1-其它入库"></a>

### 1. 其它入库

其它入库，由 ErpStockInController 提供接口，一些 ERP 系统也会称为“仓库入库”，将产品从仓库放进去，**增加** 产品的库存。

为什么要叫“其它”入库呢？是指除了采购入库、生产入库之外的其它入库操作。

<a id="article-005-_1-表结构"></a>

#### 1. 表结构

`erp_stock_in` 表和 `erp_stock_in_item` 表，分别对应入库单和入库项。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_stock_in` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '入库编号',
  `no` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '入库单号',

  `supplier_id` bigint DEFAULT NULL COMMENT '供应商编号',
  `in_time` datetime NOT NULL COMMENT '入库时间',

  `total_count` decimal(24,6) NOT NULL COMMENT '合计数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '合计金额，单位：元',

  `status` tinyint NOT NULL COMMENT '状态',

  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  `file_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '附件 URL',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 其它入库单表';
```

① `no`：入库单号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类，如下图所示：

![](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E5%8D%95%E5%8F%B7%E7%94%9F%E6%88%90.png)

② `supplier_id`：供应商编号。

③ `total_count` 和 `total_price`：合计数量和金额，目前只是记录，并无特殊逻辑。

④ `status`：状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态，后续会接入到 [BPM 工作流](04-%E5%B7%A5%E4%BD%9C%E6%B5%81%E6%89%8B%E5%86%8C.md#article-002) 中。

![审核状态](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E5%AE%A1%E6%A0%B8%E7%8A%B6%E6%80%81.png)

---

```sql
CREATE TABLE `erp_stock_in_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '入库项编号',

  `in_id` bigint NOT NULL COMMENT '入库编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `product_id` bigint NOT NULL COMMENT '产品编号',

  `product_unit_id` bigint NOT NULL COMMENT '产品单位编号',
  `product_price` decimal(24,6) DEFAULT NULL COMMENT '产品单价',
  `count` decimal(24,6) NOT NULL COMMENT '产品数量',
  `total_price` decimal(24,6) DEFAULT NULL COMMENT '合计金额，单位：元',

  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 其它入库单项表';
```

① `in_id`：入库编号，关联到上面的 `erp_stock_in` 表。

② `warehouse_id` 和 `product_id`：分别关联到仓库和产品。

③ `product_unit_id`、`product_price`、`count` 和 `total_price`：产品单位编号、产品单价、数量和金额。

其中 `total_price` 等于 `product_price * count`。

<a id="article-005-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [ERP 系统 -> 库存管理 -> 其它入库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/stock/in` 目录。

![管理后台 - 其它入库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E5%85%B6%E5%AE%83%E5%85%A5%E5%BA%93.png)

① 点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条其它入库单。

![新增其它入库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E5%85%B6%E5%AE%83%E5%85%A5%E5%BA%93-%E6%96%B0%E5%A2%9E.png)

② 点击该入库单的「审批」按钮，审批通过该入库单，此时状态会变成“已审批”，同时增加对应的库存、新增库存明细。如下图所示：

![审批其它入库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E5%85%B6%E5%AE%83%E5%85%A5%E5%BA%93-%E5%AE%A1%E6%89%B9.png)

③ 点击该入库单的「反审批」按钮，反审批该入库单，此时状态会变成“未审批”，同时减少对应的库存、新增库存明细。如下图所示：

![反审批其它入库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E5%85%B6%E5%AE%83%E5%85%A5%E5%BA%93-%E5%8F%8D%E5%AE%A1%E6%89%B9.png)

<a id="article-005-_2-其它出库"></a>

### 2. 其它出库

其它出库，由 ErpStockOutController 提供接口，一些 ERP 系统也会称为“仓库出库”，将产品从仓库拿出来，**减少** 产品的库存。

为什么要叫“其它”出库呢？是指除了销售出库、生产出库之外的其它出库操作。

<a id="article-005-_2-表结构"></a>

#### 2. 表结构

友情提示：其它出库相关的表，和其它入库相关的表结构基本一致。

`erp_stock_out` 表和 `erp_stock_out_item` 表，分别对应出库单和出库项。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_stock_out` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '出库编号',
  `no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '出库单号',

  `customer_id` bigint DEFAULT NULL COMMENT '客户编号',
  `out_time` datetime NOT NULL COMMENT '出库时间',

  `total_count` decimal(24,6) NOT NULL COMMENT '合计数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '合计金额，单位：元',

  `status` tinyint NOT NULL COMMENT '状态',

  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  `file_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '附件 URL',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 其它入库单表';
```

① `no`：出库单号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `customer_id`：客户编号。

③ `total_count` 和 `total_price`：合计数量和金额，目前只是记录，并无特殊逻辑。

④ `status`：状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

---

```sql
CREATE TABLE `erp_stock_out_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '出库项编号',
  `out_id` bigint NOT NULL COMMENT '出库编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `product_id` bigint NOT NULL COMMENT '产品编号',

  `product_unit_id` bigint NOT NULL COMMENT '产品单位编号',
  `product_price` decimal(24,6) DEFAULT NULL COMMENT '产品单价',
  `count` decimal(24,6) NOT NULL COMMENT '产品数量',
  `total_price` decimal(24,6) DEFAULT NULL COMMENT '合计金额，单位：元',

  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 其它出库单项表';
```

① `out_id`：出库编号，关联到上面的 `erp_stock_out` 表。

② `warehouse_id` 和 `product_id`：分别关联到仓库和产品。

③ `product_unit_id`、`product_price`、`count` 和 `total_price`：产品单位编号、产品单价、数量和金额。

其中 `total_price` 等于 `product_price * count`。

<a id="article-005-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [ERP 系统 -> 库存管理 -> 其它出库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/stock/out` 目录。

![管理后台 - 其它出库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E5%85%B6%E5%AE%83%E5%87%BA%E5%BA%93.png)

① 点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条其它出库单。

![新增其它出库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E5%85%B6%E5%AE%83%E5%87%BA%E5%BA%93-%E6%96%B0%E5%A2%9E.png)

② 点击该出库单的「审批」按钮，审批通过该出库单，此时状态会变成“已审批”，同时减少对应的库存、新增库存明细。如下图所示：

![审批其它出库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E5%85%B6%E5%AE%83%E5%87%BA%E5%BA%93-%E5%AE%A1%E6%89%B9.png)

③ 点击该出库单的「反审批」按钮，反审批该出库单，此时状态会变成“未审批”，同时增加对应的库存、新增库存明细。如下图所示：

![反审批其它出库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9702/%E5%85%B6%E5%AE%83%E5%87%BA%E5%BA%93-%E5%8F%8D%E5%AE%A1%E6%89%B9.png)

[上一篇：【库存】产品库存、库存明细](#article-004) · [下一篇：【库存】库存调拨、库存盘点](#article-006) · [返回目录](#目录)

---

<a id="article-006"></a>

## 6. 【库存】库存调拨、库存盘点

原文：[【库存】库存调拨、库存盘点](https://cloud.iocoder.cn/erp/stock-move-check/)

本文接 [《【库存】其它入库、其它出库》](08-ERP%20%E6%89%8B%E5%86%8C.md#article-005)，主要讲解库存管理的库存调拨、库存盘点。它们的表关系如下图所示：

![表关系](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9703/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-006-_1-库存调拨"></a>

### 1. 库存调拨

库存调拨，由 ErpStockMoveController 提供接口，将产品从一个仓库调拨到另一个仓库，**减少** 来源仓库的库存，**增加** 目标仓库的库存。

<a id="article-006-_1-表结构"></a>

#### 1. 表结构

`erp_stock_move` 表和 `erp_stock_move_item` 表，分别对应调拨单和调拨项。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_stock_move` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '调拨编号',
  `no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '调拨单号',
  `move_time` datetime NOT NULL COMMENT '调拨时间',

  `total_count` decimal(24,6) NOT NULL COMMENT '合计数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '合计金额，单位：元',
  `status` tinyint NOT NULL COMMENT '状态',

  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  `file_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '附件 URL',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 库存调拨单表';
```

① `no`：调拨单号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `total_count` 和 `total_price`：合计数量和金额，目前只是记录，并无特殊逻辑。

③ `status`：状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

---

```sql
CREATE TABLE `erp_stock_move_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '调拨项编号',

  `move_id` bigint NOT NULL COMMENT '调拨编号',

  `from_warehouse_id` bigint NOT NULL COMMENT '调出仓库编号',
  `to_warehouse_id` bigint NOT NULL COMMENT '调入仓库编号',

  `product_id` bigint NOT NULL COMMENT '产品编号',
  `product_unit_id` bigint NOT NULL COMMENT '产品单位编号',
  `product_price` decimal(24,6) DEFAULT NULL COMMENT '产品单价',
  `count` decimal(24,6) NOT NULL COMMENT '产品数量',
  `total_price` decimal(24,6) DEFAULT NULL COMMENT '合计金额，单位：元',

  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 库存调拨项表';
```

① `move_id`：调拨编号，关联到上面的 `erp_stock_move` 表。

② `from_warehouse_id` 和 `to_warehouse_id`：调出（来源）仓库编号和调入（目标）仓库编号。

③ `product_id`、`product_unit_id`、`product_price`、`count` 和 `total_price`：产品编号、产品单位编号、产品单价、数量和金额。

其中 `total_price` 等于 `product_price * count`。

<a id="article-006-_2-管理后台"></a>

#### 2. 管理后台

对应 [ERP 系统 -> 库存管理 -> 库存调拨] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/stock/move` 目录。

![管理后台 - 库存调拨](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9703/%E5%BA%93%E5%AD%98%E8%B0%83%E6%8B%A8.png)

① 点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条调拨单。

![新增库存调拨](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9703/%E5%BA%93%E5%AD%98%E8%B0%83%E6%8B%A8-%E6%96%B0%E5%A2%9E.png)

② 点击该调拨单的「审批」按钮，审批通过该出库单，此时状态会变成“已审批”，同时会减少来源仓库的库存、增加目标仓库的库存、新增 `2n` 条库存变动记录。如下图所示：

![审批库存调拨](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9703/%E5%BA%93%E5%AD%98%E8%B0%83%E6%8B%A8-%E5%AE%A1%E6%89%B9.png)

③ 点击该调拨单的「反审批」按钮，反审批该调拨单，此时状态会变成“未审批”，同时会增加来源仓库的库存、减少目标仓库的库存、新增 `2n` 条库存变动记录。如下图所示：

![反审批库存调拨](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9703/%E5%BA%93%E5%AD%98%E8%B0%83%E6%8B%A8-%E5%8F%8D%E5%AE%A1%E6%89%B9.png)

<a id="article-006-_2-库存盘点"></a>

### 2. 库存盘点

库存盘点，由 ErpStockCheckController 提供接口，盘点产品在仓库的具体库存，**修改** 它在该仓库的库存。

<a id="article-006-_2-1-表结构"></a>

#### 2.1 表结构

`erp_stock_check` 表和 `erp_stock_check_item` 表，分别对应盘点单和盘点项。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_stock_check` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '盘点编号',

  `no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '盘点单号',
  `check_time` datetime NOT NULL COMMENT '盘点时间',

  `total_count` decimal(24,6) NOT NULL COMMENT '合计数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '合计金额，单位：元',

  `status` tinyint NOT NULL COMMENT '状态',

  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  `file_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '附件 URL',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 库存盘点单表';
```

① `no`：盘点单号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `total_count` 和 `total_price`：合计数量和金额，目前只是记录，并无特殊逻辑。

③ `status`：状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

---

```sql
CREATE TABLE `erp_stock_check_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '调拨项编号',

  `check_id` bigint NOT NULL COMMENT '调拨编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `product_id` bigint NOT NULL COMMENT '产品编号',

  `product_unit_id` bigint NOT NULL COMMENT '产品单位编号',
  `product_price` decimal(24,6) DEFAULT NULL COMMENT '产品单价',
  `count` decimal(24,6) NOT NULL COMMENT '盈亏数量',
  `total_price` decimal(24,6) DEFAULT NULL COMMENT '合计金额，单位：元',

  `stock_count` decimal(24,6) NOT NULL COMMENT '账面数量（当前库存）',
  `actual_count` decimal(24,6) NOT NULL COMMENT '实际数量（实际库存）',

  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 库存盘点项表';
```

① `check_id`：盘点编号，关联到上面的 `erp_stock_check` 表。

② `warehouse_id` 和 `product_id`：仓库编号和产品编号，表示被盘点的产品在该仓库的库存。

③ `product_unit_id`、`product_price`、`count` 和 `total_price`：产品单位编号、产品单价、盈亏数量和金额。

其中 `total_price` 等于 `product_price * count`。

④ `stock_count` 和 `actual_count`：账面数量（当前库存）和实际数量（实际库存），这 2 个字段的差值就是盈亏数量 `count`。

不过也要注意，这 2 个字段更多是冗余，核心还是 `count` 表示盈亏。如果 `count` 是正数则库存增加（入库），`count` 是负数则库存减少（出库）。

<a id="article-006-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [ERP 系统 -> 库存管理 -> 库存盘点] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/stock/check` 目录。

① 点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条盘点单。

![新增库存盘点](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9703/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9-%E6%96%B0%E5%A2%9E.png)

② 点击该盘点单的「审批」按钮，审批通过该盘点单，此时状态会变成“已审批”，同时会修改对应的库存、新增库存明细。如下图所示：

![审批库存盘点](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9703/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9-%E5%AE%A1%E6%89%B9.png)

③ 点击该盘点单的「反审批」按钮，反审批该盘点单，此时状态会变成“未审批”，同时会修改对应的库存、新增库存明细。如下图所示：

![反审批库存盘点](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E5%BA%93%E5%AD%98%E6%A8%A1%E5%9D%9703/%E5%BA%93%E5%AD%98%E7%9B%98%E7%82%B9-%E5%8F%8D%E5%AE%A1%E6%89%B9.png)

[上一篇：【库存】其它入库、其它出库](#article-005) · [下一篇：【采购】采购订单、入库、退货](#article-007) · [返回目录](#目录)

---

<a id="article-007"></a>

## 7. 【采购】采购订单、入库、退货

原文：[【采购】采购订单、入库、退货](https://cloud.iocoder.cn/erp/purchase/)

采购模块，由 `my-music-module-erp` 后端模块的 `purchase` 包实现，主要有采购订单、采购入库、采购退货等功能。如下图所示：

![表关系](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

它的整体流程，如下图所示：

![整体流程](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E6%95%B4%E4%BD%93%E6%B5%81%E7%A8%8B.png)

<a id="article-007-_1-供应商"></a>

### 1. 供应商

供应商，由 ErpSupplierController 提供接口，所有采购都是针对供应商进行操作的。

<a id="article-007-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_supplier` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '供应商编号',
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '供应商名称',
  `contact` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '联系人',
  `mobile` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机号码',
  `telephone` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '联系电话',
  `email` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '电子邮箱',
  `fax` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '传真',
  `remark` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  `status` tinyint NOT NULL COMMENT '开启状态',
  `sort` int NOT NULL COMMENT '排序',
  `tax_no` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '纳税人识别号',
  `tax_percent` decimal(24,6) DEFAULT NULL COMMENT '税率',
  `bank_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '开户行',
  `bank_account` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '开户账号',
  `bank_address` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '开户地址',
  PRIMARY KEY (`id` DESC)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 供应商表';
```

都是一些信息字段，仅仅用于展示，没有什么特殊逻辑。

<a id="article-007-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [ERP 系统 -> 采购管理 -> 供应商信息] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/purchase/supplier` 目录。

![供应商信息](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E4%BE%9B%E5%BA%94%E5%95%86%E4%BF%A1%E6%81%AF.png)

<a id="article-007-_2-采购订单"></a>

### 2. 采购订单

采购订单，由 ErpPurchaseOrderController 提供接口，它不会直接影响库存，只有在入库、退货等操作才会影响库存。

<a id="article-007-_2-1-表结构"></a>

#### 2.1 表结构

`erp_purchase_order` 表和 `erp_purchase_order_items` 表，分别对应采购订单和采购订单项。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_purchase_order` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '采购单编号',

  `status` tinyint NOT NULL COMMENT '采购状态',
  `order_time` datetime NOT NULL COMMENT '采购时间',

  `supplier_id` bigint NOT NULL COMMENT '供应商编号',
  `account_id` bigint DEFAULT NULL COMMENT '结算账户编号',

  `total_count` decimal(24,6) NOT NULL COMMENT '合计数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '合计价格，单位：元',
  `total_product_price` decimal(24,6) NOT NULL COMMENT '合计产品价格，单位：元',
  `total_tax_price` decimal(24,6) NOT NULL COMMENT '合计税额，单位：元',
  `discount_percent` decimal(24,6) NOT NULL COMMENT '优惠率，百分比',
  `discount_price` decimal(24,6) NOT NULL COMMENT '优惠金额，单位：元',
  `deposit_price` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '定金金额，单位：元',

  `file_url` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '附件地址',
  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',

  `in_count` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '采购入库数量',
  `return_count` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '采购退货数量',

  PRIMARY KEY (`id`),
  UNIQUE KEY `no` (`no`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 采购订单表';
```

① `no`：采购单号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `status`：采购状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

③ `supplier_id`：供应商编号，关联到上面的 `erp_supplier` 表。

`account_id`：结算账户编号，关联后续的 `erp_account` 表。暂时不用关注，它用于采购的付款。

④ `total_count`、`total_price`、`total_product_price`、`total_tax_price`、`discount_percent`、`discount_price` 和 `deposit_price`：合计数量、合计价格、合计产品价格、合计税额、优惠率、优惠金额和定金金额。

⑤ `in_count`：该采购订单已经入库的数量。一个订单可以被多次采购入库，但是不能超过最大的 `total_count`，所以需要记录已经入库的数量。

⑥ `return_count`：该采购订单已经退货的数量。一个订单可以被多次采购退货，但是不能超过最大的 `total_count`，所以需要记录已经退货的数量。

---

```sql
CREATE TABLE `erp_purchase_order_items` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `order_id` bigint NOT NULL COMMENT '采购订单编号',

  `product_id` bigint NOT NULL COMMENT '产品编号',

  `product_unit_id` bigint NOT NULL COMMENT '产品单位单位',
  `product_price` decimal(24,6) NOT NULL COMMENT '产品单价',
  `count` decimal(24,6) NOT NULL COMMENT '数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '总价',
  `tax_percent` decimal(24,6) DEFAULT NULL COMMENT '税率，百分比',
  `tax_price` decimal(24,6) DEFAULT NULL COMMENT '税额，单位：元',

  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',

  `in_count` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '采购入库数量',
  `return_count` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '采购退货数量',

  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='ERP 采购订单项表';
```

① `order_id`：采购订单编号，关联到上面的 `erp_purchase_order` 表。

② `product_id`：产品编号。

注意，因为采购订单不直接涉及库存，所以它并没有 `warehouse_id` 字段，也就是说它不关心库存的具体仓库。

③ `product_unit_id`、`product_price`、`count`、`total_price`、`tax_percent` 和 `tax_price`：产品单位编号、产品单价、数量、总价、税率和税额。

其中 `total_price` 等于 `product_price * count + tax_price`。（额外多了税额）

④ `in_count` 和 `return_count`：同 `erp_purchase_order` 表，只是它表示的是该订单“项”的入库数量和退货数量，当然它也不能超过最大的 `count`。

<a id="article-007-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [ERP 系统 -> 采购管理 -> 采购订单] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/purchase/order` 目录。

![采购订单](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E9%87%87%E8%B4%AD%E8%AE%A2%E5%8D%95.png)

① 点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条采购订单。

![新增采购订单](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E9%87%87%E8%B4%AD%E8%AE%A2%E5%8D%95-%E6%96%B0%E5%A2%9E.png)

② 点击该采购订单的「审批」按钮，审批通过该采购订单，此时状态会变成“已审批”，但是并不会影响库存。

<a id="article-007-_3-采购入库"></a>

### 3. 采购入库

采购入库，由 ErpPurchaseInController 提供接口，它会影响（增加）库存。总的来说，它的逻辑和 [其它入库](https://cloud.iocoder.cn/erp/stock-in-out) 基本一致，只是它是针对采购的入库。

<a id="article-007-_3-1-表结构"></a>

#### 3.1 表结构

`erp_purchase_in` 表和 `erp_purchase_in_items` 表，分别对应采购入库和采购入库项。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_purchase_in` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '采购入库编号',

  `status` tinyint NOT NULL COMMENT '采购状态',
  `in_time` datetime NOT NULL COMMENT '入库时间',

  `supplier_id` bigint NOT NULL COMMENT '供应商编号',
  `account_id` bigint NOT NULL COMMENT '结算账户编号',

  `order_id` bigint NOT NULL COMMENT '采购订单编号',
  `order_no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '采购订单号',

  `total_count` decimal(24,6) NOT NULL COMMENT '合计数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '合计价格，单位：元',
  `total_product_price` decimal(24,6) NOT NULL COMMENT '合计产品价格，单位：元',
  `total_tax_price` decimal(24,6) NOT NULL COMMENT '合计税额，单位：元',
  `discount_percent` decimal(24,6) NOT NULL COMMENT '优惠率，百分比',
  `discount_price` decimal(24,6) NOT NULL COMMENT '优惠金额，单位：元',
  `other_price` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '其它金额，单位：元',

  `payment_price` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '已付款金额，单位：元',

  `file_url` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '附件地址',
  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`),
  UNIQUE KEY `no` (`no`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 采购入库表';
```

① `no`：采购入库编号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `status`：入库状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

③ `supplier_id`：供应商编号，关联到上面的 `erp_supplier` 表。

`account_id`：结算账户编号，关联后续的 `erp_account` 表。暂时不用关注，它用于采购的付款。

④ `order_id` 和 `order_no`：采购订单编号和采购订单号，关联到上面的 `erp_purchase_order` 表。

⑤ `total_count`、`total_price`、`total_product_price`、`total_tax_price`、`discount_percent`、`discount_price` 和 `other_price`：合计数量、合计价格、合计产品价格、合计税额、优惠率、优惠金额和其它金额。

其中，`total_price` 等于 `total_product_price + total_tax_price + other_price - discount_price`。

⑥ `payment_price`：已付款金额，单位：元。暂时不用关注，它用于采购的付款。

---

```sql
CREATE TABLE `erp_purchase_in_items` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `in_id` bigint NOT NULL COMMENT '采购入库编号',

  `order_item_id` bigint NOT NULL COMMENT '采购订单项编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `product_id` bigint NOT NULL COMMENT '产品编号',

  `product_unit_id` bigint NOT NULL COMMENT '产品单位单位',
  `product_price` decimal(24,6) NOT NULL COMMENT '产品单价',
  `count` decimal(24,6) NOT NULL COMMENT '数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '总价',
  `tax_percent` decimal(24,6) DEFAULT NULL COMMENT '税率，百分比',
  `tax_price` decimal(24,6) DEFAULT NULL COMMENT '税额，单位：元',

  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='ERP 销售入库项表';
```

① `in_id`：采购入库编号，关联到上面的 `erp_purchase_in` 表。

② `order_item_id`：采购订单项编号，关联到上面的 `erp_purchase_order_items` 表，因为它需要对应的 `in_count` 字段。

③ `warehouse_id` 和 `product_id`：分别关联到仓库和产品，因为它涉及到库存变更。

④ `product_unit_id`、`product_price`、`count`、`total_price`、`tax_percent` 和 `tax_price`：产品单位编号、产品单价、数量、总价、税率和税额。

其中 `total_price` 等于 `product_price * count + tax_price`。（额外多了税额）

<a id="article-007-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [ERP 系统 -> 采购管理 -> 采购入库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/purchase/in` 目录。

![采购入库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93.png)

① 点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条采购入库。

![新增采购入库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93-%E6%96%B0%E5%A2%9E.png)

② 点击该采购入库的「审批」按钮，审批通过该采购入库，此时状态会变成“已审批”，同时会增加对应的库存、新增库存明细。如下图所示：

![审批采购入库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93-%E5%AE%A1%E6%89%B9.png)

③ 点击该采购入库的「反审批」按钮，反审批该采购入库，此时状态会变成“未审批”，同时会减少对应的库存、新增库存明细。如下图所示：

![反审批采购入库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E9%87%87%E8%B4%AD%E5%85%A5%E5%BA%93-%E5%8F%8D%E5%AE%A1%E6%89%B9.png)

<a id="article-007-_4-采购退货"></a>

### 4. 采购退货

采购退货，由 ErpPurchaseReturnController 提供接口，它会影响（减少）库存。总的来说，它的逻辑和 [其它出库](https://cloud.iocoder.cn/erp/stock-in-out) 基本一致，只是它是针对采购的出库。

<a id="article-007-_4-1-表结构"></a>

#### 4.1 表结构

友情提示：采购退货相关的表，和采购入库相关的表结构基本一致。

`erp_purchase_return` 表和 `erp_purchase_return_items` 表，分别对应采购退货和采购退货项。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_purchase_return` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '采购退货编号',

  `status` tinyint NOT NULL COMMENT '退货状态',
  `return_time` datetime NOT NULL COMMENT '退货时间',

  `supplier_id` bigint NOT NULL COMMENT '供应商编号',
  `account_id` bigint NOT NULL COMMENT '结算账户编号',

  `order_id` bigint NOT NULL COMMENT '采购订单编号',
  `order_no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '采购订单号',

  `total_count` decimal(24,6) NOT NULL COMMENT '合计数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '合计价格，单位：元',
  `total_product_price` decimal(24,6) NOT NULL COMMENT '合计产品价格，单位：元',
  `total_tax_price` decimal(24,6) NOT NULL COMMENT '合计税额，单位：元',
  `discount_percent` decimal(24,6) NOT NULL COMMENT '优惠率，百分比',
  `discount_price` decimal(24,6) NOT NULL COMMENT '优惠金额，单位：元',
  `other_price` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '其它金额，单位：元',

  `refund_price` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '已退款金额，单位：元',

  `file_url` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '附件地址',
  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`),
  UNIQUE KEY `no` (`no`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 采购退货表';
```

① `no`：采购退货编号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `status`：退货状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

③ `supplier_id`：供应商编号，关联到上面的 `erp_supplier` 表。

`account_id`：结算账户编号，关联后续的 `erp_account` 表。暂时不用关注，它用于采购的付款。

④ `order_id` 和 `order_no`：采购订单编号和采购订单号，关联到上面的 `erp_purchase_order` 表。

疑问：采购退货，为什么不是针对采购入库进行退货，而是针对采购订单进行退货呢？

确实是有 ERP 是针对采购入库进行退货的，不过相对比较少。和一些做 ERP 的朋友交流过，他们的倾向于基于采购订单进行退货。

⑤ `total_count`、`total_price`、`total_product_price`、`total_tax_price`、`discount_percent`、`discount_price` 和 `other_price`：合计数量、合计价格、合计产品价格、合计税额、优惠率、优惠金额和其它金额。

其中，`total_price` 等于 `total_product_price + total_tax_price + other_price - discount_price`。

【差异】⑥ `refund_price`：已退款金额，单位：元。暂时不用关注，它用于采购的付款。

---

```sql
CREATE TABLE `erp_purchase_return_items` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `return_id` bigint NOT NULL COMMENT '采购退货编号',

  `order_item_id` bigint NOT NULL COMMENT '采购订单项编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `product_id` bigint NOT NULL COMMENT '产品编号',

  `product_unit_id` bigint NOT NULL COMMENT '产品单位单位',
  `product_price` decimal(24,6) NOT NULL COMMENT '产品单价',
  `count` decimal(24,6) NOT NULL COMMENT '数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '总价',
  `tax_percent` decimal(24,6) DEFAULT NULL COMMENT '税率，百分比',
  `tax_price` decimal(24,6) DEFAULT NULL COMMENT '税额，单位：元',

  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=45 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='ERP 采购退货项表';
```

① `return_id`：采购退货编号，关联到上面的 `erp_purchase_return` 表。

② `order_item_id`：采购订单项编号，关联到上面的 `erp_purchase_order_items` 表，因为它需要对应的 `return_count` 字段。

③ `warehouse_id` 和 `product_id`：分别关联到仓库和产品，因为它涉及到库存变更。

④ `product_unit_id`、`product_price`、`count`、`total_price`、`tax_percent` 和 `tax_price`：产品单位编号、产品单价、数量、总价、税率和税额。

其中 `total_price` 等于 `product_price * count + tax_price`。（额外多了税额）

<a id="article-007-_4-2-管理后台"></a>

#### 4.2 管理后台

对应 [ERP 系统 -> 采购管理 -> 采购退货] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/purchase/return` 目录。

![采购退货](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E9%87%87%E8%B4%AD%E9%80%80%E8%B4%A7.png)

① 点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条采购退货。

![新增采购退货](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E9%87%87%E8%B4%AD%E9%80%80%E8%B4%A7-%E6%96%B0%E5%A2%9E.png)

② 点击该采购退货的「审批」按钮，审批通过该采购退货，此时状态会变成“已审批”，同时会减少对应的库存、新增库存明细。如下图所示：

![审批采购退货](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E9%87%87%E8%B4%AD%E9%80%80%E8%B4%A7-%E5%AE%A1%E6%89%B9.png)

③ 点击该采购退货的「反审批」按钮，反审批该采购退货，此时状态会变成“未审批”，同时会增加对应的库存、新增库存明细。如下图所示：

![反审批采购退货](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%87%87%E8%B4%AD%E6%A8%A1%E5%9D%97/%E9%87%87%E8%B4%AD%E9%80%80%E8%B4%A7-%E5%8F%8D%E5%AE%A1%E6%89%B9.png)

<a id="article-007-_5-采购付款"></a>

### 5. 采购付款

参见 [《【财务】采购付款、销售收款》](https://cloud.iocoder.cn/erp/finance-payment-receipt/) 文档。

[上一篇：【库存】库存调拨、库存盘点](#article-006) · [下一篇：【销售】销售订单、出库、退货](#article-008) · [返回目录](#目录)

---

<a id="article-008"></a>

## 8. 【销售】销售订单、出库、退货

原文：[【销售】销售订单、出库、退货](https://cloud.iocoder.cn/erp/sale/)

友情提示：“销售”和“采购”目前是基本一致的，只是“销售”是向“客户”卖，“采购”是从“供应商”买。

销售模块，由 `my-music-module-erp` 后端模块的 `sale` 包实现，主要有销售订单、销售出库、销售退货等功能。如下图所示：

![表关系](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

它的整体流程，如下图所示：

![整体流程](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E6%95%B4%E4%BD%93%E6%B5%81%E7%A8%8B.png)

<a id="article-008-_1-客户"></a>

### 1. 客户

客户，由 ErpCustomerController 提供接口，所有销售都是针对客户进行操作的。

<a id="article-008-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_customer` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '客户编号',
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '客户名称',
  `contact` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '联系人',
  `mobile` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机号码',
  `telephone` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '联系电话',
  `email` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '电子邮箱',
  `fax` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '传真',
  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  `status` tinyint NOT NULL COMMENT '开启状态',
  `sort` int NOT NULL COMMENT '排序',
  `tax_no` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '纳税人识别号',
  `tax_percent` decimal(24,6) DEFAULT NULL COMMENT '税率',
  `bank_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '开户行',
  `bank_account` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '开户账号',
  `bank_address` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '开户地址',
  PRIMARY KEY (`id` DESC)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 客户表';
```

都是一些信息字段，仅仅用于展示，没有什么特殊逻辑。

<a id="article-008-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [ERP 系统 -> 销售管理 -> 客户信息] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/sale/customer` 目录。

![客户信息](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E5%AE%A2%E6%88%B7%E4%BF%A1%E6%81%AF.png)

<a id="article-008-_2-销售订单"></a>

### 2. 销售订单

销售订单，由 ErpSaleOrderController 提供接口，它不会直接影响库存，只有在出库、退货等操作才会影响库存。

<a id="article-008-_2-1-表结构"></a>

#### 2.1 表结构

`erp_sale_order` 表和 `erp_sale_order_items` 表，分别对应销售订单和销售订单项。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_sale_order` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `no` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '销售单编号',

  `status` tinyint NOT NULL COMMENT '销售状态',
  `order_time` datetime NOT NULL COMMENT '下单时间',

  `customer_id` bigint NOT NULL COMMENT '客户编号',
  `account_id` bigint DEFAULT NULL COMMENT '结算账户编号',
  `sale_user_id` bigint DEFAULT NULL COMMENT '销售用户编号',

  `total_count` decimal(24,6) NOT NULL COMMENT '合计数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '合计价格，单位：元',
  `total_product_price` decimal(24,6) NOT NULL COMMENT '合计产品价格，单位：元',
  `total_tax_price` decimal(24,6) NOT NULL COMMENT '合计税额，单位：元',
  `discount_percent` decimal(24,6) NOT NULL COMMENT '优惠率，百分比',
  `discount_price` decimal(24,6) NOT NULL COMMENT '优惠金额，单位：元',
  `deposit_price` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '定金金额，单位：元',

  `file_url` varchar(512) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '附件地址',
  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',

  `out_count` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '销售出库数量',
  `return_count` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '销售退货数量',

  PRIMARY KEY (`id`),
  UNIQUE KEY `no` (`no`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 销售订单表';
```

① `no`：销售单号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `status`：销售状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

③ `customer_id`：客户编号，关联 `erp_customer` 表。

`account_id`：结算账户编号，关联后续的 `erp_account` 表。暂时不用关注，它用于销售的收款。

④ `total_count`、`total_price`、`total_product_price`、`total_tax_price`、`discount_percent`、`discount_price` 和 `deposit_price`：合计数量、合计价格、合计产品价格、合计税额、优惠率、优惠金额和定金金额。

⑤ `out_count`：该销售订单已经出库的数量。一个订单可以被多次销售出库，但是不能超过最大的 `total_count`，所以需要记录已经出库的数量。

⑥ `return_count`：该销售订单已经退货的数量。一个订单可以被多次销售退货，但是不能超过最大的 `total_count`，所以需要记录已经退货的数量。

---

```sql
CREATE TABLE `erp_sale_order_items` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `order_id` bigint NOT NULL COMMENT '销售订单编号',

  `product_id` bigint NOT NULL COMMENT '产品编号',

  `product_unit_id` bigint NOT NULL COMMENT '产品单位单位',
  `product_price` decimal(24,6) NOT NULL COMMENT '产品单价',
  `count` decimal(24,6) NOT NULL COMMENT '数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '总价',
  `tax_percent` decimal(24,6) DEFAULT NULL COMMENT '税率，百分比',
  `tax_price` decimal(24,6) DEFAULT NULL COMMENT '税额，单位：元',

  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',

  `out_count` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '销售出库数量',
  `return_count` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '销售退货数量',

  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='ERP 销售订单项表';
```

① `order_id`：销售订单编号，关联到上面的 `erp_sale_order` 表。

② `product_id`：产品编号。

注意，因为销售订单不直接涉及库存，所以它并没有 `warehouse_id` 字段，也就是说它不关心库存的具体仓库。

③ `product_unit_id`、`product_price`、`count`、`total_price`、`tax_percent` 和 `tax_price`：产品单位编号、产品单价、数量、总价、税率和税额。

其中 `total_price` 等于 `product_price * count + tax_price`。（额外多了税额）

④ `in_count` 和 `return_count`：同 `erp_sale_order` 表，只是它表示的是该订单“项”的出库数量和退货数量，当然它也不能超过最大的 `count`。

<a id="article-008-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [ERP 系统 -> 销售管理 -> 销售订单] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/sale/order` 目录。

![销售订单](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E9%94%80%E5%94%AE%E8%AE%A2%E5%8D%95.png)

① 点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条销售订单。

![新增销售订单](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E9%94%80%E5%94%AE%E8%AE%A2%E5%8D%95-%E6%96%B0%E5%A2%9E.png)

② 点击该销售订单的「审批」按钮，审批通过该销售订单，此时状态会变成“已审批”，但是并不会影响库存。

<a id="article-008-_3-销售出库"></a>

### 3. 销售出库

销售出库，由 ErpSaleOutController 提供接口，它会影响（减少）库存。总的来说，它的逻辑和 [其它出库](https://cloud.iocoder.cn/erp/stock-in-out) 基本一致，只是它是针对销售的出库。

<a id="article-008-_3-1-表结构"></a>

#### 3.1 表结构

`erp_sale_out` 表和 `erp_sale_out_items` 表，分别对应销售出库和销售出库项。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_sale_out` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '销售出库编号',

  `status` tinyint NOT NULL COMMENT '出库状态',
  `out_time` datetime NOT NULL COMMENT '出库时间',

  `customer_id` bigint NOT NULL COMMENT '客户编号',
  `account_id` bigint NOT NULL COMMENT '结算账户编号',
  `sale_user_id` bigint DEFAULT NULL COMMENT '销售用户编号',

  `order_id` bigint NOT NULL COMMENT '销售订单编号',
  `order_no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '销售订单号',

  `total_count` decimal(24,6) NOT NULL COMMENT '合计数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '合计价格，单位：元',
  `total_product_price` decimal(24,6) NOT NULL COMMENT '合计产品价格，单位：元',
  `total_tax_price` decimal(24,6) NOT NULL COMMENT '合计税额，单位：元',
  `discount_percent` decimal(24,6) NOT NULL COMMENT '优惠率，百分比',
  `discount_price` decimal(24,6) NOT NULL COMMENT '优惠金额，单位：元',
  `other_price` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '其它金额，单位：元',

  `receipt_price` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '已收款金额，单位：元',

  `file_url` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '附件地址',
  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`),
  UNIQUE KEY `no` (`no`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 销售出库表';
```

① `no`：销售出库编号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `status`：出库状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

③ `customer_id`：客户编号，关联 `erp_customer` 表。

`account_id`：结算账户编号，关联后续的 `erp_account` 表。暂时不用关注，它用于销售的收款。

④ `order_id` 和 `order_no`：销售订单编号和销售订单号，关联到上面的 `erp_sale_order` 表。

⑤ `total_count`、`total_price`、`total_product_price`、`total_tax_price`、`discount_percent`、`discount_price` 和 `other_price`：合计数量、合计价格、合计产品价格、合计税额、优惠率、优惠金额和其它金额。

其中，`total_price` 等于 `total_product_price + total_tax_price + other_price - discount_price`。

⑥ `receipt_price`：已收款金额，单位：元。暂时不用关注，它用于销售的收款。

---

```sql
CREATE TABLE `erp_sale_out_items` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `out_id` bigint NOT NULL COMMENT '销售出库编号',

  `order_item_id` bigint NOT NULL COMMENT '销售订单项编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `product_id` bigint NOT NULL COMMENT '产品编号',

  `product_unit_id` bigint NOT NULL COMMENT '产品单位单位',
  `product_price` decimal(24,6) NOT NULL COMMENT '产品单价',
  `count` decimal(24,6) NOT NULL COMMENT '数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '总价',
  `tax_percent` decimal(24,6) DEFAULT NULL COMMENT '税率，百分比',
  `tax_price` decimal(24,6) DEFAULT NULL COMMENT '税额，单位：元',

  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='ERP 销售出库项表';
```

① `out_id`：销售出库编号，关联到上面的 `erp_sale_out` 表。

② `order_item_id`：销售订单项编号，关联到上面的 `erp_sale_order_items` 表，因为它需要对应的 `out_count` 字段。

③ `warehouse_id` 和 `product_id`：分别关联到仓库和产品，因为它涉及到库存变更。

④ `product_unit_id`、`product_price`、`count`、`total_price`、`tax_percent` 和 `tax_price`：产品单位编号、产品单价、数量、总价、税率和税额。

其中 `total_price` 等于 `product_price * count + tax_price`。（额外多了税额）

<a id="article-008-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [ERP 系统 -> 销售管理 -> 销售出库] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/sale/out` 目录。

![销售出库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93.png)

① 点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条销售出库。

![新增销售出库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93-%E6%96%B0%E5%A2%9E.png)

② 点击该销售出库的「审批」按钮，审批通过该销售出库，此时状态会变成“已审批”，同时会减少对应的库存、新增库存明细。如下图所示：

![审批销售出库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93-%E5%AE%A1%E6%89%B9.png)

③ 点击该销售出库的「反审批」按钮，反审批该销售出库，此时状态会变成“未审批”，同时会增加对应的库存、新增库存明细。如下图所示：

![反审批销售出库](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E9%94%80%E5%94%AE%E5%87%BA%E5%BA%93-%E5%8F%8D%E5%AE%A1%E6%89%B9.png)

<a id="article-008-_4-销售退货"></a>

### 4. 销售退货

销售退货，由 ErpSaleReturnController 提供接口，它会影响（增加）库存。总的来说，它的逻辑和 [其它入库](https://cloud.iocoder.cn/erp/stock-in-out) 基本一致，只是它是针对销售的入库。

<a id="article-008-_4-1-表结构"></a>

#### 4.1 表结构

友情提示：销售退货相关的表，和销售出库相关的表结构基本一致。

`erp_sale_return` 表和 `erp_sale_return_items` 表，分别对应销售退货和销售退货项。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_sale_return` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',
  `no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '销售退货编号',

  `status` tinyint NOT NULL COMMENT '退货状态',
  `return_time` datetime NOT NULL COMMENT '退货时间',

  `customer_id` bigint NOT NULL COMMENT '客户编号',
  `account_id` bigint NOT NULL COMMENT '结算账户编号',
  `sale_user_id` bigint DEFAULT NULL COMMENT '销售用户编号',

  `order_id` bigint NOT NULL COMMENT '销售订单编号',
  `order_no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '销售订单号',

  `total_count` decimal(24,6) NOT NULL COMMENT '合计数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '合计价格，单位：元',
  `total_product_price` decimal(24,6) NOT NULL COMMENT '合计产品价格，单位：元',
  `total_tax_price` decimal(24,6) NOT NULL COMMENT '合计税额，单位：元',
  `discount_percent` decimal(24,6) NOT NULL COMMENT '优惠率，百分比',
  `discount_price` decimal(24,6) NOT NULL COMMENT '优惠金额，单位：元',
  `other_price` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '其它金额，单位：元',

  `refund_price` decimal(24,6) NOT NULL DEFAULT '0.000000' COMMENT '已退款金额，单位：元',

  `file_url` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '附件地址',
  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`),
  UNIQUE KEY `no` (`no`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 销售退货表';
```

① `no`：销售退货编号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `status`：退货状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

③ `customer_id`：客户编号，关联 `erp_customer` 表。

`account_id`：结算账户编号，关联后续的 `erp_account` 表。暂时不用关注，它用于销售的收款。

④ `order_id` 和 `order_no`：销售订单编号和销售订单号，关联到上面的 `erp_sale_order` 表。

⑤ `total_count`、`total_price`、`total_product_price`、`total_tax_price`、`discount_percent`、`discount_price` 和 `other_price`：合计数量、合计价格、合计产品价格、合计税额、优惠率、优惠金额和其它金额。

其中，`total_price` 等于 `total_product_price + total_tax_price + other_price - discount_price`。

【差异】⑥ `refund_price`：已退款金额，单位：元。暂时不用关注，它用于销售的收款。

---

```sql
CREATE TABLE `erp_sale_return_items` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `return_id` bigint NOT NULL COMMENT '销售退货编号',

  `order_item_id` bigint NOT NULL COMMENT '销售订单项编号',

  `warehouse_id` bigint NOT NULL COMMENT '仓库编号',
  `product_id` bigint NOT NULL COMMENT '产品编号',

  `product_unit_id` bigint NOT NULL COMMENT '产品单位单位',
  `product_price` decimal(24,6) NOT NULL COMMENT '产品单价',
  `count` decimal(24,6) NOT NULL COMMENT '数量',
  `total_price` decimal(24,6) NOT NULL COMMENT '总价',
  `tax_percent` decimal(24,6) DEFAULT NULL COMMENT '税率，百分比',
  `tax_price` decimal(24,6) DEFAULT NULL COMMENT '税额，单位：元',

  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=43 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='ERP 销售退货项表';
```

① `return_id`：销售退货编号，关联到上面的 `erp_sale_return` 表。

② `order_item_id`：销售订单项编号，关联到上面的 `erp_sale_order_items` 表，因为它需要对应的 `return_count` 字段。

③ `warehouse_id` 和 `product_id`：分别关联到仓库和产品，因为它涉及到库存变更。

④ `product_unit_id`、`product_price`、`count`、`total_price`、`tax_percent` 和 `tax_price`：产品单位编号、产品单价、数量、总价、税率和税额。

其中 `total_price` 等于 `product_price * count + tax_price`。（额外多了税额）

<a id="article-008-_4-2-管理后台"></a>

#### 4.2 管理后台

对应 [ERP 系统 -> 销售管理 -> 销售退货] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/sale/return` 目录。

![销售退货](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E9%94%80%E5%94%AE%E9%80%80%E8%B4%A7.png)

① 点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条销售退货。

![新增销售退货](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E9%94%80%E5%94%AE%E9%80%80%E8%B4%A7-%E6%96%B0%E5%A2%9E.png)

② 点击该销售退货的「审批」按钮，审批通过该销售退货，此时状态会变成“已审批”，同时会增加对应的库存、新增库存明细。如下图所示：

![审批销售退货](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E9%94%80%E5%94%AE%E9%80%80%E8%B4%A7-%E5%AE%A1%E6%89%B9.png)

③ 点击该销售退货的「反审批」按钮，反审批该销售退货，此时状态会变成“未审批”，同时会减少对应的库存、新增库存明细。如下图所示：

![反审批销售退货](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E9%94%80%E5%94%AE%E6%A8%A1%E5%9D%97/%E9%94%80%E5%94%AE%E9%80%80%E8%B4%A7-%E5%8F%8D%E5%AE%A1%E6%89%B9.png)

<a id="article-008-_5-销售收款"></a>

### 5. 销售收款

参见 [《【财务】采购付款、销售收款》](https://cloud.iocoder.cn/erp/finance-payment-receipt/) 文档。

[上一篇：【采购】采购订单、入库、退货](#article-007) · [下一篇：【财务】采购付款、销售收款](#article-009) · [返回目录](#目录)

---

<a id="article-009"></a>

## 9. 【财务】采购付款、销售收款

原文：[【财务】采购付款、销售收款](https://cloud.iocoder.cn/sale/finance-payment-receipt/)

财务管理，由 `my-music-module-erp` 后端模块的 `finance` 包实现，主要包括如下菜单：

![财务管理](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86.png)

友情提示：目前财务相关的功能还做的相对简单，后续会继续增强！！！

本文，我们主要讲解结算账户、采购付款、销售收款三个功能。它们的表关系如下图所示：

![表关系](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-009-_1-结算账户"></a>

### 1. 结算账户

结算账户，由 ErpAccountController 提供接口，是指公司与供应商、客户之间的结算账户。

<a id="article-009-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_account` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '结算账户编号',
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '账户名称',
  `no` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '账户编码',
  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  `status` tinyint NOT NULL COMMENT '开启状态',
  `sort` int NOT NULL COMMENT '排序',
  `default_status` bit(1) DEFAULT b'0' COMMENT '是否默认',
  PRIMARY KEY (`id` DESC)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 结算账户';
```

都是一些信息字段，仅仅用于展示，没有什么特殊逻辑。

<a id="article-009-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [ERP 系统 -> 财务管理 -> 结算账户] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/finance/account` 目录。

![结算账户](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E7%BB%93%E7%AE%97%E8%B4%A6%E6%88%B7.png)

<a id="article-009-_2-采购付款"></a>

### 2. 采购付款

采购付款，由 ErpFinancePaymentController 提供接口，用于对采购入库进行付款，以及对采购退货进行退款。

<a id="article-009-_2-1-表结构"></a>

#### 2.1 表结构

`erp_finance_payment` 表和 `erp_finance_payment_item` 表，分别对应录付款单和付款单明细。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_finance_payment` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `no` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '付款单号',

  `status` tinyint NOT NULL COMMENT '状态',
  `payment_time` datetime NOT NULL COMMENT '付款时间',

  `supplier_id` bigint NOT NULL COMMENT '供应商编号',
  `finance_user_id` bigint DEFAULT NULL COMMENT '财务人员编号',
  `account_id` bigint NOT NULL COMMENT '付款账户编号',

  `total_price` decimal(24,6) NOT NULL COMMENT '合计价格，单位：元',
  `discount_price` decimal(24,6) NOT NULL COMMENT '优惠金额，单位：元',
  `payment_price` decimal(24,6) NOT NULL COMMENT '实付金额，单位：分',

  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 付款单表';
```

① `no`：付款单号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `status`：审核状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

③ `supplier_id`：供应商编号，关联 `erp_supplier` 表。

`account_id`：结算账户编号，关联上面的 `erp_account` 表。

④ `total_price`、`discount_price`、`payment_price`：合计价格、优惠金额、实付金额。

其中，`payment_price` 等于 `total_price - discount_price`。

---

```sql
CREATE TABLE `erp_finance_payment_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `payment_id` bigint NOT NULL COMMENT '付款单编号',

  `biz_type` tinyint NOT NULL COMMENT '业务类型',
  `biz_id` bigint NOT NULL COMMENT '业务编号',
  `biz_no` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '业务单号',

  `total_price` decimal(24,6) NOT NULL COMMENT '应付欠款，单位：分',
  `paid_price` decimal(24,6) NOT NULL COMMENT '已付欠款，单位：分',
  `payment_price` decimal(24,6) NOT NULL COMMENT '本次付款，单位：分',

  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 付款项表';
```

① `payment_id`：付款单编号，关联 `erp_finance_payment` 表。

② `biz_type`、`biz_id`、`biz_no`：业务类型、业务编号、业务单号。

其中 `biz_type` 由 ErpBizTypeEnum 枚举，目前使用“采购入库”、“采购退货”两种类型。

③ `total_price`、`paid_price`、`payment_price`：应付欠款、已付欠款、本次付款。

其中，`payment_price` 等于 `total_price - paid_price`。

不过也要注意，这 `total_price`、`paid_price` 字段更多是冗余，核心还是 `payment_price` 表示本次付款。

<a id="article-009-_2-2-管理后台"></a>

#### 2.2 管理后台

对应 [ERP 系统 -> 财务管理 -> 采购单] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/finance/payment` 目录。

![采购付款](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%8D%95.png)

点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条付款单。

![新增采购付款](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E9%87%87%E8%B4%AD%E5%8D%95-%E6%96%B0%E5%A2%9E.png)

友情提示：只有审批通过的采购入库、采购退货单才能进行选择添加。

<a id="article-009-_3-销售收款"></a>

### 3. 销售收款

友情提示：“销售”和“采购”目前是基本一致的，只是“销售”是从“客户”收款，“采购”是向“供应商”付款。

销售收款，由 ErpFinanceReceiptController 提供接口，用于对销售出库进行收款，以及对销售退货进行退款。

<a id="article-009-_3-1-表结构"></a>

#### 3.1 表结构

`erp_finance_receipt` 表和 `erp_finance_receipt_item` 表，分别对应录收款单和收款单明细。

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `erp_finance_receipt` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '收款单号',

  `status` tinyint NOT NULL COMMENT '状态',
  `receipt_time` datetime NOT NULL COMMENT '收款时间',

  `customer_id` bigint NOT NULL COMMENT '客户编号',
  `account_id` bigint NOT NULL COMMENT '收款账户编号',
  `finance_user_id` bigint DEFAULT NULL COMMENT '财务人员编号',

  `total_price` decimal(24,6) NOT NULL COMMENT '合计价格，单位：元',
  `discount_price` decimal(24,6) NOT NULL COMMENT '优惠金额，单位：元',
  `receipt_price` decimal(24,6) NOT NULL COMMENT '实收金额，单位：分',

  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 收款单表';
```

① `no`：收款单号，一般是系统自动生成的，目前格式是 `{prefix}{yyyyMMdd}{6 位自增}`。具体可见 ErpNoRedisDAO 类。

② `status`：审核状态，统一使用 ErpAuditStatus 枚举类，只有“未审批”、“已审批”两个状态。

③ `customer_id`：客户编号，关联 `erp_customer` 表。

`account_id`：结算账户编号，关联上面的 `erp_account` 表。

④ `total_price`、`discount_price`、`receipt_price`：合计价格、优惠金额、实收金额。

其中，`receipt_price` 等于 `total_price - discount_price`。

---

```sql
CREATE TABLE `erp_finance_receipt_item` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '编号',

  `receipt_id` bigint NOT NULL COMMENT '收款单编号',

  `biz_type` tinyint NOT NULL COMMENT '业务类型',
  `biz_id` bigint NOT NULL COMMENT '业务编号',
  `biz_no` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '业务单号',

  `total_price` decimal(24,6) NOT NULL COMMENT '应收金额，单位：分',
  `receipted_price` decimal(24,6) NOT NULL COMMENT '已收金额，单位：分',
  `receipt_price` decimal(24,6) NOT NULL COMMENT '本次收款，单位：分',

  `remark` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ERP 收款项表';
```

① `receipt_id`：收款单编号，关联 `erp_finance_receipt` 表。

② `biz_type`、`biz_id`、`biz_no`：业务类型、业务编号、业务单号。

其中 `biz_type` 由 ErpBizTypeEnum 枚举，目前使用“销售出库”、“销售退货”两种类型。

③ `total_price`、`receipted_price`、`receipt_price`：应收金额、已收金额、本次收款。

其中，`receipt_price` 等于 `total_price - receipted_price`。

不过也要注意，这 `total_price`、`receipted_price` 字段更多是冗余，核心还是 `receipt_price` 表示本次收款。

<a id="article-009-_3-2-管理后台"></a>

#### 3.2 管理后台

对应 [ERP 系统 -> 财务管理 -> 收款单] 菜单，对应 `my-music-ui-admin-vue3` 项目的 `@/views/erp/finance/receipt` 目录。

![销售收款](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E6%94%B6%E6%AC%BE%E5%8D%95.png)

点击「新增」按钮，随便填写一些信息，点击「确认」按钮，即可新增一条收款单。

![新增销售收款](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E8%B4%A2%E5%8A%A1%E7%AE%A1%E7%90%86/%E6%94%B6%E6%AC%BE%E5%8D%95-%E6%96%B0%E5%A2%9E.png)

友情提示：只有审批通过的销售出库、销售退货单才能进行选择添加。

[上一篇：【销售】销售订单、出库、退货](#article-008) · [下一篇：移动端 ERP](#article-010) · [返回目录](#目录)

---

<a id="article-010"></a>

## 10. 移动端 ERP

原文：[移动端 ERP](https://cloud.iocoder.cn/erp/mobile/)

友情提示

本文讲解 my-music 移动端（uni-app 版）的 ERP 系统，重点说清楚两件事：ERP 模块**已经提供手机端**、当前支持的**主要功能**。

- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-uniapp](https://github.com/my-musiccode/my-music-ui-admin-uniapp)，基于 `uni-app` + `Vue3` + `wot-ui` 实现，支持 H5、微信小程序等多端。
- 后端：复用 PC 端同一套 `my-music-module-erp` 模块与 `/erp/**` 接口，移动端只是换了一层 UI。

<a id="article-010-_1-移动端功能"></a>

### 1. 移动端功能

- 产品与采购：产品、分类、单位、供应商、采购订单、入库和退货。
- 销售与库存：客户、销售订单、出库、退货、库存、调拨和盘点。
- 财务与统计：结算账户、付款单、收款单，以及 ERP 首页统计。

![ERP 移动端](https://cloud.iocoder.cn/img/ERP%E6%89%8B%E5%86%8C/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-010-_2-启动与发布"></a>

### 2. 启动与发布

- 启动：参考 [《快速启动【前端】》](01-%E8%90%8C%E6%96%B0%E5%BF%85%E8%AF%BB.md#article-006) 文档的「1.4 Vue3 + uni-app 版本」小节。
- 发布：参考 [《运行发布》](https://cloud.iocoder.cn/admin-uniapp/deploy) 文档。

启动完成后，在工作台选择「ERP 系统」即可进入。

<a id="article-010-_3-代码位置"></a>

### 3. 代码位置

- 页面：`src/pages-erp/`、`src/pages-statistics/erp/`
- 接口：`src/api/erp/`

[上一篇：【财务】采购付款、销售收款](#article-009) · [返回目录](#目录)

