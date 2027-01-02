# Milkdown（所见即所得 Markdown 编辑器）

> 本包由 Dubuqi Note 社区维护，发布在 `@viechang` 命名空间下，**非 Yank Note 官方扩展**；上游版权与 AGPL-3.0 许可保持不变（见 `UPSTREAM.md` 与 `LICENSE`）。

基于 **Milkdown `8.0.0`** 的所见即所得 Markdown 编辑器，作为 Markdown 文件的自定义编辑器接入 Dubuqi Note。

## 使用方式

1. 打开任意 Markdown 文件后，点击编辑器标签栏右侧的「切换编辑器」按钮（或从编辑器切换菜单）选择 **Milkdown 所见即所得**。
2. 在所见即所得视图中直接编辑：支持 GFM 表格、任务列表、删除线、Emoji、代码块语言高亮编辑（内置 CodeMirror 代码块与语言搜索）、链接悬浮编辑、YAML Frontmatter 块与图片拖入上传（上传到宿主附件目录并插入相对路径）。
3. 顶部工具栏：
   - **行内公式 / 块级公式**：在光标处插入 LaTeX 公式模板，插入后**双击公式**即可弹出输入框修改内容（公式离线 KaTeX 渲染，无需外网）；
   - **保存**（或 `Ctrl/Cmd + S`）：立即取最新内容并通过宿主保存接口写入磁盘；
   - **源码编辑**：一键切换到原生 Markdown 源码编辑器（需要精确编辑复杂语法时可随时切换，顶部切换按钮可再切回）；
   - **扩展管理**：打开扩展管理面板禁用或卸载本扩展。

## 数据安全与兼容说明

- 支持未保存修改提示：切换文档时接入宿主原生保存检查（`getIsDirty`）；自动保存后不会重建编辑器，光标与滚动位置保持不变。
- 图片相对路径只在显示层解析为宿主附件地址，保存回 `.md` 文件时仍保留原始相对路径。
- 本扩展为高级版功能（`requirements.premium: true`）。

## 源码与许可

对应源码位于维护仓库的 `packages/extension-milkdown`（见 `package.json` 的 `repository.directory`）。许可证：AGPL-3.0。
