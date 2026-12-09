# 用户端工程与启动入口

## Why

先建立正式客户端的启动入口、原型对应的页面框架和外观设置，为后续接入账号、曲库和播放服务提供稳定的工程基线。

## What Changes

- 新建 PC Web 工程和移动端跨平台工程。移动工程交付 H5、Android 和 iOS 三种构建目标。
- 按各自原型实现首屏框架、导航布局和本地外观切换。
- 为 PC 与移动 H5 配置 Web 安装入口，为原生应用配置统一品牌资源。账号、曲库数据和播放链路由后续变更交付。

## Capabilities

### New Capabilities

- `music-client-shell` — 用户端启动入口、原型对应的页面框架和本地外观设置。

### Modified Capabilities

无。

## Impact

- 新增 `my-music-ui/my-music-ui-web/` 和 `my-music-ui/my-music-ui-app/`。
- 复用 `prototype/branding/` 的透明图标套件。服务端 API、数据库及管理端业务不在本变更范围内。
