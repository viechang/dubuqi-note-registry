# Milkdown（所见即所得 Markdown 编辑器）

> 本包由 Dubuqi Note 社区维护，发布在 `@viechang` 命名空间下，**非 Yank Note 官方扩展**；上游版权与 AGPL-3.0 许可保持不变（见 `UPSTREAM.md` 与 `LICENSE`）。

## 插件简介

本扩展将 **[Milkdown v8](https://milkdown.dev/)** 所见即所得（WYSIWYG）Markdown 编辑器完整嵌入 Dubuqi Note：你可以像使用富文本编辑器一样直接在渲染后的版面上书写、排版和调整内容，**保存到磁盘时始终转换回标准 Markdown（`.md`）文本**，不引入私有格式或锁定数据，随时可以在原生 Monaco 源码编辑器、Typora、Obsidian、Git 仓库中无缝打开与协作。

### 核心特性

- **Milkdown v8 最新内核**：基于 `@milkdown/kit` `8.0.0` 与 `@milkdown/theme-nord` `8.0.0` 源码构建（非上游 v6 旧预构建包），开箱即用。
- **完整 Markdown 排版支持**：GFM 表格、任务列表、删除线、Emoji 快捷输入、YAML Frontmatter 块、引用块、列表缩进与拖放。
- **代码块语法高亮**：内置 CodeMirror 6 代码块与 `@codemirror/language-data` 语言列表，支持语言搜索与编辑态着色。
- **离线数学公式**：自研 v8 兼容数学插件（`remark-math` `6.0.0` + `katex` `0.19.8`），支持 `$...$` 行内公式与 `$$...$$` 块级公式，离线渲染无需外网；**双击公式即可弹出输入框修改内容**。
- **图片与链接**：图片相对路径仅在显示层解析为宿主附件地址（保存回文件时仍是干净的相对路径），支持图片拖入上传（存入宿主附件目录）与链接悬浮编辑；内置链接安全校验与宿主窄桥外链打开。
- **多入口快速切换与原生保存保护**：提供 4 种打开/切换入口与顶部工具栏切换按钮，支持 `Ctrl/Cmd + Shift + M` 全局快捷键；接入宿主原生 `getIsDirty` 切文档未保存保护。

## 入口介绍（如何找到并打开 Milkdown）

安装或启用本插件后**无需重启窗口**，以下 **4 种入口**立即可用（默认针对扩展启用账号已具备高级版授权的用户；本插件为 `requirements.premium: true` 的高级版扩展）：

![Milkdown 入口使用指南](https://registry.dubuqi.cn/assets/milkdown/milkdown-entry-guide.png)

### ① 标签栏右上角「切换编辑器」（原插件经典入口）

打开任意 `.md` 文件后，点击编辑器标签栏右上角的**钢笔图标**（鼠标悬停提示「切换编辑器」），在弹出菜单中选择 **「Milkdown 所见即所得」**；菜单中带 ✓ 的项表示当前正在使用的编辑器。

> 本版本插件会在加载时主动触发编辑器列表与标签按钮刷新，修复了「动态安装/启用插件后切换按钮不立即出现」的问题（同时要求主程序 ≥ 3.93 或配合本仓库已修复 `Editor.vue` 的版本获得即时按钮体验）。

### ② 左侧文件树右键菜单（无需先打开文件）

在左侧文件树中找到任意 `.md` 文件，**右键点击它**，在右键菜单中直接点击 **「使用 Milkdown 所见即所得编辑」**（带钢笔图标项），即可立即打开该文件并进入 Milkdown 视图。文件尚未打开时也能一步直达。

### ③ 标签页右键「文件 ▸」子菜单

在顶部已打开的标签页上右键，选择 **「文件 ▸」** 展开子菜单，点击 **「使用 Milkdown 所见即所得编辑」**。如果你当前已经在 Milkdown 中，该项会显示勾选状态 ✓，点击可切回源码。

### ④ 全局快捷键 `Ctrl / Cmd + Shift + M`

随时按下 **`Ctrl/Cmd + Shift + M`** 即可在当前 Markdown 文档的「Milkdown 所见即所得」与「源码编辑器」之间一键往返。

- 想换成自己习惯的键位？打开 **「设置 → 键盘快捷键」**（工作台页签），搜索 **`milkdown`**，即可找到并修改本插件注册的两个命令键位：
  - `milkdown.toggle-editor`（Milkdown: 切换所见即所得 / 源码编辑器，默认绑定 `Ctrl/Cmd + Shift + M`）
  - `milkdown.switch-to-wysiwyg`（Milkdown: 使用所见即所得编辑当前文档，默认不占用快捷键，可自行绑定）

### 在 Milkdown 内一键切回源码

在 Milkdown 界面顶部工具栏点击蓝色的 **「源码编辑」** 按钮（或在第 ① 步的切换菜单中选择「默认编辑器」）即可立即切回纯文本源码。**切回源码时插件会自动把最新内容同步进默认编辑器模型**，不会出现切回后看到旧文本或后续输入覆盖新内容的情况。

## 界面效果与插件简介弹窗

下图是真实的 Milkdown 全宽编辑界面（右侧重复的内置 Markdown 预览会在进入 Milkdown 时自动隐藏以提供全宽编辑空间，切回源码编辑器后自动恢复你原来的预览开关状态）：

![Milkdown 编辑器界面效果](https://registry.dubuqi.cn/assets/milkdown/milkdown-editor-preview.png)

顶部工具栏功能一览：

- **行内公式 / 块级公式**：在当前光标位置插入 `$E = mc^2$` 或 `$$...$$` 公式节点，双击公式文本即可修改；
- **保存**：立即通过宿主保存接口将最新 Markdown 写入磁盘（也可使用宿主默认 `Ctrl/Cmd + S`）；
- **源码编辑**：无损切换到原生 Markdown 源码编辑器；
- **插件简介**：打开内置「插件简介」弹窗，查看插件功能介绍、四种入口说明图文指引，以及直达 **「扩展管理」**（可在此禁用或卸载插件）的按钮。

## 数据安全与兼容说明

- **原生未保存保护**：实现了自定义编辑器 `getIsDirty` 接口，切换到其他文件时宿主会按你的设置提示保存未提交的修改，避免静默丢稿。
- **无回环重载丢字**：通过 ProseMirror 文档结构对比过滤初次装载与纯选区变化，保存状态刷新、自动保存不会重建编辑器，光标和滚动位置保持不变；仅在文件身份切换或真正的外部磁盘变更时才重新装载内容。
- **写入安全**：保存回 `.md` 文件的始终为纯文本 Markdown；不会调用已删除的旧版 `proxyRequest`、`rpc`、`$$t` 或 Node `require` 接口，兼容强制 CSP（`script-src 'self'`）与 `sandbox: true` 环境。
- **系统与语言**：支持 `en`、`zh-CN`、`zh-TW`、`ru` 四种界面语言，随宿主语言切换即时刷新菜单、工具栏与简介文案。
- **授权说明**：本扩展沿用上游定位声明为高级版扩展（`requirements.premium: true`），需要已激活的高级版授权方可加载运行。

## 源码与许可

- 上游项目：[Yank Note extension-milkdown](https://github.com/purocean/yank-note-extension)（`@yank-note/extension-milkdown`）
- 对应源码：本维护仓库 `packages/extension-milkdown`（见 `package.json` 的 `repository.directory`）
- 许可证：AGPL-3.0（完整原始 `LICENSE` 随包附带；Milkdown、KaTeX、CodeMirror 等第三方组件遵循其各自开源许可）
