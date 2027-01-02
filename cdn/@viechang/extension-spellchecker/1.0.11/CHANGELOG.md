# 1.0.11 (2027-01-02)

### 设置界面与菜单写入审查修复
- 设置 schema 注册移出 `whenEditorReady`：插件启用即同步写入设置面板（不再依赖 Monaco 就绪时机），使用独立分组 `spellchecker`（左侧导航归属「扩展」区，分组标题随四语言显示「拼写检查 / Spell Checker / 拼字檢查 / Проверка орфографии」），标题简化为「词典 / 单词正则表达式」等短标题避免与分组标题重复。
- 读取 `USER_DATA` 目录改为在源码直接调用窄桥 `extension.getUserDataPath()` 并带完整 try/catch 回退（回退显示相对目录名），`SETTING_PANEL_BEFORE_SHOW` 钩子全程不抛异常；词典下拉 `enum` 始终包含当前已配置词典与默认 `en`（并同步 `enum_titles`），防止词典列表拉取为空时保存设置把当前词典冲成空值或触发 required 误报。
- 补齐 `zh-TW`、`ru` 词典设置与正则校验文案（校验报错改为四语言消息），监听 `I18N_CHANGE_LANGUAGE` 重新应用 schema；`description` 现在展示真实 `USER_DATA` 绝对目录而非仅扩展名；状态栏「工具」菜单开关项改为单一勾选菜单项（`order: 330`），去掉自带前后双分隔线。
- 源码层移除 `ctx.api.rpc`（原后处理正则补丁脚本 `scripts/patch.mjs` 改为幂等构建后断言，不再依赖压缩变量名做字符串替换）。
- README 新增界面截图与简要说明：补充当前 Dubuqi Note 界面下的真实截图、托管到自有 registry 的图片链接与简短入口/设置位置图注（`docs/images/` 同时随包发布），并同步修正 README 中过时的「命令面板 / 旧分组路径」表述。


# 1.0.10 (2027-01-01)

### Fixes

* 适配宿主 `ctx.i18n.createI18n` API 收敛（L-01 移除返回伪字符串对象的 `$$t`）：设置 schema 标题与描述改用 `i18n.t(...)` 返回真实字符串，修复 `register` 阶段 `$$t is not a function` 导致设置项注册中断的存量断代问题
* 已在 P3 新宿主姿态（`webSecurity: true` + 强制 CSP + `sandbox: true`）下真机验证同源 module Worker 与词典加载正常，`verify-dist` 新增产物禁用 `$$t` 校验

# 1.0.9 (2026-12-28)

### Release

* 补丁发布：验证 npm OIDC Trusted Publisher（GitHub Actions `publish.yml`）自动发布与 provenance；无功能变更

# 1.0.8 (2026-12-28)

### Release

* 发布到自有 npm scope `@viechang/extension-spellchecker`（纯 semver `1.0.8`，对应 Dubuqi Note 内置版本 `1.0.8+dbq.1`）
* 扩展 ID 改为 `@viechang/extension-spellchecker`；包内附上游源码与构建脚本，可独立重建

# 1.0.8+dbq.1 (2026-12-23)

### Features

* **extension-spellchecker:** 内置为 Dubuqi Note 官方扩展，随应用分发（默认禁用）

### Bug Fixes

* **extension-spellchecker:** 数据目录路径改由主进程窄接口读取，移除对 `api.rpc` 的渲染层依赖

---

以下为上游 `@yank-note/extension-spellchecker` 的历史记录，保持原样。

## [1.0.8](https://github.com/purocean/yank-note-extension/compare/extension-spellchecker-1.0.6...extension-spellchecker-1.0.8) (2025-05-12)


### Bug Fixes

* **extension-spellchecker:** add 'plugin' group to setting schema if missing [#30](https://github.com/purocean/yank-note-extension/issues/30) ([3d1874c](https://github.com/purocean/yank-note-extension/commit/3d1874c3a9e6e9a2c741adb204d1b335e9fb8773))



## [1.0.7](https://github.com/purocean/yank-note-extension/compare/extension-spellchecker-1.0.6...extension-spellchecker-1.0.7) (2025-01-23)


### Bug Fixes

* **extension-spellchecker:** skip processing when editor is in composition ([28f2fae](https://github.com/purocean/yank-note-extension/commit/28f2faeaf54c4f4d0ebc31027694bad47d189155))



## [1.0.6](https://github.com/purocean/yank-note-extension/compare/extension-spellchecker-1.0.5...extension-spellchecker-1.0.6) (2025-01-09)


### Bug Fixes

* **extension-spellchecker:** correct regex for word matching to include apostrophes ([852f15b](https://github.com/purocean/yank-note-extension/commit/852f15bb476e162c7b3a9a3e7b468809621d2383))



## [1.0.5](https://github.com/purocean/yank-note-extension/compare/extension-spellchecker-1.0.4...extension-spellchecker-1.0.5) (2025-01-08)


### Bug Fixes

* **extension-spellchecker:** add conditional check for default editor state ([04f40b0](https://github.com/purocean/yank-note-extension/commit/04f40b0bb927df33dce5965fcf8faf88bb7f225d))



## [1.0.4](https://github.com/purocean/yank-note-extension/compare/extension-spellchecker-1.0.3...extension-spellchecker-1.0.4) (2025-01-02)


### Bug Fixes

* **extension-spellchecker:** correct path format in dictionary setting description ([ecc055d](https://github.com/purocean/yank-note-extension/commit/ecc055d895d7aa9058a76799d799145c4113f8f3))



## [1.0.3](https://github.com/purocean/yank-note-extension/compare/extension-spellchecker-1.0.2...extension-spellchecker-1.0.3) (2025-01-02)


### Bug Fixes

* **extension-spellchecker:** enhance regex to match words at string boundaries ([ae8c52e](https://github.com/purocean/yank-note-extension/commit/ae8c52e8f26449aa329d9c88be081125322ac15d))



## [1.0.2](https://github.com/purocean/yank-note-extension/compare/extension-spellchecker-1.0.1...extension-spellchecker-1.0.2) (2025-01-01)


### Bug Fixes

* **extension-spellchecker:** correct user dictionary filename and improve regex for word matching ([95cd139](https://github.com/purocean/yank-note-extension/commit/95cd139f601afe49e7449deb657387f86aa26641))



## [1.0.1](https://github.com/purocean/yank-note-extension/compare/extension-spellchecker-1.0.0...extension-spellchecker-1.0.1) (2025-01-01)


### Bug Fixes

* **spellchecker:** improve word handling and user dictionary initialization ([c5535c3](https://github.com/purocean/yank-note-extension/commit/c5535c3fa42dff44436ef861c14120000a2b5b3d))



# 1.0.0 (2025-01-01)


### Features

* **extension-spellchecker:** add initial spellchecker extension ([24c2f45](https://github.com/purocean/yank-note-extension/commit/24c2f4581fbc3cd708e5b7eed8fe1fb22e38b156))
