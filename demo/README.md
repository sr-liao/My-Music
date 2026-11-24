# 夸克网盘 HTTP Demo

`demo/main.js` 可以接收歌曲海播放页或夸克分享链接。网盘部分使用 Node.js 的 `fetch` 直接请求夸克接口。

先通过应用自己的授权流程取得 Client ID、签名密钥和有效的访问令牌。分别配置为环境变量 `QUARK_CLIENT_ID`、`QUARK_SIGN_KEY` 和 `QUARK_ACCESS_TOKEN`，或者在 Node.js 中把它们传给 `createQuarkClient`。令牌需具备查询分享、转存和下载权限。凭据应由调用方保管。

```js
const { createQuarkClient, listSongAudio, downloadSongAudio } = require('./demo/main');

async function download(source, selectedFid) {
    const client = createQuarkClient();
    return downloadSongAudio(source, {
        client,
        format: 'flac',
        fid: selectedFid,
        output: './downloads',
    });
}

// 页面可先调用 listSongAudio('/play/326', { format: 'flac' }) 展示可选音频。
// 只有一首时可以省略 selectedFid。有多首时传入用户所选文件的 fid。
```

歌曲海支持按 `mp3` 或 `flac` 选择分享入口。省略格式会优先采用有效的 MP3 分享入口，再尝试 FLAC。分享提取码可出现在 URL 的 `pwd` 参数，也可通过 `passcode` 选项传入。

下载时会先把选中的音频转存至账号下的 `My-Music-Demo-…` 目录，再用转存后的文件 ID 获取下载地址。已转存的文件可供重试复用。本地同名文件会被保留。

本地测试覆盖分享子目录、选择音频、转存、下载重定向、同名保护及从歌曲海到夸克的调用。实际网盘操作需具备上述授权和网络。
