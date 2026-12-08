# 前端手册 Admin Uniapp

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
7. [IDE 调试](#article-007)
8. [代码格式化](#article-008)
9. [运行发布](#article-009)


---

<a id="article-001"></a>

## 1. 开发规范

原文：[开发规范](https://cloud.iocoder.cn/admin-uniapp/dev-spec/)

本项目基于 [unibest](https://unibest.tech/) 作为模版，采用 uniapp + Vue 3 + TypeScript + Vite 技术栈，使用 [Wot UI](https://wot-ui.cn/) 库。

<a id="article-001-_0-实战案例"></a>

### 0. 实战案例

本小节，提供大家开发移动端功能时，最常用的分页列表页面、树形页面的实战案例。

<a id="article-001-_0-1-分页列表"></a>

#### 0.1 分页列表

可参考 [系统管理 -> 岗位管理] 功能：

- API 接口：[`/src/api/system/post/index.ts`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/api/system/post/index.ts)
- 列表页面：[`/src/pages-system/post/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/post/index.vue)
- 详情页面：[`/src/pages-system/post/detail/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/post/detail/index.vue)
- 表单页面：[`/src/pages-system/post/form/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/post/form/index.vue)

<a id="article-001-_0-2-树形列表"></a>

#### 0.2 树形列表

可参考 [系统管理 -> 部门管理] 功能：

- API 接口：[`/src/api/system/dept/index.ts`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/api/system/dept/index.ts)
- 列表页面：[`/src/pages-system/dept/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/dept/index.vue)
- 详情页面：[`/src/pages-system/dept/detail/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/dept/detail/index.vue)
- 表单页面：[`/src/pages-system/dept/form/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/dept/form/index.vue)

也可参考 [系统管理 -> 菜单管理] 功能，对应 [`/src/pages-system/menu/`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/menu/) 目录。

<a id="article-001-_1-pages-页面-view"></a>

### 1. pages 页面（view）

<a id="article-001-_1-1-页面组织"></a>

#### 1.1 页面组织

页面按照功能模块进行分包，主要分为：

| 目录 | 说明 |
| --- | --- |
| `pages/` | 主包页面，包含 Tabbar 页面（首页、工作流、通讯录、消息、我的） |
| `pages-core/` | 核心分包，包含登录、注册、错误页等 |
| `pages-system/` | 系统管理分包 |
| `pages-infra/` | 基础设施分包 |
| `pages-bpm/` | 工作流分包 |

为什么要分包？

小程序有主包大小限制（2 MB），分包可以有效减小主包体积，提升首屏加载速度。

另外，在微信小程序的开发模式下，包可能会超过 1.5 MB 大小，这是正常现象，编译打包后就会恢复正常。

<a id="article-001-_1-2-页面结构"></a>

#### 1.2 页面结构

在 [`src/pages-system`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/tree/master/src/pages-system) 目录下，每个模块对应一个目录，它的所有功能的 `.vue` 都放在该目录里。

一般来说，一个路由对应一个 `index.vue` 文件，详情页面放在 `detail` 子目录下，表单页面放在 `form` 子目录下，页面私有组件放在 `components` 子目录下。

每个功能模块的页面结构如下：

```text
pages-system/post/           # 岗位管理
├── components/              # 页面私有组件
│   └── search-form.vue      # 搜索表单组件
├── detail/                  # 详情页面
│   └── index.vue
├── form/                    # 表单页面（新增/编辑）
│   ├── components/          # 表单私有组件
│   └── index.vue
└── index.vue                # 列表页面
```

ps：其它 `src/pages-xxx` 目录下的页面结构类似。

<a id="article-001-_1-3-页面配置"></a>

#### 1.3 页面配置

使用 `definePage` 宏配置页面信息，支持约定式路由：

```vue
<script lang="ts" setup>
  definePage({
    style: {
      navigationStyle: 'custom', // 自定义导航栏
      navigationBarTitleText: '', // 页面标题
    },
    excludeLoginPath: false, // 是否需要登录，默认为 false（一般情况下，不用添加）
  })
</script>
```

关于 definePage 更多的介绍，可见 [《unibest 官方文档 —— uni 插件》](https://unibest.tech/base/3-plugin) 文档。

<a id="article-001-_2-api-请求"></a>

### 2. api 请求

在 [`src/api`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/tree/master/src/api) 目录下，每个模块对应一个目录，包含该模块的所有 API 文件。

![api 目录结构](https://cloud.iocoder.cn/img/admin-uniapp/%E5%BC%80%E5%8F%91%E8%A7%84%E8%8C%83/api.png)

每个 API 文件通常包含：

- API 方法：调用 `http` 发起对后端 RESTful API 的请求
- `interface` 类型：定义 API 的请求参数和返回结果的类型，对应后端的 VO 类型

<a id="article-001-_2-1-请求封装"></a>

#### 2.1 请求封装

项目使用 [`src/http/http.ts`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/http/http.ts) 基于 `uni.request` 进行请求封装，提供统一的请求方法。

官方文档

详细的请求配置和使用方式，请参考：[《unibest 官方文档 —— 请求篇》](https://doc.vben.pro/guide/essentials/server.html)。

注意：项目使用的是 `简单版本http` 噢，类似 `alova 的 http` 和 `vue-query` 已经删除（控制包大小）。

请求封装中包含了以下核心功能：

- 租户支持：自动在请求头中添加 `tenant-id` 租户编号
- 访问令牌：自动在请求头中添加 `Authorization` Bearer Token
- 刷新令牌：当访问令牌过期时，自动使用 `refreshToken` 刷新令牌（双 Token 模式）
- API 加密：支持请求数据加密和响应数据解密
- 错误处理：统一的错误消息提示和 401 未登录处理

<a id="article-001-_3-component-组件"></a>

### 3. component 组件

<a id="article-001-_3-1-全局组件"></a>

#### 3.1 全局组件

在 [`src/components`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/tree/master/src/components) 目录下，实现全局公共组件：

```text
components/
├── dict-tag/                 # 字典标签组件
│   └── index.vue
└── system-select/            # 系统选择组件
    ├── dept-select.vue       # 部门选择
    ├── user-select.vue       # 用户选择
```

---

更多说明，可见 [系统组件](https://cloud.iocoder.cn/admin-uniapp/component/) 文档。

<a id="article-001-_3-2-页面组件"></a>

#### 3.2 页面组件

每个页面的私有组件，放在页面目录下的 `components` 目录：

```text
pages/index/
├── components/
│   ├── banner.vue            # 轮播图组件
│   ├── menu-section.vue      # 菜单区域组件
│   └── user-header.vue       # 用户头部组件
└── index.vue
```

<a id="article-001-_4-style-样式"></a>

### 4. style 样式

项目使用 [UnoCSS](https://unocss.dev/) 作为原子化 CSS 解决方案，可参考如下文档：

- [《unibest 官方文档 —— UnoCSS》](https://unibest.tech/base/4-style)

<a id="article-001-_5-store-状态管理"></a>

### 5. store 状态管理

项目使用 [Pinia](https://pinia.vuejs.org/) 进行状态管理，配合 `pinia-plugin-persistedstate` 插件实现数据持久化。

Store 文件位于 [`src/store`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/tree/master/src/store) 目录下：

```text
store/
├── index.ts                  # Store 入口，统一导出
├── user.ts                   # 用户信息（用户、角色、权限）
├── token.ts                  # Token 管理（登录、登出、刷新令牌）
├── dict.ts                   # 字典数据缓存
└── theme.ts                  # 主题配置
```

官方文档

详细的 Store 使用方式，请参考：[《unibest 官方文档 —— 状态管理篇》](https://unibest.tech/base/9-state) 文档。

<a id="article-001-_6-常见问题"></a>

### 6. 常见问题

- [《unibest 官方文档 —— 常见问题》](https://unibest.tech/base/14-faq)
- [《unibest 官方文档 —— 常见问题 2》](https://unibest.tech/base/15-faq)
- [《Wot UI 官方文档 —— 常见问题》](https://wot-ui.cn/guide/common-problems.html)

[下一篇：菜单路由](#article-002) · [返回目录](#目录)

---

<a id="article-002"></a>

## 2. 菜单路由

原文：[菜单路由](https://cloud.iocoder.cn/admin-uniapp/route/)

<a id="article-002-_1-路由"></a>

### 1. 路由

项目基于 [unibest](https://unibest.tech/) 框架，使用约定式路由，页面文件放在 `src/pages` 或 `src/pages-xxx` 目录下，会自动生成路由配置。

官方文档

详细的路由配置和使用方式，请参考：[《unibest 官方文档 —— uni 插件》](https://unibest.tech/base/3-plugin)

<a id="article-002-_1-1-路由配置"></a>

#### 1.1 路由配置

使用 `definePage` 宏配置页面信息：

```vue
<script lang="ts" setup>
definePage({
  style: {
    navigationStyle: 'custom', // 自定义导航栏
    navigationBarTitleText: '', // 页面标题
  },
  excludeLoginPath: false, // 是否需要登录，默认为 false（一般情况下，不用添加）
})
</script>
```

<a id="article-002-_1-2-路由跳转"></a>

#### 1.2 路由跳转

① uniapp 提供了多种路由跳转方式，可见 [《uniapp 官方文档 —— 页面和路由》](https://uniapp.dcloud.net.cn/api/router.html) 文档。

② 项目封装了增强的返回方法 `navigateBackPlus`，当不存在上一页时会跳转到首页：

```typescript
import { navigateBackPlus } from '@/utils'

// 返回上一页，如果不存在则跳转到首页
navigateBackPlus()

// 返回上一页，如果不存在则跳转到指定页面
navigateBackPlus('/pages-system/user/index')
```

<a id="article-002-_1-3-登录拦截"></a>

#### 1.3 登录拦截

项目默认在 [`src/router/config.ts`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/router/config.ts) 开启登录拦截，未登录时访问需要登录的页面，会自动跳转到登录页。

可通过以下两种方式，配置页面不需要登录拦截：

① **方式一：在 `definePage` 中配置**

```vue
<script lang="ts" setup>
definePage({
  excludeLoginPath: true,  // 排除登录拦截
})
</script>
```

② **方式二：在 `EXCLUDE_LOGIN_PATH_LIST` 中配置**

```typescript
// src/router/config.ts
export const EXCLUDE_LOGIN_PATH_LIST = [
  '/pages/xxx/index',
  '/pages-sub/xxx/index',
]
```

<a id="article-002-_2-首页菜单"></a>

### 2. 首页菜单

首页（工作台）的菜单数据，配置在 [`src/pages/index/menu.json`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages/index/menu.json) 文件中，由 [`src/pages/index/index.ts`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages/index/index.ts) 负责加载（权限过滤、`onlyPc` 解析、排序等）。

![首页菜单](https://cloud.iocoder.cn/img/admin-uniapp/%E8%8F%9C%E5%8D%95%E8%B7%AF%E7%94%B1/%E9%A6%96%E9%A1%B5%E8%8F%9C%E5%8D%95.png)

<a id="article-002-_2-1-菜单数据结构"></a>

#### 2.1 菜单数据结构

菜单采用 **三层结构**：分组（group）▸ 二级分组（subGroup）▸ 菜单项（menu）。对应的 TypeScript 类型（定义在 `src/pages/index/index.ts`）：

```typescript
/** 菜单项 */
export interface MenuItem {
  key: string           // 菜单唯一标识
  name: string          // 菜单名称
  icon: string          // 菜单图标（Wot UI 图标名）
  url?: string          // 跳转路径
  iconColor?: string    // 图标颜色
  permission?: string   // 权限标识
  onlyPc?: boolean      // 是否仅 PC 端可用
}

/** 二级分组 */
export interface MenuSubGroup {
  key: string           // 二级分组唯一标识
  name: string          // 二级分组名称（空字符串表示不展示小标题，直接平铺）
  menus: MenuItem[]     // 二级分组下的菜单列表
}

/** 分组 */
export interface MenuGroup {
  key: string               // 分组唯一标识
  name: string              // 分组名称
  subGroups: MenuSubGroup[] // 二级分组列表
  menus: MenuItem[]         // 由二级分组拍平得到（便于搜索 / 常用等场景）
}
```

<a id="article-002-_2-2-菜单配置示例"></a>

#### 2.2 菜单配置示例

菜单数据写在 `menu.json` 里（**只放数据**，布局/渲染参数不进 JSON）；分组、二级分组、菜单项的展示顺序，以数组顺序为准。

```json
{
  "groups": [
    {
      "key": "system",
      "name": "系统管理",
      "subGroups": [
        {
          "key": "permission",
          "name": "权限管理",
          "menus": [
            {
              "key": "user",
              "name": "用户管理",
              "icon": "user",
              "iconColor": "#1890ff",
              "url": "/pages-system/user/index",
              "permission": "system:user:list"
            }
          ]
        }
      ]
    }
  ]
}
```

菜单名 / 分组，尽量和管理后台对齐

`menu.json` 的菜单名、二级分组、顺序，已尽量对齐 PC 管理后台 [系统管理 -> 菜单管理]（即后端 `system_menu`），方便大家理解。

疑问：首页菜单，是否支持管理后台配置？

短期来看，暂时需求量不大。

目前先通过 PC 端的管理后台 [系统管理 -> 菜单管理] 功能，里面的 `permission` 字段，来控制「移动端 - 首页菜单」的显示和隐藏即可。

<a id="article-002-_2-3-仅-pc-端页面"></a>

#### 2.3 仅 PC 端页面

部分功能（如代码生成、表单构建等）仅支持 PC 端访问，配置 `onlyPc` 为 `true`（无需配 `url`）：

```json
{
  "key": "codegen",
  "name": "代码生成",
  "icon": "code",
  "iconColor": "#52c41a",
  "onlyPc": true
}
```

加载时会自动把这类菜单的 `url` 解析为「仅 PC 端访问」提示页（`ONLY_PC_PAGE` 常量，对应 `src/pages-core/error/pc-only.vue`），点击后跳转提示。

<a id="article-002-_2-4-工作台布局"></a>

#### 2.4 工作台布局

首页支持 **4 种布局**，可在「编辑工作台」页切换（开关本地持久化）；4 种布局共用同一份 `menu.json` 数据，仅渲染外壳不同：

| 布局 | 说明 |
| --- | --- |
| 小标题 | 平铺，二级分组用灰色小标题分隔 |
| 折叠 | 二级分组默认折叠成一行，点开才展开网格 |
| 纵向分类 | 左侧模块栏 + 右侧二级分组（默认） |
| 横向分类 | 顶部横向 Tab + 下方二级分组 |

<a id="article-002-_2-5-我的常用-最近使用-搜索"></a>

#### 2.5 我的常用 / 最近使用 / 搜索

- **我的常用**：手动收藏的菜单，可在「编辑工作台」增删、上下排序。
- **最近使用**：点击菜单后自动记录（去重置顶，最多 12 个）。
- **菜单搜索**：首页右上角的搜索入口，按 菜单名 / 模块名 / 二级分组 / 英文 key 模糊匹配（含子序列），点击结果直接跳转。

<a id="article-002-_3-权限控制"></a>

### 3. 权限控制

前端通过权限控制，隐藏用户没有权限的菜单和按钮，实现功能级别的权限。

友情提示

前端的权限控制，主要是提升用户体验，避免操作后发现没有权限。最终在请求到后端时，还是会进行一次权限的校验。

<a id="article-002-_3-1-useaccess-hook"></a>

#### 3.1 useAccess Hook

项目提供了 [`useAccess`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/hooks/useAccess.ts) Hook 进行权限判断：

```typescript
import { useAccess } from '@/hooks/useAccess'

const { hasAccessByCodes, hasAccessByRoles } = useAccess()

// 基于权限码判断
if (hasAccessByCodes(['system:user:create'])) {
  // 有新增用户权限
}

// 基于角色判断
if (hasAccessByRoles(['admin'])) {
  // 是管理员角色
}
```

<a id="article-002-_3-2-权限数据来源"></a>

#### 3.2 权限数据来源

用户的权限数据在登录成功后，通过 [`/admin-api/system/auth/get-permission-info`](https://github.com/YunaiV/ruoyi-vue-pro/blob/master/my-music-module-system/src/main/java/com.purple.music/module/system/controller/admin/auth/AuthController.java#L107-L110) 接口获取，存储在 `userStore` 中：

```typescript
import { useUserStore } from '@/store/user'

const userStore = useUserStore()

// 用户角色列表
console.log(userStore.roles)       // ['admin', 'common']

// 用户权限列表
console.log(userStore.permissions) // ['system:user:list', 'system:user:create', ...]
```

<a id="article-002-_3-3-菜单权限过滤"></a>

#### 3.3 菜单权限过滤

首页菜单会自动根据用户权限进行过滤，没有权限的菜单项不会显示。

实现代码：[`src/pages/index/index.ts`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages/index/index.ts) 的 `getMenuGroups` 方法：

```typescript
// src/pages/index/index.ts
export function getMenuGroups(): MenuGroup[] {
  const { hasAccessByCodes } = useAccess()
  const result: MenuGroup[] = []
  for (const group of groupsData) {
    const subGroups: MenuSubGroup[] = []
    for (const sub of group.subGroups) {
      // 过滤掉没有权限的菜单项（没配权限的默认展示）；onlyPc 解析为「仅 PC」提示页
      const menus = sub.menus
        .filter(menu => !menu.permission || hasAccessByCodes([menu.permission]))
        .map(resolveItem)
      if (menus.length > 0) {
        subGroups.push({ key: sub.key, name: sub.name, menus })
      }
    }
    // 二级分组全为空 → 整个分组不展示
    if (subGroups.length === 0) {
      continue
    }
    result.push({
      key: group.key,
      name: group.name,
      subGroups,
      menus: subGroups.flatMap(sub => sub.menus), // 拍平，兼容搜索 / 常用
    })
  }
  return result
}
```

<a id="article-002-_3-4-按钮权限控制"></a>

#### 3.4 按钮权限控制

在页面中可以使用 `v-if` 结合 `hasAccessByCodes` 或 `hasAccessByRoles` 控制按钮显示。

实战案例：

- 列表页的新增按钮：[`src/pages-system/user/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/user/index.vue)
- 详情页的编辑、删除按钮[`src/pages-system/user/detail/index.vue`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/user/detail/index.vue)

```vue
<template>
  <wd-button
    v-if="hasAccessByCodes(['system:user:create'])"
    type="primary"
    @click="handleCreate"
  >
    新增用户
  </wd-button>
</template>

<script lang="ts" setup>
import { useAccess } from '@/hooks/useAccess'

const { hasAccessByCodes } = useAccess()
</script>
```

[上一篇：开发规范](#article-001) · [下一篇：图标、主题、国际化](#article-003) · [返回目录](#目录)

---

<a id="article-003"></a>

## 3. 图标、主题、国际化

原文：[图标、主题、国际化](https://cloud.iocoder.cn/admin-uniapp/icon-theme/)

<a id="article-003-图标"></a>

### 图标

- [《Wot UI 官方文档 —— 图标》](https://wot-ui.cn/component/icon.html)
- [《unibest 官方文档 —— 图标篇》](https://unibest.tech/base/5-icons)
- [《unibest 官方文档 —— SVG 篇》](https://unibest.tech/base/6-svg)

<a id="article-003-主题"></a>

### 主题

- [《Wot UI 官方文档 —— 定义主题》](https://wot-ui.cn/guide/custom-theme.html)

<a id="article-003-国际化"></a>

### 国际化

- [《unibest 官方文档 —— 多语言篇》](https://unibest.tech/base/10-i18n)
- [《Wot UI 官方文档 —— 国际化》](https://wot-ui.cn/guide/locale.html)

<a id="article-003-ui-库"></a>

### UI 库

- [《unibest 官方文档 —— UI 库选型篇》](https://unibest.tech/base/ui/ui)
- [《unibest 官方文档 —— UI 库替换篇》](https://unibest.tech/base/7-ui)

<a id="article-003-tabbar"></a>

### tabbar

- [《unibest 官方文档 —— tabbar 专题》](https://unibest.tech/base/2-tabbar)

项目默认使用 `CUSTOM_TABBAR_WITH_CACHE` 策略，配置文件位于 [`src/tabbar/config.ts`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/tabbar/config.ts)。

[上一篇：菜单路由](#article-002) · [下一篇：字典数据](#article-004) · [返回目录](#目录)

---

<a id="article-004"></a>

## 4. 字典数据

原文：[字典数据](https://cloud.iocoder.cn/admin-uniapp/dict/)

本小节，讲解前端如何使用 [系统管理 -> 字典管理] 菜单的字典数据，例如说字典数据的下拉框、单选按钮、高亮展示等等。

> ![字典管理](https://cloud.iocoder.cn/img/Vben5/%E5%AD%97%E5%85%B8%E6%95%B0%E6%8D%AE/01.png)

<a id="article-004-_1-全局缓存"></a>

### 1. 全局缓存

用户登录成功后，前端会从后端获取到全量的字典数据，缓存在 Pinia Store 中，可见 [src/store/dict.ts](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/store/dict.ts) 源码。

这样，前端在使用到字典数据时，无需重复请求后端，提升用户体验。

不过，缓存暂时未提供刷新，所以在字典数据发生变化时，需要用户刷新浏览器，进行重新加载。

<a id="article-004-_2-dict-type"></a>

### 2. DICT_TYPE

在 [`dict.ts`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/utils/dict.ts) 文件中，使用 `DICT_TYPE` 枚举了字典的 KEY。

```typescript
export enum DICT_TYPE {
  // ========== 系统模块 ==========
  SYSTEM_USER_SEX = 'system_user_sex',
  COMMON_STATUS = 'common_status',
  // ... 其他字典类型
}
```

后续如果有新的字典 KEY，需要你自己进行添加。

<a id="article-004-_3-dicttag-字典标签"></a>

### 3. DictTag 字典标签

[src/components/dict-tag/dict-tag.vue](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/components/dict-tag/dict-tag.vue) 提供 `<DictTag />` 组件，翻译字段对应的字典展示文本，并根据 `colorType`、`cssClass` 进行高亮。

<a id="article-004-_3-1-基础用法"></a>

#### 3.1 基础用法

```vue
<template>
  <!--
    type: 字典类型
    value: 字典值
  -->
  <DictTag :type="DICT_TYPE.COMMON_STATUS" :value="item.status" />
</template>

<script setup lang="ts">
import { DICT_TYPE } from '@/utils/dict'
</script>
```

<a id="article-004-_3-2-组件属性"></a>

#### 3.2 组件属性

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 字典类型 | string | - |
| value | 字典值 | any | - |
| plain | 是否镂空 | boolean | true |

<a id="article-004-_4-字典工具类"></a>

### 4. 字典工具类

在 [`useDict.ts`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/hooks/useDict.ts) 文件中，提供了字典工具类。

<a id="article-004-_4-1-getdictlabel"></a>

#### 4.1 getDictLabel

获取字典标签文本。

```typescript
import { getDictLabel } from '@/hooks/useDict'
import { DICT_TYPE } from '@/utils/dict'

// 获取状态标签，如 "开启"、"关闭"
const label = getDictLabel(DICT_TYPE.COMMON_STATUS, 0)
```

<a id="article-004-_4-2-getdictobj"></a>

#### 4.2 getDictObj

获取字典对象，包含 label、value、colorType、cssClass。

```typescript
import { getDictObj } from '@/hooks/useDict'
import { DICT_TYPE } from '@/utils/dict'

const dictObj = getDictObj(DICT_TYPE.COMMON_STATUS, 0)
// { label: '开启', value: '0', colorType: 'success', cssClass: '' }
```

<a id="article-004-_4-3-getdictoptions"></a>

#### 4.3 getDictOptions

① 获取字典数组，用于 picker、radio 等组件。

```typescript
import { getDictOptions } from '@/hooks/useDict'
import { DICT_TYPE } from '@/utils/dict'

// 获取字典选项，默认 string 类型
const options = getDictOptions(DICT_TYPE.COMMON_STATUS)
// [{ label: '开启', value: '0', colorType: 'success' }, { label: '关闭', value: '1', colorType: 'danger' }]

// 获取 number 类型的字典选项
const numberOptions = getDictOptions(DICT_TYPE.COMMON_STATUS, 'number')
// [{ label: '开启', value: 0, colorType: 'success' }, { label: '关闭', value: 1, colorType: 'danger' }]
```

② 也可以使用快捷方法，获取不同类型的字典选项。

```typescript
import { getIntDictOptions, getStrDictOptions, getBoolDictOptions } from '@/hooks/useDict'

// 获取 number 类型的字典选项
const intOptions = getIntDictOptions(DICT_TYPE.COMMON_STATUS)

// 获取 string 类型的字典选项
const strOptions = getStrDictOptions(DICT_TYPE.COMMON_STATUS)

// 获取 boolean 类型的字典选项
const boolOptions = getBoolDictOptions(DICT_TYPE.SYSTEM_YES_NO)
```

<a id="article-004-_5-实战案例"></a>

### 5. 实战案例

<a id="article-004-_5-1-列表展示"></a>

#### 5.1 列表展示

在列表中使用 `<DictTag />` 展示字典标签：

```vue
<template>
  <view v-for="item in list" :key="item.id" class="list-item">
    <text>{{ item.name }}</text>
    <DictTag :type="DICT_TYPE.COMMON_STATUS" :value="item.status" />
  </view>
</template>

<script setup lang="ts">
import { DICT_TYPE } from '@/utils/dict'
</script>
```

<a id="article-004-_5-2-表单项"></a>

#### 5.2 表单项

① 使用 `getDictOptions` 配合 `wd-picker` 实现字典选择：

```vue
<template>
  <wd-picker
    v-model="formData.status"
    label="状态"
    :columns="statusOptions"
    label-key="label"
    value-key="value"
  />
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { getDictOptions } from '@/hooks/useDict'
import { DICT_TYPE } from '@/utils/dict'

const formData = ref({ status: '' })
const statusOptions = computed(() => getDictOptions(DICT_TYPE.COMMON_STATUS))
</script>
```

② 使用 `getDictOptions` 配合 `wd-radio-group` 实现字典单选：

```vue
<template>
  <wd-radio-group v-model="formData.sex" shape="button">
    <wd-radio
      v-for="dict in sexOptions"
      :key="dict.value"
      :value="dict.value"
    >
      {{ dict.label }}
    </wd-radio>
  </wd-radio-group>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { getIntDictOptions } from '@/hooks/useDict'
import { DICT_TYPE } from '@/utils/dict'

const formData = ref({ sex: 0 })
const sexOptions = computed(() => getIntDictOptions(DICT_TYPE.SYSTEM_USER_SEX))
</script>
```

[上一篇：图标、主题、国际化](#article-003) · [下一篇：系统组件](#article-005) · [返回目录](#目录)

---

<a id="article-005"></a>

## 5. 系统组件

原文：[系统组件](https://cloud.iocoder.cn/admin-uniapp/components/)

本小节，介绍项目中封装的系统组件。

<a id="article-005-_1-wot-design-uni-组件库"></a>

### 1. Wot Design Uni 组件库

项目使用 [Wot Design Uni](https://wot-ui.cn/) 作为基础 UI 组件库，提供了丰富的移动端组件。

大多数情况下，你可以直接使用 Wot Design Uni 提供的组件来构建界面。

<a id="article-005-_1-dicttag-字典标签"></a>

### 1. DictTag 字典标签

字典标签组件，用于展示字典数据的标签，支持颜色高亮。

- 源码位置：[src/components/dict-tag/dict-tag.vue](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/components/dict-tag/dict-tag.vue)
- 详细文档：[字典数据](23-%E5%89%8D%E7%AB%AF%E6%89%8B%E5%86%8C%20Admin%20Uniapp.md#article-004)

<a id="article-005-_2-userpicker-用户选择器"></a>

### 2. UserPicker 用户选择器

用户选择器组件，支持单选和多选模式，内置搜索过滤功能。

- 源码位置：[src/components/system-select/user-picker.vue](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/components/system-select/user-picker.vue)
- 实战案例（单选）：[src/pages-system/dept/form/index.vue](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/dept/form/index.vue) 的 `formData.leaderUserId` 部分
- 实战案例（多选）：[src/pages-bpm/user-group/form/index.vue](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-bpm/user-group/form/index.vue) 的 `formData.userIds` 部分
- 实战案例（获取昵称）：[src/pages-system/operate-log/modules/search-form.vue](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-system/operate-log/modules/search-form.vue) 的 `getUserNickname` 部分

<a id="article-005-_3-文件上传"></a>

### 3. 文件上传

项目提供了两种文件上传方式：

<a id="article-005-_3-1-uploadfile-api"></a>

#### 3.1 uploadFile API

直接调用上传 API，适用于简单场景。

- 源码位置：[src/api/infra/file/index.ts](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/api/infra/file/index.ts)
- 实战案例：[src/pages-infra/file/components/file-list.vue](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-infra/file/components/file-list.vue) 的 `handleUpload` 部分

<a id="article-005-_3-2-uploadfilefrompath-工具"></a>

#### 3.2 uploadFileFromPath 工具

支持前端直连上传（S3）和后端上传两种模式，通过环境变量 `VITE_UPLOAD_TYPE` 配置。

- 源码位置：[src/utils/uploadFile.ts](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/utils/uploadFile.ts)
- 实战案例：[src/pages-core/user/profile/index.vue](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/pages-core/user/profile/index.vue) 的 `uploadFileFromPath` 部分

```typescript
import { uploadFileFromPath } from '@/utils/uploadFile'

// 上传文件到指定目录
const url = await uploadFileFromPath(filePath, 'avatar')
```

<a id="article-005-_3-3-useupload-hook"></a>

#### 3.3 useUpload Hook

[src/hooks/useUpload.ts](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/hooks/useUpload.ts) 封装了文件选择、校验、上传的完整流程。

```typescript
import useUpload from '@/hooks/useUpload'

const { loading, data, run } = useUpload({
  fileType: 'image',
  maxSize: 5 * 1024 * 1024,
  success: (url) => console.log('上传成功:', url),
})

// 触发选择和上传
run()
```

[上一篇：字典数据](#article-004) · [下一篇：通用方法](#article-006) · [返回目录](#目录)

---

<a id="article-006"></a>

## 6. 通用方法

原文：[通用方法](https://cloud.iocoder.cn/admin-uniapp/util/)

本小节，分享前端项目的常用方法和工具类。

<a id="article-006-_1-工具类"></a>

### 1. 工具类

项目的工具类位于 [`src/utils`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/tree/master/src/utils) 目录。

| 文件 | 作用 |
| --- | --- |
| `index.ts` | 通用工具（路由解析、页面跳转、环境配置等） |
| `date.ts` | 日期格式化、相对时间 |
| `tree.ts` | 树形结构构建、查找 |
| `constants.ts` | 枚举常量导出 |
| `debounce.ts` | 防抖函数 |
| `download.ts` | 文件下载 |
| `encrypt.ts` | 加解密 |
| `validator.ts` | 表单验证 |
| `url.ts` | URL 处理 |
| `systemInfo.ts` | 系统信息获取 |
| `toLoginPage.ts` | 跳转登录页 |

<a id="article-006-_2-hooks"></a>

### 2. Hooks

项目的 Hooks 位于 [`src/hooks`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/tree/master/src/hooks) 目录。

| 文件 | 作用 |
| --- | --- |
| `useRequest.ts` | 异步请求封装 |
| `useScroll.ts` | 分页滚动加载 |
| `useDict.ts` | 字典数据 |
| `useAccess.ts` | 权限控制 |
| `useUpload.ts` | 文件上传 |

<a id="article-006-_3-枚举类"></a>

### 3. 枚举类

项目在 [`src/utils/constants`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/tree/master/src/utils/constants) 目录定义了枚举类。

<a id="article-006-_3-1-字典枚举"></a>

#### 3.1 字典枚举

字典枚举定义在 [`dict-enum.ts`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/src/utils/constants/dict-enum.ts) 中，对应后端字典管理的字典类型 KEY。

```typescript
import { DICT_TYPE } from '@/utils/constants'

// 使用字典类型
DICT_TYPE.COMMON_STATUS // 'common_status'
DICT_TYPE.SYSTEM_USER_SEX // 'system_user_sex'
DICT_TYPE.BPM_TASK_STATUS // 'bpm_task_status'
```

<a id="article-006-_3-2-业务枚举"></a>

#### 3.2 业务枚举

业务枚举用于前端业务逻辑判断，避免"魔法值"。

| 文件 | 模块 |
| --- | --- |
| `biz-system-enum.ts` | 系统模块（状态、菜单类型、角色类型等） |
| `biz-infra-enum.ts` | 基础设施模块 |
| `biz-bpm-enum.ts` | 工作流模块 |

```typescript
import { CommonStatusEnum, SystemMenuTypeEnum } from '@/utils/constants'

// 通用状态
if (status === CommonStatusEnum.ENABLE) { /* 开启 */ }
if (status === CommonStatusEnum.DISABLE) { /* 禁用 */ }

// 菜单类型判断
if (menuType === SystemMenuTypeEnum.DIR) { /* 目录 */ }
if (menuType === SystemMenuTypeEnum.MENU) { /* 菜单 */ }
if (menuType === SystemMenuTypeEnum.BUTTON) { /* 按钮 */ }
```

<a id="article-006-_4-缓存配置"></a>

### 4. 缓存配置

项目使用 [Pinia](https://pinia.vuejs.org/) 进行状态管理，配合 `pinia-plugin-persistedstate` 插件实现数据持久化。

Store 文件位于 [`src/store`](https://github.com/my-musiccode/my-music-ui-admin-uniapp/tree/master/src/store) 目录下：

```text
store/
├── index.ts                  # Store 入口，统一导出
├── user.ts                   # 用户信息（用户、角色、权限）
├── token.ts                  # Token 管理（登录、登出、刷新令牌）
├── dict.ts                   # 字典数据缓存
└── theme.ts                  # 主题配置
```

官方文档

详细的 Store 使用方式，请参考：[《unibest 官方文档 —— 状态管理篇》](https://unibest.tech/base/9-state) 文档。

持久化数据存储在：

- H5：localStorage
- 小程序：uni.setStorageSync
- App：uni.setStorageSync

[上一篇：系统组件](#article-005) · [下一篇：IDE 调试](#article-007) · [返回目录](#目录)

---

<a id="article-007"></a>

## 7. IDE 调试

原文：[IDE 调试](https://cloud.iocoder.cn/admin-uniapp/debugger/)

除了使用 Chrome 调试 JS 代码外，我们也可以使用 IDEA / WebStorm 或 VS Code 进行代码的调试。

<a id="article-007-_1-idea-调试"></a>

### 1. IDEA 调试

友情提示：WebStorm 也支持。

① 使用 IDEA debug 功能，将前端项目运行起来。具体步骤如下：

![IDEA debug 前端项目](https://cloud.iocoder.cn/img/admin-uniapp/IDE%E8%B0%83%E8%AF%95/idea-debug.png)

② 点击链接，Windows 需按住 Ctrl + Shift + 鼠标左键，MacOS 需要按住 Shift + Command + 鼠标左键。如下图所示：

![点击链接](https://cloud.iocoder.cn/img/admin-uniapp/IDE%E8%B0%83%E8%AF%95/idea-01.png)

③ 点击后，会跳出一个独立的 Chrome 窗口。如下图所示：

![独立的 Chrome 窗口](https://cloud.iocoder.cn/img/admin-uniapp/IDE%E8%B0%83%E8%AF%95/idea-02.png)

④ 打个断点，例如说 `src/api/login.ts` 的登录接口。如下图所示：

![打个断点](https://cloud.iocoder.cn/img/admin-uniapp/IDE%E8%B0%83%E8%AF%95/idea-03.png)

⑤ 使用管理后台进行登录，可以看到成功进入断点。如下图所示：

![进入断点](https://cloud.iocoder.cn/img/admin-uniapp/IDE%E8%B0%83%E8%AF%95/idea-04.png)

<a id="article-007-_2-vs-code-调试"></a>

### 2. VS Code 调试

友情提示：Cursor、CatPaw、Windsurf、Kiro 等也支持。

① 使用 npm 命令将前端项目运行起来，例如说 `npm run dev:h5`。耐心等待项目启动成功~

② 点击 VS Code 左侧的运行和调试，然后启动 Launch，之后会跳出一个独立的浏览器窗口。如下图所示：

![独立的浏览器窗口](https://cloud.iocoder.cn/img/admin-uniapp/IDE%E8%B0%83%E8%AF%95/vscode-01.png)

③ 打个断点，例如说 `src/api/login.ts` 的登录接口。如下图所示：

![打个断点](https://cloud.iocoder.cn/img/admin-uniapp/IDE%E8%B0%83%E8%AF%95/vscode-02.png)

④ 使用管理后台进行登录，可以看到成功进入断点。如下图所示：

![进入断点](https://cloud.iocoder.cn/img/admin-uniapp/IDE%E8%B0%83%E8%AF%95/vscode-03.png)

[上一篇：通用方法](#article-006) · [下一篇：代码格式化](#article-008) · [返回目录](#目录)

---

<a id="article-008"></a>

## 8. 代码格式化

原文：[代码格式化](https://cloud.iocoder.cn/admin-uniapp/format/)

项目的 ESLint 配置文件位于根目录的 [eslint.config.mjs](https://github.com/my-musiccode/my-music-ui-admin-uniapp/blob/master/eslint.config.mjs)，基于 [@uni-helper/eslint-config](https://github.com/uni-helper/eslint-config) 进行配置。

项目内集成了以下几种代码校验工具：

- [ESLint](https://eslint.org/)：用于 JavaScript/TypeScript 代码检查
- [Prettier](https://prettier.io/)：用于代码格式化（集成在 ESLint 中）

我们可以使用 IDE 自带的 Linter 功能，实现代码的格式化（自动检查和修复）。

友情提示：

如果你想使用 Prettier 插件，可参考 [《代码格式化（Prettier）》](https://vue3/format) 文档。

<a id="article-008-_1-jetbrains-端"></a>

### 1. JetBrains 端

参考 [《JetBrains 官方文档》](https://www.jetbrains.com/help/idea/linters.html) 操作即可。

① 【手动修复】右键文件，选择 `Fix ESLint Problems` 即可。如下图所示：

![JetBrains 端 ESLint 自动修复](https://cloud.iocoder.cn/img/admin-uniapp/%E4%BB%A3%E7%A0%81%E6%A0%BC%E5%BC%8F%E5%8C%96/JetBrains-fix.png)

② 【自动修复】可在 JetBrains 设置界面的 ESLint 选项中，勾选上 `Run eslint --fix on save` 选项，如下图所示：

![JetBrains 端 ESLint 自动修复 - 设置](https://cloud.iocoder.cn/img/Vben5/%E4%BB%A3%E7%A0%81%E6%A0%BC%E5%BC%8F%E5%8C%96/JetBrains-autofix.png)

之后，保存页面，页面代码自动格式化。

<a id="article-008-_2-vs-code-端"></a>

### 2. VS Code 端

参考 [《VS Code 官方文档》](https://code.visualstudio.com/docs/languages/javascript#_linters) 操作即可。

【自动修复】打开 VS Code 配置，搜索 save 后，勾选上 `Format On Save` 选项。如下图所示：

![VS Code 端自动格式化 - 设置](https://cloud.iocoder.cn/img/admin-uniapp/%E4%BB%A3%E7%A0%81%E6%A0%BC%E5%BC%8F%E5%8C%96/VSCode%E8%87%AA%E5%8A%A8%E4%BF%9D%E5%AD%98.png)

之后，保存页面，页面代码自动格式化。

[上一篇：IDE 调试](#article-007) · [下一篇：运行发布](#article-009) · [返回目录](#目录)

---

<a id="article-009"></a>

## 9. 运行发布

原文：[运行发布](https://cloud.iocoder.cn/admin-uniapp/deploy/)

- [《unibest 官方文档 —— 运行发布》](https://unibest.tech/base/11-build#%E5%8F%91%E5%B8%83)
- [《unibest 官方文档 —— App 专题》](https://unibest.tech/base/18-app)
- [《uni-app 官方文档 —— 快速上手（云端打包）》](https://uniapp.dcloud.net.cn/quickstart.html)
- [《DCloud 社区 —— Android 平台签名证书说明》](https://ask.dcloud.net.cn/article/35985)
- [《DCloud 社区 —— Android 签名证书生成指南》](https://ask.dcloud.net.cn/article/35777)
- [《DCloud 社区 —— iOS 证书和描述文件申请》](https://ask.dcloud.net.cn/article/152)

<a id="article-009-_1-环境准备"></a>

### 1. 环境准备

- Node.js >= 20、pnpm >= 9（见 `package.json` 的 `engines`，项目只允许使用 pnpm 安装依赖），执行 `pnpm install` 安装依赖。
- H5、小程序不需要 HBuilderX；App（Android / iOS）需要安装 [HBuilderX](https://www.dcloud.io/hbuilderx.html) 并登录 DCloud 账号。HBuilderX 版本尽量与 `package.json` 中 `@dcloudio/uni-app` 的版本对应，版本差异过大可能导致打包失败或白屏。

<a id="article-009-_2-环境变量"></a>

### 2. 环境变量

环境变量统一放在 `env` 目录，`env/.env` 是公共配置，各命令再按 mode 叠加对应文件（同名变量以后者为准）：

| 命令 | mode | 读取的文件 |
| --- | --- | --- |
| `pnpm dev:h5`、`pnpm dev:mp`、`pnpm dev:app` | development | `.env` + `.env.development` |
| `pnpm build:h5`、`pnpm build:mp`、`pnpm build:app` | production | `.env` + `.env.production` |
| `pnpm dev:app:test`、`pnpm build:app:test` 等 `:test` 命令 | test | `.env` + `.env.test` |

常用变量如下：

- `VITE_SERVER_BASEURL`：后端请求的基础地址，需带上 `/admin-api` 等统一前缀，接口请求及 `useUpload` 的上传地址都由它拼接得到。正式环境建议在 `.env.production` 中配置，不必改动公共的 `.env`。
- `VITE_APP_PROXY_ENABLE`：是否启用代理，**仅对 H5 生效**。App、小程序不走代理，请求直接发往配置的后端地址。
- `VITE_APP_PUBLIC_BASE`：H5 部署的子路径，由 `manifest.config.ts` 配置到 `h5.router.base`。
- `VITE_WX_APPID`：微信小程序 AppID。
- `VITE_UNI_APPID`：App 的 DCloud AppID，见「5.1 准备工作」。
- IM 音视频通话支持 H5、App 和微信小程序，开启方式见 [《【通话】语音通话、视频通话、共享屏幕》](16-IM%20%E5%8D%B3%E6%97%B6%E9%80%9A%E8%AE%AF%E6%89%8B%E5%86%8C.md#article-008)。

友情提示：手机上的 `localhost` 是手机自己，不是你的电脑！

App 真机调试时，`VITE_SERVER_BASEURL` 要改成电脑的局域网 IP，例如 `http://192.168.1.100:48080/admin-api`，并确保手机和电脑在同一网络、防火墙放行后端端口。正式发布时请改成可公网访问的 HTTPS 域名。

<a id="article-009-_3-h5-运行发布"></a>

### 3. H5 运行发布

- 运行：执行 `pnpm dev:h5`，浏览器访问控制台输出的地址（端口由 `VITE_APP_PORT` 配置）。
- 发布：执行 `pnpm build:h5`，产物在 `dist/build/h5` 目录，使用 Nginx 配置静态资源进行发布即可。如果部署在子路径下，需配置 `VITE_APP_PUBLIC_BASE`；如果启用了代理，Nginx 也要转发 `VITE_APP_PROXY_PREFIX` 前缀的请求。

<a id="article-009-_4-微信小程序运行发布"></a>

### 4. 微信小程序运行发布

- 运行：执行 `pnpm dev:mp`，使用微信开发者工具导入 `dist/dev/mp-weixin` 目录。
- 发布：执行 `pnpm build:mp`，使用微信开发者工具导入 `dist/build/mp-weixin` 目录，点击「上传」后在微信公众平台提交审核。正式环境的后端域名需要配置到小程序后台的 request 合法域名。

<a id="article-009-_5-app-运行发布-android-ios"></a>

### 5. App 运行发布（Android / iOS）

App 的整体流程是：**项目编译出 App 资源 → HBuilderX 导入资源 → 云端打包得到 APK / IPA**。

<a id="article-009-_5-1-准备工作"></a>

#### 5.1 准备工作

① 在 [DCloud 开发者中心](https://dev.dcloud.net.cn/) 创建自己的应用，获取 AppID（格式为 `__UNI__xxxxxxx`），填写到 `env/.env` 的 `VITE_UNI_APPID`。不要直接使用项目模板自带的 AppID，否则可能出现云打包失败或白屏。

② App 的配置以项目根目录的 `manifest.config.ts` 为准，包括应用名称（`VITE_APP_TITLE`）、`appid`、`versionName` / `versionCode`、`app-plus.distribute` 下的 Android 权限 / `minSdkVersion` / `targetSdkVersion` / `abiFilters`、iOS 隐私描述，以及 `src/static/app/icons` 下的应用图标。

`src/manifest.json` 是每次 `dev` / `build` 时由 `manifest.config.ts` 自动生成的文件（已被 `.gitignore` 忽略），**不要长期手改它**。在 HBuilderX 可视化界面里改过的配置，要同步回 `manifest.config.ts`，否则下次编译会被覆盖。

友情提示：App 白屏怎么排查？

优先检查：`VITE_UNI_APPID` 是否为自己的 AppID、HBuilderX 与 uni-app 版本是否对应、后端地址手机能否访问、是否在 App 端加载了只能在浏览器运行的 Web SDK。不建议通过随意降低 `minSdkVersion` / `targetSdkVersion`，或全局补 `DOMException` 等浏览器对象的 polyfill 来“解决”白屏，这样只会掩盖真正的问题。

<a id="article-009-_5-2-真机调试"></a>

#### 5.2 真机调试

执行 `pnpm dev:app`，编译产物输出到 `dist/dev/app` 目录，并持续监听代码变更。

- iOS 模拟器：在 HBuilderX 中导入 `dist/dev/app` 并运行到 iOS 模拟器，修改代码后可热更新。
- Android 模拟器 / 真机：仅导入 `dist/dev/app` 在 Android 上无法热更新，需要把整个项目根目录导入 HBuilderX，再运行到 Android 手机或模拟器。

调试用的工程（`dist/dev/app` 或项目根目录）和下面打包用的 `dist/build/app` 不要混用。

<a id="article-009-_5-3-构建-app-资源"></a>

#### 5.3 构建 App 资源

执行 `pnpm build:app`（读取 `.env.production`，测试环境可用 `pnpm build:app:test`），产物输出到 `dist/build/app` 目录。

注意，这一步**只生成 uni-app 编译后的项目资源**（JS、CSS、`manifest.json` 等），**并不是可以安装的 APK / IPA**，还需要下一步在 HBuilderX 中打包。

每次修改环境变量（例如后端地址）或 `manifest.config.ts` 后，都要重新执行 `pnpm build:app`，再重新打包，否则安装包里还是旧配置。

<a id="article-009-_5-4-云端打包"></a>

#### 5.4 云端打包

① 在 HBuilderX 中导入 `dist/build/app` 目录，选中该项目后，点击菜单「发行 → 原生App-云打包」，按平台填写以下信息后提交打包，打包进度和结果可在 HBuilderX 控制台查看。

② **Android**：

- 包名：建议使用反域名格式，例如 `com.example.admin`，应用上架后不要再修改。
- 证书：开发阶段可以使用 DCloud 自动生成的「云端证书」；正式发布推荐使用**自有证书**，使用 JDK 的 `keytool` 生成 `.keystore` 文件，别名使用英文或数字，证书文件密码与私钥密码保持一致，打包时填写证书别名、证书私钥密码，并选择证书文件。「公共测试证书」已经下线，不要使用。
- 证书文件、别名、密码务必妥善保管并备份。同一个包名的升级包必须使用同一个证书签名，换证书后的升级包无法覆盖安装。

③ **iOS**：需要 Apple 开发者账号，并在 Apple 开发者后台准备以下文件。

- Bundle ID：在 Identifiers 中创建 Explicit 类型的 App ID，打包界面的「AppID」栏填写的就是它（注意不是 DCloud AppID）。
- 证书（`.p12`）：在 Mac 钥匙串中导出，导出时需要设置密码，打包时要填写该密码。
- 描述文件（`.mobileprovision`）：必须基于同一个 Bundle ID 生成，并包含上面的证书。
- 用途区分：开发证书 + 开发描述文件打出的包，可以安装到描述文件登记过的设备上测试，但不能上架；发布证书 + App Store 描述文件打出的包，用于提交 App Store 审核，不能直接安装到手机。

友情提示：证书、密码不要提交到代码仓库！

`.keystore`、`.p12`、`.mobileprovision` 及其密码，建议由专人保管，不要放进 Git 仓库或 `env` 文件。

[上一篇：代码格式化](#article-008) · [返回目录](#目录)

