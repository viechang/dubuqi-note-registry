# 1.8.1 (2027-01-02)

### 设置界面与菜单写入审查修复
- 修复文件树右键与预览图右键「使用 Excalidraw 编辑」在跨文件/未打开文件场景下偶发切回默认编辑器的竞态：旧实现并发执行 `void switchDoc()` 与同步 `switchEditor()`，被宿主 `DOC_BEFORE_SWITCH` 的 `changeEditor` 重算覆盖；现统一通过 `openDocWithCustomEditor` 在 `await switchDoc` 完成并确认当前文件已到达目标后再 `switchEditor`（若用户在保存确认框取消则不强切）。
- 手写字体设置迁入新版设置「扩展」分区下独立的 `Excalidraw` 分组（`group: excalidraw`）；右键菜单项补齐原生图标名（`pen-solid` / `menu-external`）以对齐菜单图标列。
- README 新增界面截图与简要说明：补充当前 Dubuqi Note 界面下的真实截图、托管到自有 registry 的图片链接与简短入口/设置位置图注（`docs/images/` 同时随包发布），并同步修正 README 中过时的「命令面板 / 旧分组路径」表述。


# 1.8.0 (2027-01-02)

### 系统重构与依赖升级

- **弃用上游 1.7.4 预构建 `editor/` 旧包，改用源码从 npm 全量重建**：
  - 编辑器内核从上游捆绑的旧版 Excalidraw 升级到最新 `@excalidraw/excalidraw@0.18.1`，配套 React / React DOM 升级到最新 `19.3.1`，由 Vite `8.4.6` 以 **ES Module** 格式打包到 `editor/`（同源分包 chunk，全部在 `editor/` 下）；旧版残留的手写体字体名 `Virgil` 适配兼容 0.18 新字体目录结构。
  - 新增 `@types/react@19.3.4` / `@types/react-dom@19.3.0` 严格类型声明，移除旧的 React `any` 类型与类型错误。
- **本地字体与离线资源（零 CDN 字体请求）**：
  - 把 `@excalidraw/excalidraw` 官方 `dist/prod/fonts` 与 `dist/prod/data` 复制到 `editor/fonts`、`editor/data`，并通过 `editor/asset-config.js`（外链经典脚本，保证先于 `<script type="module">` 执行）设置本地 `window.EXCALIDRAW_ASSET_PATH`，无需从 unpkg / Excalidraw CDN 拉取字体或语言包。
  - `editor/index.html` 去掉内联 `<script>this.ctx = ...</script>` 与内联 `<style>`，改为外链 CSS、外链 `asset-config.js` 与 `<script type="module" src="./index.js">`，彻底符合严格 CSP。
- **修复素材库加载与保存的真实 bug**：
  - 旧代码 `const libraryItems = that.loadLibrary()` **漏写 `await`**，把一个 Promise 直接传给 `updateLibrary({ libraryItems })`；现改为先 `await existsUserFile` 探测存在性（新用户空目录不再触发 ENOENT 报错与多余错误 Toast），再 `await loadLibrary()` 并做数组结构校验后 await `updateLibrary`。
  - 加载初始素材库时先同步去重签名，防止初始化回显触发一次无意义的 `onLibraryChange` 反向重写文件；写素材库失败改为明确捕获与提示（旧版 fire-and-forget 静默吞错）。
  - 深度链接 `#addLibrary=` 拉取库文件改走宿主 `proxyFetch` 代理并检查 `res.ok`（不再从编辑器子页直接裸 `fetch` 跨源 URL 撞 `connect-src`）。
- **修复切换手写字体导致未保存画布重载丢失**：旧版 `SETTING_CHANGED` 对手写字体变更直接 `iframe.contentWindow.location.reload()`，未保存图形全部丢失；现改为在编辑器内实时替换 `@font-face`（覆盖 `Excalifont` 与兼容 `Virgil`）CSS 规则，同时对字体名做 CSS 字符清洗防注入，并接入 `I18N_CHANGE_LANGUAGE` 实时切换 Excalidraw 界面语言（`langCode`）与组件卸载清理 hooks。
- **自定义编辑器与文件集成**：
  - 弃用 runtime-api 的 `BaseCustomEditor` / `BaseCustomEditorContent`（内含 `webSecurity: false` 与 `nodeRequire` 旧代码），改为外层 Vue 包装组件 + `getIsDirty` 接入主程序原生 `DOC_PRE_ENSURE_CURRENT_FILE_SAVED` 保存确认框；顶部提供保存状态、保存、重载、在新窗口打开工具栏。
  - 文件读写使用携带 `contentHash` 的 `ctx.api.readFile` / `writeFile` 乐观锁；保留自动保存定时器（并修复 `Number(getSetting('auto-save')) || 4000` 把用户关闭自动保存的 `0` 吞回 4000ms 的问题，现在仅非有限值回退默认 4000ms，`<= 0` 明确关闭自动保存）；嵌入链接校验只放行非本机 `https:`（与宿主 CSP `img-src` 对齐）；编辑器内 `window.open` 外链统一走宿主窄桥 `openExternalUrl`（主进程 `checkExternalUrl` 白名单校验），拒绝脚本协议。
  - `currentFile.status` 改为原地响应式修改（不替换对象引用，避免触发宿主隐藏 Monaco 的 `changeFile` 重置）。已通过宿主真机 CDP 真实鼠标绘制矩形 → `getIsDirty` 变脏 → 工具栏保存写盘并校验磁盘 JSON 元素数的端到端验证。
  - 新增 `ctx.doc.registerDocCategory` 支持新建 `.excalidraw` / `.excalidraw.svg` / `.excalidraw.png`（初始 SVG 移除旧版 `unpkg.com` 远程 `@font-face` 外链，纯本地字体栈）；树与预览图片右键「使用 Excalidraw 编辑」保留并修复稳定 ID。
- **工具链与 i18n**：Vite `8.4.6`（Rolldown）、TypeScript `7.1.2`（`strict` + `noImplicitAny`、零显式 `any` 双检查）、`markdown-it@15.3.0` 类型、`@yank-note/runtime-api` `3.92.1`、`@types/node` `26.6.12`；四语言文案（`en` / `zh-CN` / `zh-TW` / `ru`），保留 `requirements.premium: true`。
