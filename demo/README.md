# 夸克网盘下载 Demo

`demo/main.js` 可以接收歌曲海播放页或夸克分享链接。

## 独立终端

从仓库根目录运行 `node demo/main.js`。选「登录夸克网盘」会打开夸克官方网页，在浏览器里登录即可。搜索歌曲或粘贴链接后，终端会打开对应的夸克分享页，在网页里选择文件并下载。如果系统打不开默认浏览器，终端会显示地址供手动打开。

这是独立终端的默认方式。夸克官方 Skill 的 `-104` 是 Agent 环境限制。网页操作由夸克官网处理，终端自动转存和下载需要下方的自有应用 HTTP 授权。

## 应用代码

应用代码也可以直接调用 `authorizeQuark()`、`listSongAudio(source, options)` 和 `downloadSongAudio(source, options)`：

```js
const { authorizeQuark, listSongAudio, downloadSongAudio } = require('./demo/main');

async function authorizeFromLoginButton() {
    await authorizeQuark();
}

async function listTracks(source) {
    return listSongAudio(source, { format: 'flac' });
}

async function downloadTrack(source, fid) {
    return downloadSongAudio(source, { format: 'flac', fid, output: './downloads' });
}
```

分享里只有一首音频时，可省略 `fid`。多首时先获取列表，再传入用户选中的 FID。歌曲海支持从 `mp3` 或 `flac` 入口取分享地址，省略时优先选有效的 MP3。提取码可出现在链接的 `pwd` 参数，也可通过 `passcode` 传入。所选音频会转存到账号下可复用的 `My-Music-Demo-…` 目录。本地同名文件会保留。

## 自有应用的 HTTP 调用

如果已有自有应用授权，将 Client ID、签名密钥和有效的访问令牌分别配置为 `QUARK_CLIENT_ID`、`QUARK_SIGN_KEY` 和 `QUARK_ACCESS_TOKEN`。这三个变量都已配置时，列表与下载默认使用纯 HTTP。应用代码也可以把使用自有授权创建的 `createQuarkClient()` 实例传给 `options.client`。代码中的 `authorizeQuark()` 用于夸克支持的 Agent 环境。它使用随项目提供的官方 Skill 1.0.25，授权和任务记录位于 Git 忽略的 `demo/.quark-runtime/`。

官方包来源为 [夸克网盘 1.0.25](https://pdds.quark.cn/download/stfile/eekkigineefiegmgo/quarkclouddrive-1.0.25.zip)。
