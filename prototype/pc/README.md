# My Music PC Web / PWA 原型

桌面 Web 和安装版 PWA 共用布局、主题与播放器。桌面布局见 [v0.3](../../docs/music-pc-pwa-prototype-v0.3.md)，浅色和深色取自 [App 主题](../app/src/prototype.css)。

## 打开预览

在当前目录执行以下命令。使用终端显示的 localhost 地址体验 PC Web。浏览器支持安装时，可从工具栏「安装应用」或浏览器菜单启动安装。安装后由浏览器与系统绘制窗口按钮。

```sh
npm ci
npm run build
npm run preview
```

执行 `npm run preview:offline` 可生成 `dist/My-Music-PC.html`，用浏览器直接打开即可体验桌面界面。安装、Service Worker 和窗口叠加需通过 localhost 或 HTTPS 预览测试。

## 原型流程

- 点击底部封面进入窗口沉浸。左上角可收起或请求浏览器全屏。三个视图共享同一音频实例和播放进度。
- 在设置中切换跟随系统、浅色或深色。快捷按钮可在浅深色间切换。
- 搜索「未寄出的信」并触发增强搜索。标准版演示自动入库，现场版演示入库失败和重试。重试期间音频继续播放。
- 歌手页可从王啸坤和薛之谦的入口找到同一首合唱。创建歌单后可从歌曲菜单添加歌曲，再排序或重命名。
- 从头像打开演示账户。原型使用本地示例数据和合成音频，登录演示仅需测试邮箱。

`npm run test:theme` 对比 App 和 PC 每个基础颜色变量。浏览器验证状态见 [设计检查](design-qa.md)。
