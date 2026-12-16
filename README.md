<h1 align="center">dsh高达开机动画</h1>

<p align="center">打开 DeepSeek Harness，驾驶舱亮起。屏幕碎裂，星辰掠过，自由高达展开双翼。</p>

<p align="center">
  <a href="#安装"><strong>安装到 DSH</strong></a> ·
  <a href="#操作演示">操作演示</a> ·
  <a href="https://github.com/lyoko-233/dsh-gundam-startup/releases/download/v1.4.2/ZAFT-V38-4K60.mp4">下载 4K 视频</a> ·
  <a href="https://github.com/lyoko-233/dsh-gundam-startup/releases/download/v1.4.2/ZAFT-V38-1080p60.mp4">下载 1080p 视频</a>
</p>

- **装好就能播。** 内置 1080p 60 帧有声动画，可在启动 DSH 或新建会话时播放。
- **只看喜欢的部分。** 完整版、驾驶舱自检、破屏出击三选一。可调分段点、结束点、声音和 0.5–2 倍速。
- **自然切回对话。** 四种转场可选，点一下就能预览片尾 3 秒和转场效果。
- **换成自己的片头。** 从本地导入视频，随机播放，或给不同会话指定片头。

<p align="center">
  <a href="docs/images/cockpit.webp"><img src="docs/images/cockpit.webp" width="49%" alt="驾驶舱自检，直至显示 SYSTEM UPDATED"></a>
  <a href="docs/images/freedom.webp"><img src="docs/images/freedom.webp" width="49%" alt="自由高达展开双翼，星辰流线从身旁掠过"></a>
</p>

## 安装

在 **DSH 桌面端** 打开对话，复制下面这句话发送。

```text
帮我安装并启用这个高达开机动画插件：https://github.com/lyoko-233/dsh-gundam-startup
请使用 Releases 里的 .tgz 安装包，安装到当前 DSH 桌面端。
```

安装完成后，**完全退出并重新打开 DSH**。如果已有其他开机动画插件，先停用它们。

<details>
<summary>手动安装</summary>

下载 <a href="https://github.com/lyoko-233/dsh-gundam-startup/releases/download/v1.4.2/dsh-gundam-startup-1.4.2.tgz">插件安装包</a>，无需解压。进入 DSH 的「插件 → 添加插件」，在插件名一栏粘贴安装包的完整路径，确认安装后重启 DSH。

</details>

## 操作演示

点击 **DSH 左下角的高达头像** 打开设置。播放时按 <kbd>Esc</kbd> 跳过，或点击画面左下角调出「全屏」和「跳过」。

<p align="center">
  <img src="docs/images/on.png" width="54" alt="开启时的高达头像，双眼发出金光" align="middle">　开启 · 金色亮眼　　　
  <img src="docs/images/off.png" width="54" alt="关闭时的灰色高达头像" align="middle">　关闭 · 灰色头像
</p>

| 播放设置 | 衔接效果 |
| :--- | :--- |
| [![播放设置，包含播放范围、时间、速度和画面适配](docs/images/settings.png)](docs/images/settings.png) | [![交叉淡入、柔焦淡入、暗场过渡、上滑揭幕](docs/images/transitions.png)](docs/images/transitions.png) |
| 拖动滑块或直接输入秒数。点右上角的回转箭头恢复预设。 | 转场时长可调至 0.2–2 秒。点「预览衔接效果」直接看结尾。 |

**想看完整原片？** 选择「完整版」，把结束点从默认的 **16.00 秒** 调到 **19.55 秒**。只想看高达出场，选「第二段」，默认从 **9.88 秒** 的破屏处开始。

<details>
<summary>查看片库和配色</summary>

| 片库 | 配色 |
| :--- | :--- |
| [![导入、预览、随机播放和本会话片头](docs/images/library.png)](docs/images/library.png) | [![跟随 DSH、深海蓝、石墨灰、暖棕和浅色](docs/images/colors.png)](docs/images/colors.png) |
| 单个视频最大 128 MiB，推荐 H.264 + AAC 的 MP4。 | 跟随当前壁纸取色，或从四套固定配色中选择。 |

</details>

## 动画分镜

| 驾驶舱自检 | 系统更新完成 |
| :---: | :---: |
| [![金色灯柱亮起，逐行显示 GUNDAM](docs/images/scene-1.webp)](docs/images/scene-1.webp) | [![驾驶舱显示 SYSTEM UPDATED](docs/images/scene-2.webp)](docs/images/scene-2.webp) |
| **屏幕碎裂** | **自由高达出击** |
| [![屏幕从中心碎裂，露出星空](docs/images/scene-3.webp)](docs/images/scene-3.webp) | [![自由高达在星空中展开双翼](docs/images/scene-4.webp)](docs/images/scene-4.webp) |

点击分镜可查看 4K 大图。两版视频均为 **19.55 秒 · 60 帧/秒 · 立体声**，可以单独下载。

**[4K 原片 · 117 MB](https://github.com/lyoko-233/dsh-gundam-startup/releases/download/v1.4.2/ZAFT-V38-4K60.mp4)**　 · 　**[1080p 内置版 · 15.5 MB](https://github.com/lyoko-233/dsh-gundam-startup/releases/download/v1.4.2/ZAFT-V38-1080p60.mp4)**

## 常见问题

- **启动时没声音？** 先在「播放设置」打开声音。如果系统限制有声自动播放，在画面中点「开启声音」。
- **右上角按钮闪了一下？** Windows 版 DSH 可能在加载插件前短暂显示窗口按钮。插件接管后会隐藏按钮，转场结束再恢复。

<details>
<summary>从源码构建与测试</summary>

使用 Node.js 20 或更高版本。仓库已包含客户端构建产物，普通安装无需编译。

```sh
npm ci
npm run build
npm test
npm run test:browser
npm pack
```

浏览器测试需要本机安装 Chrome，在临时目录中模拟 DSH 插件环境。

</details>

## 致谢

插件参考 [NativeDog1 / dsh-boot-animation](https://github.com/NativeDog1/dsh-boot-animation)，代码采用 [BSD-3-Clause](LICENSE)。玻璃碎裂音效来自 [egomassive / Freesound](https://freesound.org/people/egomassive/sounds/536763/)（CC0）。本项目为非官方同人作品，代码许可不涵盖高达形象及第三方影音素材。

[版本发布](https://github.com/lyoko-233/dsh-gundam-startup/releases) · [反馈问题](https://github.com/lyoko-233/dsh-gundam-startup/issues) · 插件 v1.4.2 · 动画 V38 · 首页演示 V2 · 更新于 2026-12-16 14:46（北京时间）
