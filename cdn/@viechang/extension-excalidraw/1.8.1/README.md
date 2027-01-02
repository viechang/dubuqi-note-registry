# Excalidraw

> 本包由 Dubuqi Note 社区维护，发布在 `@viechang` 命名空间下，**非 Yank Note 官方扩展**；上游版权与 AGPL-3.0 许可保持不变（见 `UPSTREAM.md` 与 `LICENSE`）。

手绘风格绘图编辑器集成（基于最新 `@excalidraw/excalidraw 0.18.1` 与 `React 19` 源码构建，全部脚本、语言包、字体本地离线分发）。

## 截图说明

![Excalidraw 手绘编辑器截图](https://registry.dubuqi.cn/assets/excalidraw/excalidraw.png)

图中是内嵌的 Excalidraw `0.18` 手绘画布与工具栏（支持矩形、菱形、椭圆、箭头、素材库等完整工具，所有手写字体本地离线加载）。新建 `.excalidraw` / `.excalidraw.svg` / `.excalidraw.png` 或在文件树右键「使用 Excalidraw 编辑」即可进入；如需替换手写字体，可在「设置 → 扩展 → Excalidraw」分组修改手写字体项（实时生效且不会重载丢失未保存内容）。

## 功能

- **新建文件**：在「新建文件」对话框中选择 `.excalidraw`（源 JSON）、`.excalidraw.svg`（带场景源数据的 SVG）或 `.excalidraw.png`（带场景源数据的 PNG）。
- **文件编辑**：双击 `.excalidraw` 等支持文件可直接使用 Excalidraw 自定义编辑器（亦可在标签栏切换默认文本编辑器编辑源 JSON），也可在文件树右键或预览本地图片右键选择「使用 Excalidraw 编辑」。
- **保存与防丢稿**：
  - 顶部状态条实时显示已保存 / 未保存 / 保存中，提供「保存」「重新加载」「在新窗口编辑」按钮；
  - 支持编辑器内 `Ctrl/Cmd + S` 保存和按主程序 `auto-save` 设置的自动保存；
  - 未保存修改接入主程序原生切换文档保存确认（`getIsDirty`）；
  - 修改「Excalidraw：手写字体」设置后字体实时生效，不再重载画布导致未保存内容丢失。
- **素材库（Library）**：保存在用户数据目录 `libraries.excalidrawlib`；新环境首次打开自动使用空素材库，不报 ENOENT 错误。
- **离线资源**：所有 Excalifont、Assistant、Cascadia 等字体均随扩展 `editor/fonts/` 本地提供，不访问 unpkg 等公共 CDN。本扩展为高级版功能（`requirements.premium: true`）。

## 源码与许可

对应源码位于维护仓库的 `packages/extension-excalidraw`（见 `package.json` 的 `repository.directory`）。许可证：AGPL-3.0。
