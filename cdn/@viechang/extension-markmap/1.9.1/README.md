# Markmap

> 本包由 Dubuqi Note 社区维护，发布在 `@viechang` 命名空间下，**非 Yank Note 官方扩展**；上游版权与 AGPL-3.0 许可保持不变（见 `UPSTREAM.md` 与 `LICENSE`）。

基于 Markmap 的思维导图集成：把 Markdown 列表或代码块渲染为可交互脑图，支持离线公式（KaTeX）与代码高亮。

## 截图说明

![Markmap 思维导图预览截图](https://registry.dubuqi.cn/assets/markmap/markmap.png)

图中右侧为全宽铺满预览面板的 Markmap 思维导图，左侧为对应 Markdown 标题与列表结构，节点分支配色清晰且支持缩放与导出 SVG/PNG。使用方式：点击标签栏右上角「切换预览器」选择「Markmap」，或在正文中写 `markmap` 代码块 代码块 / 带 `{.markmap}` 类标记的列表；脑图内部支持本地 KaTeX 公式与代码高亮，不访问外部 CDN。

## 使用方式

1. 列表方式：给列表项加上 `{.markmap}` 属性，或在预览切换器中选择「Markmap 思维导图」预览器。
2. 代码块方式：

   ````
   ```markmap
   # 主题
   - 分支一
     - 细节
   ```
   ````

支持 `$...$` / `$$...$$` 数学公式（本地 KaTeX 渲染，无需外网 CDN）与代码块语法高亮。预览右上角悬停（或键盘 Tab 聚焦）会出现工具按钮：导出 SVG、导出 PNG（原生 Canvas 2x 导出）、重载、在新窗口打开。

## 高级功能与离线说明

- 所有渲染库（`markmap-*@0.18.13`、`d3@7.9.2`）、公式引擎与字体（`katex@0.19.8`）以及高亮主题（`highlight.js@11.13.0`）均随扩展本地分发，不从 jsDelivr/unpkg 拉取任何脚本、样式或字体。
- 本扩展为高级版功能（`requirements.premium: true`）。

## 源码与许可

对应源码位于维护仓库的 `packages/extension-markmap`（见 `package.json` 的 `repository.directory`）。许可证：AGPL-3.0。
