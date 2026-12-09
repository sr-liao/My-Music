# My Music Branding

Use `prototype/branding/logo.png` as the source artwork for the My Music application logo. Derive all favicon, home screen, and PWA sizes from this artwork across the mobile prototype, admin web app, and PC prototype. Preserve the transparent background.

# 本地开发与浏览器验证

本地开发端口为：PC 原型 `5173`、手机原型 `5174`、正式 PC 用户端 `15173`、正式移动 H5 `15174`。由用户统一启动这些项目并打开 Chrome 标签页。验证时连接用户已打开的对应标签页。

# 用户端界面 1:1 还原

正式用户端的工程组织与代码风格参考 `my-music-ui/my-music-ui-admin-vue3/`。在各端技术栈内沿用管理端的目录分层、命名、格式和可复用的工程约定。用户端的视觉与交互以对应原型为准。

- 正式 PC 以 `prototype/pc/` 为准。移动 H5、Android 和 iOS 以 `prototype/app/` 设备屏幕内的产品界面为准。
- 按原型逐屏、逐状态 1:1 还原布局、组件尺寸、间距、字体、颜色、圆角、图标、图片、文案和交互。图标的形状、描边或填充、尺寸和状态必须一致。优先复用原型图标与素材，组件库的默认外观不能代替原型设计。
- 移动端用各目标平台支持的 uni-app x CSS 实现同样的视觉效果。系统状态栏、系统导航和窗口由各平台提供。原型未覆盖的页面和状态，以及确实存在的平台差异，须先确认设计。
- 验收必须在相同有效内容视口、主题和内容状态下逐屏截图对照，并核对交互。发现未确认的差异时修正后复验，再将任务标记完成。
