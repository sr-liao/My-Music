# My Music 移动端

在 HBuilderX 5.34 中打开本目录。工程使用 uni-app x 蒸汽模式和 JavaScript。H5、Android 和 iOS 共用首页、导航和外观设置，界面以 `prototype/app/` 为基准。

- 外观单元测试使用 `npm test`。
- H5 发行后执行 `npm run prepare:h5`，校验安装清单及图标，并将 Service Worker 放到站点根目录。部署目录为 `unpackage/dist/build/web/`。
- Android 和 iOS 的签名包需使用项目实际的 DCloud AppID 和对应平台的发布配置。安装、启动图标和布局依赖真机验收。
