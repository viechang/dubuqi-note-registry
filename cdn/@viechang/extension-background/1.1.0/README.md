# Custom Background（自定义背景）

> 本包由 Dubuqi Note 社区维护，发布在 `@viechang` 命名空间下，**非 Yank Note 官方扩展**；上游版权与 MIT 许可保持不变（见 `UPSTREAM.md` 与 `LICENSE`）。

把本地图片或 HTTPS 图片设置为 Dubuqi Note 的背景。

## 使用方式

1. 在「设置 → 外观」中配置：
   - **背景：图片路径或 HTTPS 地址**：填写本地图片完整路径（桌面端经宿主窄桥 `dialog.readImageDataUrl` 读取为 `data:` URL）或 `https://` 图片 URL。
   - **背景：不透明度**：`0` ~ `1`，默认 `0.2`。
2. 快捷键 `Shift + Alt + B`（或命令面板执行「背景：切换背景图」）可在开启与关闭之间切换，并记忆上次使用的路径；该动作同时暴露给宿主 MCP 工具。
3. 出于内容安全策略（CSP `img-src`）与宿主 `webSecurity` 约束，远程图片仅支持 `https:`（`http:` 会提示并拒绝），本地图片请使用桌面客户端。

## 源码与许可

对应源码位于维护仓库的 `packages/extension-background`（见 `package.json` 的 `repository.directory`）。许可证：MIT（Copyright (c) 2024 Mirion，fork 维护 Dubuqi Note）。
