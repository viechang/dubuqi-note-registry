# 2.1.1 (2027-01-02)

### 修复（由纳入宿主测试体系的深度 E2E 捕获）
- **修复光标在段落/标题文本中间点击「块级公式」报 `No valid insertion point for math_block` 且无反应的问题**：`prosemirror-transform` 的 `insertPoint` 仅在光标紧贴父节点首尾时返回位置；改用 `tr.replaceSelectionWith` 自动拆分当前 textblock 并在合法 block 层级插入（配 `doc.check()` 校验与 `insertPoint`/文末兜底），新增 `src/math-insert.ts` 纯函数与多光标位置单测。
- **修复顶部工具栏「源码编辑」按钮漏同步隐藏 Monaco 导致旧稿覆盖风险**：原按钮直接 `switchEditor` 未经过 `performSwitch` 的 `syncHiddenDefaultEditor`；现提取公共纯函数 `syncDefaultMonacoContent`，工具栏按钮在切换前先同步隐藏 Monaco、切换后再做一次 nextTick+延时兜底同步，与 API/快捷键切换路径保持完全一致。

# 2.1.0 (2027-01-02)

### 新增入口与插件简介说明
- **补齐四条清晰可见的入口（安装后无需重启窗口即可用）**：
  1. 标签栏右上角「切换编辑器」（钢笔）按钮菜单中选择「Milkdown 所见即所得」（插件侧主动触发 refresh-custom-editor 并补调 FileTabs.refreshActionBtns，兼容动态注册后宿主按钮不重算的时序）；
  2. 左侧文件树右键任意 `.md` 文件 → 顶层菜单「使用 Milkdown 所见即所得编辑」直接打开并切入；
  3. 任意 `.md` 标签页右键 →「文件 ▸」→「使用 Milkdown 所见即所得编辑」（非当前标签也可直接在该文件上打开，当前已处于所见即所得时显示勾选态）；
  4. 全局快捷键 **Ctrl/Cmd + Shift + M** 一键在源码与所见即所得间切换；同时注册 `forUser` 工作台命令 `milkdown.switch-to-wysiwyg` / `milkdown.toggle-editor`，可在「设置 → 键盘快捷键」搜索 `milkdown` 查看与自定义键位。
- 插件内顶部工具栏提供「源码编辑」按钮一键返回源码编辑器。
- **新增「插件简介」说明弹窗与四语言简介文案**：顶部工具栏新增「插件简介」按钮，展示内核版本（Milkdown 8.0）、功能特性、许可证与非官方声明、四种入口路径图文说明与「扩展管理」直达按钮；package.json 简介与 README 同步重写为完整插件简介。

### 布局与体验修复
- **全宽所见即所得**：自定义编辑器声明 `hiddenPreview: true`，进入 Milkdown 时自动隐藏重复的内置 Markdown 预览栏获得全宽编辑区（对齐上游原插件全宽视图），切回源码编辑器后由宿主自动恢复原预览开关状态。
- **修复编辑器高度只占据部分区域、下方大面积黑屏的问题**：外层容器改用 `position: absolute; inset: 0` 铺满宿主 `.editor` pane，移除 `iframeProps` 上导致高度属性/内联样式混用的 100% 传参，改由 CSS `flex: 1 1 0` + `height: 100%` 接管 iframe 尺寸。
- **切回源码同步隐藏 Monaco 内容防回退**：通过宿主编辑器读写接口在切回默认 Markdown 源码编辑器后把 Milkdown 最新内容写入隐藏 Monaco，避免切回后直接输入用旧缓存覆盖所见即所得内容。
- **顶部工具栏视觉与快捷键规范升级**：统一工具栏高度 token、按钮尺寸/圆角/语义颜色 token，加入模式徽章与状态圆点，移除冗余原生 title 提示与重复「扩展管理」平铺（收进插件简介弹窗）。

> 本次为编辑器内核大版本升级：`editor/` 从沿用上游 1.2.2 预构建产物改为基于 **Milkdown 8.0.0（`@milkdown/kit`）** 源码全新构建。

### 核心引擎升级：Milkdown v6/v7 预构建 → Milkdown `8.0.0`

- **依赖更新**：改用官方统一包 `@milkdown/kit@8.0.0` 与 `@milkdown/theme-nord@8.0.0`（替代旧版分散的 `@milkdown/core@6/7`、`plugin-menu@6.5.4`、`plugin-diagram@7.7.0`、已停止维护的 `@fontsource/roboto` 与 `material-icons` 字体包——新主题直接用系统字体栈，彻底消除字体 CDN/图标字体负担）。
- **从源码全量构建编辑器**（`src/editor.ts` → `editor/index.js` IIFE 自带全部运行依赖，`external: []`，样式合并为 `editor/style.css`，KaTeX woff2 字体输出到 `editor/assets/` 本地同源加载）：
  - 内置 `commonmark`、`gfm`、`frontmatter`（官方 v8 YAML frontmatter 插件替代旧手写隐藏 yaml 节点，frontmatter 内容读写保留更完整）、`clipboard`、`emoji`、`history`、`indent`（按宿主 `editor.tab-size` 配置空格缩进）、`trailing`、`cursor`、`upload`；
  - 富组件：`codeBlockComponent`（内置 CodeMirror 6 代码块编辑体验，并通过 `@codemirror/language-data` 注入语言列表——v8 默认 `languages` 为空数组，已补齐语言搜索）、`linkTooltipPlugin`（链接悬停/编辑提示）。
- **离线数学公式支持**：Milkdown 官方 `@milkdown/plugin-math` 停留在 v7（peer 锁 `core ^7.2`）不兼容 v8，本包在 `src/math-plugin.ts` 使用 v8 原生 `$remark` / `$nodeSchema` 和最新 `remark-math@6.0.0` + `katex@0.19.8` 实现了数学插件：支持 `$...$` / `$$...$$` 解析渲染与 Markdown 无损回写，`throwOnError: false` 防止半截公式抛错打断编辑器；工具栏提供「行内公式 / 块级公式」插入按钮，双击公式弹出宿主 Modal 直接编辑 LaTeX 内容。

### 修复严重的数据保存与光标体验问题

- **接入宿主保存保护（修复切走文档丢稿风险）**：旧版自定义编辑器没有实现 `getIsDirty`，宿主 `DOC_PRE_ENSURE_CURRENT_FILE_SAVED` 会把它当成「永远干净」直接切走文档！现已在 `main.ts` 实现 `getIsDirty` 并在编辑器内维护 `currentFile.status` 脏状态，切换文档时正确弹出宿主原生保存确认框。
- **显式保存零防抖丢字**：旧版仅依靠 `listenerCtx.markdownUpdated` 回写 `currentContent`（有防抖延迟）再触发 `triggerSave()`，快速输入后立即按 Ctrl+S 会丢最后几百毫秒的字符；现在保存前直接通过 Milkdown 宏 `getMarkdown()` 从当前实例同步取出最新 Markdown 再调 `ctx.editor.triggerSave()`，同时支持编辑器内 `Ctrl/Cmd + S` 捕获拦截与工具栏「保存」按钮。
- **修复每次自动保存后光标丢失与滚动跳顶**：旧版 `watch(() => ctx.store.state.currentFile)` 监听整个对象引用，保存成功后宿主更新文件状态对象导致每次都 `editor.destroy()` 重建并 `window.scrollTo(0, 0)`。现在通过纯函数 `shouldReloadEditor`（`src/milkdown-core.ts`，配单测）只在「文件 URI 切换」或「真正的外部内容变更」时重建实例，普通保存状态刷新保持当前编辑器与光标/滚动位置不变，并为异步创建/销毁加上单调序号防并发竞态。
- **真机 E2E 抓出并根治装载假脏与重载回环、公式插入位置非法**：
  - Milkdown 初次挂载也会回调一次 `markdownUpdated`，且序列化规范化文本与磁盘原文长度/格式不同；叠加 `markStoreDirty` 替换 `currentFile` 对象引用（触发宿主隐藏 Monaco 的 `changeFile`）与 `watch(() => [repo, path, content])` 返回新数组字面量导致的重复回调，会出现「打开即误标脏、插入节点后编辑器被误判为外部变更而重建回旧内容」。现用 ProseMirror `doc.eq(instanceInitialDoc)` 过滤初次装载与纯选区变化，`file.status` 原地响应式修改，拆分原始字符串 watch 并引入 `loadedFileContent` 外部变更判据（打开不脏、自动保存不重载、外部改盘仍可重载）。
  - 工具栏行内/块级公式插入改用 schema 节点 + `@milkdown/kit/prose/transform` 的 `insertPoint` 计算合法插入位置后直接插入（替代 `pos=-1` 传给 `insertPos` 导致 `tr.replace` 抛 RangeError 的写法），并把 `message` 监听正确挂在 iframe 自身的 `window` 上。

### 架构、离线相对图片与安全

- **不再依赖 `embed-boot.js` 和模块顶层 `globalThis.ctx`**：`editor/index.js` 在初始化函数内按需读取 `window.parent.ctx`（trusted `/embed/` 同源上下文），外层 `CustomEditor.vue` 仅注入一个外链 `<script src>` + 一个 `<link>`，严格满足 `/embed/` `script-src 'self'`。
- **相对路径图片正确显示且不污染源文本**：新增自定义 `image` NodeView（`src/image-node-view.ts`）只在展示 DOM 上将相对路径解析为宿主附件 URL（`ctx.base.getAttachmentURL`），ProseMirror 文档中的 `src` 保持用户原相对路径，导出/保存的 Markdown 保持干净相对路径。
- **UI 与工程规范**：外层新增简洁工具栏（状态提示、行内/块级公式插入、保存、一键切换到原生 Markdown「源码编辑」、扩展管理），样式全部走宿主语义 token；四语言 i18n（`en`/`zh-CN`/`zh-TW`/`ru`）；Vite `8.4.6`（Rolldown）、TypeScript `7.1.2`（`strict` + `noImplicitAny`、零显式 `any` 双检查）、`@types/node` `26.6.12`；保留 `requirements.premium: true`。
