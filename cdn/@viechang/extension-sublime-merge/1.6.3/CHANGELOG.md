# 1.6.3 (2027-01-02)

### 设置界面与菜单写入审查修复
- 源码直接调用主进程窄桥 `__YN_BRIDGE__.extension.openInSublimeMerge({ repo, path, type })`（主进程负责读取 `plugin.sublime-merge.smg-path` 拼装 `log` 参数、校验仓库边界与 `execFile`），不再拼接含反引号 `` quote `` 的 shell 字符串或经 `api.rpc` 执行 Node 代码；移除原依赖压缩变量名的后处理 `patch.mjs` 替换逻辑（改为幂等产物断言）。
- 设置项迁入新版设置「扩展」分区下独立的 `Sublime Merge` 分组（`group: sublime-merge`），补充路径说明与 placeholder，支持 `I18N_CHANGE_LANGUAGE` 刷新；补全 `zh-TW`、`ru` 四语言菜单与设置文案。
- 文件树与标签右键菜单项补充原生图标 `history-solid` / `folder-open-solid` 与稳定 `id`（不再带 `Date.now()` 或前导冗余分隔线）；目录右键支持任意子目录（原仅根目录）；树节点悬浮按钮图标改用原生 `history-solid` 图标名；状态栏「工具」菜单新增「在 Sublime Merge 中打开当前仓库」入口（`order: 320`）。
- 启动失败时收敛为**单个确认对话框**（不再叠加 5 秒 warning toast），并通过 `cleanBridgeErrorMessage`（配单测）剥离 `Error invoking remote method '...':` IPC 包装与多层 `Error:` 前缀，展示干净的中文/本地化原因说明；用户确认后才经 `showSettingPanel` 深链定位到 Smerge 路径设置项。
- README 新增界面截图与简要说明：补充当前 Dubuqi Note 界面下的真实截图、托管到自有 registry 的图片链接与简短入口/设置位置图注（`docs/images/` 同时随包发布），并同步修正 README 中过时的「命令面板 / 旧分组路径」表述。


# 1.6.2 (2027-01-01)

### Fixes

* 适配宿主 `ctx.i18n.createI18n` API 收敛：命令路径设置项标题改用 `i18n.t('smerge-command-path')` 返回真实字符串，修复 `register` 早期抛 `i18n.$$t is not a function` 导致后续动作/右键菜单注册全部中断的问题
* 补充 `verify-dist` 产物禁用 `$$t` 断言；验证 `__YN_BRIDGE__.extension.openInSublimeMerge` 窄桥与动作注册在 P3 新宿主姿态下正常

# 1.6.1 (2026-12-28)

### Release

* 补丁发布：验证 npm OIDC Trusted Publisher（GitHub Actions `publish.yml`）自动发布与 provenance；无功能变更

# 1.6.0 (2026-12-28)

### Release

* 发布到自有 npm scope `@viechang/extension-sublime-merge`（纯 semver `1.6.0`，对应 Dubuqi Note 内置版本 `1.6.0+dbq.1`）
* 扩展 ID 改为 `@viechang/extension-sublime-merge`；包内附上游源码与构建脚本，可独立重建

# 1.6.0+dbq.1 (2026-12-23)

### Features

* **extension-sublime-merge:** 内置为 Dubuqi Note 官方扩展，随应用分发（默认禁用）

### Bug Fixes

* **extension-sublime-merge:** 通过主进程窄接口执行 Sublime Merge 命令，移除对 `api.rpc` 和 `child_process` 的渲染层依赖

---

以下为上游 `@yank-note/extension-sublime-merge` 的历史记录，保持原样。

# [1.6.0](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.5.0...extension-sublime-merge-1.6.0) (2024-12-04)

### Features

* **extension-sublime-merge**: support runtime 3.77.1 ([f51e0b2](https://github.com/purocean/yank-note-extension/commit/f51e0b2))


# [1.5.0](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.4.3...extension-sublime-merge-1.5.0) (2024-07-10)


### Features

* **extension-sublime-merge:** support runtime 3.73.1 ([c1a07be](https://github.com/purocean/yank-note-extension/commit/c1a07beeefbf152efb08d9e49f4339c87ad8695e))



## [1.4.3](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.4.2...extension-sublime-merge-1.4.3) (2023-11-11)


### Reverts

* Revert "feat: use base64 image" ([8492d5a](https://github.com/purocean/yank-note-extension/commit/8492d5a0c1c84991d56b06f9176632f8406d1e26))



## [1.4.2](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.4.1...extension-sublime-merge-1.4.2) (2023-11-10)


### Features

* use base64 image ([754f36c](https://github.com/purocean/yank-note-extension/commit/754f36c8da832dadff392c1df9bd79b7921acfe0))



## [1.4.1](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.4.0...extension-sublime-merge-1.4.1) (2023-09-23)


### Bug Fixes

* **extension-sublime-merge:** disable context menu of file tabs of outside repository ([84c930c](https://github.com/purocean/yank-note-extension/commit/84c930c4caf62b74e8e83653b0803f37b07592f4))



# [1.4.0](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.3.0...extension-sublime-merge-1.4.0) (2023-09-22)


### Features

* **extension-sublime-merge:** support safe mode ([d164b5c](https://github.com/purocean/yank-note-extension/commit/d164b5c790c9f4ca029cf1d7e0a85a0b1d9a9989))



# [1.3.0](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.2.1...extension-sublime-merge-1.3.0) (2023-08-17)


### Features

* **extension-sublime-merge:** support custom keyboard shortcut ([bfc78c8](https://github.com/purocean/yank-note-extension/commit/bfc78c88b17efd02249fc3874592c0437c05d304))



## [1.2.1](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.2.0...extension-sublime-merge-1.2.1) (2023-07-24)


### Bug Fixes

* **extension-sublime-merge:** fix cross repo open in sublime merge ([446e164](https://github.com/purocean/yank-note-extension/commit/446e164b7c68386fb1704c249335a7eacc67a298))



# [1.2.0](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.1.0...extension-sublime-merge-1.2.0) (2023-07-23)


### Features

* **extension-sublime-merge:** add context menu to file tabs ([316ce1e](https://github.com/purocean/yank-note-extension/commit/316ce1ec8270bbabfde070eb41beb116f13b8df0))



# [1.1.0](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.0.5...extension-sublime-merge-1.1.0) (2022-11-23)


### Features

* **extension-sublime-merge:** support runtime 3.45.0 ([9596ae8](https://github.com/purocean/yank-note-extension/commit/9596ae8cea4ce4e7873b60e92df0176024658015))



## <small>1.0.5 (2022-05-16)</small>

* fix: fix bugs ([371205f](https://github.com/purocean/yank-note-extension/commit/371205f))
* chore: bump @yank-note/runtime-api to 3.30.0 ([2fd6e97](https://github.com/purocean/yank-note-extension/commit/2fd6e97))



## [1.0.4](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.0.3...extension-sublime-merge-1.0.4) (2022-05-13)



## [1.0.3](https://github.com/purocean/yank-note-extension/compare/extension-sublime-merge-1.0.2...extension-sublime-merge-1.0.3) (2022-05-13)



## 1.0.2 (2022-05-09)

* first release
