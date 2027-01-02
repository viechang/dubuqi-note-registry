# 1.4.3 (2027-01-02)

### 设置界面与菜单写入审查修复
- `displayName` 与 `labels` 改为 getter、`registerDocCategory` 的 `displayName` 改为 getter：右键菜单每次打开时读取最新语言文案，「切换编辑器」与「新建文件」弹窗标签随语言切换更新。
- 补齐 `zh-TW`、`ru` 菜单与对话框文案；确认宿主在标签右键「文件 ▸」与文件树右键聚合层统一清理首尾/相邻分隔线后，自定义编辑器菜单项在 `file-actions` 与文件树右键中无孤线。
- 新增跨平台构建脚本 `scripts/vite-build.mjs`，替代 POSIX `env NODE_ENV=...` 前缀（修复 Windows 下无法执行 `npm run build` 的问题），保持 `build` 全流程在 Windows 与 Linux CI 行为一致。
- 将原由 `scripts/patch.mjs` 在压缩产物 `main/index.js` 上做变量名敏感字符串替换注入的 Applet 沙箱组件下沉到源码 `src/applet.ts`（独立模块，不污染经 `lib.ts` 间接进入编辑器子页面的模块图），完整保留沙箱属性、opaque origin 与 `event.source` 校验、toast/resize 限流与属性白名单；同时修复原模板用小写 `onload` 作为 Vue `h()` props 会被当普通 HTML 属性写成内联 `onload="..."` 触发 CSP 拦截的问题（改用 `onLoad` / `onError`）。`patch.mjs` 的 `main/index.js` 部分改为头部标记注入与安全断言。
- README 新增界面截图与简要说明：补充当前 Dubuqi Note 界面下的真实截图、托管到自有 registry 的图片链接与简短入口/设置位置图注（`docs/images/` 同时随包发布），并同步修正 README 中过时的「命令面板 / 旧分组路径」表述。


# 1.4.2 (2027-01-01)

### Fixes

* 适配宿主 `ctx.i18n.createI18n` API 收敛：`registerDocCategory` 的 `displayName` 改用 `i18n.t('vue-file')` 返回真实字符串，消除 `register` 中 `i18n.$$t is not a function` 导致的注册中断
* 补充 `verify-dist` 产物禁用 `$$t` 断言；在 P3 新宿主姿态下实测 `/extensions/` 自定义编辑器 iframe 与沙箱预览隔离链可正常加载

# 1.4.1 (2026-12-28)

### Release

* 补丁发布：验证 npm OIDC Trusted Publisher（GitHub Actions `publish.yml`）自动发布与 provenance；无功能变更

# 1.4.0 (2026-12-28)

### Release

* 发布到自有 npm scope `@viechang/extension-repl`（纯 semver `1.4.0`，对应 Dubuqi Note 内置版本 `1.4.0+dbq.1`）
* 扩展 ID 改为 `@viechang/extension-repl`；包内附上游源码与构建脚本，可独立重建

# 1.4.0+dbq.1

### Security

* 内置到 Dubuqi Note，默认禁用并纳入主进程高级版授权策略。
* `vue --applet--` 在两层不透明源沙箱中自动运行，移除 `window.parent.ctx` 与 `window.parent.parent` 等宿主访问链；仅保留离线 Vue 编译、受控 Toast 与高度同步。消息监听绑定到 iframe 所在文档的窗口，主题按宿主实际明暗方案同步；主进程额外拦截内层预览的跨文档自导航。
* `.vueapp.zip` 编辑器继续保留完整受信任功能，其 SFC 预览改用随包分发的离线 Vue 运行时和受限 iframe CSP。


# [1.4.0](https://github.com/purocean/yank-note-extension/compare/extension-repl-1.3.0...extension-repl-1.4.0) (2025-03-17)


### Features

* support runtime 3.82.0 ([8cae39b](https://github.com/purocean/yank-note-extension/commit/8cae39b3de3c5288441004f90944dde0f812eb84))



# [1.3.0](https://github.com/purocean/yank-note-extension/compare/extension-repl-1.2.2...extension-repl-1.3.0) (2024-07-05)


### Features

* **extension-repl:** support runtime 3.73.0 ([9e450fa](https://github.com/purocean/yank-note-extension/commit/9e450fa97d8a4c71939177de7337f7e69957bb93))



## [1.2.2](https://github.com/purocean/yank-note-extension/compare/extension-repl-1.2.1...extension-repl-1.2.2) (2024-06-22)


### Features

* update code completion items to use block formatting ([aa67d7e](https://github.com/purocean/yank-note-extension/commit/aa67d7ea480f7845cc73fffd3fc92708c7bf3c45))



## [1.2.1](https://github.com/purocean/yank-note-extension/compare/extension-repl-1.2.0...extension-repl-1.2.1) (2024-01-18)


### Bug Fixes

* **extension-repl:** fix bug ([d115e8b](https://github.com/purocean/yank-note-extension/commit/d115e8b3672d5d703c2d79e3552d1cc945489b42))



# [1.2.0](https://github.com/purocean/yank-note-extension/compare/extension-repl-1.1.0...extension-repl-1.2.0) (2024-01-18)


### Features

* **extension-repl:** handle compile error ([61d32c3](https://github.com/purocean/yank-note-extension/commit/61d32c3fd71032b4882779a85e34a814b3e25bbc))



# [1.1.0](https://github.com/purocean/yank-note-extension/compare/extension-repl-1.0.1...extension-repl-1.1.0) (2024-01-18)


### Features

* **extension:** add vue applet: ([f3da4bc](https://github.com/purocean/yank-note-extension/commit/f3da4bc9c296b77a5af4d3126bb9a28b350c8ccf))



## [1.0.1](https://github.com/purocean/yank-note-extension/compare/extension-repl-1.0.0...extension-repl-1.0.1) (2024-01-13)



# 1.0.0 (2024-01-13)


### Features

* add extension-repl ([0b10b4d](https://github.com/purocean/yank-note-extension/commit/0b10b4d7f91ba9ad99693cb4145cde2bee92ca84))



