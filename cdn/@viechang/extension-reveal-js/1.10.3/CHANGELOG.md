# 1.10.3 (2027-01-02)

### 设置界面与菜单写入审查修复
- 状态栏「工具」菜单中「演示 / 打印」菜单项由 `order: 999` 与固定大序号分隔线改为连续 `order: 340 / 341`，消除与带 `order: 0` 或未指定 order 插件菜单项混排及底部分隔线堆叠问题（首尾/相邻分隔线由宿主统一收口）。
- 补全 `zh-TW`、`ru` 菜单文案（原仅 `en` 与 `zh-CN`，繁中与俄文界面下菜单会回退英文），语言切换后状态栏菜单自动刷新。
- README 新增界面截图与简要说明：补充当前 Dubuqi Note 界面下的真实截图、托管到自有 registry 的图片链接与简短入口/设置位置图注（`docs/images/` 同时随包发布），并同步修正 README 中过时的「命令面板 / 旧分组路径」表述。


# 1.10.2 (2027-01-01)

### Fixes

* 适配 Dubuqi Note P3 强制 CSP（`script-src 'self'` 无 `unsafe-inline`）：`buildHTML` 移除内联 `<script> initReveal() </script>`，演示/新窗口与打印改由父窗口在子文档与外链库就绪后统一调用 `processReveal` 初始化（与预览共用初始化链），不再依赖子窗口内联脚本或 `onload` 注入时序
* 默认不再加载 Reveal 官方 `math.js` 插件（其默认从 jsdelivr CDN 拉取 KaTeX/MathJax 脚本与 CSS，在 P3 `script-src 'self'` / `connect-src` 下被拦）；公式使用内核 Markdown KaTeX 已预渲染的 `.katex` HTML，独立 HTML 导出同样去掉远端数学插件引用以支持纯离线打开
* 新增 `helper` 单测覆盖零内联脚本构建、父窗口初始化演示窗口与导出 HTML 无 CDN 数学加载器

# 1.10.1 (2026-12-28)

### Release

* 补丁发布：验证 npm OIDC Trusted Publisher（GitHub Actions `publish.yml`）自动发布与 provenance；无功能变更

# 1.10.0 (2026-12-28)

### Release

* 发布到自有 npm scope `@viechang/extension-reveal-js`（纯 semver `1.10.0`，对应 Dubuqi Note 内置版本 `1.10.0+dbq.1`）
* 扩展 ID 改为 `@viechang/extension-reveal-js`；包内附上游源码与构建脚本，可独立重建

# 1.10.0+dbq.1 (2026-12-22)

### Features

* **extension-reveal-js:** 内置为 Dubuqi Note 官方扩展，随应用分发
* **extension-reveal-js:** 普通 Markdown 文档无需 `::: section`，按标题层级自动分页（可用 `revealJsOpts.autoSplitLevel` 指定最深分页层级或设为 `false` 关闭）
* **extension-reveal-js:** 按实测内容高度/宽度自动缩放每页字号，避免长表格/长段落溢出画布（可用 `revealJsOpts.autoFit: false` 关闭）
* **extension-reveal-js:** 默认左对齐、顶部对齐（`center: false` + `.reveal .slides { text-align: left }`），可用 `customStyle` 覆盖

### Bug Fixes

* **extension-reveal-js:** 修复 `::: section` 之外的顶层内容叠在幻灯片上的问题
* **extension-reveal-js:** 修复预览器在 `Reveal.initialize()` 完成前收到刷新时 `Reveal.slide(undefined, ...)` 抛 `TypeError` 的竞态
* **extension-reveal-js:** 修复独立 HTML 导出标题转义不完整的问题

### Dependencies

* **extension-reveal-js:** 升级 reveal.js 到 `6.0.2`，同步更新插件脚本路径（`dist/plugin/highlight.js`、`dist/plugin/math.js`）

# [1.10.0](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.9.0...extension-reveal-js-1.10.0) (2026-07-11)


### Features

* **extension-reveal-js:** add HTML export for Reveal previews ([47ed21c](https://github.com/purocean/yank-note-extension/commit/47ed21ccca8b492c23fba23acc7375f70666e6b9))



# [1.9.0](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.8.0...extension-reveal-js-1.9.0) (2024-11-23)


### Features

* **extension-reveal-js:** upgrade reveal.js to version 5.1.0 ([cf2ab52](https://github.com/purocean/yank-note-extension/commit/cf2ab52c083ed48c0ab8d14ca300cc2058464605))



# [1.8.0](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.7.0...extension-reveal-js-1.8.0) (2023-11-23)


### Performance Improvements

* **extension-reveal-js:** optimize performance ([5157788](https://github.com/purocean/yank-note-extension/commit/51577882c30d9bb47521cfb1db199c47aecae2bc))



# [1.7.0](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.6.2...extension-reveal-js-1.7.0) (2023-11-22)


### Features

* **extension-reveal-js:** add "Reload (Keep Current Slide)" button ([870a027](https://github.com/purocean/yank-note-extension/commit/870a0273c32d5b07a71053a439f2e49ac5eb83b3))
* **extension-reveal-js:** optimize print ([fe83573](https://github.com/purocean/yank-note-extension/commit/fe835736e9383533cf7613f24b458331bf09e177))
* **extension-reveal-js:** support custom style ([b4adf3b](https://github.com/purocean/yank-note-extension/commit/b4adf3ba4069355bf30d6beb4bf8153bb9654917))



## [1.6.2](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.6.1...extension-reveal-js-1.6.2) (2023-11-11)


### Reverts

* Revert "feat: use base64 image" ([8492d5a](https://github.com/purocean/yank-note-extension/commit/8492d5a0c1c84991d56b06f9176632f8406d1e26))



## [1.6.1](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.6.0...extension-reveal-js-1.6.1) (2023-11-10)


### Features

* use base64 image ([754f36c](https://github.com/purocean/yank-note-extension/commit/754f36c8da832dadff392c1df9bd79b7921acfe0))



# [1.6.0](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.5.1...extension-reveal-js-1.6.0) (2023-11-10)


### Bug Fixes

* **extension-reveal-js:** fix code highlight on rerender ([0840d41](https://github.com/purocean/yank-note-extension/commit/0840d41077ce252058c7c0ba15563928b28e558e))


### Features

* **extension-reveal-js:** upgrade reveal.js to 5.0.2 ([4ee804f](https://github.com/purocean/yank-note-extension/commit/4ee804f2d357095a68a7150829fe43f0590c0e72))



## [1.5.1](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.5.0...extension-reveal-js-1.5.1) (2022-10-23)


### Bug Fixes

* require runtime 3.41.0 ([3e252fa](https://github.com/purocean/yank-note-extension/commit/3e252fa8243bb248ceebb3800290d6119e3c3a74))



# [1.5.0](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.4.0...extension-reveal-js-1.5.0) (2022-10-23)


### Features

* support runtime 3.41.0 ([8392f19](https://github.com/purocean/yank-note-extension/commit/8392f19642a0f3842b279a2d660153e5dc0e1cda))



# [1.4.0](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.3.2...extension-reveal-js-1.4.0) (2022-10-16)


### Features

* support runtime 3.40.0 ([4d5576e](https://github.com/purocean/yank-note-extension/commit/4d5576e4099609e08b35ac35502d88165be4b71c))



## [1.3.2](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.3.1...extension-reveal-js-1.3.2) (2022-08-01)


### Bug Fixes

* **extension-reveal-js:** fix style ([e29194d](https://github.com/purocean/yank-note-extension/commit/e29194dceccd8de85f1aae2c19b0c01c4ba5bb5c))



## [1.3.1](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.3.0...extension-reveal-js-1.3.1) (2022-08-01)



# [1.3.0](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.2.1...extension-reveal-js-1.3.0) (2022-07-28)


### Features

* **extension-reveal-js:** add reveal.js previewer ([322cd7a](https://github.com/purocean/yank-note-extension/commit/322cd7a8b0a589f7962ddc7b40c4efcf9d346676))



## [1.2.1](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.2.0...extension-reveal-js-1.2.1) (2022-07-25)


### Bug Fixes

* **extension-reveal-js:** fix memory leak ([8555464](https://github.com/purocean/yank-note-extension/commit/8555464bb7021cd07e79963647ce232917dd0aa8))



# [1.2.0](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.1.1...extension-reveal-js-1.2.0) (2022-07-24)


### Features

* **extension-reveal-js:** support hot update content ([ef98fce](https://github.com/purocean/yank-note-extension/commit/ef98fce1d25d461f124702dc8d016c2ebaef6f93))



## [1.1.1](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.1.0...extension-reveal-js-1.1.1) (2022-07-14)


### Bug Fixes

* **extension-reveal-js:** fix not work with echarts extension ([a3dba48](https://github.com/purocean/yank-note-extension/commit/a3dba488a1b48365fa0e701f6a5480419bbe3f89))



# [1.1.0](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.0.1...extension-reveal-js-1.1.0) (2022-07-14)


### Performance Improvements

* **extension-reveal-js:** optimize performance ([0f9d305](https://github.com/purocean/yank-note-extension/commit/0f9d30585ccd3af6a24ec9e17e28c1e3dcd0fad0))



## [1.0.1](https://github.com/purocean/yank-note-extension/compare/extension-reveal-js-1.0.0...extension-reveal-js-1.0.1) (2022-07-14)


### Bug Fixes

* **extension-reveal-js:** require yank-note 3.32.0 ([b46faf4](https://github.com/purocean/yank-note-extension/commit/b46faf4e48bf0bac0370e90642f6e616c81d57d4))



# 1.0.0 (2022-07-14)


### Features

* add extension-reveal-js extension ([20ba8f0](https://github.com/purocean/yank-note-extension/commit/20ba8f0d2c079c45b24fdbada3138cd219f6c8f4))



