# My Music PC 设计检查

## 参考

- 桌面布局和三种播放器形态来自 [布局 v0.3](../../docs/music-pc-pwa-prototype-v0.3.md)。
- 浅色、深色、强调色和示例封面来自 [App 原型](../app/src/prototype.css)及 [App 封面资源](../app/public/media/)。
- 核心用户流程对应 [PRD](../../docs/PRD.md) 和 [SRS](../../docs/SRS.md)。

## 检查结果

- 构建、Sites 输出契约和离线 HTML 导出通过。预渲染检查覆盖浅深两色的左栏、搜索、推荐和迷你播放器。
- App 与桌面原型的浅色及深色基础 CSS 变量逐项一致，测试通过。排版采用桌面中文系统字体，间距按 218px 左栏、55px 工具栏、8px 卡片间距和 82px 播放器配置。
- 封面使用仓库原型素材。离线文件内嵌图像、CSS 和 JavaScript。PWA 构建包含两种图标尺寸、manifest、Service Worker 及 Overlay 能力检测。

## 渲染验证

在 1400 × 665 的 Chrome 浅色首页复核了歌曲列表。调整前，两组列表各有两列。调整后，「猜你喜欢」的 6 首歌和「最近播放」的 3 首歌分别占据独立的整宽行。深色截图、窗口沉浸、窄窗口、跨平台安装和窗口叠加仍待完整验证。Overlay 和全屏依运行时能力切换。 [Window Controls Overlay API](https://developer.mozilla.org/en-US/docs/Web/API/Window_Controls_Overlay_API) · [Fullscreen API](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API)

final result: blocked
