> 本包由 `viechang` 维护，基于 `purocean/yank-note-extension` 的 `extension-sublime-merge@1.6.0` 与 Dubuqi Note 内置改动（内置版本 `1.6.0+dbq.1`），非 Yank Note 官方扩展。源码与问题反馈：https://github.com/viechang/dubuqi-note-extension
>
> 已内置 Dubuqi Note 的用户请优先使用应用内扩展管理里的开关；本包用于其它发行版、手动分发或独立备份。若同时启用内置项（ID 为 `@yank-note/...`）与本包（ID 为 `@viechang/extension-sublime-merge`），两者会重复注册同一功能，请二选一。

# Sublime Merge Extension

Open git repository, file history in sublime merge by right click.

使用右键在 Sublime Merge 中打开 git 仓库、文件历史。

## 截图说明

![Sublime Merge 右键菜单入口截图](https://registry.dubuqi.cn/assets/sublime-merge/sublime-merge.png)

图中是文件树右键菜单：底部新增带历史图标的「在 Sublime Merge 中显示历史」（目录节点则显示「在 Sublime Merge 中打开」）。此外标签页右键「文件 ▸」和底部状态栏「工具 → 在 Sublime Merge 中打开当前仓库」也有入口；`smerge` 命令路径在「设置 → 扩展 → Sublime Merge」分组配置。命令执行统一走主进程窄桥（服务端拼装参数并做仓库边界校验），启动失败时会弹出单个干净提示并询问是否跳转对应设置项。

## Dubuqi Note 补充说明

本扩展已内置为 Dubuqi Note 官方扩展（`1.6.0+dbq.1`，基于上游 `1.6.0`），随应用分发，默认禁用，可在扩展管理中手动启用。

- 扩展管理里只保留这一条内置记录，不提供卸载与重新安装；
- 打开 Sublime Merge 的命令改由主进程窄接口执行，渲染层不再通过 `api.rpc` 拼接并运行 Node 代码；
- 命令路径仍由设置项 `plugin.sublime-merge.smg-path` 控制，默认 `smerge`。
