# Git Push

> 本包由 Dubuqi Note 社区维护，发布在 `@viechang` 命名空间下，**非 Yank Note 官方扩展**；上游版权与 AGPL-3.0 许可保持不变（见 `UPSTREAM.md` 与 `LICENSE`）。

在当前仓库目录的宿主内置终端中执行 Git 提交/推送与拉取。

## 截图说明

![Git Push 设置分组截图](https://registry.dubuqi.cn/assets/git-push/git-push.png)

图中为「设置 → 扩展 → Git Push」分组的配置项：自动关闭终端开关（复选卡，默认关闭以保留输出）、推送命令与拉取命令（带预设建议下拉，支持 PowerShell 5.1 / cmd / bash 多行逐条执行）。日常使用入口是底部状态栏左下角的 `Git ↑ / ↓` 按钮（见本页全窗口左下角状态栏，或点推送/拉取按钮直接执行）；动作 `<包名>.push` / `<包名>.pull` 也可在「设置 → 键盘快捷键」搜索 `Git` 后绑定按键。

## 功能

- **动作与快捷键**：`Git: 提交并推送`（`<扩展ID>.push`）与 `Git: 拉取`（`<扩展ID>.pull`），动作 ID 与 1.5.x 保持一致，可在「设置 → 键盘快捷键」搜索 `Git` 后运行或绑定按键。
- **状态栏按钮**：左下角状态栏提供推送与拉取快捷按钮（支持键盘 Tab 聚焦与悬停提示）。
- **终端安全切换目录**：使用主程序终端的 `CD_COMMAND_PREFIX` 协议切到当前仓库目录，自动适配 PowerShell（含 5.1）、cmd、bash/zsh 与 WSL。
- **设置**（位于「设置 → 扩展 → Git Push」分组）：
  - `plugin.git-push.push-command`：默认多行 `git add .` / `git commit -m update` / `git push`，按行逐条执行（避免 PowerShell 5.1 不支持 `&&` 的问题）。
  - `plugin.git-push.pull-command`：默认 `git pull`。
  - `plugin.git-push.auto-close`：默认 `false`（保留终端查看结果；设为 `true` 时命令输入后追加 `exit`）。
- 保留 `requirements.terminal: true`：在禁用终端或 Mac App Store 沙箱构建中按宿主规则隐藏/提示。

## 源码与许可

对应源码位于维护仓库的 `packages/extension-git-push`（见 `package.json` 的 `repository.directory`）。许可证：AGPL-3.0。
