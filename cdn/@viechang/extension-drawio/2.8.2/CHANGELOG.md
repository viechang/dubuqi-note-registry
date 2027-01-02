# 2.8.2 (2027-01-02)

### 设置界面与菜单写入审查修复
- 修复文件树右键与预览图右键「使用 Draw.io 编辑」在跨文件/未打开文件场景下被宿主 `changeEditor` 覆盖回默认编辑器的竞态：新增纯函数编排 `openDocWithCustomEditor`（配单测），先 `await switchDoc` 并校验 `currentFile` 已到达目标（取消保存确认时不切），再 `switchEditor("drawio")`。
- 文件树与预览图右键菜单项补充原生图标 `pen-solid` / `menu-external`，与新版 `ContextMenu` 图标列对齐。
- README 新增界面截图与简要说明：补充当前 Dubuqi Note 界面下的真实截图、托管到自有 registry 的图片链接与简短入口/设置位置图注（`docs/images/` 同时随包发布），并同步修正 README 中过时的「命令面板 / 旧分组路径」表述。


# 2.8.1 (2027-01-02)

### 系统重构与依赖升级

- **版本号说明**：`2.8.0` 在 npm 2027 异步发布队列中进入内部暂存槽后超过 12 分钟未公开入库且重发返回 `409 Cannot publish over previously staged version`（npm 平台偶发“已受理但永不上线”卡单），为避免内部暂存占位阻塞版本唯一索引，直接递增为 `2.8.1` 发布；功能代码与 `2.8.0` 完全一致。

- **内嵌 Draw.io Webapp 从上游旧版 `31.4.5` 升级到官方 `33.0.2`**：
  - `scripts/prepare-assets.mjs` 改为下载 `jgraph/drawio` 官方 Release `v33.0.2` 的 `draw.war`（约 52MB），按固定 **sha512** 校验完整性，并用纯 Node ZIP 中央目录解析器解压到全新的 `webapp/` 目录（跳过 Java 服务端 `WEB-INF/` 与 `META-INF/`，纯静态前端资源、零额外 npm 依赖，CI `publish.yml` 发布前自动执行不变）。
  - 静态子站目录由 Maven 遗留嵌套路径 `drawio/src/main/webapp` 收敛为直观的 `webapp/`；官方构建默认 `EXPORT_URL = null`、`math4` 为单文件 SVG 输出 MathJax（无外部字体请求），数学公式离线可用。
- **自定义编辑器弃用 `@yank-note/runtime-api` 基类与脆弱内部 Hook 重写**：
  - 不再使用 `BaseCustomEditor` / `BaseCustomEditorContent`（内部仍含 `webSecurity: false` 参数与 `env.nodeRequire('@electron/remote')` 代码，且模块顶层缓存 `globalThis.ctx`）。
  - 编辑器 iframe `editor/index.html` 改为**零内联脚本**（仅 `<script src="./index.js">`），直接以 `window.parent.ctx` / `window.opener.ctx` 获取宿主上下文，彻底移除内联 `this.ctx = ...` 赋值。
  - 移除 `App.prototype.updateActionStates` 猴子补丁、手动劫持 `editor.modified` 和把 `EXPORT_URL` 指到远端 `https://convert.diagrams.net/node/export` 的逻辑（远端域名在 `connect-src 'self'` 下也不可达）；改用 draw.io 官方 embed 消息协议（`load` / `autosave` / `save` / `export`），保存时由 draw.io 导出 XML / SVG / PNG（`xmlsvg` / `xmlpng`）落盘。
  - **正确的脏检查与保存保护**：通过 `getIsDirty` 接入主程序原生 `DOC_PRE_ENSURE_CURRENT_FILE_SAVED` 保存确认框（替代旧版 `beforeunload` 调远端对话框）；文件写入携带 `contentHash` 乐观锁更新（防并发覆盖外部修改），写入失败弹出本地化错误提示并保留未保存状态；快捷键 `Ctrl/Cmd + S` 直接落盘。
  - 跨窗口通信全部使用同源 `postMessage`（指定 `targetOrigin = location.origin` 而非 `'*'`，双向校验 `origin` 与 `source` 窗口句柄）。
  - 外层新增编辑器状态栏（保存状态、保存、重载、在新窗口打开按钮）；新窗口打开显式传 `alwaysOnTop: false`。
  - `.drawio.svg` 初次 `load` 先经 `resolveDrawioViewerSource` 从 SVG `content` 属性提取内嵌 `<mxfile>` 再交给 draw.io `load.xml`（draw.io 内嵌 `load.xml` 只接受 mxfile/diagram XML，直接传 `<svg>` 不会恢复图形单元）；`currentFile.status` 改为原地响应式修改，避免触发宿主隐藏 Monaco 重置。
- **原生文件类型与上下文菜单集成**：通过 `ctx.doc.registerDocCategory` 注册 `.drawio`、`.drawio.svg`、`.drawio.png` 三种新建文件类型（新建对话框直接可建 Draw.io 文件，替代旧版 tree context menu 弹手写 modal 拼文件名的方式），并在文件树与预览本地图片右键提供「使用 Draw.io 编辑」菜单项（稳定菜单 ID，大小写不敏感后缀识别）。
- **Fence 预览精简与增强**：Markdown `xml --drawio--`、`drawio` 代码块（新增支持 ` ```drawio ` 直接围栏）、wiki.js `diagram` 及 `link-type="drawio"` 链接均可预览；预览复用宿主 `ctx.embed.IFrame`（`trusted: true`，自动 ResizeObserver 测高、主题与 palette 同步、`emitResize`）；`.drawio.svg` 自动从 `content` 属性提取原始 mxfile XML 离线渲染；支持预览上方一键「使用 Draw.io 编辑」。
- **依赖与规范**：Vite `8.4.6`（Rolldown，主入口 `vue` 外链 `ctx.lib.vue`，编辑器页独立无框架产物）、TypeScript `7.1.2`（`strict` + `noImplicitAny`、零显式 `any`、`tsc` + `vue-tsc` 双检查）、`markdown-it@15.3.0`、`@yank-note/runtime-api@3.92.1`（仅构建期取 `YN_LIBS`）、`@types/node@26.6.12`；四语言 i18n（`en`/`zh-CN`/`zh-TW`/`ru`）；保留非 premium 与 AGPL-3.0。
