# 用户端工程设计

## Context

[SRS](../../../docs/SRS.md) 的 FR-THEME-001、FR-WEB-001 与 NFR-PRT-001 定义了外观、安装及目标平台。正式代码位于 `my-music-ui/`，原型提供页面、交互和素材基准。

## Goals / Non-Goals

交付两套客户端工程和可验证的启动、安装与外观行为。真实账号、歌曲数据、播放与入库 API 由后续变更接入。

## Decisions

- PC 工程使用 Vue 3、Element Plus、JavaScript 和 Vite。对照 `prototype/pc/src/App.jsx` 和 `styles.css` 实现发现页、固定工具栏、侧栏展开与收起，以及设置入口。
- 移动工程使用 uni-app x 蒸汽模式、HBuilderX 5.34 和 JavaScript。H5、Android、iOS 共用 `.uvue` 页面与 `.js` 业务模块。对照 `prototype/app/src/Prototype.tsx` 和 `prototype.css` 实现首屏、底栏导航及设置入口。
- 复用两端原型的布局约定、主题变量与图片资源。使用 `prototype/branding/logo.png` 派生的现有图标套件。PC 复用 Element Plus 基础控件并按原型样式调整。
- 以对应原型的界面图标为准，保留形状、描边或填充、尺寸和状态。用相同内容视口、主题与数据状态逐屏截图对照并核对交互。移动端用 uni-app x 支持的 CSS 还原原型设备屏幕内的产品区域。
- PC 工程参考管理端划分 `components/`、`hooks/`、`utils/`、`assets/` 和 `styles/`，使用相同的 Vue 组件写法与格式配置。PC 对照验证复用原型图标路径、样式和演示素材，本地交互数据用于在业务接口交付前验证原型行为。
- PC 和移动 H5 各自配置安装清单与缓存范围。移动端以平台适配层统一主题存储接口，外观配置按浏览器或应用安装实例保存。

## Risks / Trade-offs

- 系统安装入口随浏览器而异。按 SRS §10.2 记录实际设备、浏览器和启动路径。真机、签名或浏览器条件缺失时，保留对应验收项待验证。
- 原型未定义的加载和失败状态在对应业务变更中明确，避免首屏框架引入未确认的业务行为。
