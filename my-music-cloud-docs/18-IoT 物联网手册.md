# IoT 物联网手册

来源：[my-music-cloud 开发指南](https://cloud.iocoder.cn/)

整理日期：2026-11-03。按原站主题内文章顺序整理；图片与附件保留原站链接，联网查看。版权归原作者所有。

[返回总目录](README.md)

## 目录

1. [功能开启](#article-001)
2. [产品管理](#article-002)
3. [设备管理](#article-003)
4. [物模型配置](#article-004)
5. [设备网关与子设备](#article-005)
6. [设备动态注册](#article-006)
7. [设备影子](#article-007)
8. [消息透传与数据解析](#article-008)
9. [设备接入（概述）](#article-009)
10. [设备接入（HTTP 协议）](#article-010)
11. [设备接入（MQTT 协议）](#article-011)
12. [设备接入（EMQX 协议）](#article-012)
13. [设备接入（TCP 协议）](#article-013)
14. [设备接入（UDP 协议）](#article-014)
15. [设备接入（WebSocket 协议）](#article-015)
16. [设备接入（CoAP 协议）](#article-016)
17. [设备接入（Modbus Client 模式）](#article-017)
18. [设备接入（Modbus Server 模式）](#article-018)
19. [设备接入（自定义协议）](#article-019)
20. [场景联动](#article-020)
21. [数据流转](#article-021)
22. [告警配置](#article-022)
23. [OTA 固件升级](#article-023)
24. [移动端 IoT 物联网](#article-024)
25. [设备网关合并部署](#article-025)


---

<a id="article-001"></a>

## 1. 功能开启

原文：[功能开启](https://cloud.iocoder.cn/iot/build/)

进度说明：

- 管理后台，请使用 [https://gitee.com/my-musiccode/my-music-ui-admin-vue3](https://gitee.com/my-musiccode/my-music-ui-admin-vue3) 仓库的 `master` 分支
- 后端项目，请使用 [https://gitee.com/zhijiantianya/my-music-cloud](https://gitee.com/zhijiantianya/my-music-cloud) 仓库的 `master`（JDK8）、`master-jdk17`（JDK17/21）或 `master-jdk25`（JDK25）分支

IoT 系统（对标 [阿里云物联网](https://help.aliyun.com/zh/iot/)），后端由 `my-music-module-iot` 服务实现，前端由 `my-music-ui-admin-vue3` 的 `iot` 目录实现。

考虑到编译速度，默认 `my-music-module-iot` 服务是关闭的，需要手动开启。步骤如下：

- 第一步，导入 IoT 系统的 SQL 数据库脚本
- 第二步，搭建时序数据库（TDengine 或 IoTDB，二选一）
- 第三步，重启后端项目，确认功能是否生效

<a id="article-001-_1-第一步-导入-sql"></a>

### 1. 第一步，导入 SQL

① 点击 [`iot-2026-02-10.sql.zip`](https://t.zsxq.com/dQTQ2) 下载附件，解压出 SQL 文件，然后导入到数据库中。

所有表名字，都使用 `iot_` 作为前缀。

友情提示：↑↑↑ iot.sql 是可以点击下载的！ ↑↑↑

重要说明：该 SQL 仅芋道星球成员可使用和商用，否则视为侵权（索赔 100 万，永久追溯）【下载即视为同意】。

② 参考 [《定时任务》](https://doc.iocoder.cn/job/) 文档，只需要将 Quartz 定时任务的 `quartz.sql` 导入到数据库中即可（其它不用做）。【场景联动需要 Quartz 定时任务】

<a id="article-001-_2-第二步-搭建时序数据库"></a>

### 2. 第二步，搭建时序数据库

IoT 的「设备属性历史」「设备消息日志」存储在时序数据库中，支持 TDengine（默认）、IoTDB 两种。由 `application.yaml` 中的 `my-music.iot.storage.type` 配置项**统一选择**，两类数据始终存储在同一个时序库，不能分别选择。如下所示：

```yaml
my-music:
  iot:
    storage:
      type: tdengine # 时序存储的类型：tdengine、iotdb，需要配置同名的 spring.datasource.dynamic.datasource 数据源
```

本文涉及的 `application.yaml`、`application-local.yaml` 配置文件：

- 独立启动 `iot-server` 服务时，修改 `my-music-module-iot/my-music-module-iot-server/src/main/resources` 目录下的配置文件。如果在 Nacos 配置中心中维护了 `iot-server-{profile}.yaml`，其中的同名配置会覆盖本地配置，需要一并修改。
- 使用 `my-music-server` 单体启动模式时（参见 [《快速启动【后端】》](https://cloud.iocoder.cn/quick-start#_8-%E5%8D%95%E4%BD%93%E5%90%AF%E5%8A%A8%E6%A8%A1%E5%BC%8F) 的「单体启动模式」小节），修改 `my-music-server/src/main/resources` 目录下的配置文件。

友情提示：

- 只支持 `tdengine`、`iotdb` 两个值，不支持通过该配置把属性历史、消息日志存到 MySQL 等关系型数据库。写错值时，项目启动失败。
- IoT 产品、设备、物模型等业务数据，仍然存储在原有的关系型数据库（第一步导入的 SQL），不会存到时序库。
- 只需要配置所选类型的同名数据源（`tdengine` 或 `iotdb`），原有的 `master` 业务库等数据源配置保持不变。

<a id="article-001-_2-1-方案一-tdengine"></a>

#### 2.1 方案一：TDengine

默认方案，`my-music.iot.storage.type` 保持 `tdengine` 即可。

① 参考 [《用 Docker 快速体验 TDengine》](https://docs.taosdata.com/get-started/docker/) 文档，快速搭建 TDengine 时序数据库。命令如下：

```bash
docker run -d \
  --name tdengine-test \
  -p 6030:6030 \
  -p 6041:6041 \
  -p 6043:6043 \
  -p 6044-6049:6044-6049 \
  -p 6044-6045:6044-6045/udp \
  -p 6060:6060 \
  tdengine/tdengine
```

② 在 TDengine 中，创建 `ruoyi_vue_pro` 数据库。命令如下：

```bash
## 进入容器
docker exec -it tdengine-test /bin/bash

## 在容器内，使用 taos 命令行工具创建数据库：
taos

## 进入 TDengine CLI 后，执行以下 SQL 命令创建数据库：
CREATE DATABASE ruoyi_vue_pro;
```

默认的账号是 `root`，密码是 `taosdata`。

③ 修改项目的 `application-local.yaml` 配置文件，取消 `spring.datasource.dynamic.datasource.tdengine` 数据源的注释，配置 TDengine 数据库。如下图所示：

![配置 TDengine 数据源](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E5%BC%80%E5%90%AF/%E9%85%8D%E7%BD%AETDengine%E6%95%B0%E6%8D%AE%E6%BA%90.png)

<a id="article-001-_2-2-方案二-iotdb"></a>

#### 2.2 方案二：IoTDB

使用 IoTDB 2.0.x 的**表模型**（已使用 2.0.11 服务端验证）。项目已内置 `iotdb-jdbc` 2.0.8 驱动，无需随服务端升级驱动，也无需额外引入连接池依赖。

① 参考 [《IoTDB Docker 部署》](https://iotdb.apache.org/zh/UserGuide/latest-Table/Deployment-and-Maintenance/Docker-Deployment_apache.html) 文档，快速搭建 IoTDB 单机版。命令如下：

```bash
docker run -d \
  --name iotdb \
  -p 6667:6667 \
  -e timestamp_precision=ms \
  -e enable_partial_insert=false \
  -v $(pwd)/iotdb/data:/iotdb/data \
  -v $(pwd)/iotdb/logs:/iotdb/logs \
  apache/iotdb:2.0.11-standalone
```

项目要求 IoTDB 满足以下两项配置。镜像每次启动时，会把 `-e` 传入的同名环境变量写入容器内的 `/iotdb/conf/iotdb-system.properties` 配置文件：

- `timestamp_precision=ms`：时间精度为毫秒（默认值）。**只能在首次启动前设置**，已经按其它精度启动过的实例（数据目录），不能再修改，需要使用新的 ms 精度实例。
- `enable_partial_insert=false`：关闭部分写入（默认为 `true`），避免一行中部分列写入失败时，其它列仍然写入。集群部署时，**所有 DataNode** 都需要设置，修改后重启生效。

非 Docker 部署时，直接修改 IoTDB 安装目录下的 `conf/iotdb-system.properties` 即可，可见 [《IoTDB 配置参数》](https://iotdb.apache.org/UserGuide/latest-Table/Reference/System-Config-Manual.html) 文档。

② 在 IoTDB 中，创建 `ruoyi_vue_pro` 数据库。命令如下：

```bash
## 进入容器
docker exec -it iotdb /bin/bash

## 在容器内，使用表模型（-sql_dialect table）进入 IoTDB CLI：
/iotdb/sbin/start-cli.sh -sql_dialect table

## 进入 IoTDB CLI 后，执行以下 SQL 命令创建数据库：
CREATE DATABASE ruoyi_vue_pro;
```

默认的账号是 `root`，密码是 `root`。数据库名可以按需修改，但必须预先创建，并和下文 JDBC URL 中的库名保持一致。

③ 在 IoTDB CLI 中，执行以下只读语句，确认满足项目要求（项目启动时，也会使用对应账号做同样的检查，所以该账号需要能读取这些信息）：

```sql
SHOW VARIABLES;
SHOW DATANODES;
SHOW ALL CONFIGURATION ON 1;
```

- `SHOW VARIABLES`：`TimestampPrecision` 为 `ms`
- `SHOW DATANODES`：所有 DataNode 的 `Status` 都为 `Running`
- `SHOW ALL CONFIGURATION ON <nodeId>`：`enable_partial_insert` 为 `false`。`<nodeId>` 替换为 `SHOW DATANODES` 返回的 `NodeID`（单机版一般为 `1`），每个 DataNode 都需要检查

④ 修改项目的 `application-local.yaml` 配置文件，取消 `spring.datasource.dynamic.datasource.iotdb` 数据源的注释（与 `master` 平级），并将 `my-music.iot.storage.type` 修改为 `iotdb`。如下所示：

```yaml
spring:
  datasource:
    dynamic:
      datasource:
        # master 等原有数据源，保持不变
        iotdb: # IoT 数据库（需要 IoT 物联网，且 my-music.iot.storage.type 为 iotdb 再开启噢！）
          lazy: true # 开启懒加载，保证启动速度
          type: com.zaxxer.hikari.HikariDataSource # IoTDB 不使用 Druid 连接池
          url: jdbc:iotdb://127.0.0.1:6667/ruoyi_vue_pro?sql_dialect=table # 表模型；数据库需要预先创建，且时间精度为 ms
          driver-class-name: org.apache.iotdb.jdbc.IoTDBDriver
          username: root
          password: root
          hikari:
            maximum-pool-size: 8
            connection-test-query: SELECT 1 # IoTDB 数据源的有效性检查 SQL

my-music:
  iot:
    storage:
      type: iotdb # 默认在 application.yaml 中，也可以在这里覆盖
```

其中，`url` 中的 `ruoyi_vue_pro` 即连接的数据库，按实际库名修改即可，项目运行时不会切换数据库；`sql_dialect=table` 表示使用表模型，不能去掉。`root` / `root` 仅为开发示例，生产环境请修改。

<a id="article-001-_2-3-启动校验与切换说明"></a>

#### 2.3 启动校验与切换说明

① 启动校验：项目启动时，只初始化 `my-music.iot.storage.type` 选中的时序库：

- 校验同名数据源已经配置。IoTDB 还会执行上面 ③ 的检查，只读取配置，不会修改 IoTDB 的任何配置。
- 设备消息表 `device_message` 不存在时自动创建。其中，IoTDB 的 `device_message` 已存在时，还会核验表结构；TDengine 已存在时直接跳过。
- 任一步骤失败时，打印错误日志并退出进程，**不会悄悄回落到 `master` 业务库**。

② 建表时机：产品属性表 `product_property_{productId}` 不会在启动时全量创建，而是在产品「发布」或「同步物模型」时，根据物模型创建或更新。详见 [《物模型配置》](https://cloud.iocoder.cn/iot/thing-model#_1-5-%E7%AE%A1%E7%90%86%E5%90%8E%E5%8F%B0-%E5%8F%91%E5%B8%83) 文档。

③ 切换时序库：修改 `my-music.iot.storage.type` 并配置好数据源后，需要对已有的产品（包括内置的演示产品）执行「同步物模型」，在当前选择的时序库中创建属性表。原时序库的历史数据**不会自动迁移**，新库只保存切换后新写入的数据。

④ 表结构校验：IoTDB 已存在的 `device_message` 表，其字段、类型和 TAG（只能是 `device_id`）需与 IotDeviceMessageIoTDBMapper.xml 的 `createTable` 建表定义一致，否则启动校验失败。项目不会自动修改、删除已有表。产品属性表不在启动时全量核验。

<a id="article-001-_2-4-iotdb-设备消息的限制"></a>

#### 2.4 IoTDB 设备消息的限制

重要

- TDengine 的 `device_message` 使用 `ts` + `id` 作为复合主键，同一设备、同一毫秒的多条消息（`id` 不同）可以同时保留。
- IoTDB 的 `device_message` 是一张普通表，`device_id` 是唯一的 TAG，`id` 只是普通的 FIELD 列。也就是说，**同一设备、同一毫秒写入多条消息时，后写入的整行会覆盖先写入的，即使消息 `id` 不同**。例如说，间隔很短的请求与响应消息，也可能互相覆盖。

因此，IoTDB 不保证完整保留每一条设备消息日志。如果需要逐条完整保留，建议使用默认的 TDengine。

<a id="article-001-_3-第三步-重启项目"></a>

### 3. 第三步，重启项目

① 运行该服务的 [IoTServerApplication](https://github.com/YunaiV/my-music-cloud/blob/master/my-music-module-iot/my-music-module-iot-server/src/main/java/com.purple.music/module/iot/IoTServerApplication.java) 启动类，看到 `"Started IoTServerApplication in 18.105 seconds"` 说明开启成功。

![确认功能是否生效](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E6%BC%94%E7%A4%BA/%E7%AE%A1%E7%90%86%E5%90%8E%E5%8F%B0.png)

至此，我们就成功开启了 IoT 的功能 🙂

② （可选）同步内置的测试产品的物模型配置，创建对应的表结构到当前选择的时序数据库（TDengine 或 IoTDB）中。如下图所示：

![同步物模型配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%8A%9F%E8%83%BD%E5%BC%80%E5%90%AF/%E5%90%8C%E6%AD%A5%E7%89%A9%E6%A8%A1%E5%9E%8B%E9%85%8D%E7%BD%AE.png)

<a id="article-001-_4-阅读指南"></a>

### 4. 阅读指南

IoT 手册的文章较多，建议按照以下顺序阅读，循序渐进：

<a id="article-001-_4-1-第一阶段-基础管理-必读"></a>

#### 4.1 第一阶段：基础管理（必读）

先掌握产品、物模型、设备三个核心概念：

1. [产品管理](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-002) —— 创建和管理产品
2. [物模型配置](https://cloud.iocoder.cn/iot/thing-model) —— 定义产品的属性、事件、服务
3. [设备管理](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-003) —— 管理设备的创建、分组、上下线

<a id="article-001-_4-2-第二阶段-设备接入-按需阅读"></a>

#### 4.2 第二阶段：设备接入（按需阅读）

了解设备如何接入平台，先看概述，再根据协议需求选读：

1. [设备接入（概述）](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) —— **务必先读！** 整体架构、消息格式、认证方式
2. [设备接入（MQTT 协议）](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011) —— 最常用的协议，推荐优先阅读
3. 其它协议按需选读：[HTTP](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-010)、[EMQX](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-012)、[TCP](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-013)、[UDP](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-014)、[WebSocket](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-015)、[CoAP](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-016)、[Modbus Client](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-017)、[Modbus Server](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-018)
4. [设备接入（自定义协议）](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-019) —— 扩展新协议的开发指南

<a id="article-001-_4-3-第三阶段-进阶功能-按需阅读"></a>

#### 4.3 第三阶段：进阶功能（按需阅读）

根据业务需要选读：

1. [设备网关与子设备](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-005) —— 网关代理子设备接入
2. [设备动态注册](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006) —— 一型一密，简化批量生产
3. [场景联动](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-020) —— 设备间的自动化联动
4. [数据流转](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-021) —— 设备消息转发到外部系统
5. [告警配置](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-022) —— 告警规则与告警记录
6. [OTA 固件升级](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-023) —— 远程批量升级设备固件

[下一篇：产品管理](#article-002) · [返回目录](#目录)

---

<a id="article-002"></a>

## 2. 产品管理

原文：[产品管理](https://cloud.iocoder.cn/iot/product/)

推荐阅读：

- [《阿里云物联网平台 —— 创建产品与设备》](https://help.aliyun.com/zh/iot/getting-started/create-a-product-and-add-a-device)

产品模块，由 `my-music-module-iot` 后端模块的 `product` 包实现，主要有产品分类、产品信息等功能。如下图所示：

![产品模块](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E4%BA%A7%E5%93%81%E7%AE%A1%E7%90%86/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-002-_1-产品分类"></a>

### 1. 产品分类

产品分类，由 IotProductCategoryController 提供接口。

<a id="article-002-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_product_category` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT COMMENT '分类 ID',
  `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '分类名字',
  `sort` int NOT NULL COMMENT '分类排序',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '分类状态',
  `description` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '分类描述',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 产品分类表';
```

都是一些信息字段，仅仅用于展示，没有什么特殊逻辑。

<a id="article-002-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [IoT 物联网 -> 设备接入 -> 产品分类] 菜单，对应前端项目的 `@/views/iot/product/category` 目录。

![管理后台 - 产品分类](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E4%BA%A7%E5%93%81%E7%AE%A1%E7%90%86/%E4%BA%A7%E5%93%81%E5%88%86%E7%B1%BB.png)

<a id="article-002-_2-产品信息"></a>

### 2. 产品信息

产品信息，由 IotProductController 提供接口。

<a id="article-002-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_product` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT COMMENT '产品 ID',
  `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '产品名称',
  `icon` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '产品图标',
  `pic_url` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '产品图片',
  `description` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '产品描述',
  `net_type` tinyint DEFAULT NULL COMMENT '联网方式，参见 IotNetTypeEnum 枚举',

  `category_id` bigint NOT NULL COMMENT '产品分类 ID',

  `product_key` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '产品标识',

  `product_secret` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '产品密钥，用于动态注册设备',
  `register_enabled` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否开启动态注册',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '产品状态，参见 IotProductStatusEnum 枚举',

  `device_type` tinyint NOT NULL COMMENT '设备类型，参见 IotProductDeviceTypeEnum 枚举',

  `protocol_type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'mqtt' COMMENT '协议类型',
  `serialize_type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'json' COMMENT '序列化类型',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 产品表';
```

① `name`、`icon`、`pic_url`、`description`、`net_type` 等字段为产品的基本信息，主要用于展示。

② `category_id` 为产品分类 ID，关联 `iot_product_category` 表的 `id` 字段。

③ `product_key` 为产品标识，创建产品时自动生成，全局唯一。它是设备连接认证的重要凭据，设备通过 ProductKey + DeviceName + DeviceSecret 三元组进行身份认证。

具体可见 IotDeviceService 的 `#authDevice(...)` 方法。

④ `product_secret` 为产品密钥，配合 `register_enabled`（是否开启动态注册）使用。开启动态注册后，设备可以通过 ProductKey + ProductSecret 自动完成设备注册，无需预先在平台创建设备。

具体可见 IotDeviceService 的 `#registerDevice(...)` 方法。详见 [《设备动态注册》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006)。

⑤ `status` 为产品状态，参见 IotProductStatusEnum 枚举。产品发布后，不允许修改物模型等关键配置。

具体可见 IotProductService 的 `#updateProductStatus(...)` 方法。

⑥ `device_type` 为设备类型，参见 IotProductDeviceTypeEnum 枚举。

详见 [《设备网关与子设备》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-005)。

⑦ `protocol_type` 为接入协议类型，参见 IotProtocolTypeEnum 枚举。`serialize_type` 为数据序列化类型，参见 IotSerializeTypeEnum 枚举。

更多可见 [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009)。

<a id="article-002-_2-2-管理后台-列表"></a>

#### 2.2 管理后台（列表）

对应 [IoT 物联网 -> 设备接入 -> 产品管理] 菜单，对应前端项目的 `@/views/iot/product/product` 目录。

![管理后台 - 产品列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E4%BA%A7%E5%93%81%E7%AE%A1%E7%90%86/%E4%BA%A7%E5%93%81%E5%88%97%E8%A1%A8.png)

支持「卡片视图」和「列表视图」两种展示模式，可以通过右上角的切换按钮进行切换。

<a id="article-002-_2-3-管理后台-创建-更新"></a>

#### 2.3 管理后台（创建/更新）

点击【新增】按钮，弹出新增产品对话框。如下图所示：

![管理后台 - 产品新增](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E4%BA%A7%E5%93%81%E7%AE%A1%E7%90%86/%E4%BA%A7%E5%93%81%E6%96%B0%E5%A2%9E.png)

<a id="article-002-_2-4-管理后台-详情"></a>

#### 2.4 管理后台（详情）

点击产品名称，进入产品详情页。详情页采用 Tab 页签设计，对应前端项目的 `@/views/iot/product/product/detail` 目录。

![管理后台 - 产品详情](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E4%BA%A7%E5%93%81%E7%AE%A1%E7%90%86/%E4%BA%A7%E5%93%81%E8%AF%A6%E6%83%85.png)

<a id="article-002-_2-4-1-产品信息-tab"></a>

##### 2.4.1 产品信息 Tab

展示产品的基本信息，包括产品名称、ProductKey、设备类型、协议类型、创建时间等。

<a id="article-002-_2-4-2-功能定义-tab"></a>

##### 2.4.2 功能定义 Tab

管理产品的物模型，包括属性、服务、事件的定义。详细内容请参考 [《物模型配置》](https://cloud.iocoder.cn/iot/thing-model) 文档。

[上一篇：功能开启](#article-001) · [下一篇：设备管理](#article-003) · [返回目录](#目录)

---

<a id="article-003"></a>

## 3. 设备管理

原文：[设备管理](https://cloud.iocoder.cn/iot/device/)

推荐阅读：

- [《阿里云物联网平台 —— 创建产品与设备》](https://help.aliyun.com/zh/iot/getting-started/create-a-product-and-add-a-device)

设备模块，由 `my-music-module-iot` 后端模块的 `device` 包实现，主要有设备分组、设备信息等功能。如下图所示：

![设备模块](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-003-_1-设备分组"></a>

### 1. 设备分组

设备分组，由 IotDeviceGroupController 提供接口。通过分组可以对设备进行分类管理，一个设备可以属于多个分组。

<a id="article-003-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_device_group` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT COMMENT '分组 ID',
  `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '分组名字',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '分组状态',
  `description` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '分组描述',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 设备分组表';
```

都是一些信息字段，仅仅用于展示，没有什么特殊逻辑。

<a id="article-003-_1-2-管理后台"></a>

#### 1.2 管理后台

对应 [IoT 物联网 -> 设备接入 -> 设备分组] 菜单，对应前端项目的 `@/views/iot/device/group` 目录。

![管理后台 - 设备分组](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E5%88%86%E7%BB%84.png)

<a id="article-003-_2-设备信息"></a>

### 2. 设备信息

设备信息，由 IotDeviceController 提供接口。

<a id="article-003-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_device` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT COMMENT '设备 ID，主键，自增',
  `nickname` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '设备备注名称，供用户自定义备注',
  `serial_number` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '设备序列号',
  `pic_url` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '设备图片',

  `product_id` bigint unsigned NOT NULL COMMENT '产品 ID',
  `product_key` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '产品 Key',
  `device_type` tinyint unsigned NOT NULL DEFAULT '0' COMMENT '设备类型，参见 IotProductDeviceTypeEnum 枚举',

  `device_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '设备名称，在产品内唯一，用于标识设备',

  `device_secret` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '设备密钥，用于设备认证，需安全存储',

  `gateway_id` bigint unsigned DEFAULT NULL COMMENT '网关设备 ID，子设备需要关联的网关设备 ID',

  `group_ids` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '设备分组编号集合',

  `state` tinyint unsigned NOT NULL DEFAULT '0' COMMENT '设备状态，参见 IotDeviceStateEnum 枚举',
  `online_time` datetime DEFAULT NULL COMMENT '最后上线时间',
  `offline_time` datetime DEFAULT NULL COMMENT '最后离线时间',
  `active_time` datetime DEFAULT NULL COMMENT '设备激活时间',

  `latitude` decimal(10,6) DEFAULT NULL COMMENT '设备位置的纬度',
  `longitude` decimal(10,6) DEFAULT NULL COMMENT '设备位置的经度',

  `firmware_id` bigint DEFAULT NULL COMMENT 'OTA 固件编号',

  `config` varchar(1024) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '设备配置，JSON 格式',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE KEY `uniq_device_name_product_id` (`device_name`,`product_id`) USING BTREE,
  KEY `idx_product_id` (`product_id`) USING BTREE,
  KEY `idx_gateway_id` (`gateway_id`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=83 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 设备表';
```

① `nickname`、`serial_number`、`pic_url` 等字段为设备的基本信息，主要用于展示。

② `product_id` 为产品 ID，关联 `iot_product` 表的 `id` 字段。`product_key`、`device_type` 等字段冗余存储了产品相关信息，方便查询和展示。

③ `device_name` 为设备名称，需在同一产品内唯一。

④ `device_secret` 为设备密钥，创建设备时自动生成。设备通过 ProductKey + DeviceName + DeviceSecret 三元组进行身份认证。

具体可见 IotDeviceService 的 `#authDevice(...)` 方法。

⑤ `gateway_id` 为网关设备 ID，仅「网关子设备」需要设置，关联所属网关设备的 `id` 字段。

详见 [《设备网关与子设备》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-005)。

⑥ `group_ids` 为设备分组编号集合，存储设备所属分组的 ID 列表，一个设备可以属于多个分组。

⑦ `state` 为设备状态，参见 IotDeviceStateEnum 枚举。`online_time`、`offline_time`、`active_time` 分别为最后上线时间、最后离线时间、设备首次激活时间。

详见 [「3. 设备状态」](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-003-_3-设备状态) 小节。

⑧ `latitude`、`longitude` 为设备的地理位置坐标。支持两种方式记录：

- 手动设置：在管理后台，通过地图选点的方式设置设备位置
- 设备上报：`PROPERTY_POST` 属性上报消息包含 GeoLocation 结构体属性（含 Longitude、Latitude 等字段，参考阿里云标准）时，系统自动提取并更新。具体可见 IotDevicePropertyServiceImpl 的 `#extractAndUpdateDeviceLocation(...)` 方法。

⑨ `firmware_id` 为 OTA 固件编号，关联 `iot_ota_firmware` 表的 `id` 字段。OTA 升级任务完成后，系统会自动更新设备的 `firmware_id` 为新固件的 ID。

详见 [《OTA 固件升级》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-023)。

⑩ `config` 为设备自定义配置，JSON 格式。可通过管理后台设置，并支持通过 `CONFIG_PUSH` 下行消息下发给设备。设备收到后可据此调整自身行为。

<a id="article-003-_2-2-管理后台-列表"></a>

#### 2.2 管理后台（列表）

对应 [IoT 物联网 -> 设备接入 -> 设备管理] 菜单，对应前端项目的 `@/views/iot/device/device` 目录。

![管理后台 - 设备列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E5%88%97%E8%A1%A8.png)

支持「卡片视图」和「列表视图」两种展示模式，可以通过右上角的切换按钮进行切换。

<a id="article-003-_2-3-管理后台-创建-更新"></a>

#### 2.3 管理后台（创建/更新）

点击【新增】按钮，弹出新增设备对话框。如下图所示：

![管理后台 - 设备新增](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E6%96%B0%E5%A2%9E.png)

<a id="article-003-_2-4-管理后台-详情"></a>

#### 2.4 管理后台（详情）

点击设备名称，进入设备详情页。详情页采用多 Tab 页签设计，对应前端项目的 `@/views/iot/device/device/detail` 目录。

![管理后台 - 设备详情](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E8%AF%A6%E6%83%85.png)

<a id="article-003-_2-4-1-设备信息-tab"></a>

##### 2.4.1 设备信息 Tab

展示设备的基本信息，包括设备名称、所属产品、设备状态、设备密钥、上线/离线时间等。

<a id="article-003-_2-4-2-物模型数据-tab"></a>

##### 2.4.2 物模型数据 Tab

展示设备上报的属性实时值，以及属性的历史数据变化趋势。

![管理后台 - 设备详情 - 物模型数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E8%AF%A6%E6%83%85-%E7%89%A9%E6%A8%A1%E5%9E%8B%E6%95%B0%E6%8D%AE.png)

① 设备属性（运行状态），由 IotDevicePropertyController 提供接口。

- 最新值：由 `#getLatestDeviceProperties(...)` 方法提供，使用 DevicePropertyRedisDAO 从 Redis 读取（Key 为 `device_property:{deviceId}`）。
- 历史值：由 `#getHistoryDevicePropertyList(...)` 方法提供，使用 IotDevicePropertyDAO 从 `my-music.iot.storage.type` 选中的时序库读取（详见 [《功能开启》](https://cloud.iocoder.cn/iot/build#_2-%E7%AC%AC%E4%BA%8C%E6%AD%A5-%E6%90%AD%E5%BB%BA%E6%97%B6%E5%BA%8F%E6%95%B0%E6%8D%AE%E5%BA%93)）：

  - TDengine：每个产品一张超级表 `product_property_{productId}`，每个设备一张子表 `device_property_{deviceId}`
  - IoTDB：每个产品一张表 `product_property_{productId}`，所有设备共用，通过 `device_id` TAG 区分设备

② 设备事件上报：由 IotDeviceMessageController 的 `#getDeviceMessagePairPage(...)` 方法提供，通过 `method = thing.event.post` 过滤，将请求与响应通过 `requestId` 配对展示。数据使用 IotDeviceMessageDAO 从选中时序库的 `device_message` 表读取：

- TDengine：`device_message` 为超级表，每个设备一张子表 `device_message_{deviceId}`
- IoTDB：`device_message` 为一张表，按 `device_id` 查询。注意，同一设备、同一毫秒后写入的消息会覆盖先写入的，配对时请求或响应可能缺失，详见 [《功能开启》](https://cloud.iocoder.cn/iot/build#_2-4-iotdb-%E8%AE%BE%E5%A4%87%E6%B6%88%E6%81%AF%E7%9A%84%E9%99%90%E5%88%B6)

③ 设备服务调用：由 IotDeviceMessageController 的 `#getDeviceMessagePairPage(...)` 方法提供，通过 `method = thing.service.invoke` 过滤，同样将请求与响应配对展示，也是从选中时序库的 `device_message` 表读取。

<a id="article-003-_2-4-3-子设备管理-tab"></a>

##### 2.4.3 子设备管理 Tab

仅「网关设备」显示此 Tab，用于管理挂载在该网关下的子设备。

详细可见 [《设备网关与子设备》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-005)。

<a id="article-003-_2-4-4-设备消息-tab"></a>

##### 2.4.4 设备消息 Tab

查看设备与平台之间的通信消息记录，包括上行和下行消息。

![管理后台 - 设备详情 - 设备消息](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E8%AF%A6%E6%83%85-%E8%AE%BE%E5%A4%87%E6%B6%88%E6%81%AF.png)

由 IotDeviceMessageController 的 `#getDeviceMessagePage(...)` 方法提供，也是使用 IotDeviceMessageDAO 从选中时序库的 `device_message` 表读取。

<a id="article-003-_2-4-5-模拟设备-tab"></a>

##### 2.4.5 模拟设备 Tab

模拟设备行为，可以模拟设备上报属性、触发事件、响应服务调用等，方便调试。

![管理后台 - 设备详情 - 模拟设备](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E8%AF%A6%E6%83%85-%E6%A8%A1%E6%8B%9F%E8%AE%BE%E5%A4%87.png)

通过 IotDeviceMessageController 的 `#sendDeviceMessage(...)` 方法发送模拟消息。根据 `method` 参数的不同，模拟不同的设备行为：

- `thing.property.post` 模拟属性上报
- `thing.event.post` 模拟事件触发
- `thing.service.invoke` 模拟服务调用

消息发送后，走正常的消息处理流程（MQ → 消息处理 → 存储），与真实设备上报行为一致。

<a id="article-003-_2-4-6-设备配置-tab"></a>

##### 2.4.6 设备配置 Tab

展示和修改设备的自定义配置（JSON 格式），支持将配置下发给设备。

![管理后台 - 设备详情 - 设备配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86/%E8%AE%BE%E5%A4%87%E8%AF%A6%E6%83%85-%E8%AE%BE%E5%A4%87%E9%85%8D%E7%BD%AE.png)

<a id="article-003-_2-4-7-modbus-配置-tab"></a>

##### 2.4.7 Modbus 配置 Tab

仅 Modbus 协议的设备显示此 Tab，用于配置 Modbus 连接参数和点位映射，包括寄存器地址、数据类型、读写操作等。

详细可见 [《设备接入（Modbus Client 模式）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-017) 和 [《设备接入（Modbus Server 模式）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-018)。

<a id="article-003-_2-4-8-设备影子-tab"></a>

##### 2.4.8 设备影子 Tab

用于对比设备的期望状态（desired）与上报状态（reported），并支持下发期望状态、切换影子开关、重置影子。

详细可见 [《设备影子》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-007)。

<a id="article-003-_3-设备状态"></a>

### 3. 设备状态

版本说明

本节按单体项目 [ruoyi-vue-pro](https://gitee.com/zhijiantianya/ruoyi-vue-pro) 已提交的实现说明。微服务项目 `my-music-module-iot-server` 的设备状态代码尚未同步：当前仍按旧逻辑直接更新状态和时间，没有重复、乱序保护；离线检测不区分连接型与活跃型设备；网关也不上报存活标记。同步完成前，以实际代码为准。

设备状态由 IotDeviceStateEnum 枚举定义，对应 `iot_device` 表的 `state` 字段：

| 状态 | 值 | 说明 |
| --- | --- | --- |
| 未激活 | `0` | 设备创建后的初始状态，从未上线过 |
| 在线 | `1` | 设备当前在线 |
| 离线 | `2` | 设备曾经上线过，当前离线 |

设备的上线、离线，统一通过 `thing.state.update` 状态消息处理，最终调用 IotDeviceService 的 `#updateDeviceState(...)` 方法更新。

<a id="article-003-_3-1-上线与激活"></a>

#### 3.1 上线与激活

设备在以下两种情况会上线：

① 连接型协议的设备，连接认证成功时，由网关发送上线消息；连接断开时，发送离线消息。其中，EMQX 协议依赖 EMQX Broker 的 `client.connected`、`client.disconnected` 连接事件。

② 设备处于「未激活」或「离线」时，平台收到它的任意一条有效业务上行（属性上报、事件上报等），会自动将其标记为在线，上线时间沿用这条消息的上报时间。具体可见 IotDeviceMessageSubscriber 的 `#forceDeviceOnline(...)` 方法。

注意，透传的原始报文在数据解析失败（脚本执行失败、超时、输出不合法等）被丢弃时，不会让设备上线。详见 [《消息透传与数据解析》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-008)。

`active_time` 激活时间，在设备**第一次真正上线**时写入，之后不再变化。管理后台创建、编辑设备，不会激活设备。

<a id="article-003-_3-2-重复与乱序事件"></a>

#### 3.2 重复与乱序事件

设备断线重连、多网关节点、消息总线重投等场景下，状态消息可能重复或乱序到达。平台通过 `online_time`、`offline_time` 两个时间做保护，事件时间按**秒**比较和存储：

- 重复事件：已在线再收到上线、已离线再收到离线，状态不变，不会再次触发场景联动、数据流转。其中，网关连接的重复上线、较新的重复离线，会推进对应的最后上线或离线时间。
- 迟到事件：上线时间早于最后离线时间、或离线时间早于最后上线时间的事件，直接忽略。例如说，设备断线后很快重连，迟到的旧离线不会把设备重新标记为离线。
- 旧网关节点的离线：设备已经连接到其它网关节点时，原节点上旧连接的离线不生效。EMQX 协议除外，它的连接由 EMQX Broker 维护。

同一秒内的多个事件，按处理顺序决定先后。

<a id="article-003-_3-3-离线检测"></a>

#### 3.3 离线检测

按照在线状态的判断方式，设备分为两类：

| 类型 | 协议 | 说明 |
| --- | --- | --- |
| 连接型 | MQTT、EMQX、TCP、WebSocket、Modbus Client、Modbus Server | 在线状态由连接决定：连接即在线，断开即离线 |
| 活跃型 | HTTP、CoAP、UDP，以及所有网关子设备 | 没有持久连接，有上行即在线，超过一定时间没有上行则离线 |

IotDeviceOfflineCheckJob 定时任务，负责检测超时的在线设备，并发送离线消息：

- 超时阈值 = `keepAliveTime`（默认 10 分钟）× `keepAliveFactor`（默认 1.5），即 15 分钟。定义在 My-musicIotProperties 类中，目前没有对应的 yaml 配置项，如需调整可修改它的默认值。
- 活跃型设备：最后一次上报距今超过阈值，即判为离线。
- 连接型设备：超过阈值后，还需要连接已经失效才判为离线，即所在网关的协议实例已停止（存活标记不存在）、或在设备上线后重启过。在网关存活标记正常续期的前提下，连接还在、只是长时间没有业务消息的设备，不会被判离线。存活标记的说明，可见 [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009-_1-4-网关存活检测)。
- EMQX 协议的设备不使用网关存活标记，以 EMQX Broker 的连接事件为准。
- 离线时间 = 最后一次上报时间 + 超时阈值。如果期间设备重新上线，这条离线不会生效。

注意：离线检测的定时任务，需要手动配置！！！

微服务项目中，该定时任务基于 XXL-Job 实现，JobHandler 为 `deviceOfflineCheckJob`，运行在 `iot-server` 服务中。需要先参考 [《定时任务》](https://cloud.iocoder.cn/job) 搭建 XXL-Job 调度中心、将 `iot-server` 添加为执行器，再在 XXL-Job 的 [任务管理] 菜单中新增该任务（例如说 CRON `0 * * * * ?` 每分钟执行）并启动。

注意，`application-local.yaml` 默认 `xxl.job.enabled: false` 关闭了调度。未配置时，活跃型设备不会自动离线，连接型设备在网关宕机后也不会被标记为离线。

<a id="article-003-_3-4-状态变化的处理"></a>

#### 3.4 状态变化的处理

设备状态**真正变化**时，平台在同一个数据库事务中，更新设备状态，并执行场景联动、数据流转。其中规则匹配、配置读取等数据库、Redis 数据访问出现异常时，状态更新一起回滚，异常交给消息总线处理。

发往外部的 HTTP、MQ 等推送，失败时沿用原有的日志记录处理；已经发出的操作，也无法随数据库事务撤销。

网关设备离线时，网关的状态事务提交后，平台再为它下面仍在线的子设备逐个发送离线消息，离线时间沿用网关的离线时间。每个子设备独立处理，某个子设备处理失败时只记录日志，不影响已经生效的网关离线，也不影响其它子设备。详见 [《设备网关与子设备》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-005-_1-5-子设备状态)。

具体可见单体项目 IotDeviceMessageServiceImpl 的 `#processStateUpdateMessage(...)` 方法。

[上一篇：产品管理](#article-002) · [下一篇：物模型配置](#article-004) · [返回目录](#目录)

---

<a id="article-004"></a>

## 4. 物模型配置

原文：[物模型配置](https://cloud.iocoder.cn/iot/thing-model/)

推荐阅读：

- [《阿里云物联网平台 —— 为产品定义物模型》](https://help.aliyun.com/zh/iot/getting-started/define-a-tsl-model-for-a-product)
- [《阿里云物联网平台 —— 什么是物模型》](https://help.aliyun.com/zh/iot/user-guide/what-is-a-tsl-model)

物模型功能，由 `my-music-module-iot` 后端模块的 `thingmodel` 包实现，由 IotThingModelController 提供接口。

![物模型功能](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E7%89%A9%E6%A8%A1%E5%9E%8B%E9%85%8D%E7%BD%AE/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-004-_1-物模型"></a>

### 1. 物模型

<a id="article-004-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_thing_model` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT COMMENT '物模型功能编号',
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '功能名称',
  `description` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '功能描述',

  `product_id` bigint unsigned NOT NULL COMMENT '产品ID（关联 IotProductDO 的 id）',
  `product_key` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '产品Key（关联 IotProductDO 的 productKey）',

  `identifier` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '功能标识',

  `type` tinyint unsigned NOT NULL COMMENT '功能类型（1 - 属性，2 - 服务，3 - 事件）',
  `property` json DEFAULT NULL COMMENT '属性（存储 ThingModelProperty 的 JSON 数据）',
  `event` json DEFAULT NULL COMMENT '事件（存储 ThingModelEvent 的 JSON 数据）',
  `service` json DEFAULT NULL COMMENT '服务（存储服务的 JSON 数据）',
  PRIMARY KEY (`id`) USING BTREE,
  KEY `idx_product_id` (`product_id`) USING BTREE,
  KEY `idx_product_key` (`product_key`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=124 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 产品物模型功能表';
```

① `name`、`description` 等字段为物模型的基本信息，主要用于展示。

② `product_id` 为产品 ID，关联 `iot_product` 表的 `id` 字段。`product_key` 为冗余存储的产品标识。

注意：产品发布后（`status` 为已发布），不允许创建、修改或删除物模型。具体可见 IotThingModelServiceImpl 的 `#validateProductStatus(...)` 方法。

③ `identifier` 为功能标识，在同一产品内唯一。它是设备上报数据和平台下发指令时使用的标识符，例如 `temperature`、`switch` 等。

另外，系统内置了一些保留标识符（如 `set`、`get`、`post`、`property`、`event`、`time`、`value`），不允许使用。具体可见 IotThingModelServiceImpl 的 `#validateIdentifierUnique(...)` 方法。

④ `type` 为功能类型，参见 IotThingModelTypeEnum 枚举。根据功能类型的不同，分别使用 `property`、`service`、`event` 字段存储具体定义（JSON 格式）。

- `property` 为属性定义，对应 ThingModelProperty 类
- `event` 为事件定义，对应 ThingModelEvent 类
- `service` 为服务定义，对应 ThingModelService 类

<a id="article-004-_1-2-管理后台-列表"></a>

#### 1.2 管理后台（列表）

物模型的管理入口，在产品详情页的「功能定义」Tab 中，对应前端项目的 `@/views/iot/thingmodel` 目录。

![管理后台 - 物模型列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E7%89%A9%E6%A8%A1%E5%9E%8B%E9%85%8D%E7%BD%AE/%E7%89%A9%E6%A8%A1%E5%9E%8B%E5%88%97%E8%A1%A8.png)

由 IotThingModelController 的 `#getThingModelListByProductId(...)` 方法提供，展示当前产品下的所有功能定义，包括功能类型（属性/服务/事件）、功能名称、标识符、数据类型等信息。

<a id="article-004-_1-3-管理后台-创建-更新"></a>

#### 1.3 管理后台（创建/更新）

点击【添加功能】按钮，弹出新增功能对话框。首先选择功能类型（属性、服务、事件），然后根据类型填写相应的配置。

<a id="article-004-_1-3-1-property-属性"></a>

##### 1.3.1 Property 属性

![管理后台 - 新增属性](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E7%89%A9%E6%A8%A1%E5%9E%8B%E9%85%8D%E7%BD%AE/%E7%89%A9%E6%A8%A1%E5%9E%8B%E6%96%B0%E5%A2%9E-%E5%B1%9E%E6%80%A7.png)

<a id="article-004-_1-3-2-service-服务"></a>

##### 1.3.2 Service 服务

![管理后台 - 新增服务](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E7%89%A9%E6%A8%A1%E5%9E%8B%E9%85%8D%E7%BD%AE/%E7%89%A9%E6%A8%A1%E5%9E%8B%E6%96%B0%E5%A2%9E-%E6%9C%8D%E5%8A%A1.png)

<a id="article-004-_1-3-3-event-事件"></a>

##### 1.3.3 Event 事件

![管理后台 - 新增事件](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E7%89%A9%E6%A8%A1%E5%9E%8B%E9%85%8D%E7%BD%AE/%E7%89%A9%E6%A8%A1%E5%9E%8B%E6%96%B0%E5%A2%9E-%E4%BA%8B%E4%BB%B6.png)

<a id="article-004-_1-4-管理后台-tsl"></a>

#### 1.4 管理后台（TSL）

点击【查看 TSL】按钮，可以查看当前产品的物模型 TSL（Thing Specification Language）文档，即物模型的 JSON 描述文件。

![管理后台 - TSL 查看](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E7%89%A9%E6%A8%A1%E5%9E%8B%E9%85%8D%E7%BD%AE/TSL%E6%9F%A5%E7%9C%8B.png)

由 IotThingModelController 的 `#getThingModelTsl(...)` 方法提供。TSL 文档以 JSON 格式展示产品的完整物模型定义，包括所有属性、服务、事件的详细信息，可以用于设备端开发时参考。

<a id="article-004-_1-5-管理后台-发布"></a>

#### 1.5 管理后台（发布）

物模型配置完成后，点击【发布】按钮，将产品状态从「开发中」变更为「已发布」。

![管理后台 - 产品发布](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E7%89%A9%E6%A8%A1%E5%9E%8B%E9%85%8D%E7%BD%AE/%E4%BA%A7%E5%93%81%E5%8F%91%E5%B8%83.png)

由 IotProductController 的 `#updateProductStatus(...)` 方法提供。发布时，系统会自动根据产品的属性类物模型，在 `my-music.iot.storage.type` 选中的时序库中，创建或更新对应的属性表 `product_property_{productId}`，用于存储设备上报的属性数据。具体可见 IotDevicePropertyServiceImpl 的 `#defineDevicePropertyData(...)` 方法，由 IotDevicePropertyDAO 的选中实现完成建表、改表：

- TDengine：创建超级表，设备写入属性时自动创建子表 `device_property_{deviceId}`
- IoTDB：创建一张表，所有设备共用，`device_id` 为 TAG

产品详情页的「同步物模型」（IotProductController 的 `#syncProductPropertyTable(...)` 方法），也会执行同样的建表、改表，例如说切换时序库后，为已有产品补建表结构。详见 [《功能开启》](https://cloud.iocoder.cn/iot/build#_2-3-%E5%90%AF%E5%8A%A8%E6%A0%A1%E9%AA%8C%E4%B8%8E%E5%88%87%E6%8D%A2%E8%AF%B4%E6%98%8E) 文档。

另外，有两点需要注意：

- 属性的数据类型变化，导致存储列的类型变化时（TDengine 还包括 TEXT 长度变小），会删除该列后重新添加，该属性已有的历史数据不保留。
- 设备上报时，TEXT 属性超过物模型定义的长度、STRUCT 和 ARRAY 属性的 JSON 超过 1024 字节时（均按 UTF-8 编码后的字节数计算，不是字符数），该属性值会被跳过，不写入时序库。

注意：产品发布后，不允许创建、修改或删除物模型。需要先「撤销发布」回到开发中状态，才能继续编辑物模型。

[上一篇：设备管理](#article-003) · [下一篇：设备网关与子设备](#article-005) · [返回目录](#目录)

---

<a id="article-005"></a>

## 5. 设备网关与子设备

原文：[设备网关与子设备](https://cloud.iocoder.cn/iot/gateway-sub-device/)

推荐阅读：

- [《阿里云物联网平台 —— 网关与子设备》](https://help.aliyun.com/zh/iot/user-guide/gateways-and-sub-devices)

物联网平台支持设备直连，也支持设备挂载在网关上，作为网关的子设备，由网关直连。

使用场景：适用于子设备不能直连或者需要拓扑关系管理的场景，例如接入 Wi-Fi 网关、蓝牙网关、ZigBee 网关等。

> （图片来自阿里云）
>
>
>
> ![网关与子设备架构图](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%BD%91%E5%85%B3%E4%B8%8E%E5%AD%90%E8%AE%BE%E5%A4%87/%E7%BD%91%E5%85%B3%E4%B8%8E%E5%AD%90%E8%AE%BE%E5%A4%87%E6%9E%B6%E6%9E%84%E5%9B%BE.png)

<a id="article-005-_1-概述"></a>

### 1. 概述

<a id="article-005-_1-1-设备类型"></a>

#### 1.1 设备类型

创建产品时，需要选择设备类型。设备类型由 IotProductDeviceTypeEnum 枚举定义，包含以下三种：

![产品设备类型](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%BD%91%E5%85%B3%E4%B8%8E%E5%AD%90%E8%AE%BE%E5%A4%87/%E4%BA%A7%E5%93%81%E8%AE%BE%E5%A4%87%E7%B1%BB%E5%9E%8B.png)

| 名称 | 说明 |
| --- | --- |
| 直连设备 | 直接连接物联网平台，独立进行数据上报和接收命令 |
| 网关子设备 | 不能直接连接物联网平台，需要通过网关设备代理接入 |
| 网关设备 | 可以直接连接物联网平台，并且能代理多个子设备接入，管理子设备的拓扑关系 |

设备创建时，会自动继承所属产品的设备类型。

<a id="article-005-_1-2-网关子设备使用同一套协议"></a>

#### 1.2 网关子设备使用同一套协议

网关连接物联网平台后，将拓扑关系同步至物联网平台的云端，"代理"子设备进行设备认证、消息上传、指令接收等与物联网平台的通信。

简单理解

网关设备就像子设备的"路由器" —— 子设备自身不具备直连物联网平台的能力，需要通过网关进行消息转发和代理通信。

① **网关子设备与直连设备使用完全相同的协议。** 以 MQTT 协议为例，子设备的属性上报、事件上报、服务调用等，都跟直连设备使用相同的主题和消息格式：

| 操作 | 直连设备主题 | 网关子设备主题 |
| --- | --- | --- |
| 属性上报 | `/sys/{productKey}/{deviceName}/thing/property/post` | `/sys/{productKey}/{deviceName}/thing/property/post` |
| 事件上报 | `/sys/{productKey}/{deviceName}/thing/event/post` | `/sys/{productKey}/{deviceName}/thing/event/post` |
| 服务调用 | `/sys/{productKey}/{deviceName}/thing/service/invoke` | `/sys/{productKey}/{deviceName}/thing/service/invoke` |

具体来说，子设备不直接连接物联网平台，而是将消息发给网关设备，再由网关设备转发到物联网平台：

- **认证**：网关设备使用子设备的三元组（productKey + deviceName + deviceSecret）向平台执行认证
- **上报**：网关设备以子设备的 `{productKey}/{deviceName}` 为主题，将子设备的数据上报到平台
- **下发**：平台以子设备的 `{productKey}/{deviceName}` 为主题下发指令，由网关设备接收后转发给子设备

② 网关设备**独有**的操作包括：

- 拓扑管理：`thing.topo.add`、`thing.topo.delete`、`thing.topo.get`、`thing.topo.change`
- 子设备动态注册：`thing.auth.register.sub`（详见 [《设备动态注册》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006)）
- 批量上报：`thing.event.property.pack.post`（网关一次上报自身 + 多个子设备的数据）

<a id="article-005-_1-3-拓扑关系的两种管理方式"></a>

#### 1.3 拓扑关系的两种管理方式

拓扑关系（即网关与子设备的绑定关系）支持**两种管理方式**：

| 方式 | 说明 | 适用场景 |
| --- | --- | --- |
| **方式一：后台绑定** | 管理员在管理后台手动绑定/解绑子设备，操作完成后平台下发 `thing.topo.change` 通知给网关 | 部署阶段、手动配置 |
| **方式二：协议绑定** | 网关设备通过 MQTT 协议主动上报 `thing.topo.add`/`delete`/`get` 消息，动态管理拓扑关系 | 运行阶段、自动发现 |

两种方式可以并存，互不影响。

<a id="article-005-_1-4-表结构设计"></a>

#### 1.4 表结构设计

在 `iot_device` 表中，通过 `device_type` 和 `gateway_id` 字段支持网关与子设备的关联关系：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `device_type` | `tinyint` | 设备类型，参见 IotProductDeviceTypeEnum 枚举 |
| `gateway_id` | `bigint` | 网关设备 ID，子设备需要关联的网关设备 ID（直连/网关设备为空） |

<a id="article-005-_1-5-子设备状态"></a>

#### 1.5 子设备状态

子设备不直接与平台建立连接，所以它的在线状态按**活跃**判断，与网关使用的协议无关：

- 上线：子设备非在线时，网关代它上报的有效业务消息（包括 [「4. 网关批量上报」](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-005-_4-网关批量上报) 拆分出的消息），会将它标记为在线。
- 超时离线：超过离线检测的阈值（默认 15 分钟）没有上报，由 IotDeviceOfflineCheckJob 定时任务判为离线。注意，该定时任务需要在 XXL-Job 中手动配置。
- 网关离线联动：网关设备从在线变为离线，且网关的状态已经提交后，平台再将它下面仍在线的子设备逐个标记为离线，离线时间沿用网关的离线时间。每个子设备独立处理，某个子设备失败只记录日志，不会回滚网关的离线。

具体可见 IotDeviceService 的 `#handleGatewayOffline(...)` 方法。更多说明，可见 [《设备管理》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-003-_3-设备状态) 的「设备状态」小节，其中的版本说明标注了微服务代码的同步情况。

<a id="article-005-_2-拓扑关系管理-后台绑定"></a>

### 2. 拓扑关系管理（后台绑定）

管理员在管理后台手动管理子设备与网关的绑定关系。由 IotDeviceController 提供接口。

① 在设备详情页，仅「网关设备」显示【子设备管理】Tab 页签。对应前端项目的 `@/views/iot/device/device/detail/DeviceDetailsSubDevice.vue`。

![设备详情 - 子设备管理](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%BD%91%E5%85%B3%E4%B8%8E%E5%AD%90%E8%AE%BE%E5%A4%87/%E8%AE%BE%E5%A4%87%E8%AF%A6%E6%83%85-%E5%AD%90%E8%AE%BE%E5%A4%87%E7%AE%A1%E7%90%86.png)

展示当前网关下已绑定的所有子设备，包括设备名称、备注名称、所属产品、设备状态、最后上线时间等信息。

② 点击【添加子设备】按钮，弹出对话框。支持按产品筛选（仅显示「网关子设备」类型的产品），选中未绑定的子设备后确认绑定。

![绑定子设备](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E7%BD%91%E5%85%B3%E4%B8%8E%E5%AD%90%E8%AE%BE%E5%A4%87/%E7%BB%91%E5%AE%9A%E5%AD%90%E8%AE%BE%E5%A4%87.png)

支持单个解绑和批量解绑。选中已绑定的子设备，点击【解绑】或【批量解绑】按钮即可解除绑定关系。

后台绑定或解绑操作完成后，平台会通过 `thing.topo.change` **下行消息**主动通知网关设备，网关设备可据此更新本地拓扑缓存。

<a id="article-005-_3-拓扑关系管理-协议绑定"></a>

### 3. 拓扑关系管理（协议绑定）

网关设备也可以通过 MQTT 协议主动管理拓扑关系，实现运行时动态添加/删除子设备。

<a id="article-005-_3-1-mqtt-主题格式"></a>

#### 3.1 MQTT 主题格式

| 操作 | 方向 | 消息方法 | MQTT 主题 |
| --- | --- | --- | --- |
| 添加拓扑关系 | 上行 | `thing.topo.add` | `/sys/{productKey}/{deviceName}/thing/topo/add` |
| 删除拓扑关系 | 上行 | `thing.topo.delete` | `/sys/{productKey}/{deviceName}/thing/topo/delete` |
| 获取拓扑关系 | 上行 | `thing.topo.get` | `/sys/{productKey}/{deviceName}/thing/topo/get` |
| 拓扑变更通知 | 下行 | `thing.topo.change` | `/sys/{productKey}/{deviceName}/thing/topo/change` |

其中 `{productKey}` 和 `{deviceName}` 为**网关设备**的标识。回复主题在原主题后追加 `_reply` 后缀。

<a id="article-005-_3-2-快速测试"></a>

#### 3.2 快速测试

可以通过以下集成测试类快速体验，具体步骤见各类的注释：

| 协议 | 网关设备 | 网关子设备 |
| --- | --- | --- |
| MQTT | IotGatewayDeviceMqttProtocolIntegrationTest | IotGatewaySubDeviceMqttProtocolIntegrationTest |
| HTTP | IotGatewayDeviceHttpProtocolIntegrationTest | IotGatewaySubDeviceHttpProtocolIntegrationTest |
| CoAP | IotGatewayDeviceCoapProtocolIntegrationTest | IotGatewaySubDeviceCoapProtocolIntegrationTest |
| TCP | IotGatewayDeviceTcpProtocolIntegrationTest | IotGatewaySubDeviceTcpProtocolIntegrationTest |
| UDP | IotGatewayDeviceUdpProtocolIntegrationTest | IotGatewaySubDeviceUdpProtocolIntegrationTest |
| WebSocket | IotGatewayDeviceWebSocketProtocolIntegrationTest | IotGatewaySubDeviceWebSocketProtocolIntegrationTest |

<a id="article-005-_3-3-消息数据结构"></a>

#### 3.3 消息数据结构

拓扑相关的消息数据结构定义在 `my-music-module-iot-core` 模块的 `core.topic.topo` 包中：

| 消息方法 | 方向 | 数据结构类 | 说明 |
| --- | --- | --- | --- |
| `thing.topo.add` | 上行 | IotDeviceTopoAddReqDTO | 包含 `subDevices` 子设备认证信息列表 |
| `thing.topo.delete` | 上行 | IotDeviceTopoDeleteReqDTO | 包含 `subDevices` 子设备标识列表 |
| `thing.topo.get` | 上行 | IotDeviceTopoGetReqDTO | 目前为空，预留扩展 |
| `thing.topo.get` | 上行 | IotDeviceTopoGetRespDTO | 包含 `subDevices` 子设备标识列表 |
| `thing.topo.change` | 下行 | IotDeviceTopoChangeReqDTO | 包含 `status`（0=创建/1=删除）和 `subList` 子设备列表 |

<a id="article-005-_4-网关批量上报"></a>

### 4. 网关批量上报

网关设备支持**批量上报**功能：一次消息同时上报网关自身和多个子设备的属性、事件数据。这是网关设备独有的操作，对应 `thing.event.property.pack.post` 消息方法。

以 MQTT 协议为例，网关设备上报批量消息的主题和数据格式如下：

- MQTT 主题：`/sys/{gatewayProductKey}/{gatewayDeviceName}/thing/event/property/pack/post`
- 数据格式：对应 IotDevicePropertyPackPostReqDTO 类

  ```json
  {
    "method": "thing.event.property.pack.post",
    "params": {
      "properties": {
        "cpuUsage": 45.2
      },
      "events": {
        "alert": {
          "value": { "level": 1 },
          "time": 1739265600000
        }
      },
      "subDevices": [
        {
          "identity": {
            "productKey": "YzvHxd4r67sT4s2B",
            "deviceName": "small"
          },
          "properties": {
            "temperature": 36.5,
            "humidity": 60
          },
          "events": {
            "eat": {
              "value": { "rice": 3 },
              "time": 1739265600000
            }
          }
        }
      ]
    }
  }
  ```

平台收到后，会将批量消息拆分为各设备独立的 `thing.property.post` 和 `thing.event.post` 消息分别处理。具体可见 IotDeviceMessageServiceImpl 的 `#handlePackMessage(...)` 方法。

[上一篇：物模型配置](#article-004) · [下一篇：设备动态注册](#article-006) · [返回目录](#目录)

---

<a id="article-006"></a>

## 6. 设备动态注册

原文：[设备动态注册](https://cloud.iocoder.cn/iot/device-register/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 了解设备认证基础
- [《阿里云物联网平台 —— 一型一密》](https://help.aliyun.com/zh/iot/user-guide/unique-certificate-per-product-verification)

设备动态注册（一型一密）功能，允许设备在出厂时不预置 DeviceSecret，而是通过 ProductKey + ProductSecret 动态获取 DeviceSecret，简化设备的批量生产和安全接入。

<a id="article-006-_1-动态注册概述"></a>

### 1. 动态注册概述

<a id="article-006-_1-1-认证方式对比"></a>

#### 1.1 认证方式对比

IoT 平台支持两种设备认证方式：

| 认证方式 | 说明 | 适用场景 |
| --- | --- | --- |
| **一机一密** | 每个设备预置唯一的三元组（ProductKey + DeviceName + DeviceSecret） | 安全性要求高，设备数量少 |
| **一型一密** | 同一产品的设备共享 ProductSecret，首次连接时动态获取 DeviceSecret | 批量生产，简化出厂配置 |

一机一密的认证流程参见 [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) 的「3.1 设备认证（一机一密）」章节。

<a id="article-006-_1-2-动态注册流程"></a>

#### 1.2 动态注册流程

一型一密的完整流程如下：

1. **产品配置**：在管理后台开启产品的「动态注册」功能
2. **设备出厂**：设备内置 ProductKey + ProductSecret（同一产品共享）
3. **动态注册**：设备首次连接时，使用 ProductSecret 签名进行动态注册
4. **获取密钥**：平台验证签名通过后，返回 DeviceSecret 给设备
5. **正常认证**：设备保存 DeviceSecret，后续使用三元组（一机一密）正常连接

重要

动态注册只用于首次获取 DeviceSecret，后续连接**必须**使用三元组进行一机一密认证！

<a id="article-006-_1-3-开启动态注册"></a>

#### 1.3 开启动态注册

① 在管理后台编辑产品时，开启【动态注册】开关，后续可在产品详情页查看 ProductSecret。

![产品动态注册](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E5%8A%A8%E6%80%81%E6%B3%A8%E5%86%8C/%E4%BA%A7%E5%93%81%E5%8A%A8%E6%80%81%E6%B3%A8%E5%86%8C.png)

② 对应 `iot_product` 表的字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `register_enabled` | `bit(1)` | 是否开启动态注册，默认关闭 |
| `product_secret` | `varchar(255)` | 产品密钥，用于动态注册签名验证 |

<a id="article-006-_2-直连设备动态注册-device-register"></a>

### 2. 直连设备动态注册（DEVICE_REGISTER）

直连设备、网关设备可以通过 `thing.auth.register` 方法进行动态注册。对应请求 IotDeviceRegisterReqDTO、响应 IotDeviceRegisterRespDTO。

下面分别以 HTTP、MQTT 两种协议的注册方式介绍，最后说明后端实现细节。

<a id="article-006-_2-1-http-动态注册"></a>

#### 2.1 HTTP 动态注册

HTTP 协议通过 POST 请求进行动态注册，由 IotHttpRegisterHandler 处理。

**请求路径**：`POST /auth/register/device`

**请求参数**（JSON Body）：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| productKey | `String` | 产品标识 |
| deviceName | `String` | 设备名称 |
| sign | `String` | 签名，使用 IotProductAuthUtils 的 `#buildSign(...)` 方法生成 |

**响应示例**：

```json
{
  "code": 0,
  "msg": "",
  "data": {
    "productKey": "4aymZgOTOOCrDKRT",
    "deviceName": "small",
    "deviceSecret": "abc123def456..."
  }
}
```

<a id="article-006-_2-2-mqtt-动态注册"></a>

#### 2.2 MQTT 动态注册

MQTT 协议通过特殊的 clientId 后缀实现动态注册，由 IotMqttRegisterHandler 处理。

**连接参数**：

| 字段 | 值 | 说明 |
| --- | --- | --- |
| clientId | `{productKey}.{deviceName}\\|authType=register\\|` | 必须包含 `\\|authType=register\\|` 后缀 |
| username | `{deviceName}&{productKey}` | 标准格式 |
| password | HMAC-SHA256 签名 | 使用 IotProductAuthUtils 的 `#buildSign(...)` 方法生成 |

注册成功后，平台通过 `/sys/{productKey}/{deviceName}/thing/auth/register_reply` 主题返回 DeviceSecret，**随后关闭连接**（注册是一次性操作，不保持连接）。

为什么 MQTT 动态注册要用特殊 clientId？

MQTT 协议的认证发生在 CONNECT 阶段，没有独立的"注册"报文。因此平台通过 clientId 中的 `|authType=register|` 后缀来区分这是一次动态注册请求，而非普通的设备认证连接。

<a id="article-006-_2-3-后端实现"></a>

#### 2.3 后端实现

由 IotDeviceServiceImpl 的 `#registerDevice(...)` 方法处理，核心逻辑：校验产品已开启动态注册 → 验证签名 → 校验设备不存在 → 自动创建设备并返回 DeviceSecret。

① **自动创建设备**：如果设备不存在，动态注册会自动创建设备记录，无需预先在平台创建。

② **DeviceSecret 自动生成**：创建设备时，系统自动生成唯一的 DeviceSecret。

③ **防重复注册**：如果设备已存在，拒绝重复注册。

<a id="article-006-_3-子设备动态注册-sub-device-register"></a>

### 3. 子设备动态注册（SUB_DEVICE_REGISTER）

网关子设备的动态注册通过 `thing.auth.register.sub` 方法实现，由网关设备代理发送。对应请求 IotSubDeviceRegisterReqDTO、响应 IotSubDeviceRegisterRespDTO。

重要区别

**子设备动态注册不会创建设备！** 设备必须预先在平台创建，动态注册只用于获取 DeviceSecret。

原因：子设备依赖网关代理接入，需要提前在平台创建并配置产品信息。如果允许自动创建，无法确定子设备的产品归属（productId）、无法正确设置 deviceType 为「网关子设备」、也无法管理子设备的物模型等配置。

因此，**子设备必须先在管理后台创建**（预注册），然后通过动态注册获取 DeviceSecret。这样做的好处是，设备出厂时不需要预先烧录 DeviceSecret。

下面分别以 HTTP、MQTT 两种协议的注册方式介绍。

<a id="article-006-_3-1-http-子设备动态注册"></a>

#### 3.1 HTTP 子设备动态注册

HTTP 协议通过 POST 请求进行子设备动态注册，由 IotHttpRegisterSubHandler 处理。

**请求路径**：`POST /auth/register/sub-device/{gatewayProductKey}/{gatewayDeviceName}`

路径中的 `{gatewayProductKey}` 和 `{gatewayDeviceName}` 是**网关设备**的标识。

**请求参数**（JSON Body）：

```json
{
  "params": [
    {
      "productKey": "YzvHxd4r67sT4s2B",
      "deviceName": "sub001"
    }
  ]
}
```

<a id="article-006-_3-2-mqtt-子设备动态注册"></a>

#### 3.2 MQTT 子设备动态注册

**MQTT 主题**：

```text
上行：/sys/{gatewayProductKey}/{gatewayDeviceName}/thing/auth/register/sub
回复：/sys/{gatewayProductKey}/{gatewayDeviceName}/thing/auth/register/sub_reply
```

注意：主题中的 `{gatewayProductKey}` 和 `{gatewayDeviceName}` 是**网关设备**的标识。

**请求消息**：

```json
{
  "method": "thing.auth.register.sub",
  "params": [
    {
      "productKey": "YzvHxd4r67sT4s2B",
      "deviceName": "sub001"
    },
    {
      "productKey": "YzvHxd4r67sT4s2B",
      "deviceName": "sub002"
    }
  ]
}
```

① `params` 为子设备数组（IotSubDeviceRegisterReqDTO），每个子设备只需提供 `productKey` 和 `deviceName`。

② 不需要提供 ProductSecret 签名（因为网关设备已经通过三元组认证，由网关的连接安全性保证）。

**响应消息**：

```json
{
  "code": 0,
  "msg": "success",
  "data": [
    {
      "productKey": "YzvHxd4r67sT4s2B",
      "deviceName": "sub001",
      "deviceSecret": "abc123def456..."
    },
    {
      "productKey": "YzvHxd4r67sT4s2B",
      "deviceName": "sub002",
      "deviceSecret": "def456ghi789..."
    }
  ]
}
```

<a id="article-006-_3-3-后端实现"></a>

#### 3.3 后端实现

由 IotDeviceServiceImpl 的 `#handleSubDeviceRegisterMessage(...)` 方法（MQTT）和 `#registerSubDevices(...)` 方法（HTTP）处理，最终都调用 `#registerSubDevice0(...)` 方法：校验产品为网关子设备类型 → 校验设备已存在 → 校验未绑定到其他网关 → 自动绑定到当前网关 → 返回 DeviceSecret。

<a id="article-006-_3-4-与直连设备动态注册的区别"></a>

#### 3.4 与直连设备动态注册的区别

| 对比项 | DEVICE_REGISTER | SUB_DEVICE_REGISTER |
| --- | --- | --- |
| 消息方法 | `thing.auth.register` | `thing.auth.register.sub` |
| 主题前缀 | 设备自己的 productKey/deviceName | 网关设备的 productKey/deviceName |
| 是否创建设备 | **会创建设备** | **不会创建设备，必须预先存在** |
| 签名验证 | 需要 ProductSecret 签名 | 不需要签名（由网关认证保证） |
| 适用设备类型 | 直连设备、网关设备 | 网关子设备 |

<a id="article-006-_4-快速测试"></a>

### 4. 快速测试

可以通过以下集成测试类快速验证，动态注册对应各测试类中的 `register` 相关方法，具体步骤见各类的注释：

| 协议 | 直连设备 | 网关设备 | 网关子设备 |
| --- | --- | --- | --- |
| MQTT | IotDirectDeviceMqttProtocolIntegrationTest | IotGatewayDeviceMqttProtocolIntegrationTest | IotGatewaySubDeviceMqttProtocolIntegrationTest |
| HTTP | IotDirectDeviceHttpProtocolIntegrationTest | IotGatewayDeviceHttpProtocolIntegrationTest | IotGatewaySubDeviceHttpProtocolIntegrationTest |
| CoAP | IotDirectDeviceCoapProtocolIntegrationTest | IotGatewayDeviceCoapProtocolIntegrationTest | IotGatewaySubDeviceCoapProtocolIntegrationTest |
| TCP | IotDirectDeviceTcpProtocolIntegrationTest | IotGatewayDeviceTcpProtocolIntegrationTest | IotGatewaySubDeviceTcpProtocolIntegrationTest |
| UDP | IotDirectDeviceUdpProtocolIntegrationTest | IotGatewayDeviceUdpProtocolIntegrationTest | IotGatewaySubDeviceUdpProtocolIntegrationTest |
| WebSocket | IotDirectDeviceWebSocketProtocolIntegrationTest | IotGatewayDeviceWebSocketProtocolIntegrationTest | IotGatewaySubDeviceWebSocketProtocolIntegrationTest |

[上一篇：设备网关与子设备](#article-005) · [下一篇：设备影子](#article-007) · [返回目录](#目录)

---

<a id="article-007"></a>

## 7. 设备影子

原文：[设备影子](https://cloud.iocoder.cn/iot/device-shadow/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 了解 IotDeviceMessage 消息格式
- [《设备接入（MQTT 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011) — 了解 MQTT 主题与连接认证
- [《阿里云物联网平台 —— 设备影子》](https://help.aliyun.com/zh/iot/user-guide/overview-2)

设备影子（Device Shadow），由 `my-music-module-iot-server` 后端模块实现：IotDeviceShadowController 提供管理接口，IotDeviceShadowService 负责影子读写、设备上行处理。

平台为每个设备保存一份状态文档：管理后台写入**期望状态**（desired），设备上报**实际状态**（reported）。设备离线时，期望状态先保存在影子中，设备上线后再主动拉取并执行，从而解耦「下发指令」与「设备在线」。例如：

- 设备离线时，修改开关、运行模式等属性，设备上线后主动拉取并执行
- 对比期望值与上报值，确认设备是否已执行到位

如果想先跑通一遍，可以直接看「5. 快速验证」小节。

<a id="article-007-_1-影子概述"></a>

### 1. 影子概述

<a id="article-007-_1-1-影子文档"></a>

#### 1.1 影子文档

每个设备有且只有一份影子，在首次访问时（管理后台查看、下发期望、切换开关，或设备首次发送影子消息）自动创建，默认开启。

| 字段 | 说明 |
| --- | --- |
| `desired` | 期望状态，Key 为物模型属性标识符（identifier），由管理后台写入 |
| `reported` | 上报状态，Key 同上，由设备上报写入 |
| `metadata` | 元数据，记录每个属性的最后更新时间：`{ desired: { key: { timestamp } }, reported: { ... } }` |
| `version` | 版本号，desired、reported **共用**：每次成功更新 + 1，清空影子后归 0 |
| `shadowTime` | 影子最后更新时间 |
| `status` | 影子开关，参见 CommonStatusEnum 枚举（0 开启、1 关闭） |

注意时间单位

`metadata` 中的 `timestamp`、`shadowTime`（设备协议中为 `timestamp`）均为 **epoch 秒**；而物模型 `date` 类型的属性值，是**毫秒**时间戳。

<a id="article-007-_1-2-工作流程"></a>

#### 1.2 工作流程

1. **下发期望**：管理后台填写期望值，合并写入 `desired`，`version` + 1
2. **推送影子**：平台记录了设备所在网关时，尝试向设备推送完整影子；否则仅保存
3. **拉取期望**：设备上线后，主动 `get` 获取最新 `desired` 并执行；收到完整推送时，也可直接执行
4. **上报状态**：设备执行后，通过 `update` 上报 `reported`
5. **对比差异**：管理后台对比 `desired` 与 `reported`，高亮不一致的属性

重要

① 平台**没有**离线消息队列，不会在设备上线时自动重放期望值。设备每次连接成功后，都应主动 `get` 一次影子。

② 平台不会自动清除 `desired`。设备上报的 `reported` 与 `desired` 一致后，差异高亮自然消失；需要清空时，使用「重置影子」。

<a id="article-007-_1-3-规则与限制"></a>

#### 1.3 规则与限制

① **属性数**：`desired`、`reported` 合并后各自最多 128 个属性，超过时拒绝本次更新。

② **并发更新**：按 `version` 乐观锁写入数据库，冲突时基于最新影子重新合并，最多尝试 3 次（含首次），仍冲突则返回「版本冲突」。

③ **影子开关**：关闭后，`params` 解析通过的设备影子消息被忽略（不继续处理、**不回复**），管理后台也不能下发期望值（提示「设备影子未启用」）；仍可查看、重置影子。未传 `params` 时仍回复 `400`，`params` 解析失败时仍可能回复 `500`。

④ **删除设备**：删除设备时，一并删除其影子。

⑤ **缓存**：仅管理后台的影子查询使用 Redis 缓存（60 秒过期，写入后删除），设备消息处理和所有写入都以数据库为准。

⑥ **与属性上报相互独立**：设备的属性上报（`thing.property.post`，包括 [数据解析脚本](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-008) 解析出的）只更新「物模型数据」，**不会**写入影子的 `reported`；设备影子的 `update` 也不会保存属性数据。同样，下发期望只写影子并推送影子文档，不会发送 `thing.property.set` 属性设置指令。需要影子对比的设备，要单独发送影子消息。

⑦ **合并与数据类型**：

- `desired`、`reported` 按**顶层属性**合并：本次提交的属性整体覆盖同名旧值（结构体、数组也是整体替换，不做深度合并），未提交的属性保留。
- 不支持删除单个属性。需要清空时，使用「重置影子」或设备发送 `version = -1`，两者都会同时清空 `desired` 和 `reported`。
- 后端只校验属性数，**不按物模型校验**属性标识符和数据类型，值按 JSON 原样保存。管理后台的属性对比表只展示物模型中定义的属性，其它属性只能在「原始影子文档」中看到。

<a id="article-007-_2-表结构"></a>

### 2. 表结构

对应 `iot_device_shadow` 表，每个设备一行，`desired`、`reported`、`metadata` 以 JSON 文本保存影子状态。

> 已包含 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE IF NOT EXISTS `iot_device_shadow`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `device_id` bigint NOT NULL COMMENT '设备编号',

  `product_id` bigint NOT NULL COMMENT '产品编号',
  `product_key` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '' COMMENT '产品标识',
  `device_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '' COMMENT '设备名称',

  `reported` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL COMMENT '上报状态',
  `desired` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL COMMENT '期望状态',
  `metadata` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL COMMENT '元数据',

  `version` bigint NOT NULL DEFAULT 0 COMMENT '版本号',
  `shadow_time` bigint NOT NULL DEFAULT 0 COMMENT '文档最后更新时间（epoch 秒）',

  `status` tinyint NOT NULL DEFAULT 0 COMMENT '状态',

  `creator` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT '' COMMENT '创建者',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updater` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT '' COMMENT '更新者',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否删除',
  `tenant_id` bigint NOT NULL DEFAULT 0 COMMENT '租户编号',

  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uk_device_id`(`device_id` ASC) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = 'IoT 设备影子表';
```

① `device_id` 为设备编号，关联 `iot_device` 表的 `id` 字段。唯一索引 `uk_device_id` 保证每个设备只有一份影子。

② `product_id`、`product_key`、`device_name` 冗余存储设备信息，方便查询和展示。

③ `reported`、`desired`、`metadata` 以 JSON 文本存储在 `text` 字段中，对应 IotDeviceShadowDO 的 `Map` 字段。结构见「1.1 影子文档」。

④ `version` 为影子版本号，用于乐观锁；`shadow_time` 为影子最后更新时间（epoch 秒）。

⑤ `status` 为影子开关，参见 CommonStatusEnum 枚举，默认 `0` 开启。

<a id="article-007-_3-管理后台"></a>

### 3. 管理后台

对应 [IoT 物联网 -> 设备接入 -> 设备管理] 菜单，进入设备详情页的「设备影子」Tab。对应前端项目的文件：

- Vue3：`src/views/iot/device/device/detail/DeviceDetailsShadow.vue`
- Vben Antd / Ele：`apps/web-antd`、`apps/web-ele` 下的 `src/views/iot/device/device/detail/modules/shadow.vue`
- Admin Uniapp：`src/pages-iot/device/device/shadow/index.vue`（独立页面）

![管理后台 - 设备影子（示例数据）](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E5%BD%B1%E5%AD%90/%E8%AE%BE%E5%A4%87%E5%BD%B1%E5%AD%90.png)

<a id="article-007-_3-1-页面操作"></a>

#### 3.1 页面操作

① **顶部信息栏**：展示版本号、最后更新时间，以及「影子开关」。

② **属性对比表**：按产品物模型的属性，逐行展示期望值、上报值，以及各自的更新时间（来自 `metadata`）。有期望值、且与上报值不一致的行会高亮：比较时区分 JSON 类型（例如期望 `1`，上报 `true` 或 `"1"` 仍算不一致），结构体、数组按内容比较。没有期望值的行不高亮。

③ **下发期望状态**：仅列出访问模式为「读写」「只写」的属性，按物模型数据类型提供输入方式：

| 数据类型 | 输入方式 | 期望值 |
| --- | --- | --- |
| `bool`、`enum` | 下拉选择 | 物模型定义的取值，例如 `0` / `1` |
| `int`、`float`、`double` | 数字输入 | 数字，`int` 取整 |
| `date` | 日期时间选择 | **毫秒**时间戳（数字） |
| `struct`、`array` | JSON 输入 | JSON 对象、JSON 数组 |
| `text` 等其它 | 文本输入 | 字符串 |

只需填写要修改的属性，未填写的属性保持不变；页面不能把已有的期望值改为空。下发成功后，会尝试推送给设备，详见「4.5 期望状态推送」小节。

④ **重置影子**：清空 `desired`、`reported`、`metadata`，`version` 归 0。

⑤ **原始影子文档**：展开后可查看完整的影子 JSON。

<a id="article-007-_3-2-接口"></a>

#### 3.2 接口

由 IotDeviceShadowController 提供：

| 接口 | 说明 | 权限 |
| --- | --- | --- |
| `GET /iot/device/shadow/get` | 获取设备影子 | `iot:device:shadow-query` |
| `PUT /iot/device/shadow/update-desired` | 更新期望状态 | `iot:device:shadow-update` |
| `PUT /iot/device/shadow/update-status` | 更新影子开关状态 | `iot:device:shadow-update` |
| `DELETE /iot/device/shadow/reset` | 重置设备影子 | `iot:device:shadow-update` |

<a id="article-007-_4-设备协议"></a>

### 4. 设备协议

<a id="article-007-_4-1-消息格式"></a>

#### 4.1 消息格式

设备影子使用统一的 IotDeviceMessage 消息格式（见 [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) 的「2.1 消息格式」）：

- 外层 `method` 固定为 `thing.shadow.update`
- `params.method` 为内层方法：`get` 获取影子、`update` 上报状态

以 MQTT 协议为例，对应主题如下（设备需提前订阅回复主题，或直接订阅 `/sys/{productKey}/{deviceName}/#`）：

| 方向 | MQTT 主题 | 说明 |
| --- | --- | --- |
| 上行 | `/sys/{productKey}/{deviceName}/thing/shadow/update` | 设备发送 `get`、`update` 请求 |
| 下行 | `/sys/{productKey}/{deviceName}/thing/shadow/update_reply` | 平台回复、期望状态推送 |

① 下文示例使用 JSON 序列化，并省略了 `id`、`reportTime`、`deviceId` 等后端自动填充的字段。

② 建议设备在请求中携带 `requestId`，回复会原样带回，便于与请求配对。

③ 影子的回复、推送都依赖下行通道。HTTP、CoAP 等短连接协议不支持下行推送，因此无法收到影子回复。

④ 影子消息只走各协议的标准消息格式：使用 [《消息透传与数据解析》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-008) 的产品，数据解析脚本不能输出 `thing.shadow.update`，影子的回复、推送也不经过脚本编码。

⑤ 影子的请求与回复会记录在设备详情的「设备消息」Tab 中，便于排查。

<a id="article-007-_4-2-获取影子-get"></a>

#### 4.2 获取影子（get）

**请求消息**：

```json
{
  "requestId": "1001",
  "method": "thing.shadow.update",
  "params": {
    "method": "get"
  }
}
```

**回复消息**：

```json
{
  "requestId": "1001",
  "method": "thing.shadow.update",
  "code": 0,
  "msg": "成功",
  "data": {
    "state": {
      "desired": {
        "PowerSwitch": 1
      },
      "reported": {
        "PowerSwitch": 0
      }
    },
    "version": 3,
    "timestamp": 1792980000
  }
}
```

`data.state` 包含 `desired`、`reported`，`version` 为影子当前版本，`timestamp` 为影子最后更新时间（epoch 秒）。回复中**不包含** `metadata`。

<a id="article-007-_4-3-上报状态-update"></a>

#### 4.3 上报状态（update）

**请求消息**：

```json
{
  "requestId": "1002",
  "method": "thing.shadow.update",
  "params": {
    "method": "update",
    "state": {
      "reported": {
        "PowerSwitch": 1
      }
    },
    "version": 3
  }
}
```

① `state.reported` 为本次上报的属性，**合并**到影子的 `reported` 中：只覆盖本次上报的属性，其它属性保留。合并规则见「1.3 规则与限制」的 ⑦。建议按物模型的数据类型上报（例如 `bool` 属性上报数字 `0` / `1`），否则管理后台的差异高亮不会消失。

② `version` 为设备已知的影子版本，可选：

- 携带时：必须等于影子当前版本，否则回复 `409`，`data.version` 为当前版本。设备应先 `get` 同步，再重新上报。
- 不携带时：平台基于最新影子强制合并。写入时仍按 `version` 乐观锁保护，冲突时自动重试，仍冲突则回复 `409`。

注意：携带的 `version` 须**等于**当前版本；管理后台下发期望值也会使 `version` + 1。

**回复消息**：

```json
{
  "requestId": "1002",
  "method": "thing.shadow.update",
  "code": 0,
  "msg": "成功",
  "data": {
    "version": 4,
    "timestamp": 1792980060
  }
}
```

<a id="article-007-_4-4-清空影子-version-1"></a>

#### 4.4 清空影子（version = -1）

`params.version` 为 `-1` 时，清空影子的 `desired`、`reported`、`metadata`，`version` 归 0，此时**不需要**传 `state`：

```json
{
  "requestId": "1003",
  "method": "thing.shadow.update",
  "params": {
    "method": "update",
    "version": -1
  }
}
```

成功时，回复 `code` 为 `0`、`data.version` 为 `0`。效果与管理后台的「重置影子」相同。

<a id="article-007-_4-5-期望状态推送"></a>

#### 4.5 期望状态推送

管理后台下发期望状态成功后，如果平台记录了设备所在的网关（设备最近一次上行消息所在的网关，设备离线后不清除），会尝试通过 `update_reply` 主题推送**完整影子**，`data` 结构与「4.2 获取影子」的回复相同，`requestId` 由平台生成。

推送不保证送达（发送失败仅记录日志），设备不在线时也不会重发，但期望状态已保存在影子中。设备下次上线后，通过 `get` 获取即可。

推荐的设备端处理流程：

1. 连接成功后，订阅 `update_reply` 主题，并发送一次 `get`
2. 收到 `get` 回复或推送后，执行 `desired` 中的期望值
3. 执行完成后，携带最新 `version` 发送 `update` 上报 `reported`
4. 收到 `409` 时，重新 `get` 后再上报

<a id="article-007-_4-6-错误码"></a>

#### 4.6 错误码

影子回复的 `code`、`msg`，参见 IotDeviceShadowErrorCodeEnum 枚举。失败时 `data` 仍包含 `version`、`timestamp`，便于设备重新同步：

| code | msg | 说明 |
| --- | --- | --- |
| `0` | 成功 |  |
| `400` | JSON 格式错误 | 未传 `params` |
| `401` | 缺少 method | 未传 `params.method` |
| `402` | 缺少 state | `update` 未传 `state`（`version = -1` 除外） |
| `404` | 缺少 reported | 未传 `state.reported` |
| `405` | reported 为空 | `state.reported` 为空对象 |
| `406` | 无效内层 method | `params.method` 不是 `get`、`update` |
| `408` | 影子属性数超过限制 | 合并后 `reported` 超过 128 个属性 |
| `409` | 影子版本冲突 | 版本不一致或重试后仍冲突，`data.version` 为当前版本 |
| `500` | 服务端异常 | 平台处理异常 |

另外，影子关闭时，`params` 解析通过的影子消息被直接忽略，**不会回复**；`params` 为空或解析失败时，仍可能按上表回复 `400`、`500`。

<a id="article-007-_5-快速验证"></a>

### 5. 快速验证

下面以 MQTT 直连设备为例，使用 [MQTTX](https://mqttx.app/) 模拟设备，走一遍「下发期望 → 设备拉取 → 设备上报 → 差异消失」。

> 请将主题中的 `{productKey}`、`{deviceName}` 替换为实际值，`PowerSwitch` 替换为你的属性标识符。

① **准备物模型属性**：在设备所属产品的「物模型（功能定义）」中，确认有一个访问模式为「读写」的属性。下文以 `bool` 类型的 `PowerSwitch` 为例。

② **连接设备**：按 [《设备接入（MQTT 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011) 的「4.1 连接认证」连接设备，并订阅 `/sys/{productKey}/{deviceName}/thing/shadow/update_reply` 主题（或直接订阅 `/sys/{productKey}/{deviceName}/#`）。

③ **打开设备影子**：进入设备详情的「设备影子」Tab，确认「影子开关」为开启。为便于对照下文的版本号，可以先点击「重置影子」，此时版本号为 `0`。

④ **下发期望**：在「下发期望状态」中，将 `PowerSwitch` 选择为 `1`，点击「下发期望状态」。如下图所示：

![管理后台 - 下发期望状态（示例）](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E5%BD%B1%E5%AD%90/%E4%B8%8B%E5%8F%91%E6%9C%9F%E6%9C%9B%E7%8A%B6%E6%80%81.jpg)

- 版本号变为 `1`，`PowerSwitch` 行的期望值为 `1`、上报值为 `-`，该行高亮
- 设备在线时，MQTTX 在 `update_reply` 主题收到一条完整影子推送，`data.state.desired.PowerSwitch` 为 `1`

⑤ **设备拉取期望**：发布到 `/sys/{productKey}/{deviceName}/thing/shadow/update` 主题：

```json
{
  "requestId": "2001",
  "method": "thing.shadow.update",
  "params": {
    "method": "get"
  }
}
```

回复的 `data.state.desired` 中可以看到 `PowerSwitch: 1`，`data.version` 为 `1`。即使错过了 ④ 的推送（例如设备当时离线），也能通过 `get` 拿到期望值。

⑥ **设备上报执行结果**：携带 ⑤ 回复中的 `data.version`，发布到同一主题：

```json
{
  "requestId": "2002",
  "method": "thing.shadow.update",
  "params": {
    "method": "update",
    "state": {
      "reported": {
        "PowerSwitch": 1
      }
    },
    "version": 1
  }
}
```

回复 `code` 为 `0`、`data.version` 为 `2`。如果回复 `409`，说明期间影子又被更新过，重新 `get` 后再上报。

⑦ **查看差异消失**：回到「设备影子」Tab，点击「刷新」。`PowerSwitch` 的上报值变为 `1`，高亮消失。在「设备消息」Tab 中，可以看到上述 `thing.shadow.update` 的请求与回复。

友情提示：

- 如果 ⑦ 仍然高亮，检查上报值与期望值的 JSON 类型是否一致，例如不要用 `true` 或 `"1"` 上报期望值 `1`。
- 只发 `thing.property.post` 属性上报，不会改变影子的上报值；影子的 `update` 也不会改变「物模型数据」Tab 的属性值。
- 验证完成后，可以点击「重置影子」清空测试数据。

[上一篇：设备动态注册](#article-006) · [下一篇：消息透传与数据解析](#article-008) · [返回目录](#目录)

---

<a id="article-008"></a>

## 8. 消息透传与数据解析

原文：[消息透传与数据解析](https://cloud.iocoder.cn/iot/message-raw-script/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 了解 IotDeviceMessage 消息格式
- [《设备接入（MQTT 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011) — 下文的快速体验使用 MQTT 协议
- [《阿里云物联网平台 —— JavaScript 数据解析脚本模板和示例》](https://help.aliyun.com/document_detail/147612.html)
- [《阿里云物联网平台 —— 编写数据解析脚本解析设备透传数据》](https://help.aliyun.com/zh/iot/use-cases/parse-pass-through-data-from-devices)

很多设备不会发送标准的 JSON 消息，只会收发自定义的二进制帧（例如 `AA 01 00 FA 3C`）。消息透传与数据解析，用来接入这类设备：

- **消息透传**（raw）：设备把原始字节发到网关的透传入口，平台原样保存；平台也可以把原始字节原样下发给设备
- **数据解析**：为产品配置一段 JavaScript 脚本，`decode` 把上行的原始字节解析为标准消息，`encode` 把下行的属性设置、服务调用编码为字节

例如：

- 温湿度传感器上报 5 个字节，解析为 `thing.property.post` 属性上报，之后与标准设备一样保存属性、触发场景联动
- 管理后台对设备「属性设置」，由脚本编码为设备能识别的控制帧
- 还没写好脚本时，先透传接入，在「设备消息」中查看设备实际发送的原始帧（HEX）

整体流程如下：

```text
上行：设备 ──原始字节──▶ 网关透传入口 ──decode(ctx)──▶ 一条标准消息（带原始帧）──▶ 平台
                                        └─ 未启用脚本 / 返回 null ──▶ thing.raw.post（只带原始帧）

下行：thing.property.set、thing.service.invoke ──encode(ctx)──▶ {bytes} 透传写出 / {standard: true} 按原格式下发
      thing.raw.push（管理后台透传下发） ─────────────────────▶ 原样写出，不经过脚本
```

脚本由 `my-music-module-iot-gateway` 网关模块执行；脚本的保存、调试由 `my-music-module-iot-server` 模块提供，两者共用 `my-music-module-iot-core` 中的 IotScriptUtils 脚本契约（入参构造、输出校验）。

<a id="article-008-_1-功能概述"></a>

### 1. 功能概述

<a id="article-008-_1-1-透传方法"></a>

#### 1.1 透传方法

| method | 方向 | 说明 |
| --- | --- | --- |
| `thing.raw.post` | 上行 | 透传上报：没有解析为业务消息的原始帧。**只能由网关的透传入口生成**，设备不能通过标准 JSON 发送，管理后台也不能模拟 |
| `thing.raw.push` | 下行 | 透传下发：管理后台「模拟设备 → 透传下发」发送，原样写出给设备，**不经过** `encode` |

两者的原始字节都保存在消息的 `raw` 字段（Base64），「设备消息」中按 HEX 展示。解析成功的业务消息，同样带有 `raw` 字段。

<a id="article-008-_1-2-哪些消息会执行脚本"></a>

#### 1.2 哪些消息会执行脚本

**不是所有消息都经过脚本**，只有下表中「执行」的几种情况：

| 场景 | 是否执行脚本 |
| --- | --- |
| 设备通过**透传入口**上报的原始字节（见「6. 各协议的透传入口」） | 执行 `decode` |
| 平台下发的 `thing.property.set`、`thing.service.invoke` 请求 | 执行 `encode` |
| Modbus 设备对 `encode` 编码下发的指令的响应 | 执行 `decode`（带 `ctx.request`） |
| 设备通过标准主题、路径上报的 JSON 消息 | 不执行，保持原有处理 |
| `thing.raw.push` 透传下发 | 不执行，原样写出；Modbus 设备的响应直接记录为回复 |
| 其它下行：各类 `_reply` 回复、配置推送、OTA、设备影子、拓扑等 | 不执行，按原协议的标准格式下发 |
| 连接认证、动态注册等 | 不执行 |

因此，使用脚本的设备如需 OTA、[设备影子](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-007) 等功能，仍按该协议原有的标准消息格式收发，能否使用取决于该协议原有的支持能力。

<a id="article-008-_1-3-上行的处理结果"></a>

#### 1.3 上行的处理结果

每次透传上报，**最多**投递一条消息：

| 情况 | 结果 |
| --- | --- |
| 网关的脚本开关关闭（默认），或产品脚本停用、未配置 | 投递一条 `thing.raw.post`，只带原始帧 |
| `decode` 返回一条消息 | 投递这条业务消息，`raw` 字段带上原始帧 |
| `decode` 返回 `null`、`undefined`，或脚本没有定义 `decode` | 投递一条 `thing.raw.post`，只带原始帧 |
| 脚本执行出错、超时、繁忙或已熔断、输出不合法 | **不投递任何消息**，只在网关日志中记录（HTTP、CoAP 在响应中返回错误码） |

注意：透传上报解析出的消息，平台**不会**自动回复 `_reply`（例如 `thing.property.post_reply`）。

<a id="article-008-_1-4-下行的处理结果"></a>

#### 1.4 下行的处理结果

`thing.property.set`、`thing.service.invoke` 下行时，网关按产品脚本的 `encode` 决定如何下发：

| 情况 | 结果 |
| --- | --- |
| 网关的脚本开关关闭，或产品脚本停用、未配置 | 按原协议的标准格式下发 |
| `encode` 返回 `{ bytes: [...] }` | 按协议透传写出这些字节 |
| `encode` 返回 `{ standard: true }` | 按原协议的标准格式下发 |
| `encode` 返回 `null`、`undefined`，或没有定义 `encode` | **不下发**，只在网关日志中记录（不会改为按标准格式下发） |
| 脚本执行出错、超时、输出不合法 | **不下发**，只在网关日志中记录 |

网关脚本开关开启时，同一设备的指令按收到的顺序依次处理，每个设备最多排队 256 条，超出的指令丢弃并记录日志。

传输确认 ≠ 业务结果

- 管理后台「属性设置」「透传下发」提示成功，只表示平台已把指令交给网关，不代表设备已收到；网关写出成功，也只表示已写入设备连接（MQTT 为 publish 已提交）。
- MQTT 透传上报的 PUBACK，只表示网关已处理完本次上报，**不代表**脚本解析成功。
- HTTP、CoAP 透传上报的最终响应，是网关对本次解析、投递的反馈：成功时 `code` 为 `0`、`data.messageId` 为投递的消息编号，失败时返回错误码（见「6.1 协议差异」），可据此排查。CoAP 的 CON 请求先收到的空 ACK 只是传输确认，结果以之后的分离响应为准。
- 以上都不代表平台已处理完这条消息，也不代表设备已执行完成。设备的执行结果，需要设备回执：`decode` 返回带 `code` 的回执（见「3.1 decode」），或 Modbus 的实际响应，才会出现在「设备消息」中。网关判定的失败（设备离线、写出失败、Modbus 超时或断线等）只记录网关日志，不会生成失败回复。

<a id="article-008-_2-配置"></a>

### 2. 配置

<a id="article-008-_2-1-开启网关的脚本开关"></a>

#### 2.1 开启网关的脚本开关

在**网关**的 `application.yaml` 中开启，默认关闭：

```yaml
my-music:
  iot:
    gateway:
      script:
        enabled: true                         # 是否开启数据解析脚本，默认 false
        deadline: 2s                          # 截止时间，默认 2s
        exec-budget: 500ms                    # 单次脚本执行的时间预算，默认 500ms
        max-instructions: 1000000             # 单次脚本执行的指令上限，默认 1000000
        max-pending-commands-per-device: 256  # 每个设备最多排队的下行指令数，默认 256
```

对应 IotGatewayProperties.ScriptProperties 配置类，一般只需修改 `enabled`。

① `deadline`：只作用于透传上报和脚本的处理，标准 JSON 消息、`thing.raw.push` 不受影响：

- 透传上报：从网关收到开始计算，覆盖排队、执行 `decode`；投递前已超过时不投递（开关关闭时也会核对排队时间）。HTTP、CoAP 也在这个时间内应答
- `encode`：从网关收到下行指令开始计算，覆盖按设备排队、执行 `encode`；写出前已超过时不下发，之后的网络写出不受它限制
- Modbus 设备响应的 `decode`：从收到响应开始计算；超过时不记录回复

截止时间只在投递、写出之前检查，已经开始的投递或写出不会撤销。因此 HTTP、CoAP 返回超时后，消息仍可能已投递，有副作用的操作不宜盲目重试。

② `exec-budget`：单次脚本的执行时间，与 `deadline` 剩余的时间取较早者。

③ 开关关闭时：透传上报只记录 `thing.raw.post`，下行指令按标准格式下发，`thing.raw.push` 照常原样写出。

④ 管理后台的脚本保存、调试，在平台（`my-music-module-iot-server`）执行，**不受**这个网关开关影响。

<a id="article-008-_2-2-数据存储"></a>

#### 2.2 数据存储

产品的数据解析脚本，保存在 `iot_product` 表；网关随设备信息缓存使用：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `script_content` | `TEXT` | 数据解析脚本，JavaScript ES5，UTF-8 不超过 32KB |
| `script_enabled` | `BIT(1)` | 是否启用，默认关闭 |

设备消息的原始帧，保存在时序库设备消息表 `device_message` 的 `raw` 列（原始字节的 Base64），由对应的 Mapper 建表：

- TDengine：`raw VARCHAR(8192)`，见 IotDeviceMessageMapper.xml 的 `createSTable`
- IoTDB：`raw STRING FIELD`，见 IotDeviceMessageIoTDBMapper.xml 的 `createTable`

<a id="article-008-_3-编写脚本"></a>

### 3. 编写脚本

脚本使用 JavaScript **ES5** 语法，定义 `decode(ctx)`、`encode(ctx)` 两个函数，可以只定义其中一个。函数名与入参和阿里云不同，不能直接复制阿里云的脚本。

<a id="article-008-_3-1-decode-ctx"></a>

#### 3.1 decode(ctx)

上行时调用，`ctx` 的字段如下：

| 字段 | 说明 |
| --- | --- |
| `direction` | 固定为 `decode` |
| `protocol` | 协议类型，例如 `mqtt`、`tcp`、`modbus_tcp_client` |
| `productKey` | 产品标识 |
| `deviceName` | 设备名称（脚本调试时固定为 `debug-device`） |
| `receivedAt` | 接收时间，毫秒时间戳 |
| `bytes` | 原始字节，**无符号**整数数组，每个元素 0~255 |
| `hex` | 原始字节的 HEX 字符串，大写、无空格 |
| `request` | 仅 Modbus 透传事务的响应才有：原请求的 `{ method, requestId, params }`，普通上行**没有**该字段 |

返回值为**一条**标准消息对象（不要再包一层 `messages`、`result`），或者 `null`：

| 字段 | 说明 |
| --- | --- |
| `method` | 必填。上报只能是 `thing.property.post`、`thing.event.post` |
| `params` | 上报时必填，必须是对象。属性上报为 `{ 标识符: 值 }`，事件上报为 `{ identifier, value, time? }` |
| `requestId` | 可选，不超过 50 个字符；不填时由平台生成 |
| `code` | 可选，整数。有值时表示**回执**：`method` 只能是 `thing.property.set`、`thing.service.invoke`，且必须带 `requestId` |
| `msg` | 可选，回执的说明，不超过 256 个字符 |
| `data` | 可选，回执的数据 |

① 不能返回 `id`、`deviceId`、`raw` 等其它字段，消息编号、时间、设备身份、原始帧都由平台设置。

② `params`、`data` 序列化后各不超过 8192 字节（UTF-8），事件的 `identifier` 为 1~100 个字符。

③ 如果设备会回执下行指令，可以在 `decode` 中返回回执，例如 `{ method: 'thing.property.set', requestId: '...', code: 0 }`。`requestId` 需与下发的请求一致（可在 `encode` 时把 `ctx.message.requestId` 编进帧里），「设备消息」中的请求才能与回执配对。

<a id="article-008-_3-2-encode-ctx"></a>

#### 3.2 encode(ctx)

下发 `thing.property.set`、`thing.service.invoke` 请求时调用，`ctx` 的字段如下：

| 字段 | 说明 |
| --- | --- |
| `direction` | 固定为 `encode` |
| `protocol` | 协议类型 |
| `productKey` | 产品标识 |
| `deviceName` | 设备名称 |
| `message` | 下行指令 `{ method, requestId, params }`。属性设置的 `params` 为 `{ 标识符: 值 }`，服务调用为 `{ identifier, inputParams }` |

返回值三选一：

- `{ bytes: [...] }`：透传写出的字节，每个元素为 0~255 的整数。Modbus 协议必须是合法的请求 PDU（见「6.2 Modbus」），其它协议为 1~4096 字节
- `{ standard: true }`：这条指令按原协议的标准格式下发
- `null`：不下发

`bytes` 和 `standard` 只能返回一个，也不能带其它字段。

<a id="article-008-_3-3-完整示例"></a>

#### 3.3 完整示例

假设设备使用如下的帧格式：

| 方向 | 帧 | 说明 |
| --- | --- | --- |
| 上行 | `AA 01` + 温度（2 字节）+ 湿度（1 字节） | 属性上报。温度为 int16 大端，单位 0.1℃；湿度为 uint8，单位 % |
| 上行 | `AA 02` + 告警级别（1 字节） | 告警事件 |
| 下行 | `AA 81` + 开关（1 字节） | 设置开关：`00` 关、`01` 开 |

对应的产品物模型有：属性 `temperature`（float）、`humidity`（int）、`power`（bool，读写），事件 `alarm`（输出参数 `level`，int）。脚本如下：

```javascript
/**
 * 上行：原始字节 → 一条标准消息；返回 null 表示没有业务消息（记录为 thing.raw.post）
 */
function decode(ctx) {
  var b = ctx.bytes; // 无符号字节数组，每个元素 0~255
  if (b.length < 2 || b[0] !== 0xAA) {
    return null;
  }
  // AA 01：属性上报
  if (b[1] === 0x01 && b.length >= 5) {
    var t = (b[2] << 8) | b[3];
    if (t > 0x7FFF) {
      t -= 0x10000; // int16 负数
    }
    return {
      method: 'thing.property.post',
      params: {
        temperature: t / 10,
        humidity: b[4]
      }
    };
  }
  // AA 02：告警事件
  if (b[1] === 0x02 && b.length >= 3) {
    return {
      method: 'thing.event.post',
      params: {
        identifier: 'alarm',
        value: { level: b[2] },
        time: ctx.receivedAt
      }
    };
  }
  return null;
}

/**
 * 下行：thing.property.set、thing.service.invoke → 下发的字节
 */
function encode(ctx) {
  var msg = ctx.message;
  if (msg.method === 'thing.property.set' && msg.params && msg.params.power !== undefined) {
    return { bytes: [0xAA, 0x81, Number(msg.params.power) ? 1 : 0] };
  }
  // 其它指令，按原协议的标准格式下发
  return { standard: true };
}
```

例如，上行 `AA 01 00 FA 3C` 解析为：

```json
{
  "method": "thing.property.post",
  "params": {
    "temperature": 25,
    "humidity": 60
  }
}
```

下行属性设置 `{ "power": 1 }`，编码为 `AA 81 01`。

<a id="article-008-_3-4-运行约束"></a>

#### 3.4 运行约束

① **语法**：ES5（Rhino 引擎）。不要使用箭头函数、`class`、模板字符串等 ES6+ 语法；没有 `console`、`Buffer`、`TextDecoder`、`setTimeout` 等宿主对象，也不能访问任何 Java 类。

② **无状态**：每次调用都在新的作用域中重新执行脚本的顶层代码，调用之间不能保存状态；`Array.prototype` 等标准对象不能修改。

③ **大小**：脚本 UTF-8 不超过 32KB；透传上报的原始字节 1~4096 字节；脚本返回值序列化后不超过 65536 个字符。

④ **执行预算**：单次执行不超过 500ms（`exec-budget`）、100 万条指令（`max-instructions`），递归深度不超过 64 层，超过按超时或出错处理。

⑤ **熔断**：同一脚本（按内容区分）在一个网关节点 1 分钟内超时 3 次，该节点之后的调用直接拒绝。修改脚本内容、或重启网关后恢复。

⑥ 脚本与网关运行在同一个 JVM 中，以上约束只限制执行时间和调用方式，不是进程级的资源隔离。

<a id="article-008-_4-管理后台"></a>

### 4. 管理后台

本节截图均为示例：使用「3.3 完整示例」的脚本和示例数据。

<a id="article-008-_4-1-产品数据解析"></a>

#### 4.1 产品数据解析

对应 [IoT 物联网 -> 设备接入 -> 产品管理] 菜单，进入产品详情的「数据解析」Tab。对应前端项目的文件：

- Vue3：`src/views/iot/product/product/detail/ProductDetailsScript.vue`
- Vben Antd / Ele：`apps/web-antd`、`apps/web-ele` 下的 `src/views/iot/product/product/detail/modules/script.vue`
- Admin Uniapp：`src/pages-iot/product/product/components/script-section.vue`

![管理后台 - 产品数据解析（示例）](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%B6%88%E6%81%AF%E9%80%8F%E4%BC%A0%E4%B8%8E%E6%95%B0%E6%8D%AE%E8%A7%A3%E6%9E%90/%E4%BA%A7%E5%93%81%E6%95%B0%E6%8D%AE%E8%A7%A3%E6%9E%90.jpg)

① **保存并生效**：只保存脚本内容，不改变启用状态。保存时检查长度和语法（只编译，不执行），有语法错误时提示行号。

② **启用 / 停用**：只修改启用状态，启用的是**已保存**的内容。启用时脚本内容不能为空；清空脚本内容，需要先停用。

③ **恢复为已保存内容**：放弃编辑区未保存的修改。脚本没有草稿、历史版本，未保存的修改只保留在当前页面。

④ **已保存内容**：展示已保存内容的 SHA-256 前 12 位，与网关熔断日志中的 `hash(...)` 对应，便于确认是哪一版脚本。

生效时间

保存、启用、停用后，**不是立即**对设备生效：网关按设备在本地缓存设备信息（包括产品的脚本），缓存写入 1 分钟后，下一次访问时才异步刷新，刷新完成前仍使用旧的脚本。测试时，可以重启网关立即生效。

<a id="article-008-_4-2-脚本调试"></a>

#### 4.2 脚本调试

「数据解析」Tab 右侧的调试面板，执行**当前编辑区**的内容（未保存也可以）。调试不保存脚本、不发送给设备、不修改属性，使用与网关相同的运行约束和输出校验。

![管理后台 - 脚本调试（示例）](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%B6%88%E6%81%AF%E9%80%8F%E4%BC%A0%E4%B8%8E%E6%95%B0%E6%8D%AE%E8%A7%A3%E6%9E%90/%E8%84%9A%E6%9C%AC%E8%B0%83%E8%AF%95.jpg)

① **上行解码**：输入原始字节的 HEX（允许空格，1~4096 字节），展示解析出的消息。返回 `null` 时提示「无业务消息」，实际上报时记录为 `thing.raw.post`。

② **下行编码**：输入下行指令 JSON，`method` 只能是 `thing.property.set`、`thing.service.invoke`，展示下发方式及输出的 HEX。返回 `null` 时提示 `ENCODE_EMPTY`。

③ **失败类型**：`ERROR` 脚本出错（带行号）、`TIMEOUT` 超时、`REJECTED` 调试繁忙或已熔断、`OUTPUT_INVALID` 输出不合法、`ENCODE_EMPTY` 未生成下行数据。

调试时 `ctx.deviceName` 固定为 `debug-device`，`ctx.protocol` 为产品的协议类型。

<a id="article-008-_4-3-透传下发"></a>

#### 4.3 透传下发

进入设备详情的「模拟设备」Tab，切换到「透传下发」，输入载荷 HEX 后发送，下发 `thing.raw.push`。对应 Vue3 的 `DeviceDetailsSimulator.vue` 文件。

![管理后台 - 透传下发（示例）](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%B6%88%E6%81%AF%E9%80%8F%E4%BC%A0%E4%B8%8E%E6%95%B0%E6%8D%AE%E8%A7%A3%E6%9E%90/%E9%80%8F%E4%BC%A0%E6%A8%A1%E6%8B%9F.jpg)

① 字节**原样**写出给设备，不经过 `encode`，也不受网关脚本开关影响。

② HTTP、CoAP 协议的产品不支持透传下发。

③ 普通协议为 1~4096 字节；Modbus 协议填写 PDU（功能码 + 数据，不含从站地址、CRC、MBAP），5~253 字节，写操作会二次确认功能码和地址。

④ 「模拟设备」**不提供**透传上报的模拟。验证 `decode`，请使用「4.2 脚本调试」，或参考「5. 快速体验」用真实客户端上报。

<a id="article-008-_4-4-设备消息"></a>

#### 4.4 设备消息

进入设备详情的「设备消息」Tab，「原始帧（HEX）」列展示消息的 `raw` 字段，可以复制；支持按「有原始帧」「无原始帧」筛选。对应 Vue3 的 `DeviceDetailsMessage.vue` 文件。

![管理后台 - 原始帧消息（示例数据）](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%B6%88%E6%81%AF%E9%80%8F%E4%BC%A0%E4%B8%8E%E6%95%B0%E6%8D%AE%E8%A7%A3%E6%9E%90/%E5%8E%9F%E5%A7%8B%E5%B8%A7%E6%B6%88%E6%81%AF.jpg)

| 消息 | 原始帧 |
| --- | --- |
| 透传上报解析出的业务消息、`thing.raw.post` | 设备上报的原始字节 |
| `thing.raw.push` 透传下发 | 下发的字节 |
| Modbus 透传事务的回复 | 设备响应的 PDU |
| `encode` 编码下发的属性设置、服务调用 | **无**：记录的是平台下发的标准指令，不含编码后的字节 |

<a id="article-008-_4-5-接口"></a>

#### 4.5 接口

| 接口 | 说明 | 权限 |
| --- | --- | --- |
| `PUT /iot/product/update-script` | 更新数据解析脚本（只修改提交的 `scriptContent`、`scriptEnabled`） | `iot:product:update` |
| `POST /iot/product/debug-script` | 调试数据解析脚本 | `iot:product:update` |
| `POST /iot/device/message/send` | 发送消息；`method` 为 `thing.raw.push` 时，`params` 为 `{ "payload": "Base64" }` | `iot:device:message-send`，透传下发另需 `iot:device:message-raw-send` |
| `GET /iot/device/message/page` | 设备消息分页；`raw=true` 只看有原始帧的消息 | `iot:device:message-query` |

<a id="article-008-_5-快速体验-mqtt"></a>

### 5. 快速体验（MQTT）

下面以 MQTT 协议的直连设备为例，使用 [MQTTX](https://mqttx.app/) 模拟设备，跑通「透传上报 → 解析 → 属性设置编码 → 透传下发」。

> 请将主题中的 `{productKey}`、`{deviceName}` 替换为实际值。

① **准备物模型**：在 MQTT 产品的「物模型（功能定义）」中，新增「3.3 完整示例」中的属性 `temperature`、`humidity`、`power`（事件 `alarm` 可选）。也可以把脚本中的标识符，改为产品已有的属性。

② **开启网关开关**：按「2.1 开启网关的脚本开关」设置 `enabled: true`，重启网关。

③ **配置脚本**：进入产品详情的「数据解析」Tab，粘贴「3.3 完整示例」的脚本，点击「保存并生效」，再点击「启用」。

④ **调试脚本**：在右侧调试面板中验证：

- 上行解码，输入 `AA 01 00 FA 3C`，解析出 `temperature` 为 `25`、`humidity` 为 `60` 的属性上报
- 下行编码，输入 `{"method": "thing.property.set", "requestId": "debug-1", "params": {"power": 1}}`，输出 HEX 为 `AA8101`

⑤ **连接设备**：按 [《设备接入（MQTT 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011) 的「4.1 连接认证」连接设备，并订阅 `/sys/{productKey}/{deviceName}/thing/raw/push` 主题。如果网关在 ③ 之前已经访问过该设备，等待约 1 分钟让网关刷新缓存，或重启网关。

⑥ **透传上报**：发布到 `/sys/{productKey}/{deviceName}/thing/raw/post` 主题，Payload 格式选择 **Hex**，内容为 `AA0100FA3C`。

- 「设备消息」中出现一条 `thing.property.post`，原始帧为 `AA 01 00 FA 3C`
- 「物模型数据」中，`temperature` 为 25、`humidity` 为 60

再发布一个脚本不认识的帧，例如 `AA09`，「设备消息」中出现一条只带原始帧的 `thing.raw.post`。

⑦ **属性设置**：在「模拟设备 → 下行指令调试 → 属性设置」中，设置 `power` 为 `1`，MQTTX 在 `raw/push` 主题收到字节 `AA 81 01`（按 Hex 查看）。

⑧ **透传下发**：在「模拟设备 → 透传下发」中，输入 `AA 7F` 发送，MQTTX 在 `raw/push` 主题收到原样的 `AA 7F`。「设备消息」中出现一条带原始帧的 `thing.raw.push`。

<a id="article-008-_6-各协议的透传入口"></a>

### 6. 各协议的透传入口

透传入口与标准消息的入口相互独立：设备通过标准主题、路径发送的 JSON 消息，处理方式不变；标准路径也**不接受** `thing.raw.post`、`thing.raw.push` 方法。

<a id="article-008-_6-1-协议差异"></a>

#### 6.1 协议差异

| 协议 | 透传上报 | 透传下行 | 设备侧的应答 |
| --- | --- | --- | --- |
| MQTT | 发布到 `/sys/{productKey}/{deviceName}/thing/raw/post` | 发布到 `/sys/{productKey}/{deviceName}/thing/raw/push`，QoS 1 | 处理完成后回 PUBACK，与解析是否成功无关 |
| EMQX | 同 MQTT 主题，经 EMQX 转发给网关 | 同 MQTT，经 EMQX 发布 | 由 EMQX 应答；多条透传上报并行处理，不保证顺序 |
| HTTP | `POST /topic/sys/{productKey}/{deviceName}/thing/raw/post`，`Content-Type: application/octet-stream`，`Authorization` 携带 Token | 不支持 | 同一请求内响应：成功返回 `data.messageId`，失败返回错误码 |
| CoAP | `POST /topic/sys/{productKey}/{deviceName}/thing/raw/post`，Content-Format 为 `42`（application/octet-stream），Option 2088 携带 Token | 不支持 | CON 请求先回空 ACK，再分离响应结果；超过截止时间返回超时错误码 |
| TCP | 认证时 `params.mode` 传 `raw`，之后该连接的每一帧（仍按配置的拆包器切分）都是原始字节 | 按拆包器加帧后写出；非透传连接不支持 | 无 |
| UDP | 报文 `49 52 01` + Token 长度（2 字节大端）+ Token（UTF-8）+ 原始字节 | 报文 `49 52 01 00 00` + 原始字节，发往设备会话的地址 | 无 |
| WebSocket | text 帧认证后，binary 帧为原始字节 | binary 帧 | 无 |
| Modbus | 无透传上报，轮询按原有点位配置处理 | 写出 PDU，网关负责封装帧 | 设备的实际响应，见「6.2 Modbus」 |

① HTTP、CoAP 透传上报失败时返回的错误码，例如 `1051003101` 处理超时、`1051003102` 脚本繁忙或已熔断、`1051003103` 输出不合法、`1051003100` 执行失败。

② TCP 认证消息示例（仍使用 JSON 序列化），其它字段见 [《设备接入（TCP 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-013)：

```json
{
  "method": "auth",
  "params": {
    "clientId": "...",
    "username": "...",
    "password": "...",
    "mode": "raw"
  }
}
```

透传连接建议使用 `length_field` 或 `fixed_length` 拆包器，避免原始字节中出现分隔符。

③ 各协议的连接认证、Token 获取等，参见对应的协议文档：[HTTP](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-010)、[MQTT](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011)、[EMQX](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-012)、[TCP](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-013)、[UDP](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-014)、[WebSocket](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-015)、[CoAP](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-016)、[Modbus Client](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-017)、[Modbus Server](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-018)。

<a id="article-008-_6-2-modbus"></a>

#### 6.2 Modbus

Modbus Client、Modbus Server 的透传下行，内容都是 **PDU**（功能码 + 数据），不带从站地址、CRC、MBAP，由网关按设备配置封装。

① **PDU 规则**：5~253 字节，功能码只能是 `01`、`02`、`03`、`04`、`05`、`06`、`0F`、`10`，并校验数量、字节数（例如读寄存器数量 1~125）。透传下发、`encode` 的输出都按这个规则校验。

② **事务**：每个连接最多 32 个透传请求在途或排队；超时沿用原有配置（Modbus Client 为设备连接配置的超时时间，Modbus Server 为 `request-timeout`）。

③ **设备响应**：

- `thing.raw.push`：直接把设备响应的 PDU 作为回复，异常响应（功能码最高位为 1）的回复带错误码
- `encode` 下发的指令：用 encode 时的脚本执行 `decode`，`ctx.request` 为原请求，**必须**返回 `method`、`requestId` 与原请求一致的回执，否则不记录回复
- 超时、断线、写出失败等网关判定的失败，只记录网关日志

例如，用「写单个寄存器」设置开关，并解析响应：

```javascript
function encode(ctx) {
  var msg = ctx.message;
  if (msg.method === 'thing.property.set' && msg.params && msg.params.power !== undefined) {
    // 06：写单个寄存器，地址 0x0001，值 0 / 1
    return { bytes: [0x06, 0x00, 0x01, 0x00, Number(msg.params.power) ? 1 : 0] };
  }
  return { standard: true }; // 其它指令，按点位配置下发
}

function decode(ctx) {
  if (!ctx.request) {
    return null;
  }
  var ok = (ctx.bytes[0] & 0x80) === 0; // 功能码最高位为 1 表示异常响应
  return {
    method: ctx.request.method,
    requestId: ctx.request.requestId,
    code: ok ? 0 : 500,
    msg: ok ? '成功' : 'Modbus 异常码 ' + ctx.bytes[1]
  };
}
```

<a id="article-008-_7-常见问题"></a>

### 7. 常见问题

| 现象 | 排查 |
| --- | --- |
| 透传上报只看到 `thing.raw.post` | 网关脚本开关未开启；产品脚本未启用；`decode` 返回了 `null`；网关缓存还没刷新（见「4.1」的生效时间） |
| 透传上报后，设备消息中什么都没有 | 脚本出错、超时、输出不合法或已熔断，查看网关日志中的 `[sendRawMessage]`；HTTP、CoAP 查看响应中的错误码 |
| 属性设置提示成功，设备没有收到 | `encode` 返回 `null` 或出错、设备离线、TCP 连接不是透传连接，查看网关日志中的 `[encodeDownstreamCommand]`、`[writeRawMessage]` |
| 设备收到的是 JSON，不是字节 | 网关脚本开关未开启、产品脚本未启用，或 `encode` 返回了 `{ standard: true }` |
| 设备收不到 `property/post_reply` | 透传上报解析出的消息，平台不自动回复 |
| Modbus 透传下发提示 PDU 不合法 | 只填写 PDU（功能码 + 数据），不要带从站地址、CRC、MBAP |
| 保存、调试提示繁忙或已熔断 | 平台的调试执行器繁忙（同时最多执行 2 个、排队 4 个）或已熔断，稍后重试；仍然失败时，修改脚本内容或重启平台 |
| 网关日志提示脚本熔断 | 脚本 1 分钟内超时 3 次，检查是否有死循环、大循环，修改脚本内容后恢复 |

[上一篇：设备影子](#article-007) · [下一篇：设备接入（概述）](#article-009) · [返回目录](#目录)

---

<a id="article-009"></a>

## 9. 设备接入（概述）

原文：[设备接入（概述）](https://cloud.iocoder.cn/iot/protocol-overview/)

推荐阅读：

- [《阿里云物联网平台 —— Alink 协议》](https://help.aliyun.com/zh/iot/user-guide/alink-protocol-1)

设备接入功能，由 `my-music-module-iot-gateway` 后端模块实现，支持多种协议：

| 协议 | 文档 |
| --- | --- |
| HTTP | [《设备接入（HTTP 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-010) |
| MQTT | [《设备接入（MQTT 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011) |
| EMQX | [《设备接入（EMQX 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-012) |
| TCP | [《设备接入（TCP 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-013) |
| UDP | [《设备接入（UDP 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-014) |
| WebSocket | [《设备接入（WebSocket 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-015) |
| CoAP | [《设备接入（CoAP 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-016) |
| Modbus Client | [《设备接入（Modbus Client）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-017) |
| Modbus Server | [《设备接入（Modbus Server）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-018) |
| 自定义协议 | [《设备接入（自定义协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-019) |

重要

本文是设备接入系列的基础，介绍了整体架构、消息格式、认证方式等通用内容。**阅读具体协议文档前，请务必先阅读本文！**

<a id="article-009-_1-整体架构"></a>

### 1. 整体架构

<a id="article-009-_1-1-消息流转"></a>

#### 1.1 消息流转

设备消息的端到端流转过程如下：

![整体架构](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/%E6%A6%82%E8%BF%B0/%E6%95%B4%E4%BD%93%E6%9E%B6%E6%9E%84.png)

**① 上行（设备 → 网关 → 平台）：**

1. 【设备】通过协议（HTTP / MQTT / TCP 等）发送数据到网关
2. 【网关】协议处理器解析、认证、反序列化，生成 IotDeviceMessage
3. 【网关】将消息发布到消息总线，Topic 为 `iot_device_message`
4. 【平台】biz 端的消费者订阅该 Topic，消费并处理消息

**② 下行（平台 → 网关 → 设备）：**

1. 【平台】biz 端生成下行消息（如属性设置、服务调用）
2. 【平台】发布到消息总线，Topic 为 `iot_device_message_{serverId}`（指定目标网关实例）
3. 【网关】下行订阅者收到消息，序列化后推送给设备

<a id="article-009-_1-2-模块说明"></a>

#### 1.2 模块说明

设备接入涉及三个模块，协作关系如下：

![模块结构](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/%E6%A6%82%E8%BF%B0/%E6%A8%A1%E5%9D%97%E7%BB%93%E6%9E%84.png)

| 模块 | 职责 | 运行进程 |
| --- | --- | --- |
| my-music-module-iot-gateway | 设备网关：协议服务器（HTTP / MQTT / TCP 等），接收设备消息并转发 | iot-gateway-server |
| my-music-module-iot-server | IoT 平台：业务消费者，处理设备消息（状态更新、属性存储、规则引擎等），即管理后台的后端 | iot-server |
| my-music-module-iot-core | 共享库：消息总线、Topic DTO、消息格式、枚举、工具类，被 gateway 和 server 共同依赖 | — |

友情提示：「设备网关」不是「网关设备」，不要理解错！！！

- **设备网关**（iot-gateway-server）：指本项目的"设备接入网关"**软件**，负责接收设备消息并转发到平台。对应 `my-music-module-iot-gateway` 模块。
- **网关设备**：指物联网中的一类**硬件设备**，能够代理多个子设备接入平台。详见 [《设备网关与子设备》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-005)。

友情提示 后续文档中，【biz】、【server】 和 【平台】 是等价的，都指 `my-music-module-iot-server` 模块（运行进程 iot-server）。

<a id="article-009-_1-3-网关启动"></a>

#### 1.3 网关启动

`my-music-module-iot-gateway` 对应设备网关（iot-gateway-server），默认作为独立进程**单独启动**。

友情提示：

如果希望网关与 `iot-server` 运行在同一个进程中，少启动一个服务，可参考 [《设备网关合并部署》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-025) 文档（可选）。

启动类为 IotGatewayServerApplication，在 IDEA 中直接运行该 `main` 方法即可。如下是一个启动日志的例子：

```bash
2026-02-11T19:08:00.933+08:00  INFO 46576 --- [iot-gateway-server] [           main] m.i.c.m.c.IotMessageBusAutoConfiguration : [iotRedisMessageBus][创建 IoT Redis 消息总线]
2026-02-11T19:08:00.982+08:00  INFO 46576 --- [iot-gateway-server] [           main] .i.y.m.i.g.s.IotMessageSerializerManager : [IotSerializerManager][序列化器 JSON 创建成功]
2026-02-11T19:08:00.982+08:00  INFO 46576 --- [iot-gateway-server] [           main] .i.y.m.i.g.s.IotMessageSerializerManager : [IotSerializerManager][序列化器 BINARY 创建成功]
2026-02-11T19:08:01.237+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.protocol.IotProtocolManager  : [start][协议实例 http-json 未启用，跳过]
2026-02-11T19:08:01.237+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.protocol.IotProtocolManager  : [start][协议实例 tcp-json 未启用，跳过]
2026-02-11T19:08:01.237+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.protocol.IotProtocolManager  : [start][协议实例 udp-json 未启用，跳过]
2026-02-11T19:08:01.237+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.protocol.IotProtocolManager  : [start][协议实例 websocket-json 未启用，跳过]
2026-02-11T19:08:01.237+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.protocol.IotProtocolManager  : [start][协议实例 coap-json 未启用，跳过]
2026-02-11T19:08:01.238+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.protocol.IotProtocolManager  : [start][协议实例 mqtt-json 未启用，跳过]
2026-02-11T19:08:01.238+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.protocol.IotProtocolManager  : [start][协议实例 emqx-1 未启用，跳过]
2026-02-11T19:08:01.238+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.protocol.IotProtocolManager  : [start][协议实例 modbus-tcp-client-1 未启用，跳过]
2026-02-11T19:08:01.238+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.protocol.IotProtocolManager  : [start][协议实例 modbus-tcp-server-1 未启用，跳过]
2026-02-11T19:08:01.238+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.protocol.IotProtocolManager  : [start][协议管理器启动完成，共启动 0 个协议实例]
2026-02-11T19:08:01.244+08:00  INFO 46576 --- [iot-gateway-server] [           main] c.i.y.m.i.g.IotGatewayServerApplication  : Started IotGatewayServerApplication in 2.271 seconds (process running for 2.802)
```

另外，它有独立的 `application.yaml` 配置文件，可以按需改动。【目前暂时不需要】

<a id="article-009-_1-4-网关存活检测"></a>

#### 1.4 网关存活检测

版本说明

本节按单体项目已提交的实现说明，微服务项目的网关、`iot-server` 尚未同步该能力。同步完成前，以实际代码为准。

设备网关运行期间，每 20 秒通过 IotDeviceCommonApi 的 `#keepAliveGatewayServers(...)` 方法，批量上报运行中的非 EMQX 协议实例的 serverId 及其启动时间（EMQX 的连接由 EMQX Broker 维护，不上报）。【biz】收到后，写入自己的 Redis 作为「存活标记」，有效期 120 秒。网关停止或宕机后，存活标记过期；网关重启后，启动时间随之变化。

存活标记用于连接型设备（MQTT、TCP 等长连接）的离线检测兜底：网关宕机或重启后，平台收不到原连接的断开事件，由离线检测据此将这些设备判为离线。它反映的是**网关**是否存活，不是每个设备的心跳，HTTP、CoAP 等活跃型设备仍按上行超时判断。详见 [《设备管理》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-003-_3-3-离线检测)。

注意，如果网关到【biz】的 RPC 长期失败、导致存活标记过期，长时间没有上行的长连接设备仍可能被判为离线，之后设备有新的有效上行即可恢复在线。

- 存活标记本身不要求网关与【biz】共用 Redis。但消息总线选择 `redis` 时，两端仍需连接同一个 Redis 实例、DB 作为 Broker；选择 `local` 时，仅同一进程内互通。参见 [「2.3 消息总线」](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009-_2-3-消息总线) 小节。
- 该接口与【biz】其它供网关调用的 `/rpc-api/iot/` 接口一样，只应向受信任的网关开放。

<a id="article-009-_2-设备消息"></a>

### 2. 设备消息

<a id="article-009-_2-1-消息格式"></a>

#### 2.1 消息格式

设备消息统一使用 IotDeviceMessage 类，定义在 `my-music-module-iot-core` 模块。

它的设计类似一次 **Java 方法调用**：`method` 是方法名，`params` 是入参，`data` 是返回值，`code` + `msg` 是异常信息。

**请求字段（类比方法调用）：**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `requestId` | String | 请求编号，由设备生成 |
| `method` | String | 请求方法，参见 IotDeviceMessageMethodEnum 枚举 |
| `params` | Object | 请求参数（根据 `method` 反序列化为对应的 Topic DTO，见「2.2 消息方法」） |

**响应字段（类比返回结果）：**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `data` | Object | 响应结果 |
| `code` | Integer | 响应错误码 |
| `msg` | String | 响应信息 |

**其它字段（后端自动填充）：**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | String | 消息编号，后端自动生成 |
| `reportTime` | LocalDateTime | 上报时间，后端自动生成 |
| `deviceId` | Long | 设备编号，后端根据认证信息查询获取 |
| `tenantId` | Long | 租户编号，后端根据认证信息查询获取 |
| `serverId` | String | 服务编号，标识消息来源的网关协议实例 |

<a id="article-009-_2-2-消息方法"></a>

#### 2.2 消息方法

所有消息方法定义在 IotDeviceMessageMethodEnum 枚举中，`upstream` 字段标识消息方向（`true` 为设备上行，`false` 为平台下行）。

它与阿里云 Alink 协议中的 [Topic](https://help.aliyun.com/zh/iot/user-guide/device-properties-events-and-services) 是类似的概念 —— 都用于标识一次设备交互的类型。区别在于，阿里云使用 Topic 路径（如 `/sys/{pk}/{dn}/thing/event/property/post`），我们则简化为 `method` 字符串（移除 `{pk}`、`{dn}` 设备相关身份标识）。

数据结构类定义在 `my-music-module-iot-core` 模块的 `core.topic` 包中。

**① 认证 / 注册 / 状态：**

| 方法 | 名称 | 方向 | 数据结构类 |
| --- | --- | --- | --- |
| `thing.auth.register` | 设备动态注册 | 上行 | IotDeviceRegisterReqDTO / IotDeviceRegisterRespDTO |
| `thing.auth.register.sub` | 子设备动态注册 | 上行 | IotSubDeviceRegisterReqDTO / IotSubDeviceRegisterRespDTO |
| `thing.state.update` | 设备状态更新 | 上行 | IotDeviceStateUpdateReqDTO |

**② 属性 / 事件 / 服务（核心）：**

| 方法 | 名称 | 方向 | 数据结构类 |
| --- | --- | --- | --- |
| `thing.property.post` | 属性上报 | 上行 | IotDevicePropertyPostReqDTO |
| `thing.property.set` | 属性设置 | 下行 | IotDevicePropertySetReqDTO |
| `thing.event.post` | 事件上报 | 上行 | IotDeviceEventPostReqDTO |
| `thing.service.invoke` | 服务调用 | 下行 | IotDeviceServiceInvokeReqDTO |
| `thing.event.property.pack.post` | 批量上报 | 上行 | IotDevicePropertyPackPostReqDTO |

**③ 拓扑关系【仅网关设备相关】：**

| 方法 | 名称 | 方向 | 数据结构类 |
| --- | --- | --- | --- |
| `thing.topo.add` | 添加拓扑关系 | 上行 | IotDeviceTopoAddReqDTO |
| `thing.topo.delete` | 删除拓扑关系 | 上行 | IotDeviceTopoDeleteReqDTO |
| `thing.topo.get` | 获取拓扑关系 | 上行 | IotDeviceTopoGetReqDTO / IotDeviceTopoGetRespDTO |
| `thing.topo.change` | 拓扑关系变更 | 下行 | IotDeviceTopoChangeReqDTO |

**④ 配置 / OTA：**

| 方法 | 名称 | 方向 | 数据结构类 |
| --- | --- | --- | --- |
| `thing.config.push` | 配置推送 | 下行 | IotDeviceConfigPushReqDTO |
| `thing.ota.upgrade` | OTA 固件推送 | 下行 | IotDeviceOtaUpgradeReqDTO |
| `thing.ota.progress` | OTA 升级进度 | 上行 | IotDeviceOtaProgressReqDTO |

**⑤ 设备影子：**

| 方法 | 名称 | 方向 | 数据结构类 |
| --- | --- | --- | --- |
| `thing.shadow.update` | 设备影子更新 | 上行 | IotDeviceShadowUpdateReqDTO |

`params.method` 为 `get`（获取影子）或 `update`（上报状态），平台的回复与期望状态推送同样使用该方法，详见 [《设备影子》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-007)。

<a id="article-009-_2-3-消息总线"></a>

#### 2.3 消息总线

消息总线用于 gateway 和 biz 之间的消息传递，定义在 `my-music-module-iot-core` 模块的 `messagebus` 包中。

核心接口为 IotMessageBus，提供两个方法：

- `#post(topic, message)`：发布消息到指定 Topic
- `#register(subscriber)`：注册消息订阅者（IotMessageSubscriber 接口）

<a id="article-009-_2-3-1-实现方式"></a>

##### 2.3.1 实现方式

| 类型 | 实现类 | 适用场景 |
| --- | --- | --- |
| redis | IotRedisMessageBus | **项目示例配置**，开发 / 测试 / 轻量部署 |
| rocketmq | IotRocketMQMessageBus | 生产环境，高吞吐 |
| local | IotLocalMessageBus | 单进程（gateway 与 biz 合一部署） |

可通过 `my-music.iot.message-bus.type` 切换。项目自带配置使用 `redis`；未配置该项时，代码缺省使用 `local`，仅适合同一进程内通信。

<a id="article-009-_2-3-2-消息主题"></a>

##### 2.3.2 消息主题

| 主题 | 方向 | 说明 |
| --- | --- | --- |
| ① `iot_device_message` | 上行（设备 → biz） | 所有协议的上行消息统一发布到此 Topic |
| ② `iot_device_message_{serverId}` | 下行（biz → 网关） | 按 serverId 路由到指定网关协议实例 |

其中 `serverId` 由网关自动生成，用于区分不同的协议实例，具体见 `IotDeviceMessageUtils#generateServerId(serverPort)` 方法。

<a id="article-009-_2-4-发布消息"></a>

#### 2.4 发布消息

**① 网关侧（上行）：** 协议处理器（如 IotHttpUpstreamHandler）解析设备数据后，调用**网关侧** IotDeviceMessageService（位于 `my-music-module-iot-gateway`）的 `#sendDeviceMessage(message, productKey, deviceName, serverId)` 方法。该方法内部会补全 `deviceId`、`tenantId` 等字段，然后通过 IotDeviceMessageProducer 的 `#sendDeviceMessage(message)` 发布到上行 Topic。

---

**② 平台侧（下行）：** biz 端生成下行消息后，调用 IotDeviceMessageProducer 的 `#sendDeviceMessageToGateway(serverId, message)` 发布到下行 Topic `iot_device_message_{serverId}`。

<a id="article-009-_2-5-消费消息"></a>

#### 2.5 消费消息

**① 平台侧（消费上行）：** biz 端通过实现 IotMessageSubscriber 接口来消费上行消息。订阅者在 `#getTopic()` 中返回 Topic，在 `#onMessage(message)` 中处理消息，并通过 `IotMessageBus#register(subscriber)` 注册。

biz 端有 3 个订阅者消费上行消息（Topic 为 `iot_device_message`）：

| 订阅者 | 说明 |
| --- | --- |
| IotDeviceMessageSubscriber | 核心业务：更新设备状态、记录属性 / 事件 / 消息 |
| IotSceneRuleMessageSubscriber | [场景联动](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-020)规则 |
| IotDataRuleMessageSubscriber | [数据流转](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-021)规则 |

---

**② 网关侧（消费下行）：** 每种协议都有对应的 DownstreamSubscriber，订阅 Topic `iot_device_message_{serverId}`，接收 biz 端下发的消息后推送给设备。例如 MQTT 协议的 IotMqttDownstreamSubscriber 等。

注意：HTTP、COAP 等短连接协议不支持下行推送（IotHttpDownstreamSubscriber 会忽略消息）。

<a id="article-009-_3-设备认证"></a>

### 3. 设备认证

<a id="article-009-_3-1-设备认证-一机一密"></a>

#### 3.1 设备认证（一机一密）

设备通过 ProductKey + DeviceName + DeviceSecret 三元组进行身份认证。整体类似 [《阿里云物联网 —— 一机一密》](https://help.aliyun.com/zh/iot/user-guide/unique-certificate-per-device-verification) 。

认证流程：

1. 设备端根据三元组，生成 `clientId`、`username`、`password` 三个字段，提交到网关。生成算法可参考 IotDeviceAuthUtils 的 `#getAuthInfo(productKey, deviceName, deviceSecret)` 方法
2. 网关调用平台的 IotDeviceCommonApi 的 `#authDevice(authReqDTO)` RPC 接口进行认证

在管理后台的 [设备详情] 页面，可以直接获取设备的认证信息（clientId、username、password），方便调试：

![设备认证信息](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/%E6%A6%82%E8%BF%B0/%E8%AE%BE%E5%A4%87%E8%AE%A4%E8%AF%81%E4%BF%A1%E6%81%AF.png)

每次设备上行，都需要认证么？不需要！

① 【短连接】对于 HTTP、UDP、CoAP 等**短连接**协议，每次请求都是独立的连接，如果每次都提交三元组认证，开销较大。因此，认证成功后会返回 JWT Token，后续请求携带该 Token 即可（如 HTTP 协议放在 `Authorization` Header 中），具体方式见各协议文档。

Token 为**无状态 JWT**（纯签名校验，不存储在 Redis 或数据库中），有效期通过 `my-music.iot.gateway.token.expiration` 配置，默认 7 天。具体实现见 IotDeviceTokenService 接口。

② 【长连接】对于 MQTT、TCP、WebSocket 等**长连接**协议，认证在连接建立时一次完成，后续请求无需再携带认证信息。

生产环境：务必修改 Token 的签名密钥！！！

上述 JWT Token 使用 `my-music.iot.gateway.token.secret` 配置的密钥进行签名和校验。`my-music-module-iot-gateway` 的 `application.yaml` 中的默认值仅用于本地调试，任何人都能从源码中获得，**生产环境不能沿用**，否则可以伪造任意设备的 Token。

- 使用足够长的随机字符串，作为 IoT 网关独立的密钥（不要复用其它系统的密钥），并通过环境变量、配置中心等方式安全保管，不要提交到代码仓库。
- 部署多个网关实例时，所有实例需要配置相同的密钥，否则某个实例签发的 Token，在其它实例上会校验失败。
- 更换密钥后，之前签发的 Token 全部失效，短连接设备需要重新认证，获取新的 Token。

<a id="article-009-_3-2-动态注册-一型一密"></a>

#### 3.2 动态注册（一型一密）

动态注册适用于设备出厂时不预置 DeviceSecret 的场景。设备通过 ProductKey + ProductSecret 进行动态注册，获取 DeviceSecret 后再使用三元组认证。整体类似 [《阿里云物联网 —— 一型一密 》](https://help.aliyun.com/zh/iot/user-guide/unique-certificate-per-product-verification) 。

详见 [《设备网关与子设备》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-005) 和 [《设备动态注册》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006)。

<a id="article-009-_4-协议管理"></a>

### 4. 协议管理

<a id="article-009-_4-1-iotprotocol-接口"></a>

#### 4.1 IotProtocol 接口

每种协议实现 IotProtocol 接口，定义在 `my-music-module-iot-gateway` 模块的 `protocol` 包中。

生命周期方法：

| 方法 | 说明 |
| --- | --- |
| `#getId()` | 协议实例 ID（对应配置中的 `id`） |
| `#getType()` | 协议类型（IotProtocolTypeEnum 枚举） |
| `#getServerId()` | 服务标识，用于下行消息路由 |
| `#start()` | 启动协议服务 |
| `#stop()` | 停止协议服务 |
| `#isRunning()` | 是否正在运行 |

协议实例由 IotProtocolManager 统一管理，通过 Spring SmartLifecycle 自动启动和停止。

<a id="article-009-_4-2-支持的协议"></a>

#### 4.2 支持的协议

所有协议类型定义在 IotProtocolTypeEnum 枚举中，对应实现类如下：

| 协议 | 类型标识 | 实现类 | 默认端口 | 文档 |
| --- | --- | --- | --- | --- |
| HTTP | `http` | IotHttpProtocol | 8092 | [《设备接入（HTTP 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-010) |
| MQTT | `mqtt` | IotMqttProtocol | 1883 | [《设备接入（MQTT 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011) |
| TCP | `tcp` | IotTcpProtocol | 8091 | [《设备接入（TCP 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-013) |
| UDP | `udp` | IotUdpProtocol | 8093 | [《设备接入（UDP 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-014) |
| WebSocket | `websocket` | IotWebSocketProtocol | 8094 | [《设备接入（WebSocket 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-015) |
| CoAP | `coap` | IotCoapProtocol | 5683 | [《设备接入（CoAP 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-016) |
| EMQX | `emqx` | IotEmqxProtocol | 8090（Hook 端口，设备连 EMQX Broker 1883） | [《设备接入（EMQX 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-012) |
| Modbus Client | `modbus_tcp_client` | IotModbusTcpClientProtocol | 502 | [《设备接入（Modbus Client）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-017) |
| Modbus Server | `modbus_tcp_server` | IotModbusTcpServerProtocol | 503 | [《设备接入（Modbus Server）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-018) |

如何阅读某个协议的代码？

可以从 `IotProtocolManager#createProtocol(config)` 方法的 `switch` 分支进入，找到对应协议的实现类（如 IotHttpProtocol、IotMqttProtocol 等）。

如需扩展新协议，可参考 [《设备接入（自定义协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-019)。

<a id="article-009-_4-3-消息序列化"></a>

#### 4.3 消息序列化

设备消息（IotDeviceMessage）在网络传输前需要进行序列化/反序列化，由 IotMessageSerializer 接口统一处理。

序列化方式通过协议配置的 `serialize` 字段指定，由 IotMessageSerializerManager 统一管理。目前支持：

| 类型 | 实现类 | 说明 |
| --- | --- | --- |
| `json` | IotJsonSerializer | JSON 文本格式，可读性好，适合调试 |
| `binary` | IotBinarySerializer | 二进制格式，体积小、性能高，适合带宽受限场景 |

提示

- 【固定】HTTP、CoAP 协议固定使用 JSON 格式（请求体为 JSON）
- 【protocol 级别】TCP、UDP、WebSocket 协议通过协议配置的 `serialize` 字段指定序列化方式，同一协议实例下所有设备使用相同格式
- 【device 级别】MQTT、EMQX 协议使用**按设备**的序列化方式：根据设备的 `serializeType` 字段（继承自产品配置）动态选择序列化器，同一 MQTT Broker 下不同产品的设备可以使用不同格式。具体见 IotDeviceMessageService 的 `#serializeDeviceMessage(...)` 和 `#deserializeDeviceMessage(...)` 方法
- 【自定义】如需扩展新的序列化格式，可参考 [《设备接入（自定义协议）》的「C. 自定义序列化」](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-019)

<a id="article-009-_4-4-配置示例"></a>

#### 4.4 配置示例

在**网关**的 `application.yaml` 中，通过 `my-music.iot.gateway.protocols` 列表配置协议实例，每个实例包含 `id`、`enabled`、`protocol`、`port` 等字段。

例如同时启用 HTTP 和 MQTT：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: http-json
          enabled: true
          protocol: http
          port: 8092
        - id: mqtt-json
          enabled: true
          protocol: mqtt
          port: 1883
          serialize: json
          mqtt:
            max-message-size: 8192
            connect-timeout-seconds: 60
```

- **通用配置**（`id`、`enabled`、`protocol`、`port`、`serialize` 等）：对应配置类 IotGatewayProperties 的 ProtocolProperties 内部类，所有协议共享。
- **专属配置**（如 `mqtt`、`http` 等子节点）：每种协议可以有独立的配置类（如 IotMqttConfig、IotHttpConfig 等），用于该协议特有的参数。

[上一篇：消息透传与数据解析](#article-008) · [下一篇：设备接入（HTTP 协议）](#article-010) · [返回目录](#目录)

---

<a id="article-010"></a>

## 10. 设备接入（HTTP 协议）

原文：[设备接入（HTTP 协议）](https://cloud.iocoder.cn/iot/protocol-http/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 建议先阅读，了解整体架构和消息格式
- [《阿里云物联网平台 —— 使用 HTTPS 协议自主接入》](https://help.aliyun.com/zh/iot/user-guide/establish-connections-over-https)

HTTP 协议接入，由 `my-music-module-iot-gateway` 模块的 `protocol.http` 包实现，基于 Vert.x HTTP Server，默认端口 8092。

HTTP 协议仅支持**上行**（设备 → 平台），无法下行推送。如需双向通信，请使用 [MQTT 协议](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011)。

<a id="article-010-_1-整体架构"></a>

### 1. 整体架构

<a id="article-010-_1-1-认证方式"></a>

#### 1.1 认证方式

HTTP 使用 **JWT Token** 进行无状态认证：

1. 设备发送 `POST /auth`，携带 `clientId`、`username`、`password`
2. 网关验证成功后返回 JWT Token
3. 后续请求通过 `Authorization` Header 携带该 Token

认证由 IotHttpAuthHandler 处理。

<a id="article-010-_1-2-接口列表"></a>

#### 1.2 接口列表

| 路径 | 说明 | Handler 类 | 认证 |
| --- | --- | --- | --- |
| `POST /auth` | 设备认证，获取 Token | IotHttpAuthHandler | 无 |
| `POST /auth/register/device` | [设备动态注册（一型一密）](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006) | IotHttpRegisterHandler | 无 |
| `POST /auth/register/sub-device/:productKey/:deviceName` | [子设备动态注册](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006) | IotHttpRegisterSubHandler | Token |
| `POST /topic/sys/:productKey/:deviceName/*` | 上行消息（属性 / 事件等） | IotHttpUpstreamHandler | Token |

上行消息接口的 URL 路径中，`*` 通配符部分会被转换为 IotDeviceMessageMethodEnum 消息方法（斜杠转点号），例如：

- `/topic/sys/{productKey}/{deviceName}/thing/property/post` → method: `thing.property.post`
- `/topic/sys/{productKey}/{deviceName}/thing/event/post` → method: `thing.event.post`

<a id="article-010-_2-配置说明"></a>

### 2. 配置说明

在**网关**的 `application.yaml` 的 `my-music.iot.gateway.protocols` 中配置 HTTP 协议实例：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: http-json
          enabled: true          # 是否启用
          protocol: http         # 协议类型
          port: 8092             # 监听端口
```

对应 IotGatewayProperties.ProtocolProperties 通用配置类、和 IotHttpConfig 专属配置类。

> 注意：测试前需确保 `enabled` 设置为 `true`，否则协议不会启动。

<a id="article-010-_3-快速测试【推荐】"></a>

### 3. 快速测试【推荐】

可以通过以下集成测试类快速体验，具体步骤见各类的注释：

| 设备类型 | 测试类 |
| --- | --- |
| 直连设备 | IotDirectDeviceHttpProtocolIntegrationTest |
| 网关设备 | IotGatewayDeviceHttpProtocolIntegrationTest |
| 网关子设备 | IotGatewaySubDeviceHttpProtocolIntegrationTest |

<a id="article-010-_4-手工测试-直连设备"></a>

### 4. 手工测试（直连设备）

以内置的 id 为 25 的 [演示设备](http://127.0.0.1/iot/device/detail/25) 为例进行测试。

<a id="article-010-_4-1-设备认证"></a>

#### 4.1 设备认证

① 使用设备三元组，发起 HTTP 请求：

```bash
curl -X POST http://127.0.0.1:8092/auth \
  -H "Content-Type: application/json" \
  -d '{
    "clientId": "4aymZgOTOOCrDKRT.small",
    "username": "small&4aymZgOTOOCrDKRT",
    "password": "509e2b08f7598eb139d276388c600435913ba4c94cd0d50aebc5c0d1855bcb75"
  }'
```

认证成功后返回 JWT Token：

```json
{
  "code": 0,
  "data": {
    "token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUz..."
  },
  "msg": ""
}
```

后续请求需在 `Authorization` Header 中携带该 Token。

② 可以在管理后台看到设备状态变为「在线」：

![设备在线状态](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/device-online-status.png)

<a id="article-010-_4-2-属性上报"></a>

#### 4.2 属性上报

> 请将 URL 中的 `{productKey}`、`{deviceName}` 替换为实际值，`Authorization` 替换为 4.1 返回的 Token。

① 发起 HTTP 请求：

```bash
curl -X POST http://127.0.0.1:8092/topic/sys/{productKey}/{deviceName}/thing/property/post \
  -H "Content-Type: application/json" \
  -H "Authorization: 你的Token" \
  -d '{
    "method": "thing.property.post",
    "params": {
        "width": 1,
        "height": "2"
    }
  }'
```

`params` 为属性键值对，Key 为物模型中定义的属性标识符（identifier），Value 为属性值。

② 可以在管理后台查看上报的属性数据：

![属性数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/property-data.png)

![属性消息日志](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/property-message-log.png)

<a id="article-010-_4-3-事件上报"></a>

#### 4.3 事件上报

> 同上，替换 URL 中的 `{productKey}`、`{deviceName}` 和 `Authorization`。

① 发起 HTTP 请求：

```bash
curl -X POST http://127.0.0.1:8092/topic/sys/{productKey}/{deviceName}/thing/event/post \
  -H "Content-Type: application/json" \
  -H "Authorization: 你的Token" \
  -d '{
    "method": "thing.event.post",
    "params": {
        "identifier": "eat",
        "value": {
            "rice": 3
        },
        "time": 1739265600000
    }
  }'
```

`params` 中 `identifier` 为事件标识符，`value` 为事件输出参数，`time` 为事件发生时间（毫秒时间戳，可选）。

② 可以在管理后台查看上报的事件数据：

![事件数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/event-data.png)

![事件消息日志](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/event-message-log.png)

[上一篇：设备接入（概述）](#article-009) · [下一篇：设备接入（MQTT 协议）](#article-011) · [返回目录](#目录)

---

<a id="article-011"></a>

## 11. 设备接入（MQTT 协议）

原文：[设备接入（MQTT 协议）](https://cloud.iocoder.cn/iot/protocol-mqtt/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 建议先阅读，了解整体架构和消息格式
- [《阿里云物联网平台 —— 使用 Alink 协议自主接入》](https://help.aliyun.com/zh/iot/user-guide/alink-protocol-1)
- [《芋道物联网 —— MQTT 协议接入设备（早期版本）》](https://haohaomt.notion.site/MQTT-24e9a2260ce58093ad10f42661f99b4f)

MQTT 协议接入，由 `my-music-module-iot-gateway` 模块的 `protocol.mqtt` 包实现，基于 Vert.x MQTT Server，默认端口 1883。

与 HTTP 不同，MQTT 是**长连接**协议，支持**上行 + 下行**双向通信。

<a id="article-011-_1-整体架构"></a>

### 1. 整体架构

<a id="article-011-_1-1-连接认证"></a>

#### 1.1 连接认证

设备通过 MQTT CONNECT 报文进行认证，报文字段为 `clientId`、`username`、`password`。

认证由 IotMqttAuthHandler 处理。连接成功后，同一连接上的后续请求无需再携带认证信息。

<a id="article-011-_1-2-主题格式"></a>

#### 1.2 主题格式

① **MQTT 主题格式**为：

```text
/sys/{productKey}/{deviceName}/{method_path}
```

其中 `method_path` 是消息方法（method）的点号转斜杠形式。例如：

| 消息方法 | MQTT 主题 |
| --- | --- |
| `thing.property.post` | `/sys/{productKey}/{deviceName}/thing/property/post` |
| `thing.event.post` | `/sys/{productKey}/{deviceName}/thing/event/post` |
| `thing.service.invoke` | `/sys/{productKey}/{deviceName}/thing/service/invoke` |

② **回复主题**：在原主题后追加 `_reply` 后缀。例如：

```text
/sys/{productKey}/{deviceName}/thing/property/post_reply
```

上行消息由 IotMqttUpstreamHandler 处理，下行消息由 IotMqttDownstreamHandler 处理。

<a id="article-011-_1-3-acl-规则"></a>

#### 1.3 ACL 规则

| 操作 | 规则 | 示例 |
| --- | --- | --- |
| 订阅 | `/sys/{productKey}/{deviceName}/#` | 订阅所有下行消息 |
| 发布 | `/sys/{productKey}/{deviceName}/{method_path}` | 不允许通配符 |

设备只能发布和订阅**自己** productKey + deviceName 下的主题，不允许跨设备访问。

<a id="article-011-_2-配置说明"></a>

### 2. 配置说明

在**网关**的 `application.yaml` 的 `my-music.iot.gateway.protocols` 中配置 MQTT 协议实例：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: mqtt-json
          enabled: true                    # 是否启用
          protocol: mqtt                   # 协议类型
          port: 1883                       # 监听端口
          serialize: json                  # 序列化方式
          mqtt:
            max-message-size: 8192         # 最大消息大小（字节，默认 8192）
            connect-timeout-seconds: 60    # 连接超时时间（秒，默认 60）
```

对应 IotGatewayProperties.ProtocolProperties 通用配置类、和 IotMqttConfig 专属配置类。

> 注意：测试前需确保 `enabled` 设置为 `true`，否则协议不会启动。

<a id="article-011-_3-快速测试【推荐】"></a>

### 3. 快速测试【推荐】

可以通过以下集成测试类快速体验，具体步骤见各类的注释：

| 设备类型 | 测试类 |
| --- | --- |
| 直连设备 | IotDirectDeviceMqttProtocolIntegrationTest |
| 网关设备 | IotGatewayDeviceMqttProtocolIntegrationTest |
| 网关子设备 | IotGatewaySubDeviceMqttProtocolIntegrationTest |

也可以使用 [MQTTX](https://mqttx.app/) 等第三方 MQTT 客户端工具手动测试。

<a id="article-011-_4-手工测试-直连设备"></a>

### 4. 手工测试（直连设备）

下面使用 [MQTTX](https://mqttx.app/) 客户端，以内置的 id 为 25 的 [演示设备](http://127.0.0.1/iot/device/detail/25) 为例进行测试。

<a id="article-011-_4-1-连接认证"></a>

#### 4.1 连接认证

① 使用设备三元组创建 MQTT 连接：

![MQTTX 连接配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/MQTT/mqttx-connect.png)

```text
clientId: 4aymZgOTOOCrDKRT.small
username: small&4aymZgOTOOCrDKRT
password: 509e2b08f7598eb139d276388c600435913ba4c94cd0d50aebc5c0d1855bcb75
```

连接成功后，网关自动发送 `thing.state.update` 上线消息。

② 可以在管理后台看到设备状态变为「在线」：

![设备在线状态](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/device-online-status.png)

<a id="article-011-_4-2-属性上报"></a>

#### 4.2 属性上报

> 请将主题中的 `{productKey}`、`{deviceName}` 替换为实际值。

① 发布到主题：`/sys/{productKey}/{deviceName}/thing/property/post`

![MQTTX 属性上报](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/MQTT/mqttx-property-post.png)

```json
{
    "method": "thing.property.post",
    "params": {
        "width": 1,
        "height": "2"
    }
}
```

`params` 为属性键值对，Key 为物模型中定义的属性标识符（identifier），Value 为属性值。

平台处理后通过回复主题 `/sys/{productKey}/{deviceName}/thing/property/post_reply` 返回响应。设备需提前订阅该回复主题。

② 可以在管理后台查看上报的属性数据：

![属性数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/property-data.png)

![属性消息日志](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/property-message-log.png)

<a id="article-011-_4-3-事件上报"></a>

#### 4.3 事件上报

> 同上，替换主题中的 `{productKey}`、`{deviceName}`。

① 发布到主题：`/sys/{productKey}/{deviceName}/thing/event/post`

![MQTTX 事件上报](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/MQTT/mqttx-event-post.png)

```json
{
    "method": "thing.event.post",
    "params": {
        "identifier": "eat",
        "value": {
            "rice": 3
        },
        "time": 1739265600000
    }
}
```

`params` 中 `identifier` 为事件标识符，`value` 为事件输出参数，`time` 为事件发生时间（毫秒时间戳，可选）。

回复主题：`/sys/{productKey}/{deviceName}/thing/event/post_reply`

② 可以在管理后台查看上报的事件数据：

![事件数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/event-data.png)

![事件消息日志](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/event-message-log.png)

<a id="article-011-_4-4-订阅下行消息"></a>

#### 4.4 订阅下行消息

设备订阅 `/sys/{productKey}/{deviceName}/#` 即可接收所有下行消息，包括：

| 主题 | 说明 |
| --- | --- |
| `/sys/{productKey}/{deviceName}/thing/property/set` | 属性设置 |
| `/sys/{productKey}/{deviceName}/thing/service/invoke` | 服务调用 |
| `/sys/{productKey}/{deviceName}/thing/config/push` | 配置推送 |

收到下行消息后，设备应回复到对应的 `_reply` 主题。例如收到属性设置后，回复到 `/sys/{productKey}/{deviceName}/thing/property/set_reply`。

<a id="article-011-_4-5-设备影子"></a>

#### 4.5 设备影子

① 发布到主题：`/sys/{productKey}/{deviceName}/thing/shadow/update`，外层 `method` 为 `thing.shadow.update`，`params.method` 为 `get`（获取影子）或 `update`（上报状态）。

② 平台的回复、以及管理后台下发期望状态后的推送，都通过 `/sys/{productKey}/{deviceName}/thing/shadow/update_reply` 主题下发。

请求与回复格式、`version` 规则、错误码等，详见 [《设备影子》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-007) 的「4. 设备协议」。

[上一篇：设备接入（HTTP 协议）](#article-010) · [下一篇：设备接入（EMQX 协议）](#article-012) · [返回目录](#目录)

---

<a id="article-012"></a>

## 12. 设备接入（EMQX 协议）

原文：[设备接入（EMQX 协议）](https://cloud.iocoder.cn/iot/protocol-emqx/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 建议先阅读，了解整体架构和消息格式
- [《芋道物联网 —— EMQX 协议接入设备（早期版本）》](https://haohaomt.notion.site/emqx-1ab9a2260ce580c38f65e7a29d822eba)

EMQX 协议接入，由 `my-music-module-iot-gateway` 模块的 `protocol.emqx` 包实现。与内置 MQTT 不同，它通过外部 [EMQX Broker](https://www.emqx.com/) 代理消息，网关自身作为 MQTT 客户端 + HTTP Hook 服务器。

适用场景：需要集群部署、高并发、桥接等 EMQX 企业级能力时使用。

<a id="article-012-_1-整体架构"></a>

### 1. 整体架构

EMQX 协议由两部分组成：

| 组件 | 说明 |
| --- | --- |
| HTTP Hook 服务器 | 网关启动 HTTP 服务（默认端口 8090），接收 EMQX 的认证、ACL、事件回调 |
| MQTT 客户端 | 网关作为 MQTT 客户端连接 EMQX Broker，订阅 `/sys/#` 接收上行消息，发布下行消息 |

HTTP Hook 端点：

| 路径 | 说明 | 处理类 |
| --- | --- | --- |
| `POST /mqtt/auth` | 设备认证（EMQX HTTP 认证插件回调） | IotEmqxAuthEventHandler |
| `POST /mqtt/acl` | ACL 鉴权（发布/订阅权限校验） | IotEmqxAuthEventHandler |
| `POST /mqtt/event` | 事件通知（设备上线 `client.connected` / 离线 `client.disconnected`） | IotEmqxAuthEventHandler |

上行消息由 IotEmqxUpstreamHandler 处理，下行消息由 IotEmqxDownstreamHandler 处理。

<a id="article-012-_2-部署-emqx"></a>

### 2. 部署 EMQX

<a id="article-012-_2-1-docker-启动"></a>

#### 2.1 Docker 启动

```bash
docker pull emqx/emqx:latest

docker run -d --name emqx \
  -p 1883:1883 -p 8083:8083 \
  -p 8084:8084 -p 8883:8883 \
  -p 18083:18083 \
  emqx/emqx:latest
```

> 如需持久化数据、集群部署等高级配置，请参考 [EMQX 官方文档 —— Docker 部署](https://docs.emqx.com/zh/emqx/latest/deploy/install-docker.html)。

<a id="article-012-_2-2-登录管理后台"></a>

#### 2.2 登录管理后台

访问 [http://127.0.0.1:18083/](http://127.0.0.1:18083/)，默认账号 `admin`，密码 `public`。

![EMQX 登录页](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-login.png)

<a id="article-012-_2-3-配置-emqx-添加客户端认证"></a>

#### 2.3 配置 EMQX 添加客户端认证

在 EMQX Dashboard 中需要创建**两个**客户端认证：

- 先创建「内置数据库」认证（供网关自身作为 MQTT 客户端连接 EMQX Broker 使用）
- 再创建「HTTP 服务」认证（将设备认证请求转发到 IoT 网关）

<a id="article-012-_2-3-1-第一步-创建内置数据库认证"></a>

##### 2.3.1 第一步：创建内置数据库认证

① 进入「访问控制 → 客户端认证」，点击「+ 创建」：

![客户端认证列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-list-empty.png)

② 认证方式选择 **Password-Based**，点击「下一步」：

![选择认证方式](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-select-password.png)

③ 数据源选择「**内置数据库**」，点击「下一步」：

![选择数据源 - 内置数据库](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-select-builtin-db.png)

④ 配置参数（账号类型 `username`、加密方式 `sha256`），点击「创建」：

![配置内置数据库参数](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-builtin-db-config.png)

⑤ 创建完成，回到列表可以看到「内置数据库 Password-Based」已连接。点击「用户管理」可以管理用户：

> 注意：需在「用户管理」中添加一个用户，其账号密码需与网关配置文件 `application.yaml` 中的 `mqtt-username`、`mqtt-password` 保持一致（默认 `admin` / `public`），因为网关自身也作为 MQTT 客户端连接 EMQX Broker。

![内置数据库认证已创建](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-builtin-db-created.png)

![用户管理页面](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-user-management.png)

<a id="article-012-_2-3-2-第二步-创建-http-服务认证"></a>

##### 2.3.2 第二步：创建 HTTP 服务认证

参考 [EMQX HTTP 认证文档](https://docs.emqx.com/zh/emqx/latest/access-control/authn/http.html)，将设备认证请求转发到网关。

① 回到客户端认证列表，再次点击「+ 创建」：

![客户端认证列表 - 再次创建](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-list-add-http.png)

② 认证方式选择 **Password-Based**，点击「下一步」：

![选择认证方式](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-select-password-2.png)

③ 数据源选择「**HTTP 服务**」（内置数据库已标记"已添加"），点击「下一步」：

![选择数据源 - HTTP 服务](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-select-http.png)

④ 配置参数，填写认证地址和请求体，点击「创建」：

- 请求方式：`POST`
- URL：`http://{网关IP}:8090/mqtt/auth`（替换为实际 IP）
- 请求头：`content-type: application/json`
- 请求体：

  ```json
  {
    "clientid": "${clientid}",
    "username": "${username}",
    "password": "${password}"
  }
  ```

> 注意：Docker 内的 `localhost` 指向容器内部。如需访问宿主机，请使用宿主机真实 IP 或 `host.docker.internal`（Mac/Windows）。

![配置 HTTP 认证参数](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-http-config.png)

⑤ 创建完成后，可以看到客户端认证列表中同时存在「内置数据库」和「HTTP 服务」两条认证：

![两条认证创建完成](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-auth-list-completed.png)

<a id="article-012-_2-4-配置-webhook"></a>

#### 2.4 配置 Webhook

参考 [EMQX Webhook 文档](https://docs.emqx.com/zh/emqx/latest/data-integration/webhook.html)，将事件通知转发到网关：

① 进入「集成 → Webhooks」，点击「创建 Webhook」：

![Webhook 列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-webhook-list.png)

② 触发器选择「事件」，勾选 **连接建立** 和 **连接断开**；URL 填写事件地址，点击「保存」：

- 事件地址：`http://{网关IP}:8090/mqtt/event`

![创建 Webhook](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/EMQX/emqx-webhook-create.png)

<a id="article-012-_3-网关配置"></a>

### 3. 网关配置

在**网关**的 `application.yaml` 的 `my-music.iot.gateway.protocols` 中配置 EMQX 协议实例：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: emqx-1
          enabled: true                        # 是否启用
          protocol: emqx                       # 协议类型
          port: 8090                           # HTTP Hook 服务端口
          emqx:
            mqtt-host: 127.0.0.1               # EMQX Broker 地址
            mqtt-port: 1883                    # EMQX Broker 端口
            mqtt-username: admin               # MQTT 认证用户名
            mqtt-password: public              # MQTT 认证密码
            mqtt-client-id: iot-gateway-mqtt   # MQTT 客户端 ID
            mqtt-ssl: false                    # 是否启用 MQTT SSL
            mqtt-topics:                       # 订阅主题列表
              - "/sys/#"
            mqtt-qos: 1                        # QoS 级别（0/1/2）
            clean-session: true                # 清除会话
            keep-alive-interval-seconds: 60    # 心跳间隔（秒）
            connect-timeout-seconds: 10        # 连接超时（秒）
            reconnect-delay-ms: 5000           # 重连延迟（毫秒）
```

对应 IotGatewayProperties.ProtocolProperties 通用配置类、和 IotEmqxConfig 专属配置类。

> 注意：测试前需确保 `enabled` 设置为 `true`，否则协议不会启动。

<a id="article-012-_4-快速测试【推荐】"></a>

### 4. 快速测试【推荐】

EMQX 协议的主题格式、消息格式、认证方式与 [内置 MQTT 协议](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011) 完全一致，设备端使用方式无差异，只需将 MQTT 连接地址指向 EMQX Broker（而非网关内置 MQTT 端口）。

可以通过以下集成测试类快速体验，具体步骤见各类的注释：

| 设备类型 | 测试类 |
| --- | --- |
| 直连设备 | IotDirectDeviceMqttProtocolIntegrationTest |
| 网关设备 | IotGatewayDeviceMqttProtocolIntegrationTest |
| 网关子设备 | IotGatewaySubDeviceMqttProtocolIntegrationTest |

> 注意：运行前需将测试类中的 MQTT 连接地址改为 EMQX Broker 地址（默认 `127.0.0.1:1883`）。

也可以使用 [MQTTX](https://mqttx.app/) 等第三方 MQTT 客户端工具手动测试。

<a id="article-012-_5-手工测试-直连设备"></a>

### 5. 手工测试（直连设备）

下面使用 [MQTTX](https://mqttx.app/) 客户端，以内置的 id 为 25 的 [演示设备](http://127.0.0.1/iot/device/detail/25) 为例进行测试。

<a id="article-012-_5-1-连接认证"></a>

#### 5.1 连接认证

① 使用设备三元组创建 MQTT 连接（地址指向 EMQX Broker）：

![MQTTX 连接配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/MQTT/mqttx-connect.png)

```text
clientId: 4aymZgOTOOCrDKRT.small
username: small&4aymZgOTOOCrDKRT
password: 509e2b08f7598eb139d276388c600435913ba4c94cd0d50aebc5c0d1855bcb75
```

连接成功后，网关自动发送 `thing.state.update` 上线消息。

② 可以在管理后台看到设备状态变为「在线」：

![设备在线状态](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/device-online-status.png)

<a id="article-012-_5-2-属性上报"></a>

#### 5.2 属性上报

> 请将主题中的 `{productKey}`、`{deviceName}` 替换为实际值。

① 发布到主题：`/sys/{productKey}/{deviceName}/thing/property/post`

![MQTTX 属性上报](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/MQTT/mqttx-property-post.png)

```json
{
    "method": "thing.property.post",
    "params": {
        "width": 1,
        "height": "2"
    }
}
```

`params` 为属性键值对，Key 为物模型中定义的属性标识符（identifier），Value 为属性值。

平台处理后通过回复主题 `/sys/{productKey}/{deviceName}/thing/property/post_reply` 返回响应。设备需提前订阅该回复主题。

② 可以在管理后台查看上报的属性数据：

![属性数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/property-data.png)

![属性消息日志](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/property-message-log.png)

<a id="article-012-_5-3-事件上报"></a>

#### 5.3 事件上报

> 同上，替换主题中的 `{productKey}`、`{deviceName}`。

① 发布到主题：`/sys/{productKey}/{deviceName}/thing/event/post`

![MQTTX 事件上报](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/MQTT/mqttx-event-post.png)

```json
{
    "method": "thing.event.post",
    "params": {
        "identifier": "eat",
        "value": {
            "rice": 3
        },
        "time": 1739265600000
    }
}
```

`params` 中 `identifier` 为事件标识符，`value` 为事件输出参数，`time` 为事件发生时间（毫秒时间戳，可选）。

回复主题：`/sys/{productKey}/{deviceName}/thing/event/post_reply`

② 可以在管理后台查看上报的事件数据：

![事件数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/event-data.png)

![事件消息日志](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/event-message-log.png)

<a id="article-012-_5-4-订阅下行消息"></a>

#### 5.4 订阅下行消息

设备订阅 `/sys/{productKey}/{deviceName}/#` 即可接收所有下行消息，包括：

| 主题 | 说明 |
| --- | --- |
| `/sys/{productKey}/{deviceName}/thing/property/set` | 属性设置 |
| `/sys/{productKey}/{deviceName}/thing/service/invoke` | 服务调用 |
| `/sys/{productKey}/{deviceName}/thing/config/push` | 配置推送 |

收到下行消息后，设备应回复到对应的 `_reply` 主题。例如收到属性设置后，回复到 `/sys/{productKey}/{deviceName}/thing/property/set_reply`。

<a id="article-012-_6-内置-mqtt-vs-emqx-对比"></a>

### 6. 内置 MQTT vs EMQX 对比

| 特性 | 内置 MQTT | EMQX |
| --- | --- | --- |
| Broker | 网关内置 Vert.x MQTT Server | 独立部署的 EMQX Broker |
| 集群 | 支持（部署多个 Gateway 实例） | 支持 EMQX 集群 |
| 管理后台 | 无 | EMQX Dashboard（端口 18083） |
| 桥接 / 规则引擎 | 无 | 原生支持 |
| 部署复杂度 | 零依赖，开箱即用 | 需额外部署 EMQX + 配置 Hook |
| 适用场景 | 开发测试、中小规模 | 生产环境、高并发、企业级 |

[上一篇：设备接入（MQTT 协议）](#article-011) · [下一篇：设备接入（TCP 协议）](#article-013) · [返回目录](#目录)

---

<a id="article-013"></a>

## 13. 设备接入（TCP 协议）

原文：[设备接入（TCP 协议）](https://cloud.iocoder.cn/iot/protocol-tcp/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 建议先阅读，了解整体架构和消息格式

TCP 协议接入，由 `my-music-module-iot-gateway` 模块的 `protocol.tcp` 包实现，基于 Vert.x TCP Server，默认端口 8091。

TCP 是**长连接**协议，支持**上行 + 下行**双向通信，适合需要稳定连接且资源有限的嵌入式设备。

<a id="article-013-_1-整体架构"></a>

### 1. 整体架构

<a id="article-013-_1-1-连接认证"></a>

#### 1.1 连接认证

设备通过 TCP Socket 建立连接后，**第一条消息**必须是认证请求（`method` 为 `auth`），携带 `clientId`、`username`、`password` 三个字段。

认证由 IotTcpUpstreamHandler 处理。认证成功后，同一连接上的后续请求无需再携带认证信息。

<a id="article-013-_1-2-帧编解码"></a>

#### 1.2 帧编解码

TCP 是流式协议，不保证消息边界。因此需要配置**帧编解码器**（Frame Codec）来解决粘包 / 拆包问题。

支持三种编解码类型（对应 IotTcpCodecTypeEnum 枚举）：

| 类型 | 说明 | 适用场景 |
| --- | --- | --- |
| `delimiter` | 分隔符拆包（如 `\n`、`\r\n`） | 文本协议，JSON 消息 |
| `length_field` | 长度字段拆包（二进制头部标记消息长度） | 二进制协议 |
| `fixed_length` | 固定长度拆包（每条消息长度固定） | 定长消息 |

编解码器由 IotTcpFrameCodecFactory 创建，具体实现见 `protocol.tcp.codec` 包。

<a id="article-013-_1-3-消息格式"></a>

#### 1.3 消息格式

TCP 消息统一使用 IotDeviceMessage 对象，通过 IotMessageSerializer 进行序列化/反序列化。序列化方式通过 `serialize` 配置项指定，详见 [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) 的「4.3 消息序列化」章节。

消息的 `method` 字段标识操作类型：

| method | 说明 | 是否需要先认证 |
| --- | --- | --- |
| `auth` | 设备认证 | 否 |
| `thing.auth.register` | 设备动态注册（一型一密），详见 [《设备动态注册》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006) | 否 |
| `thing.property.post` | 属性上报 | 是 |
| `thing.event.post` | 事件上报 | 是 |

所有上行消息由 IotTcpUpstreamHandler 统一处理，内部按 `method` 路由到不同方法：

| method | 处理方法 | 说明 |
| --- | --- | --- |
| `auth` | `#handleAuthenticationRequest(...)` | 校验三元组，注册连接，发送上线消息 |
| `thing.auth.register` | `#handleRegisterRequest(...)` | 一型一密动态注册，返回 deviceSecret |
| 其它业务方法 | `#handleBusinessRequest(...)` | 校验连接已认证，转发到消息总线 |

<a id="article-013-_2-配置说明"></a>

### 2. 配置说明

在**网关**的 `application.yaml` 的 `my-music.iot.gateway.protocols` 中配置 TCP 协议实例：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: tcp-json
          enabled: true              # 是否启用
          protocol: tcp              # 协议类型
          port: 8091                 # 监听端口
          serialize: json            # 序列化方式
          tcp:
            max-connections: 1000    # 最大连接数（默认 1000）
            keep-alive-timeout-ms: 30000  # 空闲连接超时（毫秒，默认 30000）
            codec:
              type: delimiter        # 拆包类型：delimiter / length_field / fixed_length
              delimiter: "\\n"       # 分隔符（支持转义：\\n=换行, \\r=回车, \\t=制表符）
```

对应 IotGatewayProperties.ProtocolProperties 通用配置类、IotTcpConfig 专属配置类（含 CodecConfig 内部类）。

> 注意：测试前需确保 `enabled` 设置为 `true`，否则协议不会启动。

<a id="article-013-_3-快速测试【推荐】"></a>

### 3. 快速测试【推荐】

可以通过以下集成测试类快速体验，具体步骤见各类的注释：

| 设备类型 | 测试类 |
| --- | --- |
| 直连设备 | IotDirectDeviceTcpProtocolIntegrationTest |
| 网关设备 | IotGatewayDeviceTcpProtocolIntegrationTest |
| 网关子设备 | IotGatewaySubDeviceTcpProtocolIntegrationTest |

<a id="article-013-_4-手工测试-直连设备"></a>

### 4. 手工测试（直连设备）

TCP 没有类似 Postman、curl 这样开箱即用的调试工具，因此暂不提供手工测试案例。**请使用第 3 节的集成测试类进行测试**，它已经封装好了帧编解码和序列化逻辑。

[上一篇：设备接入（EMQX 协议）](#article-012) · [下一篇：设备接入（UDP 协议）](#article-014) · [返回目录](#目录)

---

<a id="article-014"></a>

## 14. 设备接入（UDP 协议）

原文：[设备接入（UDP 协议）](https://cloud.iocoder.cn/iot/protocol-udp/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 建议先阅读，了解整体架构和消息格式

UDP 协议接入，由 `my-music-module-iot-gateway` 模块的 `protocol.udp` 包实现，基于 Vert.x UDP Server，默认端口 8093。

UDP 是**无连接**协议，每个数据报相互独立，因此采用 **JWT Token** 进行无状态认证；网关按设备会话记录的地址下发消息。原始帧的透传入口，参见 [《消息透传与数据解析》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-008)。

<a id="article-014-_1-整体架构"></a>

### 1. 整体架构

<a id="article-014-_1-1-认证方式"></a>

#### 1.1 认证方式

UDP 是无连接的协议，每次请求相互独立。认证流程：

1. 设备发送 `auth` 请求，携带 `clientId`、`username`、`password`
2. 网关验证成功后返回 **JWT Token**
3. 后续每次请求在 `params` 中携带该 Token

认证由 IotUdpUpstreamHandler 处理。

<a id="article-014-_1-2-token-包装格式"></a>

#### 1.2 Token 包装格式

认证成功后，后续请求的 `params` 需要使用以下包装格式：

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "body": {
    // 实际请求参数
  }
}
```

- `token`：JWT 令牌，从认证接口获取
- `body`：实际的业务请求参数

<a id="article-014-_1-3-消息格式"></a>

#### 1.3 消息格式

UDP 消息统一使用 IotDeviceMessage 对象，通过 IotMessageSerializer 进行序列化/反序列化。序列化方式通过 `serialize` 配置项指定，详见 [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) 的「4.3 消息序列化」章节。

消息的 `method` 字段标识操作类型：

| method | 说明 | 是否需要先认证 |
| --- | --- | --- |
| `auth` | 设备认证 | 否 |
| `thing.auth.register` | 设备动态注册（一型一密），详见 [《设备动态注册》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006) | 否 |
| `thing.property.post` | 属性上报 | 是 |
| `thing.event.post` | 事件上报 | 是 |

所有上行消息由 IotUdpUpstreamHandler 统一处理，内部按 `method` 路由到不同方法：

| method | 处理方法 | 说明 |
| --- | --- | --- |
| `auth` | `#handleAuthenticationRequest(...)` | 校验三元组，返回 JWT Token，创建会话 |
| `thing.auth.register` | `#handleRegisterRequest(...)` | 一型一密动态注册，返回 deviceSecret |
| 其它业务方法 | `#handleBusinessRequest(...)` | 校验 Token 有效性，转发到消息总线 |

<a id="article-014-_1-4-会话管理"></a>

#### 1.4 会话管理

UDP 虽然是无连接协议，但网关仍会维护一个**会话缓存**（基于 Guava Cache），用于追踪设备状态。

会话通过 IotUdpSessionManager 管理，使用 `expireAfterAccess` 策略自动过期清理。

<a id="article-014-_2-配置说明"></a>

### 2. 配置说明

在**网关**的 `application.yaml` 的 `my-music.iot.gateway.protocols` 中配置 UDP 协议实例：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: udp-json
          enabled: true                    # 是否启用
          protocol: udp                    # 协议类型
          port: 8093                       # 监听端口
          serialize: json                  # 序列化方式
          udp:
            max-sessions: 1000             # 最大会话数（默认 1000）
            session-timeout-ms: 60000      # 会话超时时间（毫秒，默认 60000）
            receive-buffer-size: 65536     # 接收缓冲区大小（字节，默认 65536）
            send-buffer-size: 65536        # 发送缓冲区大小（字节，默认 65536）
```

对应 IotGatewayProperties.ProtocolProperties 通用配置类、和 IotUdpConfig 专属配置类。

> 注意：测试前需确保 `enabled` 设置为 `true`，否则协议不会启动。

<a id="article-014-_3-快速测试【推荐】"></a>

### 3. 快速测试【推荐】

可以通过以下集成测试类快速体验，具体步骤见各类的注释：

| 设备类型 | 测试类 |
| --- | --- |
| 直连设备 | IotDirectDeviceUdpProtocolIntegrationTest |
| 网关设备 | IotGatewayDeviceUdpProtocolIntegrationTest |
| 网关子设备 | IotGatewaySubDeviceUdpProtocolIntegrationTest |

<a id="article-014-_4-手工测试-直连设备"></a>

### 4. 手工测试（直连设备）

UDP 没有类似 Postman、curl 这样开箱即用的调试工具，因此暂不提供手工测试案例。**请使用第 3 节的集成测试类进行测试**，它已经封装好了序列化和 Token 包装逻辑。

[上一篇：设备接入（TCP 协议）](#article-013) · [下一篇：设备接入（WebSocket 协议）](#article-015) · [返回目录](#目录)

---

<a id="article-015"></a>

## 15. 设备接入（WebSocket 协议）

原文：[设备接入（WebSocket 协议）](https://cloud.iocoder.cn/iot/protocol-websocket/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 建议先阅读，了解整体架构和消息格式

WebSocket 协议接入，由 `my-music-module-iot-gateway` 模块的 `protocol.websocket` 包实现，基于 Vert.x HTTP/WebSocket Server，默认端口 8094，路径 `/ws`。

WebSocket 是**长连接**协议，支持**上行 + 下行**双向通信，适合浏览器端设备模拟、Web 端设备管理等场景。

<a id="article-015-_1-整体架构"></a>

### 1. 整体架构

<a id="article-015-_1-1-连接认证"></a>

#### 1.1 连接认证

设备通过 WebSocket 连接到 `ws://127.0.0.1:8094/ws` 后，**第一条消息**必须是认证请求（`method` 为 `auth`），携带 `clientId`、`username`、`password` 三个字段。

认证由 IotWebSocketUpstreamHandler 处理。认证成功后，同一连接上的后续请求无需再携带认证信息。

<a id="article-015-_1-2-消息格式"></a>

#### 1.2 消息格式

WebSocket 消息统一使用 IotDeviceMessage 对象，通过 IotMessageSerializer 进行序列化/反序列化。序列化方式通过 `serialize` 配置项指定，详见 [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) 的「4.3 消息序列化」章节。

消息的 `method` 字段标识操作类型：

| method | 说明 | 是否需要先认证 |
| --- | --- | --- |
| `auth` | 设备认证 | 否 |
| `thing.auth.register` | 设备动态注册（一型一密），详见 [《设备动态注册》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006) | 否 |
| `thing.property.post` | 属性上报 | 是 |
| `thing.event.post` | 事件上报 | 是 |

所有上行消息由 IotWebSocketUpstreamHandler 统一处理，内部按 `method` 路由到不同方法：

| method | 处理方法 | 说明 |
| --- | --- | --- |
| `auth` | `#handleAuthenticationRequest(...)` | 校验三元组，注册连接，发送上线消息 |
| `thing.auth.register` | `#handleRegisterRequest(...)` | 一型一密动态注册，返回 deviceSecret |
| 其它业务方法 | `#handleBusinessRequest(...)` | 校验连接已认证，转发到消息总线 |

<a id="article-015-_2-配置说明"></a>

### 2. 配置说明

在**网关**的 `application.yaml` 的 `my-music.iot.gateway.protocols` 中配置 WebSocket 协议实例：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: websocket-json
          enabled: true                      # 是否启用
          protocol: websocket                # 协议类型
          port: 8094                         # 监听端口
          serialize: json                    # 序列化方式
          websocket:
            path: /ws                        # WebSocket 路径（默认 /ws）
            max-message-size: 65536          # 最大消息大小（字节，默认 64KB）
            max-frame-size: 65536            # 最大帧大小（字节，默认 64KB）
            idle-timeout-seconds: 60         # 空闲超时时间（秒，默认 60）
```

对应 IotGatewayProperties.ProtocolProperties 通用配置类、和 IotWebSocketConfig 专属配置类。

> 注意：测试前需确保 `enabled` 设置为 `true`，否则协议不会启动。

<a id="article-015-_3-快速测试【推荐】"></a>

### 3. 快速测试【推荐】

可以通过以下集成测试类快速体验，具体步骤见各类的注释：

| 设备类型 | 测试类 |
| --- | --- |
| 直连设备 | IotDirectDeviceWebSocketProtocolIntegrationTest |
| 网关设备 | IotGatewayDeviceWebSocketProtocolIntegrationTest |
| 网关子设备 | IotGatewaySubDeviceWebSocketProtocolIntegrationTest |

也可以使用浏览器开发者工具、[Postman](https://www.postman.com/) 或 [websocat](https://github.com/vi/websocat) 等 WebSocket 客户端工具手动测试。

<a id="article-015-_4-手工测试-直连设备"></a>

### 4. 手工测试（直连设备）

下面会用 [websocat](https://github.com/vi/websocat) 命令行工具，以内置的 id 为 25 的 [演示设备](http://127.0.0.1/iot/device/detail/25) 为例进行测试。

当然，你也可以使用浏览器 JavaScript、Postman 等工具。

<a id="article-015-_4-1-连接认证"></a>

#### 4.1 连接认证

① 建立 WebSocket 连接并发送认证消息：

```bash
# 连接 WebSocket
websocat ws://127.0.0.1:8094/ws
```

连接成功后，发送认证 JSON 消息：

```json
{"method":"auth","params":{"clientId":"4aymZgOTOOCrDKRT.small","username":"small&4aymZgOTOOCrDKRT","password":"509e2b08f7598eb139d276388c600435913ba4c94cd0d50aebc5c0d1855bcb75"}}
```

认证成功后返回：

```json
{"id":"ae069d71c59f4577b0caa8830ab27e04","reportTime":1770890578726,"method":"auth","data":"认证成功","code":0}
```

连接认证成功后，网关自动发送 `thing.state.update` 上线消息。

② 可以在管理后台看到设备状态变为「在线」：

![设备在线状态](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/device-online-status.png)

<a id="article-015-_4-2-属性上报"></a>

#### 4.2 属性上报

> 认证成功后，在**同一个 WebSocket 连接**上发送属性上报消息（无需再携带认证信息）。

① 发送消息：

```json
{"method":"thing.property.post","params":{"width":1,"height":"2"}}
```

`params` 为属性键值对，Key 为物模型中定义的属性标识符（identifier），Value 为属性值。

② 可以在管理后台查看上报的属性数据：

![属性数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/property-data.png)

![属性消息日志](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/property-message-log.png)

<a id="article-015-_4-3-事件上报"></a>

#### 4.3 事件上报

> 同上，在已认证的 WebSocket 连接上发送。

① 发送消息：

```json
{"method":"thing.event.post","params":{"identifier":"eat","value":{"rice":3},"time":1739265600000}}
```

`params` 中 `identifier` 为事件标识符，`value` 为事件输出参数，`time` 为事件发生时间（毫秒时间戳，可选）。

② 可以在管理后台查看上报的事件数据：

![事件数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/event-data.png)

![事件消息日志](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/common/event-message-log.png)

<a id="article-015-_4-4-浏览器测试"></a>

#### 4.4 浏览器测试

也可以在浏览器控制台中使用 JavaScript 进行测试：

```javascript
// 1. 建立连接
const ws = new WebSocket('ws://127.0.0.1:8094/ws');

// 2. 监听消息
ws.onmessage = (event) => console.log('收到:', event.data);

// 3. 连接成功后，发送认证
ws.onopen = () => {
  ws.send(JSON.stringify({
    method: 'auth',
    params: {
      clientId: '4aymZgOTOOCrDKRT.small',
      username: 'small&4aymZgOTOOCrDKRT',
      password: '509e2b08f7598eb139d276388c600435913ba4c94cd0d50aebc5c0d1855bcb75'
    }
  }));
};

// 4. 认证成功后，上报属性
// ws.send(JSON.stringify({ method: 'thing.property.post', params: { width: 1, height: '2' } }));
```

[上一篇：设备接入（UDP 协议）](#article-014) · [下一篇：设备接入（CoAP 协议）](#article-016) · [返回目录](#目录)

---

<a id="article-016"></a>

## 16. 设备接入（CoAP 协议）

原文：[设备接入（CoAP 协议）](https://cloud.iocoder.cn/iot/protocol-coap/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 建议先阅读，了解整体架构和消息格式
- [《阿里云物联网平台 —— 使用 CoAP 连接通信》](https://help.aliyun.com/zh/iot/user-guide/coap-standard)

CoAP 协议接入，由 `my-music-module-iot-gateway` 模块的 `protocol.coap` 包实现，基于 Eclipse Californium，默认端口 5683。

CoAP（Constrained Application Protocol）是专为资源受限设备设计的**轻量级**协议，基于 UDP 传输，采用类 REST 风格（资源路径 + POST 方法）。仅支持**上行**（设备 → 平台），无法下行推送。

<a id="article-016-_1-整体架构"></a>

### 1. 整体架构

<a id="article-016-_1-1-认证方式"></a>

#### 1.1 认证方式

CoAP 使用 **JWT Token** 进行无状态认证（与 HTTP 类似）：

1. 设备发送 `POST /auth`，携带 `clientId`、`username`、`password`
2. 网关验证成功后返回 JWT Token
3. 后续请求通过 CoAP **自定义 Option（编号 2088）** 携带 Token

> 与 HTTP 通过 `Authorization` Header 传递 Token 不同，CoAP 使用自定义 Option 2088 传递。具体见 IotCoapAbstractHandler 的 `OPTION_TOKEN` 常量。

<a id="article-016-_1-2-资源路径"></a>

#### 1.2 资源路径

| 资源路径 | 说明 | Handler 类 | 认证 |
| --- | --- | --- | --- |
| `POST /auth` | 设备认证，获取 Token | IotCoapAuthHandler | 无 |
| `POST /auth/register/device` | [设备动态注册（一型一密）](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006) | IotCoapRegisterHandler | 无 |
| `POST /auth/register/sub-device/:productKey/:deviceName` | [子设备动态注册](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-006) | IotCoapRegisterSubHandler | Token |
| `POST /topic/sys/:productKey/:deviceName/*` | 上行消息（属性 / 事件等） | IotCoapUpstreamHandler | Token |

上行消息的资源路径中，`*` 通配符部分会被转换为 IotDeviceMessageMethodEnum 消息方法（斜杠转点号），例如：

- `/topic/sys/{productKey}/{deviceName}/thing/property/post` → method: `thing.property.post`
- `/topic/sys/{productKey}/{deviceName}/thing/event/post` → method: `thing.event.post`

<a id="article-016-_2-配置说明"></a>

### 2. 配置说明

在**网关**的 `application.yaml` 的 `my-music.iot.gateway.protocols` 中配置 CoAP 协议实例：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: coap-json
          enabled: true                    # 是否启用
          protocol: coap                   # 协议类型
          port: 5683                       # 监听端口（CoAP 标准端口）
          coap:
            max-message-size: 1024         # 最大消息大小（字节，默认 1024）
            ack-timeout-ms: 2000           # ACK 超时时间（毫秒，默认 2000）
            max-retransmit: 4              # 最大重传次数（默认 4）
```

对应 IotGatewayProperties.ProtocolProperties 通用配置类、和 IotCoapConfig 专属配置类。

> 注意：测试前需确保 `enabled` 设置为 `true`，否则协议不会启动。

<a id="article-016-_3-快速测试【推荐】"></a>

### 3. 快速测试【推荐】

可以通过以下集成测试类快速体验，具体步骤见各类的注释：

| 设备类型 | 测试类 |
| --- | --- |
| 直连设备 | IotDirectDeviceCoapProtocolIntegrationTest |
| 网关设备 | IotGatewayDeviceCoapProtocolIntegrationTest |
| 网关子设备 | IotGatewaySubDeviceCoapProtocolIntegrationTest |

<a id="article-016-_4-手工测试-直连设备"></a>

### 4. 手工测试（直连设备）

CoAP 没有类似 Postman、curl 这样开箱即用的调试工具，因此暂不提供手工测试案例。**请使用第 3 节的集成测试类进行测试**，它已经封装好了 Option 2088 Token 传递和序列化逻辑。

[上一篇：设备接入（WebSocket 协议）](#article-015) · [下一篇：设备接入（Modbus Client 模式）](#article-017) · [返回目录](#目录)

---

<a id="article-017"></a>

## 17. 设备接入（Modbus Client 模式）

原文：[设备接入（Modbus Client 模式）](https://cloud.iocoder.cn/iot/protocol-modbus-client/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 建议先阅读，了解整体架构和消息格式
- [《设备接入（Modbus Server）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-018)
- [《阿里云物联网 —— 添加 Modbus 协议设备》](https://help.aliyun.com/zh/iot-edge/user-guide/add-a-modbus-device)

Modbus Client 协议接入，由 `my-music-module-iot-gateway` 模块的 `protocol.modbus.tcpclient` 包实现，基于 [j2mod](https://github.com/steveohara/j2mod) 库，默认端口 502。

网关作为 TCP **Client** 主动连接远程设备（PLC、传感器等），设备扮演 TCP **Server**（Modbus 从站）。连接建立后，网关作为 **Modbus 主站**，按配置的轮询间隔读取设备寄存器数据。

适用场景：设备有固定 IP 地址，网关可以主动发起连接。

<a id="article-017-_1-整体架构"></a>

### 1. 整体架构

<a id="article-017-_1-1-支持的方法"></a>

#### 1.1 支持的方法

与 MQTT/HTTP 等协议支持丰富的 method（属性上报、事件上报、服务调用等）不同，Modbus 协议的本质是**读写设备寄存器**，因此仅支持：

| 方向 | method | 说明 |
| --- | --- | --- |
| 上行（设备 → 平台） | `thing.property.post` | 网关轮询读取设备寄存器，经点位转换后上报属性 |
| 下行（平台 → 设备） | `thing.property.set` | 平台下发属性值，网关反向转换后写入设备寄存器 |

不支持：`thing.event.post`（事件上报）、`thing.service.invoke`（服务调用）等。

<a id="article-017-_1-2-上行-轮询读取"></a>

#### 1.2 上行（轮询读取）

网关启动后，按以下流程工作：

1. 【IotModbusTcpClientConfigCacheService】定期从平台拉取设备 Modbus 配置（默认 30 秒）
2. 【IotModbusTcpClientConnectionManager】对每个设备建立 TCP 连接到 `ip:port`，通过 Redisson 分布式锁防止多网关实例重复连接同一设备
3. 【IotModbusTcpClientPollScheduler】按 Modbus 点位配置的 `pollInterval` 定时发送 Modbus 读请求
4. 【IotModbusTcpClientUpstreamHandler】收到设备响应后，根据点位配置进行转换为最终属性值，最后发送 `thing.property.post` 到消息总线

提示

点位配置表，定义了"物模型属性 ↔ Modbus 寄存器"的映射关系，包括功能码、寄存器地址、数据类型、字节序、缩放因子等。详见「3.3 点位配置」。

<a id="article-017-_1-3-下行-属性写入"></a>

#### 1.3 下行（属性写入）

平台通过 `thing.property.set` 下发属性值时，由 IotModbusTcpClientDownstreamHandler 处理：

1. 根据点位配置反向转换：属性值 → 原始寄存器值
2. 写功能码自动推导：

   - FC01（线圈）→ FC05（写单个）/ FC15（写多个）
   - FC03（保持寄存器）→ FC06（写单个）/ FC16（写多个）

注意

FC02（离散输入）/ FC04（输入寄存器）为只读，不支持写入。

<a id="article-017-_2-配置说明"></a>

### 2. 配置说明

在**网关**的 `application.yaml` 的 `my-music.iot.gateway.protocols` 中配置 Modbus Client 协议实例：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: modbus-tcp-client-1
          enabled: true                # 是否启用
          protocol: modbus_tcp_client  # 协议类型
          port: 502                    # 默认端口（Modbus 标准端口）
          modbus-tcp-client:           # 专属配置（IotModbusTcpClientConfig）
            config-refresh-interval: 30  # 配置刷新间隔（秒，默认 30）
```

对应 IotGatewayProperties.ProtocolProperties 通用配置类、和 IotModbusTcpClientConfig 专属配置类。

> 注意：测试前需确保 `enabled` 设置为 `true`，否则协议不会启动。

<a id="article-017-_3-管理后台配置"></a>

### 3. 管理后台配置

以实际操作流程讲解，从产品到设备到点位。

<a id="article-017-_3-1-产品配置"></a>

#### 3.1 产品配置

创建产品时，协议类型选择 **Modbus TCP Client**。

![产品创建](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/Modbus-Client/%E4%BA%A7%E5%93%81%E5%88%9B%E5%BB%BA.png)

<a id="article-017-_3-2-modbus-连接配置"></a>

#### 3.2 Modbus 连接配置

创建设备后，在设备详情页的「Modbus 配置」Tab 配置连接参数，由 IotDeviceModbusConfigController 提供的接口进行管理：

![连接配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/Modbus-Client/%E8%BF%9E%E6%8E%A5%E9%85%8D%E7%BD%AE.png)

对应数据表 `iot_device_modbus_config` 结构：

```sql
CREATE TABLE `iot_device_modbus_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `device_id` bigint NOT NULL COMMENT '设备编号',
  `product_id` bigint DEFAULT NULL COMMENT '产品编号',

  `ip` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '' COMMENT 'Modbus 服务器 IP 地址',
  `port` int NOT NULL DEFAULT '502' COMMENT 'Modbus 服务器端口',

  `slave_id` int NOT NULL DEFAULT '1' COMMENT '从站地址',

  `timeout` int NOT NULL DEFAULT '3000' COMMENT '连接超时时间，单位：毫秒',
  `retry_interval` int NOT NULL DEFAULT '1000' COMMENT '重试间隔，单位：毫秒',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态',

   -- 仅 Modbus Server 模式使用（暂时忽略）
  `mode` tinyint NOT NULL DEFAULT '1' COMMENT '工作模式',
  `frame_format` tinyint NOT NULL DEFAULT '1' COMMENT '数据帧格式',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_device_id` (`device_id`,`deleted`,`tenant_id`) COMMENT '设备编号唯一索引'
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 设备 Modbus 连接配置表';
```

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

① `ip`、`port` 为设备的 Modbus 服务器地址。Client 模式下，网关作为客户端主动连接该地址。例如 PLC 设备地址为 `192.168.1.100:502`。

② `slaveId` 为 Modbus 从站地址（范围 1-247）。同一 TCP 连接上，如果设备支持多个从站（如 Modbus 网关代理多个子设备），通过 `slaveId` 区分不同从站。

③ `timeout` 为通信超时时间（毫秒），默认 3000。网关发送读写请求后，超过此时间未收到响应则视为超时。`retryInterval` 为连接失败后的重试间隔（毫秒），默认 1000。

④ `status` 为配置状态，对应 CommonStatusEnum 枚举。禁用后网关不会连接该设备。

<a id="article-017-_3-3-点位配置"></a>

#### 3.3 点位配置

将物模型属性映射到 Modbus 寄存器地址。每个点位定义了如何从设备读取/写入一个属性值，由 IotDeviceModbusPointController 提供的接口进行管理：

![点位配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/Modbus-Client/%E7%82%B9%E4%BD%8D%E9%85%8D%E7%BD%AE.png)

对应数据表 `iot_device_modbus_point` 结构：

```sql
CREATE TABLE `iot_device_modbus_point` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',

  `device_id` bigint NOT NULL COMMENT '设备编号',
  `thing_model_id` bigint NOT NULL COMMENT '物模型属性编号',
  `identifier` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '' COMMENT '属性标识符',
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '' COMMENT '属性名称',

  `function_code` tinyint NOT NULL DEFAULT '3' COMMENT 'Modbus 功能码（1-读线圈 2-读离散输入 3-读保持寄存器 4-读输入寄存器）',
  `register_address` int NOT NULL DEFAULT '0' COMMENT '寄存器起始地址',
  `register_count` int NOT NULL DEFAULT '1' COMMENT '寄存器数量',

  `byte_order` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'AB' COMMENT '字节序（AB/BA/ABCD/CDAB/DCBA/BADC）',
  `raw_data_type` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'INT16' COMMENT '原始数据类型（INT16/UINT16/INT32/UINT32/FLOAT/DOUBLE/BOOLEAN/STRING）',
  `scale` decimal(20,6) NOT NULL DEFAULT '1.000000' COMMENT '缩放因子',

  `poll_interval` int NOT NULL DEFAULT '5000' COMMENT '轮询间隔，单位：毫秒',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态（0-开启 1-禁用）',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_device_thing_model` (`device_id`,`thing_model_id`,`deleted`,`tenant_id`) COMMENT '设备+物模型唯一索引',
  KEY `idx_device_id` (`device_id`) COMMENT '设备编号索引'
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 设备 Modbus 点位配置表';
```

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

① `device_id` 为设备编号，关联 `iot_device` 表。`thing_model_id` 为物模型属性编号，关联 `iot_thing_model` 表，确保每个设备的每个物模型属性只能映射一个点位（联合唯一索引）。`identifier`、`name` 为物模型属性的标识符和名称，冗余存储用于展示。

② `functionCode` 为 Modbus 功能码（FC01-04），决定读取哪种寄存器类型。`registerAddress` 为寄存器起始地址，`registerCount` 为读取的寄存器数量。三者共同决定一次读请求的目标位置。详见附录「A. 功能码」说明。

③ `rawDataType` 为从寄存器读取的原始数据类型，对应 IotModbusRawDataTypeEnum 枚举。`byteOrder` 为字节序，对应 IotModbusByteOrderEnum 枚举。两者共同决定如何将寄存器原始字节解析为数值。详见附录「B. 数据类型」和「C. 字节序」说明。

④ `scale` 为缩放因子，公式：**属性值 = 原始值 × scale**。例如温度传感器返回原始值 `256`，`scale = 0.1`，则属性值 = 25.6°C。

⑤ `pollInterval` 为轮询间隔（毫秒），网关每隔此时间向设备发送一次读请求。

⑥ `status` 为点位状态，对应 CommonStatusEnum 枚举。禁用后不再轮询该点位。

<a id="article-017-_4-快速测试【推荐】"></a>

### 4. 快速测试【推荐】

可以通过以下集成测试类快速体验，具体步骤见各类的注释：

| 测试场景 | 测试类 |
| --- | --- |
| Client 轮询从站设备 | IoTModbusTcpClientIntegrationTest |

以内置的 id 为 82 的 [Modbus TCP Client 演示设备](http://127.0.0.1/iot/device/detail/82) 为例进行测试。

① 该测试类内置了一个 j2mod 模拟从站（端口 5020），会自动初始化线圈、离散输入、保持寄存器、输入寄存器四种类型的数据，并每 5 秒更新一次模拟传感器数据变化。

执行 IoTModbusTcpClientIntegrationTest 该测试类后，会看到如下日志：

```bash
// 日志说明：模拟从站启动成功，监听 5020 端口，从站地址为 1
10:34:48.244 [main] INFO ...IoTModbusTcpClientIntegrationTest -- [testStartSlaveSimulator][Modbus TCP 从站模拟器已启动, 端口: 5020, 从站地址: 1]
10:34:48.246 [main] INFO ...IoTModbusTcpClientIntegrationTest -- [testStartSlaveSimulator][可用寄存器: 线圈(01/05) 0-9, 离散输入(02) 0-9, 保持寄存器(03/06/16) 0-19, 输入寄存器(04) 0-19]

// 日志说明：每 5 秒自动更新一次模拟传感器数据（保持寄存器 +100，输入寄存器 +1）
10:34:53.251 [main] INFO ...IoTModbusTcpClientIntegrationTest -- [testStartSlaveSimulator][数据已更新, counter=1, 保持寄存器[0]=100, 输入寄存器[0]=2]
10:34:58.259 [main] INFO ...IoTModbusTcpClientIntegrationTest -- [testStartSlaveSimulator][数据已更新, counter=2, 保持寄存器[0]=200, 输入寄存器[0]=3]
10:35:03.263 [main] INFO ...IoTModbusTcpClientIntegrationTest -- [testStartSlaveSimulator][数据已更新, counter=3, 保持寄存器[0]=300, 输入寄存器[0]=4]
```

② 在 IoT 网关端日志中，可以看到网关成功连接到模拟从站，并按点位配置轮询读取数据：

```bash
// 日志说明：网关拉取到 1 个 Modbus 设备配置，并成功建立 TCP 连接
2026-02-13T10:35:19.888+08:00 DEBUG ... IotModbusTcpClientProtocol : [refreshConfig][获取到 1 个 Modbus 设备配置]
2026-02-13T10:35:19.906+08:00  INFO ... IotModbusTcpClientConnectionManager : [ensureConnection][创建 Modbus 连接成功: 127.0.0.1:5020]

// 日志说明：为设备 82 的两个点位（width、height）创建轮询定时器，间隔 5000ms
2026-02-13T10:35:19.957+08:00 DEBUG ... AbstractIotModbusPollScheduler : [updatePolling][设备 82 点位 7 定时器已创建, interval=5000ms]
2026-02-13T10:35:19.957+08:00 DEBUG ... AbstractIotModbusPollScheduler : [updatePolling][设备 82 点位 8 定时器已创建, interval=5000ms]

// 日志说明：轮询读取到寄存器数据，经点位转换后上报属性值
2026-02-13T10:35:24.978+08:00 DEBUG ... IotModbusTcpClientUpstreamHandler : [handleReadResult][设备=82, 属性=width, 原始值=[700], 转换值=700]
2026-02-13T10:35:25.959+08:00 DEBUG ... IotModbusTcpClientUpstreamHandler : [handleReadResult][设备=82, 属性=height, 原始值=[100], 转换值=100]
```

③ 可以在管理后台查看上报的属性数据：

![属性数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/Modbus-Client/property-data.png)

![属性消息日志](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/Modbus-Client/property-message-log.png)

<a id="article-017-_5-手工测试"></a>

### 5. 手工测试

Modbus 协议需要专用从站设备或模拟器，暂不提供手工测试案例。**请使用第 4 节的集成测试类进行测试**。

<a id="article-017-附录-modbus-基础知识"></a>

### 附录：Modbus 基础知识

<a id="article-017-a-功能码-functioncode"></a>

#### A. 功能码（functionCode）

Modbus 定义了 4 种寄存器类型，每种对应不同的读/写功能码。使用 IotModbusCommonUtils 中的常量定义：

| 寄存器类型 | 读功能码 | 写功能码 | 数据类型 | 说明 |
| --- | --- | --- | --- | --- |
| 线圈（Coil） | FC01 | FC05 / FC15 | 布尔 | 可读写，控制开关量 |
| 离散输入（Discrete Input） | FC02 | 只读 | 布尔 | 只读，读取开关量状态 |
| 保持寄存器（Holding Register） | FC03 | FC06 / FC16 | 16 位整数 | 可读写，存储配置和数据 |
| 输入寄存器（Input Register） | FC04 | 只读 | 16 位整数 | 只读，读取测量数据 |

> 每个寄存器为 16 位（2 字节）。对于 32 位或 64 位数据类型（如 FLOAT、DOUBLE），需要占用多个连续寄存器。

<a id="article-017-b-数据类型-rawdatatype"></a>

#### B. 数据类型（rawDataType）

对应 IotModbusRawDataTypeEnum 枚举：

| 数据类型 | 说明 | 寄存器数量 |
| --- | --- | --- |
| `INT16` | 有符号 16 位整数 | 1 |
| `UINT16` | 无符号 16 位整数 | 1 |
| `INT32` | 有符号 32 位整数 | 2 |
| `UINT32` | 无符号 32 位整数 | 2 |
| `FLOAT` | 32 位浮点数 | 2 |
| `DOUBLE` | 64 位浮点数 | 4 |
| `BOOLEAN` | 布尔值（用于线圈） | 1 |
| `STRING` | 字符串 | 可变 |

<a id="article-017-c-字节序-byteorder"></a>

#### C. 字节序（byteOrder）

不同设备厂商可能使用不同的字节序，需要根据设备手册配置。对应 IotModbusByteOrderEnum 枚举：

| 字节序 | 适用位宽 | 说明 |
| --- | --- | --- |
| `AB` | 16 位 | 大端序 |
| `BA` | 16 位 | 小端序 |
| `ABCD` | 32 位及以上 | 大端序 |
| `CDAB` | 32 位及以上 | 大端字交换 |
| `DCBA` | 32 位及以上 | 小端序 |
| `BADC` | 32 位及以上 | 小端字交换 |

[上一篇：设备接入（CoAP 协议）](#article-016) · [下一篇：设备接入（Modbus Server 模式）](#article-018) · [返回目录](#目录)

---

<a id="article-018"></a>

## 18. 设备接入（Modbus Server 模式）

原文：[设备接入（Modbus Server 模式）](https://cloud.iocoder.cn/iot/protocol-modbus-server/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 建议先阅读，了解整体架构和消息格式
- [《设备接入（Modbus Client）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-017)
- [《阿里云物联网 —— Modbus 设备通过边缘网关上云》](https://help.aliyun.com/zh/iot-edge/user-guide/connect-modbus-devices-to-iot-platform-through-link-iot-edge)
- [《阿里云物联网 —— 使用 Modbus TCP 连接 Modbus 从设备》](https://www.alibabacloud.com/help/zh/iot-edge/support/connect-a-modbus-slave-device-to-an-edge-instance-over-modbus-tcp)

Modbus Server 协议接入，由 `my-music-module-iot-gateway` 模块的 `protocol.modbus.tcpserver` 包实现，基于 Vert.x TCP Server，默认端口 503。

网关作为 TCP **Server** 监听端口，设备扮演 TCP **Client** 主动连接网关。设备连接后需通过自定义功能码（FC65）进行认证，认证成功后网关作为 **Modbus 主站**主动轮询设备寄存器。

适用场景：设备无固定 IP（如 4G/5G 设备），需要设备反向连接网关。

<a id="article-018-_1-整体架构"></a>

### 1. 整体架构

<a id="article-018-_1-1-client-vs-server-对比"></a>

#### 1.1 Client vs Server 对比

| 特性 | Modbus Client | Modbus Server |
| --- | --- | --- |
| 设备角色 | TCP Server（从站） | TCP Client（主动连网关） |
| 网关角色 | TCP Client（主动连设备） | TCP Server（监听端口） |
| Modbus 主站 | 网关（两种模式都是） | 网关（两种模式都是） |
| 连接方向 | 网关 → 设备 | 设备 → 网关 |
| 端口 | 无监听端口（连接设备的 ip:port 在数据库配置，port 默认 502） | 503（网关监听端口） |
| 设备认证 | 无需（数据库配置 IP + 端口识别） | 自定义 FC65 |
| 帧格式 | 仅 MODBUS_TCP | MODBUS_TCP + MODBUS_RTU（自动检测） |
| 底层实现 | j2mod 库 | Vert.x + 自定义编解码 |
| 适用场景 | 设备有固定 IP（PLC / 传感器） | 设备无固定 IP（4G / 5G 设备） |

<a id="article-018-_1-2-支持的方法"></a>

#### 1.2 支持的方法

与 Client 模式一致，仅支持属性读写：

| 方向 | method | 说明 |
| --- | --- | --- |
| 上行（设备 → 平台） | `thing.property.post` | 网关轮询读取寄存器，经点位转换后上报属性 |
| 下行（平台 → 设备） | `thing.property.set` | 平台下发属性值，网关反向转换后写入寄存器 |

<a id="article-018-_1-3-为什么需要自定义功能码-fc65"></a>

#### 1.3 为什么需要自定义功能码（FC65）

**Modbus 协议天然没有认证体系**。标准 Modbus 设计于 1979 年，假设设备在受控的工业网络中运行，因此协议本身不包含身份验证、加密等安全机制。

但在 Server 模式下，设备主动连接网关，网关**无法仅凭 TCP 连接判断设备身份**（不像 Client 模式那样通过数据库配置的 IP + 端口识别设备）。因此需要一种机制让设备在连接后主动"报到"。

Modbus 标准保留了 **FC65-72** 供用户自定义功能码（User-Defined Function Codes），平台利用 FC65 实现**非标准的扩展交互**：

- 目前用于**连接认证**（设备发送三元组）
- FC65 帧的 Payload 为 JSON 格式，帧结构：`[FC(1字节)] [ByteCount(1字节)] [JSON数据(N字节)]`
- **长度限制**：ByteCount 为单字节（0-255），因此 JSON 数据最大 **255 字节**。对于认证场景足够（clientId + username + password 通常不超过 200 字节），但不适合传输大数据
- 自定义功能码可通过 `custom-function-code` 配置项修改（范围 65-72），默认 65

<a id="article-018-_1-4-连接认证流程"></a>

#### 1.4 连接认证流程

提示

关于 Modbus TCP 和 Modbus RTU 帧格式的基础知识，可参考 [《MODBUSTCP 和 MODBUSRTU 数据帧对比 》](https://blog.csdn.net/qq_43460106/article/details/131579012) 。

1. 【设备】TCP 连接到网关监听端口（默认 503）
2. 【设备】发送 FC65 认证帧，Payload 为 JSON：

   ```json
   {"method":"auth","params":{"clientId":"","username":"yyy&xxx","password":"..."}}
   ```
3. 【网关 IotModbusTcpServerUpstreamHandler】校验三元组、验证帧格式与数据库配置一致、加载点位配置，认证成功后注册连接并发送设备上线消息
4. 后续数据交互使用**标准 Modbus 功能码**（FC01-04 读 / FC05-06-15-16 写），见「1.6 上行」和「1.7 下行」

认证由 IotModbusTcpServerUpstreamHandler 的 `#handleCustomFrame(...)` 方法处理。

<a id="article-018-_1-5-帧格式自动检测"></a>

#### 1.5 帧格式自动检测

Server 模式支持 MODBUS_TCP 和 MODBUS_RTU 两种帧格式（对应 IotModbusFrameFormatEnum 枚举），网关在收到设备的**第一个数据包**时自动检测。

检测逻辑由 IotModbusFrameDecoder 内部的 `DetectPhaseHandler#handle(...)` 方法实现：读取前 6 个字节，检查字节 2-3（Protocol ID）是否为 `0x0000` 且字节 4-5（Length）是否在 1-253 之间。两个条件**同时满足** → MODBUS_TCP，否则 → MODBUS_RTU。检测完成后切换到对应的帧拆包器，后续帧不再重新检测。

| 帧格式 | 编解码类 | 说明 |
| --- | --- | --- |
| MODBUS_TCP | IotModbusFrameDecoder / IotModbusFrameEncoder | MBAP Header（7 字节），通过 transactionId 匹配请求/响应 |
| MODBUS_RTU | IotModbusFrameDecoder / IotModbusFrameEncoder | CRC16 尾部校验（2 字节），FIFO 队列顺序匹配请求/响应 |

<a id="article-018-_1-6-上行-轮询读取"></a>

#### 1.6 上行（轮询读取）

上行流程与 [Client 模式](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-017) 本质一致——网关作为 Modbus 主站轮询设备寄存器，经点位转换后上报属性。区别在于：Server 模式需先完成 FC65 认证，且支持 MODBUS_TCP / MODBUS_RTU 两种帧格式。

认证成功后，网关按以下流程轮询设备：

1. 【IotModbusTcpServerPollScheduler】按点位的 `pollInterval` 定时生成读请求
2. 【IotModbusFrameEncoder】将 PollScheduler 生成的读请求编码为 MODBUS_TCP 或 MODBUS_RTU 帧并发送，同时注册 PendingRequest 到 IotModbusTcpServerPendingRequestManager，等待设备响应
3. 【IotModbusTcpServerUpstreamHandler】收到设备响应后（匹配 PendingRequest），根据点位配置转换为最终属性值，发送 `thing.property.post` 到消息总线

提示

点位配置表，定义了"物模型属性 ↔ Modbus 寄存器"的映射关系，包括功能码、寄存器地址、数据类型、字节序、缩放因子等。详见「3.3 点位配置」。

请求-响应匹配方式，由 IotModbusTcpServerPendingRequestManager 管理实现：

- MODBUS_TCP 通过 `transactionId` 精确匹配
- MODBUS_RTU 通过 FIFO 队列按 `slaveId + functionCode + registerCount` 顺序匹配

<a id="article-018-_1-7-下行-属性写入"></a>

#### 1.7 下行（属性写入）

下行流程与 [Client 模式](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-017) 本质一致，区别仅在于编码时需根据设备的帧格式（MODBUS_TCP / MODBUS_RTU）选择对应的编码方式。

平台通过 `thing.property.set` 下发属性值时，由 IotModbusTcpServerDownstreamHandler 处理：

1. 根据点位配置反向转换：属性值 → 原始寄存器值
2. 写功能码自动推导：

   - FC01（线圈）→ FC05（写单个）/ FC15（写多个）
   - FC03（保持寄存器）→ FC06（写单个）/ FC16（写多个）
3. 编码为 Modbus 帧发送到设备

注意

FC02（离散输入）/ FC04（输入寄存器）为只读，不支持写入。

<a id="article-018-_2-配置说明"></a>

### 2. 配置说明

在**网关**的 `application.yaml` 的 `my-music.iot.gateway.protocols` 中配置 Modbus Server 协议实例：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: modbus-tcp-server-1
          enabled: true                # 是否启用
          protocol: modbus_tcp_server  # 协议类型
          port: 503                    # 监听端口
          modbus-tcp-server:           # 专属配置（IotModbusTcpServerConfig）
            config-refresh-interval: 30     # 配置刷新间隔（秒，默认 30）
            custom-function-code: 65        # 自定义功能码（范围 65-72，默认 65）
            request-timeout: 5000           # Pending Request 超时时间（毫秒，默认 5000）
            request-cleanup-interval: 10000 # Pending Request 清理间隔（毫秒，默认 10000）
```

对应 IotGatewayProperties.ProtocolProperties 通用配置类、和 IotModbusTcpServerConfig 专属配置类。

> 注意：测试前需确保 `enabled` 设置为 `true`，否则协议不会启动。

<a id="article-018-_3-管理后台配置"></a>

### 3. 管理后台配置

以实际操作流程讲解，从产品到设备到点位。

<a id="article-018-_3-1-产品配置"></a>

#### 3.1 产品配置

创建产品时，协议类型选择 **Modbus TCP Server**。

![产品创建](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/Modbus-Server/%E4%BA%A7%E5%93%81%E5%88%9B%E5%BB%BA.png)

<a id="article-018-_3-2-modbus-连接配置"></a>

#### 3.2 Modbus 连接配置

创建设备后，在设备详情页的「Modbus 配置」Tab 配置连接参数，由 IotDeviceModbusConfigController 提供的接口进行管理：

![连接配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/Modbus-Server/%E8%BF%9E%E6%8E%A5%E9%85%8D%E7%BD%AE.png)

对应数据表 `iot_device_modbus_config`，与 Client 模式共用同一张表，但 Server 模式**不需要配置 `ip` / `port`**（设备是主动连接网关的），需要额外配置 `frameFormat`：

① `slaveId` 为 Modbus 从站地址（范围 1-247）。设备在 FC65 认证帧中携带 `slaveId`，网关校验其与数据库配置一致后完成认证。

② `frameFormat` 为帧格式，对应 IotModbusFrameFormatEnum 枚举（MODBUS_TCP 或 MODBUS_RTU）。网关在收到设备第一个数据包时自动检测帧格式，并与此配置校验一致性，见「1.5 帧格式自动检测」。

③ `status` 为配置状态，对应 CommonStatusEnum 枚举。禁用后设备无法通过认证。

<a id="article-018-_3-3-点位配置"></a>

#### 3.3 点位配置

将物模型属性映射到 Modbus 寄存器地址。每个点位定义了如何从设备读取/写入一个属性值，由 IotDeviceModbusPointController 提供的接口进行管理：

![点位配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/Modbus-Server/%E7%82%B9%E4%BD%8D%E9%85%8D%E7%BD%AE.png)

与 Client 模式共用同一张数据表 `iot_device_modbus_point`，字段含义完全一致，详见 [《设备接入（Modbus Client）》的「3.3 点位配置」](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-017)。

<a id="article-018-_4-快速测试【推荐】"></a>

### 4. 快速测试【推荐】

可以通过以下集成测试类快速体验，具体步骤见各类的注释：

| 帧格式 | 测试类 |
| --- | --- |
| MODBUS_TCP | IotModbusTcpServerTcpIntegrationTest |
| MODBUS_RTU | IotModbusTcpServerRtuIntegrationTest |

两个测试类分别模拟 MODBUS_TCP 和 MODBUS_RTU 格式的设备，完成 FC65 认证 → 响应轮询读请求 → 接收属性写入的完整流程。

以 IotModbusTcpServerTcpIntegrationTest 为例，以内置的 id 为 80 的 [Modbus TCP Server + MODBUS_TCP 演示设备](http://127.0.0.1/iot/device/detail/80) 为例进行测试。

① 执行 `testPollingResponse()` 方法即可，该方法内部**已包含 FC65 认证流程**，认证成功后会持续监听网关下发的读请求并自动构造响应帧发回。测试类日志如下：

```bash
// 日志说明：设备连接网关，发送 FC65 认证帧，网关返回认证成功（code=0）
15:00:48.013 [main] INFO ...IotModbusTcpServerTcpIntegrationTest -- [sendAndReceive][发送帧, 长度=207]
15:00:48.264 [vert.x-eventloop-thread-0] INFO ...IotModbusTcpServerTcpIntegrationTest -- [sendAndReceive][检测到帧格式: MODBUS_TCP]
15:00:48.264 [main] INFO ...IotModbusTcpServerTcpIntegrationTest -- [testPollingResponse][认证响应: {"code":0,"method":"auth","message":"success"}]

// 日志说明：认证成功后，开始持续监听网关下发的 Modbus 读请求
15:00:48.277 [main] INFO ...IotModbusTcpServerTcpIntegrationTest -- [testPollingResponse][开始持续监听网关下发的读请求...]

// 日志说明：收到网关的 FC03 读请求（height 点位，地址=1），自动回复模拟寄存器数据
15:00:53.265 [vert.x-eventloop-thread-0] INFO ...IotModbusTcpServerTcpIntegrationTest -- [testPollingResponse][收到请求: slaveId=1, FC=3, transactionId=1]
15:00:53.266 [vert.x-eventloop-thread-0] INFO ...IotModbusTcpServerTcpIntegrationTest -- [testPollingResponse][读请求参数: startAddress=1, quantity=1]
15:00:53.266 [vert.x-eventloop-thread-0] INFO ...IotModbusTcpServerTcpIntegrationTest -- [testPollingResponse][已发送读响应, registerValues=[100]]

// 日志说明：收到网关的 FC03 读请求（width 点位，地址=0），自动回复模拟寄存器数据
15:00:54.266 [vert.x-eventloop-thread-0] INFO ...IotModbusTcpServerTcpIntegrationTest -- [testPollingResponse][收到请求: slaveId=1, FC=3, transactionId=2]
15:00:54.266 [vert.x-eventloop-thread-0] INFO ...IotModbusTcpServerTcpIntegrationTest -- [testPollingResponse][读请求参数: startAddress=0, quantity=1]
15:00:54.266 [vert.x-eventloop-thread-0] INFO ...IotModbusTcpServerTcpIntegrationTest -- [testPollingResponse][已发送读响应, registerValues=[100]]
```

② 在网关端日志中，可以看到认证成功 → 创建轮询定时器 → 读取数据 → 上报属性值的完整流程：

```bash
// 日志说明：新连接接入，检测到 MODBUS_TCP 帧格式，认证成功后注册连接
2026-02-13T15:00:47.979+08:00  INFO ... IotModbusTcpServerProtocol : [handleConnection][新连接, remoteAddress=127.0.0.1:51399]
2026-02-13T15:00:48.081+08:00 DEBUG ... IotModbusFrameDecoder : [DetectPhaseHandler][检测到 MODBUS_TCP 帧格式]
2026-02-13T15:00:48.252+08:00  INFO ... IotModbusTcpServerConnectionManager : [registerConnection][设备 80 连接已注册, remoteAddress=127.0.0.1:51399]
2026-02-13T15:00:48.261+08:00  INFO ... IotModbusTcpServerUpstreamHandler : [handleAuth][认证成功, clientId=modbus_tcp_server_product_demo.modbus_tcp_server_device_demo_tcp, deviceId=80]

// 日志说明：网关为设备 80 的两个点位（height、width）创建轮询定时器，间隔 5000ms
2026-02-13T15:00:48.262+08:00 DEBUG ... AbstractIotModbusPollScheduler : [updatePolling][设备 80 点位 4 定时器已创建, interval=5000ms]
2026-02-13T15:00:48.262+08:00 DEBUG ... AbstractIotModbusPollScheduler : [updatePolling][设备 80 点位 3 定时器已创建, interval=5000ms]

// 日志说明：轮询读取到寄存器数据，经点位转换后上报属性值
2026-02-13T15:00:53.265+08:00 DEBUG ... IotModbusTcpServerPollScheduler : [pollPoint][设备=80, 点位=height, FC=3, 地址=1, 数量=1]
2026-02-13T15:00:53.270+08:00 DEBUG ... IotModbusTcpServerUpstreamHandler : [handlePollingResponse][设备=80, 属性=height, 原始值=[100], 转换值=100]
2026-02-13T15:00:54.265+08:00 DEBUG ... IotModbusTcpServerPollScheduler : [pollPoint][设备=80, 点位=width, FC=3, 地址=0, 数量=1]
2026-02-13T15:00:54.270+08:00 DEBUG ... IotModbusTcpServerUpstreamHandler : [handlePollingResponse][设备=80, 属性=width, 原始值=[100], 转换值=100]
```

③ 可以在管理后台查看上报的属性数据：

![属性数据](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/Modbus-Server/property-data.png)

![属性消息日志](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E8%AE%BE%E5%A4%87%E6%8E%A5%E5%85%A5/Modbus-Server/property-message-log.png)

<a id="article-018-_5-手工测试"></a>

### 5. 手工测试

Modbus Server 协议的手工测试需要模拟设备发送 FC65 认证帧，逻辑较复杂。**请使用第 4 节的集成测试类进行测试**，它已经封装好了帧编解码和 FC65 认证逻辑。

[上一篇：设备接入（Modbus Client 模式）](#article-017) · [下一篇：设备接入（自定义协议）](#article-019) · [返回目录](#目录)

---

<a id="article-019"></a>

## 19. 设备接入（自定义协议）

原文：[设备接入（自定义协议）](https://cloud.iocoder.cn/iot/protocol-custom/)

推荐阅读：

- [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) — 建议先阅读，了解整体架构和消息格式

本文以 TCP 协议为蓝本，一步步讲解如何在 IoT 网关中扩展一种新协议。

<a id="article-019-_1-整体思路"></a>

### 1. 整体思路

新增一种协议，需要改动以下模块和类：

| 步骤 | 改动位置 | 说明 |
| --- | --- | --- |
| ① | IotProtocolTypeEnum | 新增协议类型枚举 |
| ② | IotXxxConfig + IotGatewayProperties.ProtocolProperties | 协议配置类 |
| ③ | IotXxxProtocol 实现 IotProtocol 接口 | 协议主类，管理生命周期 |
| ④ | 上行 Handler + 下行 Subscriber | 消息收发处理 |
| ⑤ | IotProtocolManager | 注册协议到管理器 |

在 `my-music-module-iot-gateway` 模块的 `protocol/` 目录下新建协议包，最终的包结构如下：

```text
protocol/
└── xxx/                                    // 你的协议包
    ├── IotXxxProtocol.java                 // 协议主类
    ├── IotXxxConfig.java                   // 专属配置类
    ├── handler/
    │   ├── upstream/                       // 上行（设备 → 网关）
    │   │   ├── IotXxxAuthHandler.java      // 认证
    │   │   └── IotXxxUpstreamHandler.java  // 上行消息
    │   └── downstream/                     // 下行（网关 → 设备）
    │       ├── IotXxxDownstreamHandler.java     // 下行消息处理逻辑
    │       └── IotXxxDownstreamSubscriber.java  // 消息总线订阅者
    └── manager/                            // 长连接协议需要
        └── IotXxxConnectionManager.java    // 设备连接管理
```

提示

短连接协议（如 HTTP）通常不需要 `manager/` 目录。

<a id="article-019-_2-实现步骤"></a>

### 2. 实现步骤

<a id="article-019-_2-1-新增协议类型"></a>

#### 2.1 新增协议类型

① 在 `my-music-module-iot-core` 模块的 IotProtocolTypeEnum 枚举中，新增一个枚举值：

```java
public enum IotProtocolTypeEnum {

    // ... 已有协议 ...
    HTTP("http"),
    MQTT("mqtt"),
    TCP("tcp"),

    XXX("xxx"); // 新增：你的协议类型标识

}
```

注意

`"xxx"` 是协议的**类型标识**，必须与 `application.yaml` 配置中的 `protocol` 字段一致。

② 需要在管理后台的「系统管理 → 字典管理」中，找到字典类型 `iot_product_protocol_type`，新增一条字典数据（值与枚举标识一致，如 `"xxx"`），这样前端创建产品时才能选择该协议类型。

<a id="article-019-_2-2-创建协议配置类"></a>

#### 2.2 创建协议配置类

**① 新建专属配置类** `IotXxxConfig`，存放该协议独有的配置参数：

```java
@Data
public class IotXxxConfig {

    /**
     * 最大连接数
     */
    private Integer maxConnections = 1000;

    // ... 其他协议特有参数 ...
}
```

可参考 IotTcpConfig（含 codec、maxConnections 等字段）。

**② 在 ProtocolProperties 中注册**，编辑 IotGatewayProperties 的 ProtocolProperties 内部类：

```java
@Data
public static class ProtocolProperties {

    // ... 已有字段 ...
    private IotHttpConfig http;
    private IotMqttConfig mqtt;

    private IotXxxConfig xxx; // 新增
}
```

<a id="article-019-_2-3-实现-iotprotocol-接口"></a>

#### 2.3 实现 IotProtocol 接口

IotProtocol 是所有协议的核心接口，需要实现以下方法：

| 方法 | 说明 |
| --- | --- |
| `#getId()` | 协议实例 ID，对应配置中的 `id` 字段 |
| `#getServerId()` | 服务标识，用于下行消息路由 |
| `#getType()` | 协议类型枚举 |
| `#start()` | 启动协议服务 |
| `#stop()` | 停止协议服务 |
| `#isRunning()` | 是否正在运行 |

以 IotTcpProtocol 为参考，协议主类的实现结构如下：

```java
@Slf4j
public class IotXxxProtocol implements IotProtocol {

    private final ProtocolProperties properties;
    @Getter
    private final String serverId;
    @Getter
    private volatile boolean running = false;

    // 协议资源（服务器、连接等）
    private YourServer server;
    private IotXxxDownstreamSubscriber downstreamSubscriber;

    public IotXxxProtocol(ProtocolProperties properties) {
        this.properties = properties;
        this.serverId = IotDeviceMessageUtils.generateServerId(properties.getPort());
    }

    @Override
    public String getId() {
        return properties.getId();
    }

    @Override
    public IotProtocolTypeEnum getType() {
        return IotProtocolTypeEnum.XXX;
    }

    @Override
    public void start() {
        if (running) {
            return;
        }
        try {
            // ① 创建并启动协议服务器
            this.server = createAndStartServer();

            running = true;
            log.info("[start][协议 {} 启动成功，端口：{}]", getId(), properties.getPort());

            // ② 启动下行消息订阅者
            IotMessageBus messageBus = SpringUtil.getBean(IotMessageBus.class);
            this.downstreamSubscriber = new IotXxxDownstreamSubscriber(this, messageBus);
            this.downstreamSubscriber.start();
        } catch (Exception e) {
            log.error("[start][协议 {} 启动失败]", getId(), e);
            stop0();
            throw e;
        }
    }

    @Override
    public void stop() {
        if (!running) {
            return;
        }
        stop0();
    }

    private void stop0() {
        // ① 停止下行订阅者
        if (downstreamSubscriber != null) {
            downstreamSubscriber.stop();
            downstreamSubscriber = null;
        }
        // ② 关闭服务器
        if (server != null) {
            server.close();
            server = null;
        }
        running = false;
    }
}
```

注意

`stop0()` 方法在 `start()` 异常时也会被调用（用于清理已初始化的资源），因此每个资源释放都应做 `null` 判断，避免 NPE。

<a id="article-019-_2-4-实现上行-handler"></a>

#### 2.4 实现上行 Handler

上行 Handler 负责处理设备发送到网关的请求，通常包括 **认证** 和 **消息上报** 两部分。

<a id="article-019-_2-4-1-认证"></a>

##### 2.4.1 认证

认证方式取决于协议的连接特性：

| 连接类型 | 认证方式 | 参考实现 | 说明 |
| --- | --- | --- | --- |
| 短连接 | JWT Token | IotHttpAuthHandler | 认证成功返回 Token，后续请求携带 Token |
| 长连接 | 连接时认证 | IotTcpUpstreamHandler（`handleAuth()` 方法） | 认证成功后在 ConnectionManager 中记录设备信息，连接期间无需重复认证 |

两种方式都通过 IotDeviceCommonApi 的 `#authDevice(...)` 方法完成认证校验。认证成功后，需调用 IotDeviceMessageService 的 `#sendDeviceMessage(...)` 发送上线消息：

```java
IotDeviceMessage message = IotDeviceMessage.buildStateUpdateOnline();
deviceMessageService.sendDeviceMessage(message, productKey, deviceName, serverId);
```

<a id="article-019-_2-4-2-消息上报"></a>

##### 2.4.2 消息上报

处理设备上报的属性、事件等业务消息。核心流程：

1. 从请求中解析出 `productKey`、`deviceName`
2. 反序列化消息体为 IotDeviceMessage
3. 调用 IotDeviceMessageService 的 `#sendDeviceMessage(message, productKey, deviceName, serverId)` 发布到消息总线

```java
// 以 TCP 为例（IotTcpUpstreamHandler）
String productKey = connectionInfo.getProductKey();
String deviceName = connectionInfo.getDeviceName();
IotDeviceMessage message = deserializeMessage(data);
deviceMessageService.sendDeviceMessage(message, productKey, deviceName, serverId);
```

提示

如果需要自定义消息序列化格式，可参考附录「C. 自定义序列化」。

<a id="article-019-_2-4-3-动态注册-可选"></a>

##### 2.4.3 动态注册（可选）

如果协议需要支持设备动态注册（一型一密），参考 IotHttpRegisterHandler 和 IotHttpRegisterSubHandler，调用 IotDeviceCommonApi 的 `#registerDevice(...)` 和 `#registerSubDevices(...)` 方法。

<a id="article-019-_2-5-实现下行-subscriber"></a>

#### 2.5 实现下行 Subscriber

① 情况一：下行 Subscriber 负责接收平台发送给设备的消息（如属性设置、服务调用），继承 AbstractIotProtocolDownstreamSubscriber 即可：

```java
@Slf4j
public class IotXxxDownstreamSubscriber extends AbstractIotProtocolDownstreamSubscriber {

    public IotXxxDownstreamSubscriber(IotProtocol protocol, IotMessageBus messageBus) {
        super(protocol, messageBus);
    }

    @Override
    protected void handleMessage(IotDeviceMessage message) {
        // 短连接协议（如 HTTP）不支持下行推送，直接忽略
        log.info("[handleMessage][协议不支持下行推送，忽略消息：{}]", message.getId());
    }
}
```

② 情况二：如果是**长连接**协议，需要通过 ConnectionManager 查找设备连接并推送消息。可参考 IotTcpDownstreamSubscriber + IotTcpDownstreamHandler，完整示例如下：

IotXxxDownstreamSubscriber 将消息委托给 Handler 处理：

```java
@Slf4j
public class IotXxxDownstreamSubscriber extends AbstractIotProtocolDownstreamSubscriber {

    private final IotXxxDownstreamHandler downstreamHandler;

    public IotXxxDownstreamSubscriber(IotProtocol protocol,
                                      IotXxxDownstreamHandler downstreamHandler,
                                      IotMessageBus messageBus) {
        super(protocol, messageBus);
        this.downstreamHandler = downstreamHandler;
    }

    @Override
    protected void handleMessage(IotDeviceMessage message) {
        downstreamHandler.handle(message);
    }
}
```

IotXxxDownstreamHandler 查找连接、序列化、发送：

```java
@Slf4j
@RequiredArgsConstructor
public class IotXxxDownstreamHandler {

    private final IotXxxConnectionManager connectionManager;
    private final IotMessageSerializer serializer;

    public void handle(IotDeviceMessage message) {
        // ① 检查设备连接
        IotXxxConnectionManager.ConnectionInfo connectionInfo =
                connectionManager.getConnectionInfoByDeviceId(message.getDeviceId());
        if (connectionInfo == null) {
            log.warn("[handle][设备 {} 不在线]", message.getDeviceId());
            return;
        }
        // ② 序列化消息
        byte[] payload = serializer.serialize(message);
        // ③ 发送给设备
        connectionManager.sendToDevice(message.getDeviceId(), payload);
        log.info("[handle][下行消息发送成功, 设备 ID: {}, 方法: {}]",
                message.getDeviceId(), message.getMethod());
    }
}
```

<a id="article-019-_2-6-注册到-iotprotocolmanager"></a>

#### 2.6 注册到 IotProtocolManager

在 IotProtocolManager 中完成两处改动：

**① 在 `#createProtocol(config)` 的 `switch` 中增加分支：**

```java
switch (protocolType) {
    // ... 已有 case ...
    case XXX:
        return createXxxProtocol(config);
}
```

**② 新增工厂方法：**

```java
private IotXxxProtocol createXxxProtocol(ProtocolProperties config) {
    return new IotXxxProtocol(config);
}
```

<a id="article-019-_2-7-添加-yaml-配置"></a>

#### 2.7 添加 YAML 配置

在**网关**的 `application.yaml` 中添加协议实例配置：

```yaml
my-music:
  iot:
    gateway:
      protocols:
        - id: xxx-json
          enabled: true
          protocol: xxx        # 对应 IotProtocolTypeEnum 的标识
          port: 9000
          serialize: json      # 可选，短连接协议通常不需要
          xxx:                 # 对应 IotXxxConfig 的字段
            max-connections: 1000
```

注意

`enabled` 默认为 `false`，需要显式设置为 `true` 才会启动。

<a id="article-019-附录"></a>

### 附录

<a id="article-019-a-关键服务一览"></a>

#### A. 关键服务一览

协议实现中常用的服务，均可通过 `SpringUtil.getBean(...)` 获取：

| 服务 | 说明 |
| --- | --- |
| IotDeviceMessageService | 消息发送、序列化/反序列化（按设备配置） |
| IotDeviceTokenService | JWT Token 创建/校验（短连接认证） |
| IotDeviceCommonApi | 设备认证 `#authDevice(...)`、动态注册 `#registerDevice(...)` 等 RPC 接口 |
| IotDeviceService | 设备缓存查询 `#getDeviceFromCache(...)` |
| IotMessageBus | 消息总线，注册/取消订阅者 |
| IotMessageSerializerManager | 获取指定类型的消息序列化器（JSON / Binary） |

<a id="article-019-b-短连接-vs-长连接"></a>

#### B. 短连接 vs 长连接

根据协议的连接特性，实现方式有所不同：

| 特性 | 短连接（HTTP、CoAP） | 长连接（MQTT、TCP、UDP、WebSocket） |
| --- | --- | --- |
| 认证方式 | Token（JWT 无状态） | 连接时认证，ConnectionManager 记录 |
| 下行推送 | 不支持（DownstreamSubscriber 忽略） | 支持（通过 ConnectionManager 查找连接并推送） |
| 序列化 | 固定 JSON（请求体即 JSON） | 通过 `serialize` 配置 或 设备 `serializeType` 字段 |
| 连接管理 | 不需要 | 需要 ConnectionManager 管理连接和设备映射 |
| 离线检测 | 不涉及（Token 过期即视为离线） | 连接断开时发送离线消息 |
| 参考实现 | IotHttpProtocol | IotTcpProtocol、IotMqttProtocol |

<a id="article-019-c-自定义序列化"></a>

#### C. 自定义序列化

系统内置 JSON 和 Binary 两种消息序列化方式（对应 IotSerializeTypeEnum 枚举）。如需自定义序列化格式，步骤如下：

1. 在 IotSerializeTypeEnum 中新增枚举值（如 `MY_FORMAT("my_format")`）
2. 实现 IotMessageSerializer 接口，包含三个方法：

   - `#serialize(IotDeviceMessage)` — 将消息编码为 `byte[]`
   - `#deserialize(byte[])` — 将 `byte[]` 解码为 IotDeviceMessage
   - `#getType()` — 返回对应的 IotSerializeTypeEnum 枚举值
3. IotMessageSerializerManager 会自动加载所有枚举对应的序列化器，无需手动注册

可参考内置实现：IotJsonSerializer（JSON 格式）、IotBinarySerializer（自定义二进制协议，含魔数、版本号、消息类型等帧头结构）。

[上一篇：设备接入（Modbus Server 模式）](#article-018) · [下一篇：场景联动](#article-020) · [返回目录](#目录)

---

<a id="article-020"></a>

## 20. 场景联动

原文：[场景联动](https://cloud.iocoder.cn/iot/scene-rule/)

推荐阅读：

- [《阿里云物联网平台 —— 什么是场景联动》](https://help.aliyun.com/zh/iot/user-guide/scene-orchestration-1)
- [《阿里云物联网平台 —— 云端场景联动》](https://help.aliyun.com/zh/iot/user-guide/scene-orchestrations-in-the-cloud)

场景联动模块，由 `my-music-module-iot` 后端模块的 `rule/scene` 包实现。它使用"触发器 + 执行条件 + 执行动作"（TCA）模型，实现设备间的自动化联动。例如：

- 温度传感器检测到温度超过 30°C 时，自动打开空调
- 每天早上 8 点定时检查所有设备是否在线，离线则触发告警

<a id="article-020-_1-场景联动规则"></a>

### 1. 场景联动规则

场景联动规则，由 IotSceneRuleController 提供接口。每个规则包含触发器配置和动作配置，规则匹配后自动执行动作。

<a id="article-020-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_scene_rule` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '场景联动编号',
  `name` varchar(255) NOT NULL DEFAULT '' COMMENT '场景联动名称',
  `description` varchar(500) DEFAULT NULL COMMENT '场景联动描述',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '场景联动状态',
  `last_trigger_time` datetime DEFAULT NULL COMMENT '最后触发时间',

  `triggers` text COMMENT '触发器配置（JSON 格式）',

  `actions` text COMMENT '动作配置（JSON 格式）',

  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 场景联动规则表';
```

① `name`、`description`：规则的基本信息，用于展示。

② `status`：规则状态，参见 CommonStatusEnum 枚举。开启后，规则才会生效。

③ `last_trigger_time`：最后触发时间，每次规则匹配成功并执行动作后更新。

④ `triggers`：触发器配置，JSON 格式存储。详见「1.1.1 触发器（Trigger）」小节。

⑤ `actions`：动作配置，JSON 格式存储。详见「1.1.2 动作（Action）」小节。

提示：

下面的 `triggers`、`actions` JSON 内嵌结构比较复杂，建议结合「1.3 管理后台（创建/编辑）」的界面截图一起看，会更容易理解。

<a id="article-020-_1-1-1-触发器-trigger"></a>

##### 1.1.1 触发器（Trigger）

① `triggers` 字段类型为 `List<Trigger>`，每个 Trigger 的核心字段如下：

- `type`：触发类型，参见 IotSceneRuleTriggerTypeEnum 枚举。匹配流程由 IotSceneRuleMatcherManager 统一管理，具体见「2. 实现原理」小节。

  | 触发类型 | 说明 | 对应 Matcher 实现类 |
  | --- | --- | --- |
  | 设备上下线变更 | 设备上线或离线时触发 | IotDeviceStateUpdateTriggerMatcher |
  | 物模型属性上报 | 设备上报属性数据时触发 | IotDevicePropertyPostTriggerMatcher |
  | 设备事件上报 | 设备上报事件时触发 | IotDeviceEventPostTriggerMatcher |
  | 设备服务调用 | 设备被调用服务时触发 | IotDeviceServiceInvokeTriggerMatcher |
  | 定时触发 | 按 CRON 表达式定时触发 | IotTimerTriggerMatcher |
- `productId`、`deviceId`：指定触发的产品和设备。`deviceId` 为 `-1` 时表示该产品下的全部设备
- `identifier`、`operator`、`value`：触发条件的具体判断（物模型标识符 + 操作符 + 值）
- `cronExpression`：CRON 表达式，仅「定时触发器」使用
- `conditionGroups`：执行条件组，类型为 `List<List<TriggerCondition>>`。二维数组结构：外层 OR、内层 AND

  > 条件组采用"分组或、组内且"的逻辑，即：分组之间是"或"的关系，同一分组内的条件是"且"的关系。例如 `(条件A 且 条件B) 或 (条件C)` 就是两个分组。

---

② 每个 TriggerCondition 包含：

- `type`：条件类型，参见 IotSceneRuleConditionTypeEnum 枚举：

  | 条件类型 | 说明 | 对应 Condition Matcher 实现类 |
  | --- | --- | --- |
  | 设备状态 | 判断设备在线/离线状态 | IotDeviceStateConditionMatcher |
  | 设备属性 | 判断设备属性值 | IotDevicePropertyConditionMatcher |
  | 当前时间 | 判断当前时间范围 | IotCurrentTimeConditionMatcher |
- `productId`、`deviceId`、`identifier`、`operator`、`param`：具体的条件判断参数

<a id="article-020-_1-1-2-动作-action"></a>

##### 1.1.2 动作（Action）

`actions` 字段类型为 `List<Action>`，每个 Action 的核心字段如下：

- `type`：动作类型，参见 IotSceneRuleActionTypeEnum 枚举：

  | 动作类型 | 说明 | 对应 Action 实现类 |
  | --- | --- | --- |
  | 设备属性设置 | 设置目标设备的属性值 | IotDevicePropertySetSceneRuleAction |
  | 设备服务调用 | 调用目标设备的服务 | IotDeviceServiceInvokeSceneRuleAction |
  | 告警触发 | 创建告警记录 | IotAlertTriggerSceneRuleAction |
  | 告警恢复 | 批量处理未处理的告警记录 | IotAlertRecoverSceneRuleAction |
- `productId`、`deviceId`、`identifier`、`params`：设备控制相关参数
- `alertConfigId`：告警配置编号，用于告警触发/恢复动作。关于告警触发和告警恢复，详见 [《告警配置》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-022)。

<a id="article-020-_1-2-管理后台-列表"></a>

#### 1.2 管理后台（列表）

对应 [IoT 物联网 -> 规则引擎 -> 场景联动] 菜单，对应前端项目的 `@/views/iot/rule/scene` 目录。

![管理后台 - 场景联动列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8/%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8%E5%88%97%E8%A1%A8.png)

<a id="article-020-_1-3-管理后台-创建-编辑"></a>

#### 1.3 管理后台（创建/编辑）

点击【新增】按钮，右侧弹出抽屉表单。表单分为三个区域：基础信息、触发器配置、执行动作配置。

![管理后台 - 创建场景联动](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8/%E5%88%9B%E5%BB%BA%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8.png)

<a id="article-020-_1-3-1-基础信息"></a>

##### 1.3.1 基础信息

包括规则名称、规则描述、规则状态。

<a id="article-020-_1-3-2-触发器配置"></a>

##### 1.3.2 触发器配置

支持添加多个触发器，每个触发器需要选择触发类型，再根据类型配置具体参数：

① **设备触发**（属性上报/事件上报/服务调用/状态变更）：选择产品 → 设备（支持全部设备）→ 物模型标识符 → 操作符 → 值。

还可以添加执行条件组，条件组支持"设备状态"、"设备属性"、"当前时间"三种类型。

![管理后台 - 设备触发器配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8/%E8%AE%BE%E5%A4%87%E8%A7%A6%E5%8F%91%E5%99%A8%E9%85%8D%E7%BD%AE.png)

---

② **定时触发**：输入 CRON 表达式，同样可以添加执行条件组。

![管理后台 - 定时触发器配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8/%E5%AE%9A%E6%97%B6%E8%A7%A6%E5%8F%91%E5%99%A8%E9%85%8D%E7%BD%AE.png)

<a id="article-020-_1-3-3-执行动作配置"></a>

##### 1.3.3 执行动作配置

支持添加多个执行动作，每个动作需要选择动作类型：

- 设备属性设置：选择产品 → 设备 → 属性 → 设置值
- 设备服务调用：选择产品 → 设备 → 服务 → 调用参数
- 告警触发 / 告警恢复：选择关联的告警配置

![管理后台 - 执行动作配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8/%E6%89%A7%E8%A1%8C%E5%8A%A8%E4%BD%9C%E9%85%8D%E7%BD%AE.png)

<a id="article-020-_2-快速上手"></a>

### 2. 快速上手

以内置的 id 为 25 的 [演示设备](http://127.0.0.1/iot/device/detail/25) 为例，演示如何配置一条场景联动规则：当设备上报的 `width` 属性大于 1000 时，自动触发服务调用。

<a id="article-020-_2-1-步骤一-创建场景联动规则"></a>

#### 2.1 步骤一：创建场景联动规则

进入 [IoT 物联网 -> 规则引擎 -> 场景联动]，点击【新增】按钮创建一条规则，配置如下：

> 系统已预设了一条名为"宽度超标触发服务调用"的演示规则，可直接用于体验，跳过本步骤。

![快速上手 - 配置示例](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8/%E5%BF%AB%E9%80%9F%E4%B8%8A%E6%89%8B%E7%A4%BA%E4%BE%8B.png)

- 触发器：物模型属性上报 → 演示产品 → 全部设备 → `width` > `1000`
- 执行动作：设备服务调用 → 演示产品 → 演示设备

<a id="article-020-_2-2-步骤二-测试验证"></a>

#### 2.2 步骤二：测试验证

> 【可选】如需调试，可在 IotDeviceServiceInvokeSceneRuleAction 的 `#execute(...)` 方法打断点，验证服务调用动作是否被执行。

① 使用设备管理的"模拟设备"功能，模拟演示设备上报 `width` 属性值为 `1500`（大于 1000）。

![快速上手 - 模拟设备上报属性](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8/%E5%BF%AB%E9%80%9F%E4%B8%8A%E6%89%8B-%E6%A8%A1%E6%8B%9F%E8%AE%BE%E5%A4%87.png)

② 在设备详情的「设备消息」Tab，可以看到触发了一条"服务调用"的下行消息，说明场景联动执行成功。

![快速上手 - 设备消息](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8/%E5%BF%AB%E9%80%9F%E4%B8%8A%E6%89%8B-%E8%AE%BE%E5%A4%87%E6%B6%88%E6%81%AF.png)

<a id="article-020-_3-实现原理"></a>

### 3. 实现原理

简要介绍场景联动的后端架构，帮助二次开发的同学理解核心流程。

<a id="article-020-_3-1-整体架构"></a>

#### 3.1 整体架构

场景联动采用"消息订阅 + 匹配器 + 执行器"三层架构：

```text
设备消息 → IotSceneRuleMessageSubscriber（消息订阅）
       → IotSceneRuleMatcherManager（匹配器管理）
       → IotSceneRuleAction（动作执行）
```

<a id="article-020-_3-2-消息订阅"></a>

#### 3.2 消息订阅

IotSceneRuleMessageSubscriber 订阅设备消息 Topic `iot_device_message`，收到消息后调用 IotSceneRuleService 的 `#executeSceneRuleByDevice(...)` 方法。

<a id="article-020-_3-3-触发器匹配"></a>

#### 3.3 触发器匹配

使用策略模式，每种触发类型对应一个 Matcher 实现类（实现 IotSceneRuleTriggerMatcher 接口），具体对应关系见「1.1.1 触发器（Trigger）」小节中的表格。

条件匹配使用 Spring Expression（SpEL）进行表达式评估，操作符定义在 IotSceneRuleConditionOperatorEnum 枚举中，支持 `=`、`!=`、`>`、`>=`、`<`、`<=`、`in`、`not in`、`between`、`like`、时间比较等。

<a id="article-020-_3-4-定时触发"></a>

#### 3.4 定时触发

定时触发基于 Quartz 实现。IotSceneRuleTimerHandler 管理定时任务的注册、更新、暂停和注销。规则启用时自动注册 Quartz 定时任务，禁用时自动暂停。

定时触发与设备触发的区别：定时触发没有设备消息上下文，条件评估时需要通过 IotTimerConditionEvaluator 主动查询设备的最新属性值或状态。

<a id="article-020-_3-5-动作执行"></a>

#### 3.5 动作执行

同样使用策略模式，每种动作类型对应一个 Action 实现类（实现 IotSceneRuleAction 接口），具体对应关系见「1.1.2 动作（Action）」小节中的表格。

[上一篇：设备接入（自定义协议）](#article-019) · [下一篇：数据流转](#article-021) · [返回目录](#目录)

---

<a id="article-021"></a>

## 21. 数据流转

原文：[数据流转](https://cloud.iocoder.cn/iot/data-rule/)

推荐阅读：

- [《阿里云物联网平台 —— 云产品流转》](https://help.aliyun.com/zh/iot/user-guide/data-forwarding-v2-overview)

数据流转模块，由 `my-music-module-iot` 后端模块的 `rule/data` 包实现。它将设备上行消息，按照规则转发到外部系统（如 HTTP、Kafka、RocketMQ、RabbitMQ、Redis、TCP、WebSocket 等），实现设备数据与业务系统的打通。

它和 [《场景联动》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-020) 的区别在于：数据流转侧重于"数据推送到外部系统"，场景联动侧重于"设备控制和告警"。

<a id="article-021-_1-数据流转"></a>

### 1. 数据流转

数据流转由两部分组成：**数据目的**（数据发到哪里去）和**数据流转规则**（什么数据发到哪些目的）。

![表关系](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%95%B0%E6%8D%AE%E6%B5%81%E8%BD%AC/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-021-_1-1-数据目的"></a>

#### 1.1 数据目的

数据目的，由 IotDataSinkController 提供接口。它定义了数据的流转方向，即数据要"发到哪里去"。

<a id="article-021-_1-1-1-表结构"></a>

##### 1.1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_data_sink` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '数据目的编号',
  `name` varchar(255) NOT NULL DEFAULT '' COMMENT '数据目的名称',
  `description` varchar(500) DEFAULT NULL COMMENT '数据目的描述',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '数据目的状态',

  `type` int NOT NULL COMMENT '数据目的类型',
  `config` text COMMENT '数据目的配置（JSON 格式）',

  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 数据流转目的表';
```

① `name`、`description`：数据目的的基本信息，用于展示。

② `status`：状态，参见 CommonStatusEnum 枚举。开启后，数据目的才可被规则使用。

③ `type`：数据目的类型，参见 IotDataSinkTypeEnum 枚举。每种类型对应不同的配置结构和 Action 执行器，具体见「3.2 Action 执行器」小节。

④ `config`：配置信息，JSON 格式存储。使用 Jackson 多态序列化（`@JsonTypeInfo` + `@JsonSubTypes`），不同 `type` 对应不同的配置类，具体见「3.2 Action 执行器」小节。

提示：

`config` JSON 配置结构比较多，建议结合「1.1.2 管理后台」的界面截图一起看，会更容易理解。

<a id="article-021-_1-1-2-管理后台"></a>

##### 1.1.2 管理后台

① 对应 [IoT 物联网 -> 规则引擎 -> 数据流转 -> 数据目的] Tab，对应前端项目的 `@/views/iot/rule/data/sink` 目录。

![管理后台 - 数据目的列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%95%B0%E6%8D%AE%E6%B5%81%E8%BD%AC/%E6%95%B0%E6%8D%AE%E7%9B%AE%E7%9A%84%E5%88%97%E8%A1%A8.png)

② 点击【新增】按钮，弹出新增数据目的对话框。选择不同的目的类型，会显示不同的配置表单。

![管理后台 - 创建 HTTP 数据目的](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%95%B0%E6%8D%AE%E6%B5%81%E8%BD%AC/%E5%88%9B%E5%BB%BAHTTP%E6%95%B0%E6%8D%AE%E7%9B%AE%E7%9A%84.png)

<a id="article-021-_1-2-数据流转规则"></a>

#### 1.2 数据流转规则

数据流转规则，由 IotDataRuleController 提供接口。它定义了"什么数据"流转到"哪些目的"，将数据源和数据目的关联起来。

<a id="article-021-_1-2-1-表结构"></a>

##### 1.2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_data_rule` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '规则编号',
  `name` varchar(255) NOT NULL DEFAULT '' COMMENT '规则名称',
  `description` varchar(500) DEFAULT NULL COMMENT '规则描述',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '规则状态',

  `source_configs` text COMMENT '数据源配置数组（JSON 格式）',

  `sink_ids` varchar(500) DEFAULT NULL COMMENT '数据目的编号数组',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 数据流转规则表';
```

① `name`、`description`：规则的基本信息。`name` 在全局唯一，不允许重复。

② `status`：规则状态，参见 CommonStatusEnum 枚举。只有开启状态的规则，才会在设备上报消息时执行数据流转。

③ `source_configs`：数据源配置，JSON 格式存储，类型为 `List<SourceConfig>`。每个 SourceConfig 包含：

- `method`：消息方法，参见 IotDeviceMessageMethodEnum 的上行部分（如 `thing.property.post` 属性上报、`thing.event.post` 事件上报、`thing.state.update` 状态变更等）。关于消息方法，详见 [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) 的「2.2 消息方法」小节
- `productId`：产品编号，关联 `iot_product` 表
- `deviceId`：设备编号，关联 `iot_device` 表。值为 `0` 时，表示匹配该产品下的全部设备
- `identifier`：物模型标识符。可选，为空时匹配该消息方法的所有消息

一条规则可以配置多个数据源，任意一个数据源匹配即触发流转。

④ `sink_ids`：数据目的编号数组，关联 `iot_data_sink` 表的 `id` 字段，使用 LongListTypeHandler 存储为逗号分隔的字符串。一条规则可以关联多个数据目的，匹配后同时向所有目的推送。

<a id="article-021-_1-2-2-管理后台"></a>

##### 1.2.2 管理后台

① 对应 [IoT 物联网 -> 规则引擎 -> 数据流转 -> 数据规则] Tab，对应前端项目的 `@/views/iot/rule/data/rule` 目录。

![管理后台 - 数据规则列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%95%B0%E6%8D%AE%E6%B5%81%E8%BD%AC/%E6%95%B0%E6%8D%AE%E8%A7%84%E5%88%99%E5%88%97%E8%A1%A8.png)

② 点击【新增】按钮，弹出新增规则对话框。

![管理后台 - 创建数据规则](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%95%B0%E6%8D%AE%E6%B5%81%E8%BD%AC/%E5%88%9B%E5%BB%BA%E6%95%B0%E6%8D%AE%E8%A7%84%E5%88%99.png)

数据源配置使用表格形式，每行一条数据源，支持动态添加和删除。选择产品后自动加载设备列表，选择消息方法后自动加载物模型标识符。

<a id="article-021-_2-快速上手"></a>

### 2. 快速上手

以 [《设备接入（HTTP 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-010) 中 id 为 25 的演示设备为例，演示如何将设备属性上报数据流转到 HTTP 接口。

<a id="article-021-_2-1-步骤一-创建数据目的"></a>

#### 2.1 步骤一：创建数据目的

进入 [IoT 物联网 -> 规则引擎 -> 数据流转]，切换到 [数据目的] Tab，点击【新增】按钮创建一条 HTTP 类型的数据目的，配置如下：

> 系统已预设了一条名为"演示 HTTP 数据目的"的演示记录，可直接用于体验，跳过本步骤。

![快速上手 - 数据目的示例](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%95%B0%E6%8D%AE%E6%B5%81%E8%BD%AC/%E5%BF%AB%E9%80%9F%E4%B8%8A%E6%89%8B-%E6%95%B0%E6%8D%AE%E7%9B%AE%E7%9A%84.png)

- 类型：HTTP
- URL：`https://httpbin.org/post`（一个公共的 HTTP 测试服务）
- 方法：POST

<a id="article-021-_2-2-步骤二-创建数据流转规则"></a>

#### 2.2 步骤二：创建数据流转规则

切换到 [数据规则] Tab，点击【新增】按钮创建一条规则，配置如下：

> 系统已预设了一条名为"演示数据流转规则"的演示记录，可直接用于体验，跳过本步骤。

![快速上手 - 数据规则示例](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%95%B0%E6%8D%AE%E6%B5%81%E8%BD%AC/%E5%BF%AB%E9%80%9F%E4%B8%8A%E6%89%8B-%E6%95%B0%E6%8D%AE%E8%A7%84%E5%88%99.png)

- 数据目的：选择上一步创建的 HTTP 数据目的
- 数据源：消息方法 `property.post`（属性上报）→ 演示产品 → 演示设备（id 为 25）

<a id="article-021-_2-3-步骤三-测试验证"></a>

#### 2.3 步骤三：测试验证

> 【可选】如需调试，可在 IotHttpDataSinkAction 的 `#execute(...)` 方法打断点，验证 HTTP 请求是否被发送。

① 使用设备管理的"模拟设备"功能，模拟演示设备上报 `width` 属性值为 `1500`。

![快速上手 - 模拟设备上报属性](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E6%95%B0%E6%8D%AE%E6%B5%81%E8%BD%AC/%E5%BF%AB%E9%80%9F%E4%B8%8A%E6%89%8B-%E6%A8%A1%E6%8B%9F%E8%AE%BE%E5%A4%87.png)

② 查看后端日志，可以看到数据流转执行成功。如下是一个日志的例子：

```bash
// 日志说明：IotHttpDataSinkAction 发送 HTTP POST 请求到 httpbin.org，携带设备消息（width=1000, height=3000），收到 200 OK 响应
2026-02-13 22:51:26.326 [SimpleAsyncTaskExecutor-2] INFO  c.i.y.m.i.s.rule.data.action.IotHttpDataSinkAction - [execute][message(IotDeviceMessage(id=abcbe301cdd8408c995585997475008c, method=thing.property.post, params={width=1000, height=3000})) url(https://httpbin.org/post) method(POST) 请求成功(<200 OK OK, ...)]

// 日志说明：确认消息成功流转到数据目的（id=13），数据流转执行完成
2026-02-13 22:51:26.327 [SimpleAsyncTaskExecutor-2] INFO  c.i.y.m.i.service.rule.data.IotDataRuleServiceImpl - [executeDataRuleAction][消息(abcbe301cdd8408c995585997475008c) 数据目的(13) 执行成功]
```

<a id="article-021-_3-实现原理"></a>

### 3. 实现原理

简要介绍数据流转的后端架构，帮助二次开发的同学理解核心流程。

<a id="article-021-_3-1-整体流程"></a>

#### 3.1 整体流程

```text
设备上报消息 → IotMessageBus 发布消息
           → IotDataRuleMessageSubscriber 订阅消息
           → IotDataRuleService#executeDataRule() 匹配规则
           → IotDataRuleAction#execute() 执行流转
           → 外部系统（HTTP/Kafka/Redis 等）
```

IotDataRuleMessageSubscriber 订阅设备消息 Topic `iot_device_message`，收到消息后调用 IotDataRuleService 的 `#executeDataRule(...)` 方法。

<a id="article-021-_3-2-action-执行器"></a>

#### 3.2 Action 执行器

每种数据目的类型对应一个 Action 执行器，实现 IotDataRuleAction 接口。

| 数据目的类型 | Action 实现类 | 配置类 | 底层技术 |
| --- | --- | --- | --- |
| HTTP | IotHttpDataSinkAction | IotDataSinkHttpConfig | Spring RestTemplate |
| TCP | IotTcpDataRuleAction | IotDataSinkTcpConfig | Java Socket |
| WebSocket | IotWebSocketDataRuleAction | IotDataSinkWebSocketConfig | OkHttp WebSocket |
| Redis | IotRedisRuleAction | IotDataSinkRedisConfig | Redisson（RedisTemplate），支持 6 种数据结构 |
| Kafka | IotKafkaDataRuleAction | IotDataSinkKafkaConfig | Spring Kafka |
| RabbitMQ | IotRabbitMQDataRuleAction | IotDataSinkRabbitMQConfig | RabbitMQ Java Client |
| RocketMQ | IotRocketMQDataRuleAction | IotDataSinkRocketMQConfig | RocketMQ Client |

TODO @芋艿：还有部分 db、mqtt 的流转，等待实现。

[上一篇：场景联动](#article-020) · [下一篇：告警配置](#article-022) · [返回目录](#目录)

---

<a id="article-022"></a>

## 22. 告警配置

原文：[告警配置](https://cloud.iocoder.cn/iot/alert-config/)

推荐阅读：

- [《阿里云物联网平台 —— 告警中心》](https://help.aliyun.com/zh/iot/user-guide/alerting-center)
- [《JetLinks —— 告警中心》](https://doc.jetlinks.cn/Best_practices/Alarm_Center.html)
- [《FastBee —— 告警管理》](https://fastbee.cn/doc/manual/alert.html)

告警模块，由 `my-music-module-iot` 后端模块的 `alert` 包实现，主要有告警配置、告警记录两个功能：

- 告警配置：定义"什么情况需要告警、通知谁"
- 告警记录：保存每次告警的详细信息

它需要和 [《场景联动》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-020) 配合使用：场景联动规则中的"告警触发"动作会根据告警配置创建告警记录，"告警恢复"动作会批量处理未处理的告警记录。关于告警触发和告警恢复动作，详见 [《场景联动》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-020) 的「1.1.2 动作（Action）」小节。

<a id="article-022-_1-告警"></a>

### 1. 告警

告警由两部分组成：**告警配置**（定义告警规则和通知方式）和**告警记录**（保存每次告警的详细信息）。

![表关系](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-022-_1-1-告警配置"></a>

#### 1.1 告警配置

告警配置，由 IotAlertConfigController 提供接口。定义告警级别、关联的场景规则、接收人和通知方式。

<a id="article-022-_1-1-1-表结构"></a>

##### 1.1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_alert_config` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '配置编号',
  `name` varchar(255) NOT NULL DEFAULT '' COMMENT '配置名称',
  `description` varchar(500) DEFAULT NULL COMMENT '配置描述',

  `level` tinyint NOT NULL COMMENT '告警级别',

  `status` tinyint NOT NULL DEFAULT '0' COMMENT '配置状态',

  `scene_rule_ids` varchar(500) DEFAULT NULL COMMENT '关联的场景联动规则编号数组',

  `receive_user_ids` varchar(500) DEFAULT NULL COMMENT '接收的用户编号数组',
  `receive_types` varchar(255) DEFAULT NULL COMMENT '接收的类型数组',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 告警配置表';
```

① `name`、`description`：告警配置的基本信息，用于展示。

② `level`：告警级别，使用数据字典 `iot_alert_level`，目前有 INFO（信息）、WARN（警告）、ERROR（错误）三个级别。（仅展示，无特殊逻辑）

③ `status`：配置状态，参见 CommonStatusEnum 枚举。只有开启状态的配置，才会在场景联动触发时创建告警记录。

④ `scene_rule_ids`：关联的场景联动规则编号数组，使用 LongListTypeHandler 存储。一个告警配置可以关联多个场景规则。

⑤ `receive_user_ids`：接收用户编号数组，关联系统用户表。`receive_types`：接收方式数组，使用 IntegerListTypeHandler 存储，参见 IotAlertReceiveTypeEnum 枚举。

<a id="article-022-_1-1-2-管理后台"></a>

##### 1.1.2 管理后台

① 对应 [IoT 物联网 -> 告警中心 -> 告警配置] 菜单，由 IotAlertConfigController 提供接口，对应前端项目的 `@/views/iot/alert/config` 目录。

![管理后台 - 告警配置列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE/%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE%E5%88%97%E8%A1%A8.png)

② 点击【新增】按钮，弹出新增告警配置对话框。

![管理后台 - 创建告警配置](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE/%E5%88%9B%E5%BB%BA%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE.png)

<a id="article-022-_1-2-告警记录"></a>

#### 1.2 告警记录

告警记录，由 IotAlertRecordController 提供接口。每当场景联动规则触发"告警触发"动作时，系统会自动创建一条告警记录。

<a id="article-022-_1-2-1-表结构"></a>

##### 1.2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_alert_record` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '记录编号',

  `config_id` bigint NOT NULL COMMENT '告警配置编号',
  `config_name` varchar(255) NOT NULL DEFAULT '' COMMENT '告警名称',
  `config_level` tinyint NOT NULL COMMENT '告警级别',

  `scene_rule_id` bigint NOT NULL COMMENT '场景规则编号',

  `product_id` bigint DEFAULT NULL COMMENT '产品编号',
  `device_id` bigint DEFAULT NULL COMMENT '设备编号',

  `device_message` text COMMENT '触发的设备消息（JSON 格式）',

  `process_status` bit(1) NOT NULL DEFAULT b'0' COMMENT '是否处理',
  `process_remark` varchar(500) DEFAULT NULL COMMENT '处理结果',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT 告警记录表';
```

① `config_id`、`config_name`、`config_level`：告警配置信息。冗余存储了名称和级别，这样即使告警配置被修改，历史告警记录的信息仍然保持不变。

② `scene_rule_id`：触发该告警的场景联动规则编号，关联 `iot_scene_rule` 表的 `id` 字段。

③ `product_id`、`device_id`：触发设备的产品编号和设备编号，方便按设备维度查询告警记录。

④ `device_message`：触发的设备消息，JSON 格式存储完整的 IotDeviceMessage 对象，记录告警触发时的设备数据现场。使用 JacksonTypeHandler 进行序列化/反序列化。

⑤ `process_status`：处理状态，是否处理。`process_remark`：处理结果描述，由处理人填写。

---

> ① 告警记录的创建流程：场景联动规则触发 → IotAlertTriggerSceneRuleAction 执行 → 查询关联的告警配置 → 为每个配置创建告警记录。具体可见 IotAlertTriggerSceneRuleAction 的 `#execute(...)` 方法。
>
>
>
> ② 告警恢复流程：场景联动规则触发"告警恢复"动作 → IotAlertRecoverSceneRuleAction 执行 → 查询未处理的告警记录 → 批量标记为已处理。具体可见 IotAlertRecoverSceneRuleAction 的 `#execute(...)` 方法。

<a id="article-022-_1-2-2-管理后台"></a>

##### 1.2.2 管理后台

① 对应 [IoT 物联网 -> 告警中心 -> 告警记录] 菜单，由 IotAlertRecordController 提供接口，对应前端项目的 `@/views/iot/alert/record` 目录。

![管理后台 - 告警记录列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE/%E5%91%8A%E8%AD%A6%E8%AE%B0%E5%BD%95%E5%88%97%E8%A1%A8.png)

② 点击操作列的【处理】按钮，弹出输入框输入处理原因，即可将告警标记为已处理。

![管理后台 - 处理告警](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE/%E5%A4%84%E7%90%86%E5%91%8A%E8%AD%A6.png)

<a id="article-022-_2-快速上手"></a>

### 2. 快速上手

以内置的 id 为 25 的 [演示设备](http://127.0.0.1/iot/device/detail/25) 为例，演示如何配置告警：当设备上报的 `height` 属性大于 2000 时触发告警，并通知管理员。

<a id="article-022-_2-1-步骤一-创建场景联动规则"></a>

#### 2.1 步骤一：创建场景联动规则

告警需要先有场景联动规则，再由告警配置去关联它。进入 [IoT 物联网 -> 规则引擎 -> 场景联动]，点击【新增】按钮创建一条规则，配置如下：

> 系统已预设了一条名为"高度超标触发告警"的演示规则，可直接用于体验，跳过本步骤。

![快速上手 - 场景联动规则](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE/%E5%BF%AB%E9%80%9F%E4%B8%8A%E6%89%8B-%E5%9C%BA%E6%99%AF%E8%81%94%E5%8A%A8%E8%A7%84%E5%88%99.png)

- 触发器：物模型属性上报 → 演示产品 → 全部设备 → `height` > `2000`
- 执行动作：告警触发 → 关联"高度超标告警"配置

<a id="article-022-_2-2-步骤二-创建告警配置"></a>

#### 2.2 步骤二：创建告警配置

进入 [IoT 物联网 -> 告警中心 -> 告警配置]，点击【新增】按钮创建一条告警配置，配置如下：

> 系统已预设了一条名为"高度超标告警"的演示配置，可直接用于体验，跳过本步骤。

![快速上手 - 告警配置示例](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE/%E5%BF%AB%E9%80%9F%E4%B8%8A%E6%89%8B-%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE.png)

- 告警级别：ERROR（错误）
- 关联场景规则：高度超标触发告警
- 接收用户：管理员
- 接收方式：站内信（任选一种或多种即可）

<a id="article-022-_2-3-步骤三-测试验证"></a>

#### 2.3 步骤三：测试验证

> 【可选】如需调试，可在 IotAlertTriggerSceneRuleAction 的 `#execute(...)` 方法打断点，验证告警记录是否被创建。

① 使用设备管理的"模拟设备"功能，模拟演示设备上报 `height` 属性值为 `2500`（大于 2000）。

![快速上手 - 模拟设备上报属性](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE/%E5%BF%AB%E9%80%9F%E4%B8%8A%E6%89%8B-%E6%A8%A1%E6%8B%9F%E8%AE%BE%E5%A4%87.png)

② 进入 [IoT 物联网 -> 告警中心 -> 告警记录]，可以看到新生成了一条告警记录，告警级别为 ERROR，说明告警触发成功。

![快速上手 - 告警记录](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E5%91%8A%E8%AD%A6%E9%85%8D%E7%BD%AE/%E5%BF%AB%E9%80%9F%E4%B8%8A%E6%89%8B-%E5%91%8A%E8%AD%A6%E8%AE%B0%E5%BD%95.png)

[上一篇：数据流转](#article-021) · [下一篇：OTA 固件升级](#article-023) · [返回目录](#目录)

---

<a id="article-023"></a>

## 23. OTA 固件升级

原文：[OTA 固件升级](https://cloud.iocoder.cn/iot/ota/)

推荐阅读：

- [《阿里云物联网平台 —— OTA 升级概述》](https://help.aliyun.com/zh/iot/user-guide/ota-upgrade-overview)
- [《阿里云物联网平台 —— OTA 升级》](https://help.aliyun.com/zh/iot/user-guide/ota-update)

OTA（Over-the-Air）固件升级模块，由 `my-music-module-iot` 后端模块的 `ota` 包实现。它支持对设备进行远程固件升级，包括固件版本管理、升级任务下发、设备升级进度追踪等功能。例如：

- 上传新版固件，批量升级产品下的所有设备
- 选择指定设备进行定向升级，实时查看每台设备的升级进度

OTA 固件升级主要由固件管理、升级任务、升级记录三部分组成。如下图所示：

![OTA 固件升级](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/OTA%E5%9B%BA%E4%BB%B6%E5%8D%87%E7%BA%A7/%E8%A1%A8%E5%85%B3%E7%B3%BB.png)

<a id="article-023-_1-固件管理"></a>

### 1. 固件管理

固件管理，由 IotOtaFirmwareController 提供接口。每个固件关联一个产品，包含版本号和固件文件。

<a id="article-023-_1-1-表结构"></a>

#### 1.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_ota_firmware` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '固件编号',
  `name` varchar(128) NOT NULL COMMENT '固件名称',
  `description` varchar(512) DEFAULT '' COMMENT '固件描述',

  `version` varchar(64) NOT NULL COMMENT '版本号',

  `product_id` bigint NOT NULL COMMENT '产品编号',

  `file_url` varchar(1024) NOT NULL COMMENT '固件文件 URL',
  `file_size` bigint NOT NULL COMMENT '固件文件大小',
  `file_digest_algorithm` varchar(32) NOT NULL COMMENT '固件文件签名算法',
  `file_digest_value` varchar(256) NOT NULL COMMENT '固件文件签名结果',

  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT OTA 固件表';
```

① `name`、`description`：固件的基本信息，用于展示。

② `version`：固件版本号。同一产品下，版本号唯一，不允许重复。

③ `product_id`：关联的产品编号，表示该固件适用于哪个产品。创建后不可修改。

④ `file_url`：固件文件的下载地址。创建固件时上传文件，系统自动存储并生成 URL。`file_size`：固件文件大小（字节）。由系统在创建时自动计算。

`file_digest_algorithm`、`file_digest_value`：文件签名算法和签名值。目前使用 MD5 算法，创建时自动计算，用于设备端校验固件完整性。

<a id="article-023-_1-2-管理后台-列表"></a>

#### 1.2 管理后台（列表）

对应 [IoT 物联网 -> 运维管理 -> OTA 固件] 菜单，对应前端项目的 `@/views/iot/ota/firmware` 目录。

![固件管理 - 固件列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/OTA%E5%9B%BA%E4%BB%B6%E5%8D%87%E7%BA%A7/%E5%9B%BA%E4%BB%B6%E5%88%97%E8%A1%A8.png)

<a id="article-023-_1-3-管理后台-创建-编辑"></a>

#### 1.3 管理后台（创建/编辑）

① 点击【新增】按钮，弹出表单对话框。

![固件管理 - 创建固件](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/OTA%E5%9B%BA%E4%BB%B6%E5%8D%87%E7%BA%A7/%E5%88%9B%E5%BB%BA%E5%9B%BA%E4%BB%B6.png)

② **编辑固件**时，仅可修改固件名称和固件描述，版本号和固件文件为只读展示。

<a id="article-023-_1-4-管理后台-详情"></a>

#### 1.4 管理后台（详情）

在固件列表点击【详情】按钮，进入固件详情页。

![固件管理 - 固件详情](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/OTA%E5%9B%BA%E4%BB%B6%E5%8D%87%E7%BA%A7/%E5%9B%BA%E4%BB%B6%E8%AF%A6%E6%83%85.png)

<a id="article-023-_2-升级任务"></a>

### 2. 升级任务

升级任务，由 IotOtaTaskController 提供接口。每个任务关联一个固件，指定设备升级范围，并跟踪整体升级进度。

<a id="article-023-_2-1-表结构"></a>

#### 2.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_ota_task` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT COMMENT '任务编号',
  `name` varchar(255) NOT NULL COMMENT '任务名称',
  `description` varchar(1000) DEFAULT NULL COMMENT '任务描述',

  `firmware_id` bigint unsigned NOT NULL COMMENT '固件编号',

  `status` tinyint unsigned NOT NULL DEFAULT '0' COMMENT '任务状态',

  `device_scope` tinyint unsigned NOT NULL DEFAULT '0' COMMENT '设备升级范围',

  `device_total_count` int unsigned NOT NULL DEFAULT '0' COMMENT '设备总数',
  `device_success_count` int unsigned NOT NULL DEFAULT '0' COMMENT '设备成功数量',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT OTA 升级任务表';
```

① `name`、`description`：任务的基本信息。同一固件下，任务名称不允许重复。

② `firmware_id`：关联的固件编号。

③ `status`：任务状态，参见 IotOtaTaskStatusEnum 枚举：

| 状态 | 说明 |
| --- | --- |
| 进行中 | 任务正在执行，设备陆续升级中 |
| 已结束 | 所有设备都已完成升级（成功/失败/取消） |
| 已取消 | 任务被管理员手动取消 |

④ `device_scope`：设备升级范围，参见 IotOtaTaskDeviceScopeEnum 枚举：

| 范围 | 说明 |
| --- | --- |
| 全部设备 | 升级该产品下的所有设备 |
| 指定设备 | 仅升级选中的设备 |

⑤ `device_total_count`、`device_success_count`：设备总数和升级成功数量，用于展示升级进度。

<a id="article-023-_2-2-管理后台-列表-创建"></a>

#### 2.2 管理后台（列表 & 创建）

① 升级任务列表嵌套在固件详情页中，对应前端项目的 `@/views/iot/ota/task/OtaTaskList.vue` 组件。

![升级任务 - 任务列表](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/OTA%E5%9B%BA%E4%BB%B6%E5%8D%87%E7%BA%A7/%E4%BB%BB%E5%8A%A1%E5%88%97%E8%A1%A8.png)

② 点击【新增任务】按钮，弹出创建表单：

![升级任务 - 创建任务](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/OTA%E5%9B%BA%E4%BB%B6%E5%8D%87%E7%BA%A7/%E5%88%9B%E5%BB%BA%E4%BB%BB%E5%8A%A1.png)

提示：

创建任务时，系统会自动过滤掉已经是目标固件版本的设备，以及正在进行其他升级的设备。如果过滤后没有可升级的设备，创建会失败。

<a id="article-023-_2-3-管理后台-详情"></a>

#### 2.3 管理后台（详情）

在任务列表点击【详情】按钮，弹出任务详情对话框。

![升级任务 - 任务详情](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/OTA%E5%9B%BA%E4%BB%B6%E5%8D%87%E7%BA%A7/%E4%BB%BB%E5%8A%A1%E8%AF%A6%E6%83%85.png)

<a id="article-023-_3-升级记录"></a>

### 3. 升级记录

升级记录，由 IotOtaTaskRecordController 提供接口。每条记录对应一台设备在某个任务中的升级状态。

<a id="article-023-_3-1-表结构"></a>

#### 3.1 表结构

> 省略 creator/create_time/updater/update_time/deleted/tenant_id 等通用字段

```sql
CREATE TABLE `iot_ota_task_record` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT COMMENT '记录编号',

  `firmware_id` bigint unsigned NOT NULL COMMENT '固件编号',
  `task_id` bigint unsigned NOT NULL COMMENT '任务编号',
  `device_id` bigint unsigned NOT NULL COMMENT '设备编号',
  `from_firmware_id` bigint unsigned DEFAULT NULL COMMENT '来源固件编号',

  `status` tinyint unsigned NOT NULL DEFAULT '0' COMMENT '升级状态',

  `progress` tinyint unsigned NOT NULL DEFAULT '0' COMMENT '升级进度（0-100）',
  `description` varchar(500) DEFAULT NULL COMMENT '升级进度描述',

  PRIMARY KEY (`id`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='IoT OTA 升级任务记录表';
```

① `firmware_id`、`task_id`、`device_id`：关联的固件、任务和设备编号。`from_firmware_id`：设备升级前的固件版本编号，用于记录"从哪个版本升级"。

② `status`：升级状态，参见 IotOtaTaskRecordStatusEnum 枚举：

| 状态 | 说明 |
| --- | --- |
| 待升级 | 记录已创建，等待推送 |
| 已推送 | 升级消息已推送给设备 |
| 升级中 | 设备正在下载/安装固件 |
| 升级成功 | 设备升级完成 |
| 升级失败 | 设备升级失败 |
| 已取消 | 升级被管理员取消 |

③ `progress`：升级进度百分比（0-100），由设备上报更新。`description`：升级进度描述，记录升级过程中的状态说明。取消时会记录取消原因。

<a id="article-023-_3-2-状态流转"></a>

#### 3.2 状态流转

设备升级状态的流转路径如下：

```text
待升级 → 已推送 → 升级中 → 升级成功
                      → 升级失败

待升级/已推送/升级中 → 已取消【管理员手动取消】
```

| 流转 | 触发方式 | 说明 |
| --- | --- | --- |
| 待升级 → 已推送 | 定时任务自动 | IotOtaUpgradeJob 扫描待升级记录，向在线设备推送升级消息 |
| 已推送 → 升级中 | 设备消息回调 | 设备收到推送后开始下载固件，通过消息回调上报状态 |
| 升级中 → 升级成功 | 设备消息回调 | 设备升级完成后上报，系统自动更新设备的固件版本号 |
| 升级中 → 升级失败 | 设备消息回调 | 设备升级失败后上报最终状态 |
| 待升级/已推送/升级中 → 已取消 | 管理员手动取消 | 管理员在任务进行中，手动取消设备的升级 |

提示：

当一个任务下的所有设备记录都不再是"进行中"状态（待升级/已推送/升级中）时，任务状态会自动从"进行中"变为"已结束"。

<a id="article-023-_4-设备消息"></a>

### 4. 设备消息

OTA 升级过程中，平台与设备之间通过消息进行通信。下面以 MQTT 协议为例，说明涉及的两个 Topic：

| 方向 | 说明 | Method | MQTT Topic | 消息格式 |
| --- | --- | --- | --- | --- |
| 平台 → 设备 | 「4.1 平台推送升级消息」 | `thing.ota.upgrade` | `/sys/{productKey}/{deviceName}/thing/ota/upgrade` | IotDeviceOtaUpgradeReqDTO |
| 设备 → 平台 | 「4.2 设备上报升级进度」 | `thing.ota.progress` | `/sys/{productKey}/{deviceName}/thing/ota/progress` | IotDeviceOtaProgressReqDTO |

> 参见 IotDeviceMessageMethodEnum 枚举中的 `OTA_UPGRADE` 和 `OTA_PROGRESS`。Topic DTO 位于 `my-music-module-iot-core` 模块的 `core/topic/ota` 包下。

<a id="article-023-_4-1-平台推送升级消息"></a>

#### 4.1 平台推送升级消息

平台通过 IotOtaUpgradeJob 定时扫描待升级记录，对在线设备推送升级消息。消息经由平台 → 网关 → MQTT Broker → 设备。

消息的 `params` 数据结构如下：

```json
{
    "version": "1.0.2",
    "fileUrl": "https://example.com/firmware/v1.0.2.bin",
    "fileSize": 1048576,
    "fileDigestAlgorithm": "MD5",
    "fileDigestValue": "d41d8cd98f00b204e9800998ecf8427e"
}
```

| 字段 | 说明 |
| --- | --- |
| `version` | 目标固件版本号 |
| `fileUrl` | 固件文件下载地址 |
| `fileSize` | 固件文件大小（字节） |
| `fileDigestAlgorithm` | 文件签名算法（目前为 MD5） |
| `fileDigestValue` | 文件签名值，用于设备端校验固件完整性 |

<a id="article-023-_4-2-设备上报升级进度"></a>

#### 4.2 设备上报升级进度

设备收到升级消息后，开始下载固件并安装。在升级过程中，设备通过 MQTT → 网关 → 平台上报升级进度。

消息的 `params` 数据结构如下：

```json
{
    "version": "1.0.2",
    "status": 20,
    "progress": 75,
    "description": "downloading firmware..."
}
```

| 字段 | 说明 |
| --- | --- |
| `version` | 正在升级的固件版本号 |
| `status` | 升级状态，参见 IotOtaTaskRecordStatusEnum 枚举 |
| `progress` | 升级进度百分比（0-100） |
| `description` | 升级进度描述（可选） |

平台收到设备上报的进度消息后，由 IotDeviceMessageServiceImpl 路由到 IotOtaTaskRecordService 的 `#updateOtaRecordProgress(...)` 方法进行处理：更新升级记录的状态和进度，升级成功时自动更新设备固件版本号，并检查任务是否全部完成。

[上一篇：告警配置](#article-022) · [下一篇：移动端 IoT 物联网](#article-024) · [返回目录](#目录)

---

<a id="article-024"></a>

## 24. 移动端 IoT 物联网

原文：[移动端 IoT 物联网](https://cloud.iocoder.cn/iot/mobile/)

友情提示

本文讲解 my-music 移动端（uni-app 版）的 IoT 物联网，重点说清楚两件事：IoT 模块**已经提供手机端**、当前支持的**主要功能**。

- 仓库：[https://github.com/my-musiccode/my-music-ui-admin-uniapp](https://github.com/my-musiccode/my-music-ui-admin-uniapp)，基于 `uni-app` + `Vue3` + `wot-ui` 实现，支持 H5、微信小程序等多端。
- 后端：复用 PC 端同一套 `my-music-module-iot` 模块与 `/iot/**` 接口，移动端只是换了一层 UI。

<a id="article-024-_1-移动端功能"></a>

### 1. 移动端功能

- 设备接入：产品、设备、产品分类、设备分组、产品物模型。
- 规则引擎：场景联动、数据流转。
- 告警与运维：告警配置、告警记录、OTA 固件，以及 IoT 首页统计。

![IoT 移动端](https://cloud.iocoder.cn/img/IoT%E6%89%8B%E5%86%8C/%E7%A7%BB%E5%8A%A8%E7%AB%AF/%E5%B7%A5%E4%BD%9C%E5%8F%B0.png)

<a id="article-024-_2-启动与发布"></a>

### 2. 启动与发布

- 启动：参考 [《快速启动【前端】》](01-%E8%90%8C%E6%96%B0%E5%BF%85%E8%AF%BB.md#article-006) 文档的「1.4 Vue3 + uni-app 版本」小节。
- 发布：参考 [《运行发布》](https://cloud.iocoder.cn/admin-uniapp/deploy) 文档。

启动完成后，在工作台选择「IoT 物联网」即可进入。

<a id="article-024-_3-代码位置"></a>

### 3. 代码位置

- 页面：`src/pages-iot/`、`src/pages-statistics/iot/`
- 接口：`src/api/iot/`

[上一篇：OTA 固件升级](#article-023) · [下一篇：设备网关合并部署](#article-025) · [返回目录](#目录)

---

<a id="article-025"></a>

## 25. 设备网关合并部署

原文：[设备网关合并部署](https://cloud.iocoder.cn/iot/gateway-embedded/)

默认情况下，设备网关（`my-music-module-iot-gateway`）是独立进程，需要单独启动，通过 Redis 等消息总线与 `iot-server` 通信，详见 [《设备接入（概述）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-009) 文档。

本文介绍的是**可选**的合并部署方式：把网关作为普通 jar 引入 `my-music-module-iot-server`，由 `iot-server` 一个进程同时运行 IoT 业务和网关。适合开发调试、设备量不大的场景。

前置说明：

- 先按照 [《功能开启》](https://cloud.iocoder.cn/iot/build) 文档，开启 IoT 模块、导入 SQL、搭建时序数据库，确认 IoT 功能正常。
- 原有的数据库、Redis、Nacos 等业务配置保持不变。

<a id="article-025-_1-第一步-引入网关依赖"></a>

### 1. 第一步，引入网关依赖

① 修改 `my-music-module-iot-server` 目录的 `pom.xml` 文件，取消 `my-music-module-iot-gateway` 依赖示例的注释（如果没有该示例，手动添加即可）。如下所示：

```xml
<!-- 可选：与 iot-server 合并部署时引入 gateway，并将网关配置合并至 iot-server 的 application.yaml，消息总线配置为 local。参见 https://t.zsxq.com/FtbO6 -->
<dependency>
    <groupId>cn.iocoder.cloud</groupId>
    <artifactId>my-music-module-iot-gateway</artifactId>
    <version>${revision}</version>
</dependency>
```

② 点击 IDEA 右上角的【Reload All Maven Projects】，刷新 Maven 依赖。

友情提示：

- 网关打包时，主 jar 是普通 jar，可以被 `my-music-module-iot-server` 依赖。
- 如果仍需独立运行网关，请使用 `my-music-module-iot-gateway-exec.jar` 可执行包。

<a id="article-025-_2-第二步-合并网关配置"></a>

### 2. 第二步，合并网关配置

从网关自身的 `application.yaml` 中，复制 `my-music.iot.gateway.token`、`my-music.iot.gateway.protocols` 两部分，合并到 `my-music-module-iot-server` 已有的 `application.yaml` 中；同时把 `my-music.iot.message-bus.type` 改为 `local`。

下面以只开启 MQTT 协议为例，最小配置如下：

```yaml
my-music:
  iot:
    storage:
      type: tdengine # 原有配置，保持不变
    message-bus:
      type: local # 消息总线的类型：合并部署时，改为 local
    # 网关配置
    gateway:
      # 设备 Token 配置
      token:
        secret: my-musicIotGatewayTokenSecret123456789 # Token 密钥，至少32位
        expiration: 7d
      # 协议实例列表
      protocols:
        - id: mqtt-json
          enabled: true                    # 是否启用
          protocol: mqtt                   # 协议类型
          port: 1883                       # 监听端口
          serialize: json                  # 序列化方式
          mqtt:
            max-message-size: 8192         # 最大消息大小（字节）
            connect-timeout-seconds: 60    # 连接超时时间（秒）
```

友情提示：

- 合并到**已有的** `my-music.iot` 节点下，不要再新增一个 `my-music:` 或 `iot:` 根键，原有的 `storage` 等配置保留。
- **不要**复制网关的 `spring.application.name`、`server`、Redis、Kafka、RocketMQ 等应用级配置，`iot-server` 仍使用自己的配置。
- **不需要**复制 `my-music.iot.gateway.rpc`。合并部署时，网关直接调用本进程内的设备 API，不走 HTTP 远程调用。
- 其它协议（HTTP、TCP、EMQX 等），按需从网关的 `application.yaml` 中复制对应的 `protocols` 项，并设置 `enabled: true`。

<a id="article-025-_3-第三步-启动项目"></a>

### 3. 第三步，启动项目

只需要运行 `my-music-module-iot-server` 的 IoTServerApplication 启动类（其它服务照常启动），**不需要**再启动 IotGatewayServerApplication。

- `iot-server` 的 HTTP 端口保持不变（默认 48091）。
- MQTT 的 1883 端口，是网关额外监听的协议端口。

启动后，在日志中确认以下两点：

① 创建了 Local 消息总线，日志包含 `[iotLocalMessageBus][创建 IoT Local 消息总线]`。

② MQTT 协议启动成功，日志包含 `[start][IoT MQTT 协议 mqtt-json 启动成功，端口：1883，...]`。

<a id="article-025-_4-第四步-验证收发"></a>

### 4. 第四步，验证收发

按照 [《设备接入（MQTT 协议）》](18-IoT%20%E7%89%A9%E8%81%94%E7%BD%91%E6%89%8B%E5%86%8C.md#article-011) 文档的「手工测试」步骤进行验证：

① 在管理后台创建产品、设备（或使用内置的演示设备）。

② 使用 MQTTX 等客户端，以设备三元组连接 `127.0.0.1:1883`，确认管理后台的设备状态变为「在线」。

③ 上报属性，在管理后台的设备详情中查看属性数据、设备消息。

④ 在管理后台发送属性设置、服务调用，确认设备订阅的 `/sys/{productKey}/{deviceName}/#` 主题收到下行消息。

注意：

设备连接的是协议端口（MQTT 为 1883），不是 API 网关的 48080 端口，也不是 `iot-server` 的 48091 端口，不要连错。

<a id="article-025-_5-原理说明"></a>

### 5. 原理说明

① `local` 消息总线基于 Spring Event，在同一个 JVM 内同步投递消息。合并部署省掉的只是 IoT 消息总线依赖的 Redis / RocketMQ / Kafka 等消息中间件，业务的缓存、设备状态等仍然使用原有的 Redis。

② 如果网关和 `iot-server` 分属不同进程（例如仍有独立部署的网关），两端都必须配置相同的 `redis` 等跨进程消息总线，**不能**两边都使用 `local`。

③ 网关和 `iot-server` 中同名的 Service 已经使用不同的 Bean 名称，无需新增 Bean 覆盖配置，也不需要新增 profile 或 `spring.config.import`。

[上一篇：移动端 IoT 物联网](#article-024) · [返回目录](#目录)

