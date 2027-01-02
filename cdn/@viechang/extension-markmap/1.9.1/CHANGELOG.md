# 1.9.1 (2027-01-02)

- **修复全屏预览器脑图缩成顶部 150px 矮条的问题**：`.markmap-preview-root` 补充 `display: flex; flex-direction: column; height: 100%; min-height: 0` 布局，`.markmap-preview.is-full` 改为 `flex: 1 1 0; min-height: 0`（不再依赖父级 `height: auto` 下失效的 `height: 100%`），让脑图画布铺满整个预览面板。
- **README 新增界面截图与简要说明**：使用随包托管到自有 registry 的高清中文界面截图说明入口与配置位置（`docs/images/markmap.png` 同时随包发布）。

# 1.9.0 (2027-01-02)

### 更新与重构

- **核心库全面升级并改为从 npm `devDependencies` 自动同步（移除手拷 `vendor/` 静态文件）**：
  - `markmap-lib` / `markmap-view` / `markmap-toolbar` 升级至最新 `0.18.13`（`0.18.13` 支持 frontmatter 选项、checkbox、新工具栏暗色切换等）；
  - `d3` 由旧内嵌 `v6.7.0` 升级到最新 `7.9.2`；
  - 新增本地打包 `katex@0.19.8`（`katex.min.js` + `katex.min.css` + woff2 字体）与 `highlight.js@11.13.0`（github 亮/暗双主题合并为本地 CSS）到 `dist/`，全部经同源 `/extensions/` 加载。
- **公式与代码高亮离线完整呈现、0 CSP 违规**：不再丢弃所有资产导致公式裸文本/无高亮，也不再调用 `transformer.getAssets()`（上游资产夹带 jsdelivr CDN 的 `webfontloader` 与需要内联执行的 `iife` WebFontConfig 脚本）。本地加载 `katex.min.js` 供 `markmap-lib` 在 transform 阶段直接渲染公式 HTML，配合本地 `katex.min.css`/字体与本地 highlight CSS 即可在 `script-src 'self'`、`font-src 'self' data:` 下完整离线渲染；同时移除 `md.validateLink = () => true` 不安全链接放行。
- **本地打包 highlight.js `11.13.0` 脚本本体（`dist/highlight.min.js`），阻断内置插件的 jsDelivr 回退**：`markmap-lib` 浏览器 IIFE 内置 `hljs` 插件在 `window.hljs` 缺失时会动态注入 `https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11.11.1/highlight.min.js`（严格 CSP 下必被拦截）。因 highlight.js v11 npm 包不再附带预构建 `build/` 目录，本包通过 `scripts/highlight-entry.mjs` 用 Vite 从官方 ESM 源码打包核心 + 25 种常用语言与常用别名，在 `markmap-lib.iife.js` 之前预置 `window.hljs`，既彻底消除 CDN 回退违规又保留代码块语法高亮。
- **导出前快照失败不静默**：`EXPORT_BEFORE_PREPARE` 生成思维导图 SVG 快照失败时记录并向上抛出，由宿主导出流程反馈用户，避免导出 HTML/PDF 中出现静默空白的思维导图。
- **修复就绪竞态**：`/embed/` 的 `iframe.onload` 在初始壳文档加载完即触发，早于 `html` 内串行装载的外链脚本执行完。现在在外链脚本末尾追加外链 `markmap-ready.js`（CSP 合规），置位 `__markmapReady` 并派发 `markmap-ready` 事件，配合 `waitForMarkmapReady` 有界轮询与令牌取消实现双保险初始化，防重复初始化守卫与卸载清理完整。
- **修复 PNG 导出崩溃（宿主移除 `ctx.lib.domtoimage`）**：主程序已把 `dom-to-image` 从 `ctx.lib` 移除（旧代码调用 `ctx.lib.domtoimage.toPng` 必抛 undefined），改用浏览器原生 `XMLSerializer` + Blob URL + `<canvas>` 2x 矢量光栅化导出 PNG，零外部依赖；导出 SVG 同样使用 `XMLSerializer` 输出良构 XML 并内联样式；`prepareExport` 与定时器清理改用 `try/finally` 和卸载钩子保证异常恢复。
- **宿主新特性与体验**：
  - 新窗口预览显式传 `alwaysOnTop: false`（宿主 `env.openWindow` 默认 `alwaysOnTop: true`，旧版打开的思维导图窗口总是置顶遮挡编辑器）。
  - 链接/wiki-link 插件 API 改为懒获取并做空值守卫（插件未启用时降级而非崩溃）；`bullet_list_open` 规则对缺失 `env.bMarks`/`env.source` 做安全防御；支持 ` ```markmap 带附加属性` 代码块（按首个 info 词识别）。
  - 动作按钮 hover 与键盘 `:focus-within` 均可见；四语言 i18n（`en`/`zh-CN`/`zh-TW`/`ru`），预览按钮与补全标签随语言切换自动更新。
- **工程规范**：Vite `8.4.6`（Rolldown）、TypeScript `7.1.2`（`strict` + `noImplicitAny`、零 `any`、双编译器 typecheck）、`markdown-it@15.3.0` 类型、`@types/node@26.6.12`；移除 `@yank-note/runtime-api` 运行时依赖与陈旧拼写 `require: true`。
