# 1.6.1 (2027-01-02)

### 设置界面与菜单写入审查修复
- 设置项迁入新版设置「扩展」分区下的独立 `Git Push` 分组（`group: git-push`），自动关闭终端开关显式声明 `format: checkbox` 以命中新版设置的复选卡布局。
- 修复状态栏自定义入口在宿主 `<button class="status-bar-menu-trigger">` 内嵌套两个 `<button>` 的非法 HTML 结构：内层按钮改为 `<span role="button">` 并支持 Enter/Space 键盘触发，避免浏览器焦点/无障碍与事件冒泡异常；外层补充 `tips` 悬浮说明并在语言切换时自动刷新。
- README 新增界面截图与简要说明：补充当前 Dubuqi Note 界面下的真实截图、托管到自有 registry 的图片链接与简短入口/设置位置图注（`docs/images/` 同时随包发布），并同步修正 README 中过时的「命令面板 / 旧分组路径」表述。


# 1.6.0 (2027-01-02)

### 更新与重构

- **接入宿主终端原生跨 Shell `cd` 协议**：改用 `xterm.run({ start: '--dubuqi-note-run-command-cd--<repo>', code })` 对象参数，由主进程 `transformCdCommand` 按 PowerShell / cmd / bash / WSL 生成安全转义的切换目录命令，彻底移除旧版 `pushd "..." && ... && exit` 字符串拼接（旧拼接在 PowerShell 5.1 下 `&&` 直接语法报错，在 cmd/WSL 下 `pushd` 也不可靠）。
- **默认命令跨 Shell 兼容**：默认推送命令改为多行 `git add .` / `git commit -m update` / `git push` 逐行输入，原生兼容 Windows PowerShell 5.1（不支持 `&&`）；保留 `POSIX && 链式`、Codex、Claude Code 命令预设建议。
- **默认不自动 `exit` 关闭终端**：新增 `plugin.git-push.auto-close` 设置（默认 `false`），推送/拉取后可查看终端输出与冲突信息；需要自动关闭可显式开启。
- **状态栏与交互可访问性**：推送/拉取入口改为键盘可聚焦的原生 `<button>` + `title`/`aria-label`（交由宿主全局 Tooltip 控制器统一处理），悬停色改用 `--g-surface-hover` 语义 token（修复旧版浅色主题下白色半透明 hover 不可见问题）；无当前仓库或命令为空时给出明确提示而非静默失败；动作返回结构化 `{ ok, reason? }`。
- **依赖与规范**：升级 Vite `8.4.6`（Rolldown）、TypeScript `7.1.2`（`strict` + `noImplicitAny`、零显式 `any` 双编译器检查）、`@yank-note/runtime-api` `3.92.1`、`@types/node` `26.6.12`；移除 runtime-api 运行时依赖，改用本地类型门面与纯函数模块；四语言 i18n 并在语言切换后即时刷新命令、设置 schema 与状态栏。
