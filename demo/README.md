# 夸克网盘下载 Demo

`demo/main.js` 可以接收歌曲海播放页或夸克分享链接。

## 独立终端

从仓库根目录运行 `npm ci --prefix demo` 安装依赖，再运行 `node demo/main.js`。

未配置自有应用时，选「登录夸克网盘（网页版）」在夸克官网登录。搜索歌曲或粘贴链接后，终端会打开对应的夸克分享页，在网页里选择文件并下载。如果系统打不开默认浏览器，终端会显示地址供手动打开。

## 自有应用的 Agent 授权

使用已获准调用夸克网盘 Agent 授权接口的应用和 Agent 标识。终端从夸克取得授权页，打开浏览器后轮询授权结果，再用夸克返回的 Agent 授权码换取令牌。

填写 `demo/.env`。如果本地还没有此文件，可从 `demo/.env.example` 复制一份。终端启动时会自动读取 `demo/.env`，Shell 中已设置的同名环境变量优先。真实配置文件已加入 Git 忽略规则。

| 环境变量 | 用途 |
| --- | --- |
| `QUARK_CLIENT_ID` | 自有应用的 Client ID |
| `QUARK_SIGN_KEY` | 应用的 API 签名密钥 |
| `QUARK_AGENT_ID` | 该应用获准使用的 Agent 标识 |
| `QUARK_CLIENT_DEVICE_ID` | 可选。留空时 Demo 生成客户端设备标识，并在授权成功后保存 |
| `QUARK_DEVICE_NAME` | 可选。授权页上使用的设备名称，默认 `My-Music` |

配置前三项后，运行 `node demo/main.js`。

1. 在终端选 `1` 打开夸克授权页，在浏览器确认授权。终端显示「夸克授权成功」后即可关闭浏览器。
2. 在终端选 `2`，输入歌名或歌手，选中歌曲，再选 MP3 或 FLAC。已有夸克分享链接时，可以选 `3` 直接粘贴。
3. 选择音频和保存目录。终端会显示音频下载进度。保存目录直接回车时使用当前目录下的 `downloads/`。

从歌曲海页面选歌时，Demo 会按 `保存目录/歌手/歌曲/` 整理下载，将音频、同名歌词（`.lrc`）和封面图片放在同一个歌曲文件夹。缺少歌手时使用「未知歌手」，缺少歌名时使用音频文件名。只提供夸克分享链接时，选中的音频直接保存到指定目录。来源未提供的附带文件会在终端提示。

使用 HTTP 下载时，Demo 在本地文件全部保存成功后清理本次选中的夸克网盘转存文件。下载失败时保留转存文件供重试。若夸克拒绝清理，终端会单独提示，本地文件仍可使用。官方 Skill 模式不支持删除转存文件。

授权窗口为三分钟，可按 Ctrl+C 取消。Demo 会用网盘用户信息接口确认账号，并将会话保存在 Git 忽略的 `demo/.quark-runtime/agent/`。下次启动会复用 Agent 会话。已使用过本机回调登录的用户，切换后需通过菜单重新授权一次。

会话带有刷新令牌及设备 ID 时，Demo 会在访问令牌即将过期时尝试刷新。若缺少刷新所需字段、服务端撤销授权或刷新令牌过期，请回到菜单选 `1` 重新授权。多个终端需要使用同一个应用时，建议由一个进程管理授权及令牌刷新。

协议参考 [quark-api 的 OAuth 授权与账号](https://github.com/wlor0623/quark-api#3-oauth-授权与账号) 的 3.1–3.3。若夸克返回 `-104`，请确认应用和 Agent 的授权权限。

## 下载后上传到百度网盘

在[百度网盘开放平台](https://pan.baidu.com/union/home)创建支持设备码授权并具备上传权限的应用。将应用信息和目标目录填写到 `demo/.env`。

| 环境变量 | 用途 |
| --- | --- |
| `BAIDU_APP_KEY` | 百度应用的 AppKey |
| `BAIDU_SECRET_KEY` | 百度应用的 SecretKey |
| `BAIDU_UPLOAD_DIR` | 已存在且授权可写的网盘路径，例如 `/apps/My-Music` |

1. 运行 `node demo/main.js`，选 `4. 授权百度网盘`。
2. 浏览器会打开百度返回的授权二维码。用手机扫描并确认授权。如果浏览器未自动打开，可以复制终端显示的二维码地址手动打开。
3. 终端会轮询授权结果，并检查 `BAIDU_UPLOAD_DIR` 是否可访问。显示「百度网盘授权成功」后即可搜索和下载歌曲。设备码会话保存在 Git 忽略的 `demo/.baidu-runtime/` 并在重启后复用。首次切换到设备码模式或会话过期时，选 `4` 授权。

终端下载成功后会自动上传音频、歌词和封面，并保留相对于本地保存目录的「歌手/歌曲」结构。相同内容的同名文件会复用，无法确认一致的同名文件会提示冲突。上传失败时本地文件仍保留。没有配置百度应用时，还可使用已有的 `BAIDU_ACCESS_TOKEN` 和 `BAIDU_UPLOAD_DIR`。百度配置留空时，Demo 只下载到本地。

设备码授权流程参考[百度网盘官方 SDK 的设备码说明](https://pkg.go.dev/github.com/baidu-netdisk/baidu-drive-sdk-go@v0.1.0/baidudriver/api#AuthService.DeviceCode)。

## 应用代码

应用代码也可以直接调用 `authorizeQuark()`、`listSongAudio(source, options)` 和 `downloadSongAudio(source, options)`：

```js
const { authorizeQuark, listSongAudio, downloadSongAudio } = require('./demo/main');

async function authorizeFromLoginButton(openBrowser) {
    return authorizeQuark({ onAuthorizeUrl: openBrowser });
}

async function listTracks(source) {
    return listSongAudio(source, { format: 'flac' });
}

async function downloadTrack(source, fid) {
    return downloadSongAudio(source, { format: 'flac', fid, output: './downloads' });
}
```

分享里只有一首音频时，可省略 `fid`。多首时先获取列表，再传入用户选中的 FID。歌曲海支持从 `mp3` 或 `flac` 入口取分享地址，省略时优先选有效的 MP3。提取码可出现在链接的 `pwd` 参数，也可通过 `passcode` 传入。所选音频会转存到账号下可复用的 `My-Music-Demo-…` 目录。本地同名文件会保留。可传入 `onProgress({ transferred, total })` 获取音频进度，单位为字节。

## 已有访问令牌与 Agent 环境

已有自有应用访问令牌时，可配置 `QUARK_CLIENT_ID`、`QUARK_SIGN_KEY` 和 `QUARK_ACCESS_TOKEN` 直接调用 HTTP API，也可填写夸克分配的 `QUARK_DEVICE_ID`。终端菜单项 `1` 会验证令牌并显示账号。两套配置都齐全时，默认使用 Agent 授权会话。应用代码也可以把自行构建的 `createQuarkClient()` 实例传给 `options.client`。

在夸克支持的 Agent 环境，没有配置上述 HTTP 凭据时，应用代码可调用 `authorizeQuark()` 使用随项目提供的官方 Skill 1.0.25。官方 Skill 返回 `-104` 表示当前运行环境受限。独立终端可使用网页入口，或按上文配置自有应用授权。

官方包来源为 [夸克网盘 1.0.25](https://pdds.quark.cn/download/stfile/eekkigineefiegmgo/quarkclouddrive-1.0.25.zip)。
