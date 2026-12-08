# 前端手册 Vben 5.x

来源：[my-music-cloud 开发指南](https://cloud.iocoder.cn/)

整理日期：2026-11-03。按原站主题内文章顺序整理；图片与附件保留原站链接，联网查看。版权归原作者所有。

[返回总目录](README.md)

## 目录

1. [开发规范](#article-001)
2. [菜单路由](#article-002)
3. [图标、主题、国际化](#article-003)
4. [字典数据](#article-004)
5. [系统组件](#article-005)
6. [通用方法](#article-006)
7. [配置读取](#article-007)
8. [IDE 调试](#article-008)
9. [代码格式化](#article-009)


---

<a id="article-001"></a>

## 1. 开发规范

原文：[开发规范](https://cloud.iocoder.cn/vben5/dev-spec/)

本项目基于 [Vben Admin 5.x](https://github.com/vbenjs/vue-vben-admin) 进行二次开发，采用 Vue 3 + TypeScript + Vite 技术栈，支持 Ant Design Vue（antd）、Element Plus（ele）、Naive 等主流 UI 库。

官方文档

强烈建议先阅读 Vben Admin 官方文档，了解框架的基础概念和使用方式：

- [《关于 Vben Admin》](https://doc.vben.pro/guide/introduction/vben.html) - 了解框架特点、浏览器支持、如何参与贡献等
- [《为什么选择我们?》](https://doc.vben.pro/guide/introduction/why.html) - 了解框架历程、单元测试、代码质量与规范等
- [《基础概念》](https://doc.vben.pro/guide/essentials/concept.html) - 了解大仓、应用、包、别名等核心概念
- [《本地开发》](https://doc.vben.pro/guide/essentials/development.html) - 了解如何启动和开发项目
- [《配置》](https://doc.vben.pro/guide/essentials/settings.html) - 了解环境变量配置、生产环境动态配置、偏好设置等

<a id="article-001-_0-实战案例"></a>

### 0. 实战案例

本小节，提供大家开发管理后台的功能时，最常用的分页列表、树形列表、新增与修改的表单弹窗、详情表单弹窗的实战案例。

<a id="article-001-_0-1-分页列表"></a>

#### 0.1 分页列表

可参考 [系统管理 -> 岗位管理] 菜单：

| 文件类型 | antd 版本 | ele 版本 |
| --- | --- | --- |
| API 接口 | [`apps/web-antd/src/api/system/post/index.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/api/system/post/index.ts) | [`apps/web-ele/src/api/system/post/index.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/api/system/post/index.ts) |
| 列表界面 | [`apps/web-antd/src/views/system/post/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/post/index.vue) | [`apps/web-ele/src/views/system/post/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/post/index.vue) |
| 表单界面 | [`apps/web-antd/src/views/system/post/modules/form.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/post/modules/form.vue) | [`apps/web-ele/src/views/system/post/modules/form.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/post/modules/form.vue) |
| 数据配置 | [`apps/web-antd/src/views/system/post/data.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/post/data.ts) | [`apps/web-ele/src/views/system/post/data.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/post/data.ts) |

为什么界面拆成列表和表单两个 Vue 文件？

每个 Vue 文件，只实现一个功能，更简洁，维护性更好，Git 代码冲突概率低。

具体可见本文的「3.3 页面级组件」。

其中，`data.ts` 用于定义表格列配置、搜索表单配置、新增/修改表单配置等，将配置与业务逻辑分离，提高代码可维护性。整体结构，如下图所示：

![岗位管理代码结构](https://cloud.iocoder.cn/img/Vben5/%E5%BC%80%E5%8F%91%E8%A7%84%E8%8C%83/schema.png)

- [Vben Vxe Table 表格](https://doc.vben.pro/components/common-ui/vben-vxe-table.html)
- [Vben Form 表单](https://doc.vben.pro/components/common-ui/vben-form.html)
- [Vben Modal 模态框](https://doc.vben.pro/components/common-ui/vben-modal.html)

---

另外，项目在 `src/adapter` 目录下对表单和表格进行了扩展配置：

| 文件类型 | antd 版本 | ele 版本 |
| --- | --- | --- |
| 表单适配器 | [`apps/web-antd/src/adapter/form.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/adapter/form.ts) | [`apps/web-ele/src/adapter/form.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/adapter/form.ts) |
| 表格适配器 | [`apps/web-antd/src/adapter/vxe-table.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/adapter/vxe-table.ts) | [`apps/web-ele/src/adapter/vxe-table.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/adapter/vxe-table.ts) |

① `form.ts` 中定义了自定义校验规则，可在表单 Schema 的 `rules` 属性中使用：

- `required` - 输入项必填校验
- `selectRequired` - 选择项必填校验
- `mobile` - 手机号格式校验（非必填）
- `mobileRequired` - 手机号格式校验（必填）

② `vxe-table.ts` 中定义了自定义单元格渲染器和格式化器：

单元格渲染器（`cellRender`）：

- `CellImage` - 图片渲染
- `CellImages` - 多图片渲染
- `CellLink` - 链接按钮
- `CellTag` - 标签渲染
- `CellTags` - 多标签渲染
- `CellDict` - 字典标签渲染，如 `cellRender: { name: 'CellDict', props: { type: 'system_user_sex' } }`
- `CellSwitch` - 开关渲染，支持异步切换
- `CellOperation` - 操作按钮渲染，如 `cellRender: { name: 'CellOperation', options: ['edit', 'delete'] }`

格式化器（`formatter`）：

- `formatPast2` - 相对时间格式化（如"3 天前"）
- `formatAmount3` - 数量格式化，保留 3 位小数
- `formatAmount2` - 数量格式化，保留 2 位小数
- `formatFenToYuanAmount` - 分转元格式化
- `formatFileSize` - 文件大小格式化

<a id="article-001-_0-2-树形列表"></a>

#### 0.2 树形列表

可参考 [系统管理 -> 部门管理] 菜单：

| 文件类型 | antd 版本 | ele 版本 |
| --- | --- | --- |
| API 接口 | [`apps/web-antd/src/api/system/dept/index.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/api/system/dept/index.ts) | [`apps/web-ele/src/api/system/dept/index.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/api/system/dept/index.ts) |
| 列表界面 | [`apps/web-antd/src/views/system/dept/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/dept/index.vue) | [`apps/web-ele/src/views/system/dept/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/dept/index.vue) |
| 表单界面 | [`apps/web-antd/src/views/system/dept/modules/form.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/dept/modules/form.vue) | [`apps/web-ele/src/views/system/dept/modules/form.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/dept/modules/form.vue) |
| 数据配置 | [`apps/web-antd/src/views/system/dept/data.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/dept/data.ts) | [`apps/web-ele/src/views/system/dept/data.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/dept/data.ts) |

<a id="article-001-_0-3-详情弹窗"></a>

#### 0.3 详情弹窗

可参考 [基础设施 -> API 日志 -> 访问日志] 菜单：

| 文件类型 | antd 版本 | ele 版本 |
| --- | --- | --- |
| 列表界面 | [`apps/web-antd/src/views/infra/apiAccessLog/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/infra/apiAccessLog/index.vue) | [`apps/web-ele/src/views/infra/apiAccessLog/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/infra/apiAccessLog/index.vue) |
| 详情弹窗 | [`apps/web-antd/src/views/infra/apiAccessLog/modules/detail.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/infra/apiAccessLog/modules/detail.vue) | [`apps/web-ele/src/views/infra/apiAccessLog/modules/detail.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/infra/apiAccessLog/modules/detail.vue) |
| 数据配置 | [`apps/web-antd/src/views/infra/apiAccessLog/data.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/infra/apiAccessLog/data.ts) | [`apps/web-ele/src/views/infra/apiAccessLog/data.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/infra/apiAccessLog/data.ts) |

详情弹窗，使用 `useVbenModal` 和 `useDescription` 组合实现，`data.ts` 中通过 `useDetailSchema()` 定义详情字段的展示配置。

<a id="article-001-_1-view-页面"></a>

### 1. view 页面

在 [`apps/web-antd/src/views`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/views) 或 [`apps/web-ele/src/views`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/views) 目录下，每个模块对应一个目录，它的所有功能的 `.vue` 都放在该目录里。

![views 目录结构](https://cloud.iocoder.cn/img/Vben5/%E5%BC%80%E5%8F%91%E8%A7%84%E8%8C%83/views.png)

一般来说，一个路由对应一个 `index.vue` 文件，表单弹窗等组件放在 `modules` 子目录下。

<a id="article-001-_2-api-请求"></a>

### 2. api 请求

在 [`apps/web-antd/src/api`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/api) 目录下，每个模块对应一个目录，包含该模块的所有 API 文件。

![api 目录结构](https://cloud.iocoder.cn/img/Vben5/%E5%BC%80%E5%8F%91%E8%A7%84%E8%8C%83/api.png)

每个 API 文件通常包含：

- API 方法：调用 `requestClient` 发起对后端 RESTful API 的请求
- `interface` 类型：定义 API 的请求参数和返回结果的类型，对应后端的 VO 类型

<a id="article-001-_2-1-请求封装"></a>

#### 2.1 请求封装

项目使用 `@vben/request` 包进行请求封装，配置文件位于 [`apps/web-antd/src/api/request.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/api/request.ts)。

官方文档

详细的请求配置和使用方式，请参考：[服务端交互与数据 Mock](https://doc.vben.pro/guide/essentials/server.html)

请求封装中包含了以下核心功能：

- 租户支持：自动在请求头中添加 `tenant-id` 租户编号
- 访问令牌：自动在请求头中添加 `Authorization` Bearer Token
- 刷新令牌：当访问令牌过期时，自动使用 `refreshToken` 刷新令牌
- API 加密：支持请求数据加密和响应数据解密
- 错误处理：统一的错误消息提示和 401 未登录处理

<a id="article-001-_3-component-组件"></a>

### 3. component 组件

<a id="article-001-_3-1-全局组件"></a>

#### 3.1 全局组件

① Vben Admin 5.x 提供了丰富的通用组件，位于 `packages/effects/common-ui` 目录下，常用组件包括 VbenVxeTable（表格）、VbenForm（表单）、VbenModal（弹窗）等等。

② 每个 UI 库（antd、ele、naive）也有自己的全局组件，放在各自应用的 `src/components` 目录下，例如：

- antd 版本：[`apps/web-antd/src/components`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components)
- ele 版本：[`apps/web-ele/src/components`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components)

这些组件包括：字典标签（dict-tag）、文件上传（upload）、富文本编辑器（tinymce）、图片裁剪（cropper）等，可供整个应用使用。

---

更多说明，可见 [系统组件](https://cloud.iocoder.cn/vben5/component/) 文档。

<a id="article-001-_3-2-模块级组件"></a>

#### 3.2 模块级组件

每个模块可以有自己的 `components` 目录，用于存放可被该模块下多个页面复用的组件。例如：

| 组件目录 | antd 版本 | ele 版本 |
| --- | --- | --- |
| 部门组件 | [`apps/web-antd/src/views/system/dept/components`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/views/system/dept/components) | [`apps/web-ele/src/views/system/dept/components`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/views/system/dept/components) |
| 用户组件 | [`apps/web-antd/src/views/system/user/components`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/views/system/user/components) | [`apps/web-ele/src/views/system/user/components`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/views/system/user/components) |

<a id="article-001-_3-3-页面内组件"></a>

#### 3.3 页面内组件

每个页面的私有组件，放在 `views` 目录下对应页面的 `modules` 目录下，仅供当前页面使用，不对外暴露。

| 组件示例 | antd 版本 | ele 版本 |
| --- | --- | --- |
| 岗位表单 | [`apps/web-antd/src/views/system/post/modules/form.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/post/modules/form.vue) | [`apps/web-ele/src/views/system/post/modules/form.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/post/modules/form.vue) |
| 日志详情 | [`apps/web-antd/src/views/infra/apiAccessLog/modules/detail.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/infra/apiAccessLog/modules/detail.vue) | [`apps/web-ele/src/views/infra/apiAccessLog/modules/detail.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/infra/apiAccessLog/modules/detail.vue) |

<a id="article-001-_4-style-样式"></a>

### 4. style 样式

项目使用 [Tailwind CSS](https://tailwindcss.com/) 作为主要的样式方案，可参考如下文档：

- [《Vben 官方文档 —— 样式》](https://doc.vben.pro/guide/essentials/styles.html)
- [《Vben 官方文档 —— Tailwind CSS》](https://doc.vben.pro/guide/project/tailwindcss.html)

<a id="article-001-_5-项目规范"></a>

### 5. 项目规范

可参考 [《Vben 官方文档 —— 规范》](https://doc.vben.pro/guide/project/standard.html)

[下一篇：菜单路由](#article-002) · [返回目录](#目录)

---

<a id="article-002"></a>

## 2. 菜单路由

原文：[菜单路由](https://cloud.iocoder.cn/vben5/route/)

前端项目基于 Vben Admin 5.x 实现，它已经内置了路由、菜单、权限等功能。

官方文档

强烈建议先阅读 Vben Admin 官方文档，了解框架的基础概念和使用方式：

- [《路由和菜单》](https://doc.vben.pro/guide/essentials/route.html)
- [《权限》](https://doc.vben.pro/guide/in-depth/access.html)【项目采用“后端访问控制”】

<a id="article-002-_1-路由"></a>

### 1. 路由

项目的路由分为两种：静态路由、动态路由。

<a id="article-002-_1-1-静态路由"></a>

#### 1.1 静态路由

静态路由，是指在前端代码中直接定义的路由，不依赖后端接口返回。适用于一些固定的页面，如首页、个人中心等。

静态路由文件位于 `src/router/routes/modules` 目录下：

| 路由模块 | antd 版本 | ele 版本 |
| --- | --- | --- |
| 首页 | [`dashboard.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/routes/modules/dashboard.ts) | [`dashboard.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/router/routes/modules/dashboard.ts) |
| 系统管理 | [`system.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/routes/modules/system.ts) | [`system.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/router/routes/modules/system.ts) |
| 基础设施 | [`infra.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/routes/modules/infra.ts) | [`infra.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/router/routes/modules/infra.ts) |
| AI 大模型 | [`ai.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/routes/modules/ai.ts) | [`ai.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/router/routes/modules/ai.ts) |
| 工作流程 | [`bpm.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/routes/modules/bpm.ts) | [`bpm.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/router/routes/modules/bpm.ts) |
| CRM 系统 | [`crm.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/routes/modules/crm.ts) | [`crm.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/router/routes/modules/crm.ts) |
| 商城系统 | [`mall.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/routes/modules/mall.ts) | [`mall.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/router/routes/modules/mall.ts) |
| 会员系统 | [`member.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/routes/modules/member.ts) | [`member.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/router/routes/modules/member.ts) |
| 支付系统 | [`pay.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/routes/modules/pay.ts) | [`pay.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/router/routes/modules/pay.ts) |

<a id="article-002-_1-2-动态路由"></a>

#### 1.2 动态路由

动态路由，代表那些需要根据用户动态判断权限，并通过 [addRoutes](https://router.vuejs.org/guide/advanced/dynamic-routing.html#adding-routes) 动态添加的页面，如用户管理、角色管理等功能页面。

在用户登录成功后，会触发 [`@/store/auth.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/store/auth.ts) 的 `fetchUserInfo` 方法，请求后端的菜单 RESTful API 接口，获取用户**有权限**的菜单列表，并存储到 `accessStore` 中。

之后，[`@/router/access.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/access.ts) 的 `generateAccess` 方法，会将菜单转化为路由并动态添加。

友情提示：

1. 动态路由可以在 [系统管理 -> 菜单管理] 进行新增和修改操作，请求的后端 RESTful API 接口是 [`/admin-api/system/auth/get-permission-info`](https://github.com/YunaiV/ruoyi-vue-pro/blob/master/my-music-module-system/src/main/java/com.purple.music/module/system/controller/admin/auth/AuthController.java#L107-L110)
2. 动态路由使用 `import.meta.glob` 实现路由懒加载，参考 [`@/router/access.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/router/access.ts) 中的 `pageMap` 定义

<a id="article-002-_1-3-路由跳转"></a>

#### 1.3 路由跳转

使用 `useRouter` 的 `push` 方法，可以实现跳转到不同的页面。

```typescript
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const { push } = useRouter();

// 方式一：使用 path 跳转
push('/system/user');

// 方式二：使用 path 跳转，并设置 query 参数
push(`/bpm/process-instance/detail?id=${row.processInstance.id}`);

// 方式三（推荐）：使用 name 跳转，并设置 query、hash 参数
push({
  name: 'BpmProcessInstanceDetail',
  query: { id: row.processInstance.id },
  hash: '#task',
});

// 方式四：跳转到动态路由，并设置 params 参数
push({
  name: 'CrmCustomerDetail',
  params: { id: row.id },
});

// 页面中读取参数
const id = route.query.id;
const customerId = route.params.id;
const hash = route.hash;
```

推荐使用 `name` 方式跳转，因为 `path` 方式在路由路径变更时需要同步修改，而 `name` 方式更加稳定。

动态 `params` 需要先在路由 `path` 中声明参数占位符，例如 `customer/detail/:id`。如果只是给菜单配置固定的 `query` 参数，可参考 [2.2 新增菜单](21-%E5%89%8D%E7%AB%AF%E6%89%8B%E5%86%8C%20Vben%205.x.md#article-002-_2-2-新增菜单)。

<a id="article-002-_2-菜单管理"></a>

### 2. 菜单管理

项目的菜单在 [系统管理 -> 菜单管理] 进行管理，支持**无限**层级，提供目录、菜单、按钮三种类型。如下图所示：

![系统管理 -> 菜单管理](https://cloud.iocoder.cn/img/Vben5/%E8%8F%9C%E5%8D%95%E8%B7%AF%E7%94%B1/03.png)

菜单可在 [系统管理 -> 角色管理] 被分配给角色。如下图所示：

![系统管理 -> 角色管理](https://cloud.iocoder.cn/img/Vben5/%E8%8F%9C%E5%8D%95%E8%B7%AF%E7%94%B1/04.png)

<a id="article-002-_2-1-新增目录"></a>

#### 2.1 新增目录

① 大多数情况下，目录是作为菜单的【分类】：

![新增目录 —— 菜单的分类](https://cloud.iocoder.cn/img/Vben5/%E8%8F%9C%E5%8D%95%E8%B7%AF%E7%94%B1/05.png)

② 目录也提供实现【外链】的能力：

![新增目录 —— 外链](https://cloud.iocoder.cn/img/Vben5/%E8%8F%9C%E5%8D%95%E8%B7%AF%E7%94%B1/06.png)

注意，默认会在【新窗口】打开外链接！如果希望通过 iframe 内嵌打开，则可以在外链拼接上 `?_iframe` 参数，例如：

```text
https://www.iocoder.cn?_iframe
```

注意

部分网站会通过 `X-Frame-Options`、`Content-Security-Policy` 等响应头禁止被 iframe 嵌入，这种情况下页面可能显示为空白，需要改为新窗口打开。

<a id="article-002-_2-2-新增菜单"></a>

#### 2.2 新增菜单

![新增菜单](https://cloud.iocoder.cn/img/Vben5/%E8%8F%9C%E5%8D%95%E8%B7%AF%E7%94%B1/07.png)

动态菜单如果需要携带固定的 [query 参数](https://doc.vben.pro/guide/essentials/route.html#query)，可以在【组件地址】后通过 `?` 拼接，例如：

```text
路由地址：/bpm/process-instance/detail
组件地址：/bpm/processInstance/detail/index?id=100&amp;taskId=200
```

系统会将 `?` 后面的内容转换为 Vben 路由 `meta.query`，点击菜单时最终访问 `/bpm/process-instance/detail?id=100&taskId=200`。页面中可通过 `useRoute().query` 读取参数。

友情提示

这个能力适用于菜单入口的固定参数。列表行内、按钮等动态跳转，推荐使用 [1.3 路由跳转](21-%E5%89%8D%E7%AB%AF%E6%89%8B%E5%86%8C%20Vben%205.x.md#article-002-_1-3-路由跳转) 中的 `router.push({ name, query, params, hash })`。

当前 Vben 5 动态菜单不会从【路由地址】自动提取 `params`、`hash`。需要 `params` 或 `hash` 的页面，通常在 `src/router/routes/modules` 中定义静态/隐藏路由，再通过 `router.push` 跳转。

<a id="article-002-_2-3-新增按钮"></a>

#### 2.3 新增按钮

![新增按钮](https://cloud.iocoder.cn/img/Vben5/%E8%8F%9C%E5%8D%95%E8%B7%AF%E7%94%B1/08.png)

<a id="article-002-_3-权限控制"></a>

### 3. 权限控制

前端通过权限控制，隐藏用户没有权限的按钮等，实现功能级别的权限。

友情提示：前端的权限控制，主要是提升用户体验，避免操作后发现没有权限。

最终在请求到后端时，还是会进行一次权限的校验。

更多可阅读 [《权限》](https://doc.vben.pro/guide/in-depth/access.html#%E6%8C%89%E9%92%AE%E7%BB%86%E7%B2%92%E5%BA%A6%E6%8E%A7%E5%88%B6) 的「按钮细粒度控制」。

---

另外，项目的 TableAction 组件的 `auth` 属性，可进行按钮级别的权限控制。示例如下：

```vue
<template>
  <Grid table-title="岗位列表">
    <!-- 工具栏按钮 -->
    <template #toolbar-tools>
      <TableAction
        :actions="[
          {
            label: $t('ui.actionTitle.create', ['岗位']),
            type: 'primary',
            icon: ACTION_ICON.ADD,
            auth: ['system:post:create'],
            onClick: handleCreate,
          },
          {
            label: $t('ui.actionTitle.export'),
            type: 'primary',
            icon: ACTION_ICON.DOWNLOAD,
            auth: ['system:post:export'],
            onClick: handleExport,
          },
        ]"
      />
    </template>
    <!-- 行操作按钮 -->
    <template #actions="{ row }">
      <TableAction
        :actions="[
          {
            label: $t('common.edit'),
            type: 'link',
            icon: ACTION_ICON.EDIT,
            auth: ['system:post:update'],
            onClick: handleEdit.bind(null, row),
          },
          {
            label: $t('common.delete'),
            type: 'link',
            danger: true,
            icon: ACTION_ICON.DELETE,
            auth: ['system:post:delete'],
            popConfirm: {
              title: $t('ui.actionMessage.deleteConfirm', [row.name]),
              confirm: handleDelete.bind(null, row),
            },
          },
        ]"
      />
    </template>
  </Grid>
</template>
```

- 实战案例（antd）：[apps/web-antd/src/views/system/post/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/post/index.vue)
- 实战案例（ele）：[apps/web-ele/src/views/system/post/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/post/index.vue)

<a id="article-002-_4-页面缓存"></a>

### 4. 页面缓存

开启缓存时，需要将 `keepAlive` 设置为 `true`，如下所示：

友情提示：页面缓存是什么？

简单来说，Tab 切换时，开启页面缓存的 Tab 保持原本的状态，不进行刷新。

详细可见 [Vue 文档 —— KeepAlive](https://vuejs.org/guide/built-ins/keep-alive.html)

<a id="article-002-_4-1-静态路由的示例"></a>

#### 4.1 静态路由的示例

router 路由的 `keepAlive` 声明如下：

```typescript
{
  path: '/system/notify-message',
  component: () => import('#/views/system/notify/my/index.vue'),
  name: 'MyNotifyMessage',
  meta: {
    title: '我的站内信',
    icon: 'ant-design:message-filled',
    keepAlive: true, // 开启页面缓存
  },
}
```

<a id="article-002-_4-2-动态路由的示例"></a>

#### 4.2 动态路由的示例

![示例](https://cloud.iocoder.cn/img/Vben5/%E8%8F%9C%E5%8D%95%E8%B7%AF%E7%94%B1/09.png)

[上一篇：开发规范](#article-001) · [下一篇：图标、主题、国际化](#article-003) · [返回目录](#目录)

---

<a id="article-003"></a>

## 3. 图标、主题、国际化

原文：[图标、主题、国际化](https://cloud.iocoder.cn/vben5/icon-theme/)

<a id="article-003-图标"></a>

### 图标

- [《Vben 官方文档 —— 图标》](https://doc.vben.pro/guide/essentials/icons.html)

<a id="article-003-主题"></a>

### 主题

- [《Vben 官方文档 —— 主题》](https://doc.vben.pro/guide/essentials/theme.html)

<a id="article-003-国际化"></a>

### 国际化

- [《Vben 官方文档 —— 国际化》](https://doc.vben.pro/guide/essentials/i18n.html)

<a id="article-003-检查更新"></a>

### 检查更新

- [《Vben 官方文档 —— 检查更新》](https://doc.vben.pro/guide/in-depth/check-updates.html)

<a id="article-003-常用功能"></a>

### 常用功能

- [《Vben 官方文档 —— 常用功能》](https://doc.vben.pro/guide/in-depth/features.html)

<a id="article-003-工程"></a>

### 工程

- [《Vben 官方文档 —— 单元测试》](https://doc.vben.pro/guide/project/test.html)
- [《Vben 官方文档 —— CLI》](https://doc.vben.pro/guide/project/cli.html)

[上一篇：菜单路由](#article-002) · [下一篇：字典数据](#article-004) · [返回目录](#目录)

---

<a id="article-004"></a>

## 4. 字典数据

原文：[字典数据](https://cloud.iocoder.cn/vben5/dict/)

本小节，讲解前端如何使用 [系统管理 -> 字典管理] 菜单的字典数据，例如说字典数据的下拉框、单选 / 多选按钮、高亮展示等等。

![字典管理](https://cloud.iocoder.cn/img/Vben5/%E5%AD%97%E5%85%B8%E6%95%B0%E6%8D%AE/01.png)

<a id="article-004-_1-全局缓存"></a>

### 1. 全局缓存

用户登录成功后，前端会从后端获取到全量的字典数据，缓存在 store 中。如下图所示：

![字典 store](https://cloud.iocoder.cn/img/Vben5/%E5%AD%97%E5%85%B8%E6%95%B0%E6%8D%AE/02.png)

这样，前端在使用到字典数据时，无需重复请求后端，提升用户体验。

不过，缓存暂时未提供刷新，所以在字典数据发生变化时，需要用户刷新浏览器，进行重新加载。

<a id="article-004-_2-dict-type"></a>

### 2. DICT_TYPE

在 [`dict-enum.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/packages/constants/src/dict-enum.ts) 文件中，使用 `DICT_TYPE` 枚举了字典的 KEY。如下图所示：

![ 枚举](https://cloud.iocoder.cn/img/Vben5/%E5%AD%97%E5%85%B8%E6%95%B0%E6%8D%AE/03.png)

后续如果有新的字典 KEY，需要你自己进行添加。

<a id="article-004-_3-dicttag-字典标签"></a>

### 3. DictTag 字典标签

① `<DictTag />` 组件，翻译字段对应的字典展示文本，并根据 `colorType`、`cssClass` 进行高亮。

- 源码位置：

  - antd 版本：[apps/web-antd/src/components/dict-tag](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/dict-tag)
  - ele 版本：[apps/web-ele/src/components/dict-tag](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/dict-tag)

使用示例如下：

```html
<!--
    type: 字典 KEY
    value: 字典值
-->
<DictTag :type="DICT_TYPE.SYSTEM_LOGIN_TYPE" :value="row.logType" />
```

![DictTag](https://cloud.iocoder.cn/img/Vben5/%E5%AD%97%E5%85%B8%E6%95%B0%E6%8D%AE/04-a.png)

② 对于 Grid（schema） 列表场景，通过 `cellRender` 属性为 `CellDict` 即可。如下图所示：

![ 的  属性](https://cloud.iocoder.cn/img/Vben5/%E5%AD%97%E5%85%B8%E6%95%B0%E6%8D%AE/04-b.png)

③ 对于 Description（schema） 描述场景，通过 `render` 为 `<DictTag />` 组件。如下图所示：

![ 的  属性](https://cloud.iocoder.cn/img/Vben5/%E5%AD%97%E5%85%B8%E6%95%B0%E6%8D%AE/04-c.png)

④ 对于 Form（schema） 表单场景，继续往下看「4. 字典工具类」。

<a id="article-004-_4-字典工具类"></a>

### 4. 字典工具类

在 [`use-dict.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/packages/effects/hooks/src/use-dict.ts) 文件中，提供了字典工具类，方法如下：

```js
// 获取字典标签
export function getDictLabel(dictType: string, value: any) { /** 省略代码 */ }

// 获取字典对象
export function getDictObj(dictType: string, value: any) { /** 省略代码 */ }

// 获取字典数组 用于 select radio 等
// valueType 可选值：'string' | 'number' | 'boolean'，默认 'string'
export function getDictOptions(dictType: string, valueType: 'boolean' | 'number' | 'string' = 'string') { /** 省略代码 */ }
```

结合 Vben Form 表单组件，使用示例如下：

```typescript
import type { VbenFormSchema } from '#/adapter/form';

import { DICT_TYPE } from '@vben/constants';
import { getDictOptions } from '@vben/hooks';

export function useFormSchema(): VbenFormSchema[] {
  return [
    // radio 单选框
    {
      fieldName: 'sex',
      label: '用户性别',
      component: 'RadioGroup',
      componentProps: {
        options: getDictOptions(DICT_TYPE.SYSTEM_USER_SEX, 'number'),
        buttonStyle: 'solid',
        optionType: 'button',
      },
    },
    // select 下拉框
    {
      fieldName: 'status',
      label: '用户状态',
      component: 'Select',
      componentProps: {
        options: getDictOptions(DICT_TYPE.COMMON_STATUS, 'number'),
        placeholder: '请选择用户状态',
      },
    },
  ];
}
```

- 实战案例（antd）：[apps/web-antd/src/views/system/user/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/user/data.ts)
- 实战案例（ele）：[apps/web-ele/src/views/system/user/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/user/data.ts)

[上一篇：图标、主题、国际化](#article-003) · [下一篇：系统组件](#article-005) · [返回目录](#目录)

---

<a id="article-005"></a>

## 5. 系统组件

原文：[系统组件](https://cloud.iocoder.cn/vben5/components/)

<a id="article-005-_1-常用组件"></a>

### 1. 常用组件

<a id="article-005-_1-1-vben-vxe-table-表格"></a>

#### 1.1 Vben Vxe Table 表格

Vben 提供的 Table 列表组件，基于 `vxe-table`，结合 Vben Form 表单进行了二次封装，支持树形结构。

- 源码位置：`@vben/common-ui` 中的 `useVbenVxeTable`
- Vben 文档：[Vben Vxe Table 表格](https://doc.vben.pro/components/common-ui/vben-vxe-table.html)
- Vben 示例：[playground/src/views/examples/vxe-table](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/vxe-table)
- 实战案例（分页列表）： ![实战案例（分页）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/table-list.png)

  - antd 版本：[apps/web-antd/src/views/system/user/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/user/index.vue)
  - ele 版本：[apps/web-ele/src/views/system/user/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/user/index.vue)
- 实战案例（树形列表）： ![实战案例（树形）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/table-tree.png)

  - antd 版本：[apps/web-antd/src/views/system/dept/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/dept/index.vue)
  - ele 版本：[apps/web-ele/src/views/system/dept/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/dept/index.vue)

<a id="article-005-_1-2-tableaction-表格操作"></a>

#### 1.2 TableAction 表格操作

表格行操作按钮组件，用于展示编辑、删除等操作按钮。

- 源码位置：

  - antd 版本：[apps/web-antd/src/components/table-action](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/table-action)
  - ele 版本：[apps/web-ele/src/components/table-action](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/table-action)
- 实战案例： ![实战案例](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/table-action.png)

  - antd 版本：[apps/web-antd/src/views/system/user/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/user/index.vue) 的 TableAction 部分
  - ele 版本：[apps/web-ele/src/views/system/user/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/user/index.vue) 的 TableAction 部分

<a id="article-005-_1-3-vben-modal-模态框"></a>

#### 1.3 Vben Modal 模态框

Vben 提供的模态框组件，支持拖拽、全屏、自动高度、loading 等功能。

- 源码位置：`@vben/common-ui` 中的 `useVbenModal`
- Vben 文档：[Vben Modal 模态框](https://doc.vben.pro/components/common-ui/vben-modal.html)
- Vben 示例：[playground/src/views/examples/modal](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/modal)
- 实战案例： ![实战案例](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/modal-form.png)

  - antd 版本：[apps/web-antd/src/views/system/user/modules/form.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/user/modules/form.vue)
  - ele 版本：[apps/web-ele/src/views/system/user/modules/form.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/user/modules/form.vue)

<a id="article-005-_1-4-vben-drawer-抽屉"></a>

#### 1.4 Vben Drawer 抽屉

Vben 提供的抽屉组件，类似 Modal 但以侧边栏形式展示。

- 源码位置：`@vben/common-ui` 中的 `useVbenDrawer`
- Vben 文档：[Vben Drawer 抽屉](https://doc.vben.pro/components/common-ui/vben-drawer.html)
- Vben 示例：[playground/src/views/examples/drawer](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/drawer)
- 实战案例： ![实战案例](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/drawer.png)

  - antd 版本：[web-antd/src/views/ai/chat/index/modules/role/repository.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/ai/chat/index/modules/role/repository.vue)
  - ele 版本：[web-antd/src/views/ai/chat/index/modules/role/repository.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/ai/chat/index/modules/role/repository.vue)

<a id="article-005-_1-5-vben-form-表单"></a>

#### 1.5 Vben Form 表单

Vben 提供的表单组件，可适配 `Element Plus`、`Ant Design Vue`、`Naive UI` 等框架。支持表单验证、表单联动、自定义组件等功能。

- 源码位置：`@vben/common-ui` 中的 `useVbenForm`
- Vben 文档：[Vben Form 表单](https://doc.vben.pro/components/common-ui/vben-form.html)
- Vben 示例：[playground/src/views/examples/form](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/form)
- 实战案例： ![实战案例](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/modal-form.png)

  - antd 版本：[apps/web-antd/src/views/system/user/modules/form.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/user/modules/form.vue)
  - ele 版本：[apps/web-ele/src/views/system/user/modules/form.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/user/modules/form.vue)

<a id="article-005-_1-6-description-描述列表"></a>

#### 1.6 Description 描述列表

项目提供的详情组件，可适配 `Element Plus`、`Ant Design Vue`、`Naive UI` 等框架。类似 Form，支持多列布局。

- 源码位置：

  - antd 版本：[apps/web-antd/src/components/description](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/description)
  - ele 版本：[apps/web-ele/src/components/description](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/description)
- 实战案例： ![实战案例](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/description.png)

  - antd 版本：[apps/web-antd/src/views/infra/job/modules/detail.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/infra/job/modules/detail.vue)
  - ele 版本：[apps/web-ele/src/views/infra/job/modules/detail.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/infra/job/modules/detail.vue)

<a id="article-005-_1-7-vben-apicomponent-api-组件包装器"></a>

#### 1.7 Vben ApiComponent API 组件包装器

Vben 提供的 API “包装器”，它一般不独立使用，主要用于包装其它组件，为目标组件提供自动获取远程数据的能力，但仍然保持了目标组件的原始用法。

- 源码位置：`@vben/common-ui` 中的 `ApiComponent`
- Vben 文档：[Vben ApiComponent](https://doc.vben.pro/components/common-ui/vben-api-component.html)
- Vben 示例：[playground/src/views/examples/form/api.vue](https://github.com/vbenjs/vue-vben-admin/blob/main/playground/src/views/examples/form/api.vue)
- 实战案例（ApiSelect）： ![实战案例（ApiSelect）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/api-select.png)

  - antd 版本：[apps/web-antd/src/views/system/user/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/user/data.ts) 的 `postIds` 字段
  - ele 版本：[apps/web-ele/src/views/system/user/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/user/data.ts) 的 `postIds` 字段
- 实战案例（ApiTreeSelect）： ![实战案例（ApiTreeSelect）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/api-treeselect.png)

  - antd 版本：[apps/web-antd/src/views/system/user/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/user/data.ts) 的 `deptId` 字段
  - ele [apps/web-ele/src/views/system/user/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/user/data.ts) 的 `deptId` 字段

<a id="article-005-_1-8-upload-上传"></a>

#### 1.8 Upload 上传

文件上传组件，支持单（多）文件、单（多）图片上传等。

- 源码位置：

  - antd 版本：[apps/web-antd/src/components/upload](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/upload)
  - ele 版本：[apps/web-ele/src/components/upload](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/upload)
- 实战案例（文件 FileUpload）： ![实战案例（文件 FileUpload）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/file-upload.png)

  - antd 版本：[apps/web-antd/src/views/erp/stock/check/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/erp/stock/check/data.ts) 的 `fileUrl` 字段
  - ele 版本：[apps/web-ele/src/views/erp/stock/check/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/erp/stock/check/data.ts) 的 `fileUrl` 字段
- 实战案例（图片 ImageUpload）： ![实战案例（图片 ImageUpload）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/image-upload.png)

  - antd 版本：[apps/web-antd/src/views/mall/product/brand/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/mall/product/brand/data.ts) 的 `picUrl` 字段
  - ele 版本：[apps/web-ele/src/views/mall/product/brand/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/mall/product/brand/data.ts) 的 `picUrl` 字段

<a id="article-005-_1-9-tinymce-富文本编辑器"></a>

#### 1.9 TinyMCE 富文本编辑器

基于 TinyMCE 的富文本编辑器组件。

- 源码位置：

  - antd 版本：[apps/web-antd/src/components/tinymce](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/tinymce)
  - ele 版本：[apps/web-ele/src/components/tinymce](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/tinymce)
- 实战案例： ![实战案例](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/tinymce.png)

  - antd 版本：[apps/web-antd/src/views/system/notice/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/notice/data.ts) 的 `content 字段（对应 RichTextarea 组件）
  - ele 版本：[apps/web-ele/src/views/system/notice/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/notice/data.ts) 的 `content 字段（对应 RichTextarea 组件）

<a id="article-005-_1-10-vben-alert-轻量提示框"></a>

#### 1.10 Vben Alert 轻量提示框

Vben 提供的一些用于轻量提示的弹窗，仅使用 js 代码即可快速动态创建提示，而不需要在 template 写任何代码。

- 源码位置：`@vben/common-ui` 中的 `VbenAlert`
- Vben 文档：[Vben Alert 轻量提示框](https://doc.vben.pro/components/common-ui/vben-alert.html)
- Vben 示例：[playground/src/views/examples/alert](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/alert)
- 实战案例（`confirm` 提示）： ![实战案例（confirm 提示）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/alert-confirm.png)

  - antd 版本：[apps/web-antd/src/views/system/user/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/system/user/index.vue) 的 `handleDeleteBatch` 方法
  - ele 版本：[apps/web-ele/src/views/system/user/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/system/user/index.vue) 的 `handleDeleteBatch` 方法
- 实战案例（`alert` 提示）：不太使用，基本还是用 antd、ele 自带的。

<a id="article-005-_1-11-operatelog-操作日志"></a>

#### 1.11 OperateLog 操作日志

用于展示操作日志的组件。

- 源码位置：

  - antd 版本：[apps/web-antd/src/components/operate-log](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/operate-log)
  - ele 版本：[apps/web-ele/src/components/operate-log](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/operate-log)
- 实战案例： ![实战案例](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/operate-log.png)

  - antd 版本：[apps/web-antd/src/views/crm/customer/detail/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/crm/customer/detail/index.vue) 的 OperateLog 部分
  - ele 版本：[apps/web-ele/src/views/crm/customer/detail/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/crm/customer/detail/index.vue) 的 OperateLog 部分

<a id="article-005-_1-12-echarts-图表"></a>

#### 1.12 ECharts 图表

基于 Vben 提供的 ECharts 插件，用于展示各类图表。

- 源码位置：`@vben/plugins/echarts` 中的 `EchartsUI`、`useEcharts`
- Vben 文档：[Vben ECharts](https://doc.vben.pro/guide/in-depth/features.html#echarts-%E5%9B%BE%E8%A1%A8)
- 实战案例： ![实战案例](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/echarts-trends.png)

  - antd 版本：[apps/web-antd/src/views/dashboard/analytics/analytics-trends.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/dashboard/analytics/analytics-trends.vue)
  - ele 版本：[apps/web-ele/src/views/mall/statistics/trade/modules/trend-card.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/mall/statistics/trade/modules/trend-card.vue)

ps：ERP、CRM、MALL 等等模块，也有很多 ECharts 例子，也可以参考下！

<a id="article-005-_2-不常用组件"></a>

### 2. 不常用组件

<a id="article-005-_2-1-form-create-动态表单生成器"></a>

#### 2.1 form-create 动态表单生成器

动态表单生成器，支持通过 JSON 配置生成表单。

- 官方文档：[form-create](http://www.form-create.com/)

  - antd 版本：[apps/web-antd/src/components/form-create](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/form-create)
  - ele 版本：[apps/web-ele/src/components/form-create](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/form-create)
- 实战案例（FcDesigner 表单设计器）： ![实战案例（FcDesigner 表单设计器）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/form-create-designer.png)

  - antd 版本：[apps/web-antd/src/views/infra/build/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/infra/build/index.vue)
  - ele 版本：[apps/web-ele/src/views/infra/build/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/infra/build/index.vue)
- 实战案例（FormCreate 表单渲染）： ![实战案例（FormCreate 表单渲染）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/form-create-render.png)

  - antd 版本：[apps/web-antd/src/views/bpm/processInstance/detail/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/bpm/processInstance/detail/index.vue)
  - ele 版本：[apps/web-ele/src/views/bpm/processInstance/detail/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/bpm/processInstance/detail/index.vue)

ps：表单管理，可以看看 [工作流程 -> 流程管理 -> 流程表单] 菜单。

<a id="article-005-_2-2-bpmn-js-工作流组件"></a>

#### 2.2 bpmn-js 工作流组件

基于 bpmn-js 的工作流设计和展示组件。

- 官方文档：[bpmn-js](https://bpmn.io/toolkit/bpmn-js/)
- 源码位置（流程设计器 MyProcessDesigner）：

  - antd 版本：[apps/web-antd/src/views/bpm/components/bpmn-process-designer/package/designer](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/views/bpm/components/bpmn-process-designer/package/designer)
  - ele 版本：[apps/web-ele/src/views/bpm/components/bpmn-process-designer/package/designer](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/views/bpm/components/bpmn-process-designer/package/designer)
- 源码位置（流程查看器 MyProcessViewer）：

  - antd 版本：[apps/web-antd/src/views/bpm/components/bpmn-process-designer/package/designer/index2.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/bpm/components/bpmn-process-designer/package/designer/index2.ts)
  - ele 版本：[apps/web-ele/src/views/bpm/components/bpmn-process-designer/package/designer/index2.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/bpm/components/bpmn-process-designer/package/designer/index2.ts)
- 实战案例（MyProcessDesigner 流程设计器：使用 MyProcessDesigner、MyProcessPenal 组件）： ![实战案例（MyProcessDesigner 流程设计器）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/bpmn-process-designer.png)

  - antd 版本：[apps/web-antd/src/views/bpm/model/form/modules/bpm-model-editor.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/bpm/model/form/modules/bpm-model-editor.vue)
  - ele 版本：[apps/web-ele/src/views/bpm/model/form/modules/bpm-model-editor.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/bpm/model/form/modules/bpm-model-editor.vue)
- 实战案例（MyProcessViewer 流程查看器：流程实例详情页的流程图查看）： ![实战案例（MyProcessViewer 流程查看器）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/bpmn-process-viewer.png)

  - antd 版本：[apps/web-antd/src/views/bpm/processInstance/detail/modules/bpm-viewer.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/bpm/processInstance/detail/modules/bpm-viewer.vue)
  - ele 版本：[apps/web-ele/src/views/bpm/processInstance/detail/modules/bpm-viewer.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/bpm/processInstance/detail/modules/bpm-viewer.vue)

TODO @芋艿：截图

<a id="article-005-_2-1-vben-counttoanimator-数字动画"></a>

#### 2.1 Vben CountToAnimator 数字动画

数字动画组件，用于展示数字的动画效果。

- 源码位置：`@vben/common-ui` 中的 `CountToAnimator`
- Vben 文档：[Vben CountToAnimator](https://doc.vben.pro/components/common-ui/vben-count-to-animator.html)
- Vben 示例：[playground/src/views/examples/count-to-animator](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/count-to-animator)
- 实战案例（AnalysisOverview 组件，内部使用 CountToAnimator））： ![实战案例（AnalysisOverview 组件）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/count-to-animator.png)

  - antd 版本：[apps/web-antd/src/views/dashboard/analytics/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/dashboard/analytics/index.vue)
  - ele 版本：[apps/web-ele/src/views/dashboard/analytics/index.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/dashboard/analytics/index.vue)

<a id="article-005-_2-2-vben-ellipsistext-省略文本"></a>

#### 2.2 Vben EllipsisText 省略文本

文本省略组件，用于展示超长文本。

- 源码位置：`@vben/common-ui` 中的 `EllipsisText`
- Vben 文档：[Vben EllipsisText](https://doc.vben.pro/components/common-ui/vben-ellipsis-text.html)
- Vben 示例：[playground/src/views/examples/ellipsis](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/ellipsis)
- 实战案例：暂未使用

<a id="article-005-_2-3-markdownview-markdown-预览"></a>

#### 2.3 MarkdownView Markdown 预览

Markdown 内容预览组件。

- 源码位置：

  - antd 版本：[apps/web-antd/src/components/markdown-view](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/markdown-view)
  - ele 版本：[apps/web-ele/src/components/markdown-view](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/markdown-view)
- 实战案例（AI 对话消息渲染）： ![实战案例（AI 对话消息渲染）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/markdown-view.png)

  - antd 版本：[apps/web-antd/src/views/ai/chat/index/modules/message/list.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/ai/chat/index/modules/message/list.vue)
  - ele 版本：[apps/web-ele/src/views/ai/chat/index/modules/message/list.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/ai/chat/index/modules/message/list.vue)

<a id="article-005-_2-4-shortcutdaterangepicker-快捷日期范围选择"></a>

#### 2.4 ShortcutDateRangePicker 快捷日期范围选择

快捷日期范围选择组件，提供预设的日期范围选项。

- 源码位置：

  - antd 版本：[apps/web-antd/src/components/shortcut-date-range-picker](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/shortcut-date-range-picker)
  - ele 版本：[apps/web-ele/src/components/shortcut-date-range-picker](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/shortcut-date-range-picker)
- 实战案例（商品统计的时间筛选）： ![实战案例（商品统计的时间筛选）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/shortcut-date-range-picker.png)

  - antd 版本：[apps/web-antd/src/views/mall/statistics/product/modules/summary-card.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/mall/statistics/product/modules/summary-card.vue)
  - ele 版本：[apps/web-ele/src/views/mall/statistics/product/modules/summary-card.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/mall/statistics/product/modules/summary-card.vue)

<a id="article-005-_2-5-crontab-cron-表达式编辑"></a>

#### 2.5 CronTab Cron 表达式编辑

Cron 表达式可视化编辑组件。

- 源码位置：

  - antd 版本：[apps/web-antd/src/components/cron-tab](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/cron-tab)
  - ele 版本：[apps/web-ele/src/components/cron-tab](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/cron-tab)
- 实战案例： ![实战案例](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/cron-tab.png)

  - antd 版本：[apps/web-antd/src/views/infra/job/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/infra/job/data.ts) 的 `cronExpression` 字段
  - ele 版本：[apps/web-ele/src/views/infra/job/data.ts](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/infra/job/data.ts) 的 `cronExpression` 字段

<a id="article-005-_2-6-cropper-图片裁剪"></a>

#### 2.6 Cropper 图片裁剪

图片裁剪组件，支持旋转、缩放等操作。

- 源码位置：

  - antd 版本：[apps/web-antd/src/components/cropper](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/components/cropper)
  - ele 版本：[apps/web-ele/src/components/cropper](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/components/cropper)
- 实战案例（个人中心头像上传，使用 CropperAvatar 组件）： ![实战案例（个人中心头像上传）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/cropper-avatar.png)

  - antd 版本：[apps/web-antd/src/views/_core/profile/modules/profile-user.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/_core/profile/modules/profile-user.vue)
  - ele 版本：[apps/web-ele/src/views/_core/profile/modules/profile-user.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/_core/profile/modules/profile-user.vue)

<a id="article-005-_2-7-codeeditor-代码编辑器"></a>

#### 2.7 CodeEditor 代码编辑器

基于 Code Mirror 的代码编辑器组件。

- 源码位置：`@vben/plugins/code-editor`
- Vben 示例：[playground/src/views/examples/code-editor](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/code-editor)
- 实战案例（代码生成器预览）： ![实战案例（代码生成器预览）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/code-editor.png)

  - antd 版本：[apps/web-antd/src/views/infra/codegen/modules/preview-code.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/infra/codegen/modules/preview-code.vue)
  - ele 版本：[apps/web-ele/src/views/infra/codegen/modules/preview-code.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/infra/codegen/modules/preview-code.vue)

<a id="article-005-_2-8-markmap-思维导图"></a>

#### 2.8 Markmap 思维导图

基于 Markmap 的思维导图组件。

- 源码位置：`@vben/plugins/markmap`
- Vben 示例：[playground/src/views/examples/markmap](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/markmap)
- 实战案例（AI 思维导图）： ![实战案例（AI 思维导图）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/markmap-mindmap.png)

  - antd 版本：[apps/web-antd/src/views/ai/mindmap/index/modules/right.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/ai/mindmap/index/modules/right.vue)
  - ele 版本：[apps/web-ele/src/views/ai/mindmap/index/modules/right.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/ai/mindmap/index/modules/right.vue)

<a id="article-005-_2-9-captcha-验证码"></a>

#### 2.9 Captcha 验证码

Vben 提供的验证码组件，支持滑块验证、点选验证等多种验证方式。

- 源码位置：`@vben/common-ui` 中的 `SliderCaptcha`、`PointSelectionCaptcha`、`Verification` 等
- Vben 文档：[Vben Captcha 验证码](https://doc.vben.pro/components/common-ui/vben-captcha.html)
- Vben 示例：[playground/src/views/examples/captcha](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/captcha)
- 实战案例（登录页验证码，使用 Verification 组件）： ![实战案例（登录页验证码）](https://cloud.iocoder.cn/img/Vben5/%E7%B3%BB%E7%BB%9F%E7%BB%84%E4%BB%B6/captcha-login.png)

  - antd 版本：[apps/web-antd/src/views/_core/authentication/login.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/_core/authentication/login.vue)
  - ele 版本：[apps/web-ele/src/views/_core/authentication/login.vue](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-ele/src/views/_core/authentication/login.vue)

<a id="article-005-_2-10-jsonviewer-json-查看器"></a>

#### 2.10 JsonViewer JSON 查看器

JSON 数据可视化查看组件，支持折叠展开、复制等功能。

- 源码位置：`@vben/common-ui` 中的 `JsonViewer`
- Vben 示例：[playground/src/views/examples/json-viewer](https://github.com/vbenjs/vue-vben-admin/tree/main/playground/src/views/examples/json-viewer)
- 实战案例：暂未使用

<a id="article-005-_3-其他组件"></a>

### 3. 其他组件

- [《外部模块》](https://doc.vben.pro/guide/essentials/external-module.html)【依赖安装】
- [《Vite Config》](https://doc.vben.pro/guide/project/vite.html)
- [《全局 Loading》](https://doc.vben.pro/guide/in-depth/loading.html)
- [《登录》](https://doc.vben.pro/guide/in-depth/login.html)
- [《组件库切换》](https://doc.vben.pro/guide/in-depth/ui-framework.html)

[上一篇：字典数据](#article-004) · [下一篇：通用方法](#article-006) · [返回目录](#目录)

---

<a id="article-006"></a>

## 6. 通用方法

原文：[通用方法](https://cloud.iocoder.cn/vben5/util/)

本小节，分享前端项目的常用方法和工具类。

<a id="article-006-_1-缓存配置"></a>

### 1. 缓存配置

<a id="article-006-_1-1-说明"></a>

#### 1.1 说明

项目使用 [`StorageManager`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/packages/@core/base/shared/src/cache/storage-manager.ts) 类进行本地存储管理，支持 `localStorage` 和 `sessionStorage` 两种存储方式，并提供了超时时间设置功能。

<a id="article-006-_1-2-使用示例"></a>

#### 1.2 使用示例

```typescript
import { StorageManager } from '@vben/utils';

// 创建存储管理器实例
const storage = new StorageManager({
  prefix: 'vben',           // 存储键前缀
  storageType: 'localStorage' // 存储类型：'localStorage' | 'sessionStorage'
});

// 设置存储项（可选设置过期时间，单位：毫秒）
storage.setItem('user', { name: '芋道源码' }, 3600000); // 1小时后过期

// 获取存储项
const user = storage.getItem('user');
// 获取存储项（带默认值）
const config = storage.getItem('config', { theme: 'light' });

// 移除存储项
storage.removeItem('user');
// 清除所有带前缀的存储项
storage.clear();
// 清除所有过期的存储项
storage.clearExpiredItems();
```

<a id="article-006-_2-工具类"></a>

### 2. 工具类

项目的工具类分为两层：全局工具类和项目专属工具类。

<a id="article-006-_2-1-全局工具类"></a>

#### 2.1 全局工具类

全局工具类位于 [`packages/@core/base/shared/src/utils`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/packages/@core/base/shared/src/utils) 目录，通过 `@vben/utils` 包导出，供所有项目共享使用。

| 文件 | 作用 |
| --- | --- |
| `date.ts` | 日期格式化、时区设置 |
| `time.ts` | 相对时间、时间问候语、日期范围计算 |
| `tree.ts` | 树形结构构建、遍历、过滤、映射 |
| `download.ts` | 文件下载（URL、Base64、Blob） |
| `upload.ts` | 文件上传辅助（类型检查、大小格式化） |
| `formatNumber.ts` | 金额转换（分/元）、ERP 数字格式化 |
| `inference.ts` | 类型判断（isEmpty、isNumber 等） |
| `encrypt.ts` | AES/RSA 加解密 |
| `uuid.ts` | UUID 生成 |
| `util.ts` | 通用工具（嵌套取值、URL 参数、分组等） |
| `dom.ts` | DOM 操作辅助 |
| `merge.ts` | 对象深度合并 |
| `window.ts` | 窗口操作（打开新窗口等） |

<a id="article-006-_2-2-项目专属工具类"></a>

#### 2.2 项目专属工具类

各项目有自己的工具类目录，用于存放项目特有的工具方法：

- antd 版本：[`apps/web-antd/src/utils`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-antd/src/utils)
- ele 版本：[`apps/web-ele/src/utils`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/apps/web-ele/src/utils)

| 文件 | 作用 |
| --- | --- |
| `routerHelper.ts` | 路由辅助方法 |
| `rangePickerProps.ts` | 日期范围选择器的快捷选项配置 |
| `useUpload.ts` | 文件上传 Hook |

<a id="article-006-_3-枚举类"></a>

### 3. 枚举类

项目在 [`@vben/constants`](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/packages/constants/src) 包中定义了枚举类，分为字典枚举和业务枚举两类。

<a id="article-006-_3-1-字典枚举"></a>

#### 3.1 字典枚举

字典枚举定义在 [`dict-enum.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/packages/constants/src/dict-enum.ts) 中，对应后端字典管理的字典类型 KEY，用于获取字典数据。

字典枚举配合字典工具类使用，详见 [字典数据](https://cloud.iocoder.cn/vben5/dict) 章节。

<a id="article-006-_3-2-业务枚举"></a>

#### 3.2 业务枚举

业务枚举定义在 `biz-*.ts` 文件中，用于前端业务逻辑判断，避免“魔法值”。

| 文件 | 模块 |
| --- | --- |
| `biz-system-enum.ts` | 系统模块（状态、菜单类型、角色类型等） |
| `biz-infra-enum.ts` | 基础设施模块（代码生成、任务状态等） |
| `biz-pay-enum.ts` | 支付模块（支付渠道、订单状态等） |
| `biz-bpm-enum.ts` | 工作流模块（节点类型、任务状态等） |
| `biz-mall-enum.ts` | 商城模块（商品状态、订单状态等） |
| `biz-ai-enum.ts` | AI 模块（平台、模型类型等） |
| `biz-iot-enum.ts` | IoT 模块（设备状态、产品类型等） |
| `biz-erp-enum.ts` | ERP 模块（审批状态等） |
| `biz-mp-enum.ts` | 公众号模块 |

使用示例：

```typescript
import { CommonStatusEnum, SystemMenuTypeEnum } from '@vben/constants';

// 通用状态
if (status === CommonStatusEnum.ENABLE) { /* 开启 */ }
if (status === CommonStatusEnum.DISABLE) { /* 禁用 */ }

// 菜单类型判断
if (menuType === SystemMenuTypeEnum.DIR) { /* 目录 */ }
if (menuType === SystemMenuTypeEnum.MENU) { /* 菜单 */ }
if (menuType === SystemMenuTypeEnum.BUTTON) { /* 按钮 */ }
```

[上一篇：系统组件](#article-005) · [下一篇：配置读取](#article-007) · [返回目录](#目录)

---

<a id="article-007"></a>

## 7. 配置读取

原文：[配置读取](https://cloud.iocoder.cn/vben5/config-center/)

在 [基础设施 -> 配置管理] 菜单，可以动态修改配置，无需重启服务器即可生效。

![配置管理](https://cloud.iocoder.cn/img/Vben5/%E9%85%8D%E7%BD%AE%E8%AF%BB%E5%8F%96/01.png)

提示

对应 [《后端手册 —— 配置中心》](03-%E5%BE%AE%E6%9C%8D%E5%8A%A1%E6%89%8B%E5%86%8C.md#article-003) 文档。

<a id="article-007-_1-读取配置"></a>

### 1. 读取配置

前端调用 [`#/api/infra/config/index.ts`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/api/infra/config/index.ts#L36-L41) 的 `getConfigKey(configKey)` 方法，获取指定 key 对应的配置的值。代码如下：

```typescript
/** 根据参数键名查询参数值 */
export function getConfigKey(configKey: string) {
  return requestClient.get<string>(
    `/infra/config/get-value-by-key?key=${configKey}`,
  );
}
```

<a id="article-007-_2-实战案例"></a>

### 2. 实战案例

在 [`apps/web-antd/src/views/infra/skywalking/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-vben/blob/master/apps/web-antd/src/views/infra/skywalking/index.vue) 页面中，获取 key 为 `"url.skywalking"` 的配置的值。代码如下：

![Skywalking 配置](https://cloud.iocoder.cn/img/Vben5/%E9%85%8D%E7%BD%AE%E8%AF%BB%E5%8F%96/02.png)

[上一篇：通用方法](#article-006) · [下一篇：IDE 调试](#article-008) · [返回目录](#目录)

---

<a id="article-008"></a>

## 8. IDE 调试

原文：[IDE 调试](https://cloud.iocoder.cn/vben5/debugger/)

除了使用 Chrome 调试 JS 代码外，我们也可以使用 IDEA / WebStorm 或 VS Code 进行代码的调试。

<a id="article-008-_1-idea-调试"></a>

### 1. IDEA 调试

友情提示：WebStorm 也支持。

① 使用 IDEA debug 功能，将前端项目运行起来。具体步骤如下：

![IDEA debug 前端项目](https://cloud.iocoder.cn/img/Vben5/IDE%E8%B0%83%E8%AF%95/idea-debug.png)

② 点击链接，Windows 需按住 Ctrl + Shift + 鼠标左键，MacOS 需要按住 Shift + Command + 鼠标左键。如下图所示：

![点击链接](https://cloud.iocoder.cn/img/Vben5/IDE%E8%B0%83%E8%AF%95/idea-01.png)

③ 点击后，会跳出一个独立的 Chrome 窗口。如下图所示：

![独立的 Chrome 窗口](https://cloud.iocoder.cn/img/Vben5/IDE%E8%B0%83%E8%AF%95/idea-02.png)

④ 打个断点，例如说 `src/api/core/auth.ts` 的登录接口。如下图所示：

![打个断点](https://cloud.iocoder.cn/img/Vben5/IDE%E8%B0%83%E8%AF%95/idea-03.png)

⑤ 使用管理后台进行登录，可以看到成功进入断点。如下图所示：

![进入断点](https://cloud.iocoder.cn/img/Vben5/IDE%E8%B0%83%E8%AF%95/idea-04.png)

<a id="article-008-_2-vs-code-调试"></a>

### 2. VS Code 调试

友情提示：Cursor、CatPaw、Windsurf、Kiro 等也支持。

① 使用 npm 命令将前端项目运行起来，例如说 `npm run dev:antd` 或 `npm run dev:ele`。耐心等待项目启动成功~

② 点击 VS Code 左侧的运行和调试，然后启动 Launch，之后会跳出一个独立的浏览器窗口。如下图所示：

![独立的浏览器窗口](https://cloud.iocoder.cn/img/Vben5/IDE%E8%B0%83%E8%AF%95/vscode-01.png)

③ 打个断点，例如说 `src/api/core/auth.ts` 的登录接口。如下图所示：

![打个断点](https://cloud.iocoder.cn/img/Vben5/IDE%E8%B0%83%E8%AF%95/vscode-02.png)

④ 使用管理后台进行登录，可以看到成功进入断点。如下图所示：

![进入断点](https://cloud.iocoder.cn/img/Vben5/IDE%E8%B0%83%E8%AF%95/vscode-03.png)

[上一篇：配置读取](#article-007) · [下一篇：代码格式化](#article-009) · [返回目录](#目录)

---

<a id="article-009"></a>

## 9. 代码格式化

原文：[代码格式化](https://cloud.iocoder.cn/vben5/format/)

友情提示

强烈建议先阅读 Vben Admin 官方文档，了解框架的基础概念和使用方式：

- [《规范》](https://doc.vben.pro/guide/project/standard.html)

项目的 lint 配置文件位于 [internal/lint-configs](https://github.com/my-musiccode/my-music-ui-admin-vben/tree/master/internal/lint-configs) 目录下：

| 目录 | 说明 |
| --- | --- |
| `eslint-config` | ESLint 配置 |
| `prettier-config` | Prettier 配置 |
| `stylelint-config` | Stylelint 配置 |
| `commitlint-config` | Commitlint 配置 |

项目内集成了以下几种代码校验工具：

- [ESLint](https://eslint.org/)：用于 JavaScript/TypeScript 代码检查
- [Stylelint](https://stylelint.io/)：用于 CSS/SCSS 样式检查
- [Prettier](https://prettier.io/)：用于代码格式化
- [Commitlint](https://commitlint.js.org/)：用于 Git 提交信息规范检查

我们可以使用 IDE 自带的 Linter 功能，实现代码的格式化（自动检查和修复）。

友情提示：

如果你想使用 Prettier 插件，可参考 [《代码格式化（Prettier）》](https://vue3/format) 文档。

<a id="article-009-_1-jetbrains-端"></a>

### 1. JetBrains 端

参考 [《JetBrains 官方文档》](https://www.jetbrains.com/help/idea/linters.html) 操作即可。

---

① 【手动修复】右键文件，选择 `Fix ESLint Problems` 即可。如下图所示：

![JetBrains 端 ESLint 自动修复](https://cloud.iocoder.cn/img/Vben5/%E4%BB%A3%E7%A0%81%E6%A0%BC%E5%BC%8F%E5%8C%96/JetBrains-fix.png)

② 【自动修复】可在 JetBrains 设置界面的 ESLint 选项中，勾选上 `Run eslint --fix on save` 选项，如下图所示：

![JetBrains 端 ESLint 自动修复 - 设置](https://cloud.iocoder.cn/img/Vben5/%E4%BB%A3%E7%A0%81%E6%A0%BC%E5%BC%8F%E5%8C%96/JetBrains-autofix.png)

之后，保存页面，页面代码自动格式化。

<a id="article-009-_2-vs-code-端"></a>

### 2. VS Code 端

参考 [《VS Code 官方文档》](https://code.visualstudio.com/docs/languages/javascript#_linters) 操作即可。

---

【自动修复】打开 VS Code 配置，搜索 save 后，勾选上 `Format On Save` 选项。如下图所示：

![VS Code 端自动格式化 - 设置](https://cloud.iocoder.cn/img/Vben5/%E4%BB%A3%E7%A0%81%E6%A0%BC%E5%BC%8F%E5%8C%96/VSCode%E8%87%AA%E5%8A%A8%E4%BF%9D%E5%AD%98.png)

之后，保存页面，页面代码自动格式化。

[上一篇：IDE 调试](#article-008) · [返回目录](#目录)

