# Drawio

> 本包由 Dubuqi Note 社区维护，发布在 `@viechang` 命名空间下，**非 Yank Note 官方扩展**；上游版权与 AGPL-3.0 许可保持不变（见 `UPSTREAM.md` 与 `LICENSE`）。

在 Dubuqi Note 中创建、编辑和预览 Draw.io 流程图（内置官方 Draw.io Webapp `33.0.2`，本地静态资源离线运行）。

## 截图说明

![Draw.io 编辑器截图](https://registry.dubuqi.cn/assets/drawio/drawio.png)

图中是在标签页内直接打开的 Draw.io 流程图编辑器（内置官方 Draw.io Webapp `33.0.2` 本地离线包），顶部状态条显示保存状态并提供「保存 / 重载预览 / 在新窗口编辑」按钮。可通过文件树右键「新建 ▸ / 新建文件弹窗」创建 `.drawio` / `.drawio.svg` / `.drawio.png`，或在文件树右键已有文件选择「使用 Draw.io 编辑」（自动切到 Draw.io 编辑器）；未保存修改会在切换文档时触发原生保存确认。

## 功能

- **新建 Draw.io 文件**：在「新建文件」对话框的文件类型中选择：
  - `Draw.io 流程图 (.drawio)`（纯 mxfile XML，推荐）；
  - `Draw.io SVG 矢量图 (.drawio.svg)`（带可编辑源数据的 SVG）；
  - `Draw.io PNG 图片 (.drawio.png)`（内嵌 Draw.io 源数据的 PNG）。
  也可在文件树右键 `.drawio` / `.drawio.svg` / `.drawio.png` 文件选择「使用 Draw.io 编辑」或「在新窗口编辑」。
- **编辑体验**：
  - 支持工具栏「保存」、键盘 `Ctrl/Cmd + S` 以及编辑器内 Draw.io 自身的保存操作；
  - 未保存修改会在切换文档时触发主程序原生保存确认（基于自定义编辑器 `getIsDirty`）；
  - 编辑器顶部显示保存状态，所有本地图片相对路径由 Draw.io 本地处理，导出在本地浏览器侧完成（不依赖外部导出服务器）。
- **Markdown 预览**：支持以下写法并在预览中直接渲染流程图（支持多页分页、缩放工具栏）：
  - 语言为 `xml` 且首行带 `<!-- --drawio-- -->` 注释的代码块；
  - 语言为 `drawio` 的代码块；
  - wiki.js 风格的 `diagram` 代码块；
  - `{link-type="drawio"}` 链接属性。

## 离线与安全说明

- Draw.io Webapp 静态资源来自官方 `jgraph/drawio` Release `draw.war`（发布包内置在扩展 `webapp/` 目录），下载时校验 sha512。
- 所有预览脚本、样式、字体与 MathJax 数学渲染资源均从扩展自身同源目录加载，不使用 CDN、不访问远端导出接口。
- 本扩展不要求高级版（与上游 manifest 一致），许可证 AGPL-3.0。

## 源码与许可

对应源码位于维护仓库的 `packages/extension-drawio`（见 `package.json` 的 `repository.directory`）。许可证：AGPL-3.0。
