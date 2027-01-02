# Text Snippet（文本片段）

> 本包由 Dubuqi Note 社区维护，发布在 `@viechang` 命名空间下，**非 Yank Note 官方扩展**；上游版权与 MIT 许可保持不变（见 `UPSTREAM.md` 与 `LICENSE`）。

管理常用文本片段，在编辑器中通过触发词快速补全插入。

## 使用方式

1. 打开管理面板（任选其一）：
   - 底部状态栏工具菜单中的「文本片段」项；
   - 命令面板执行「文本片段：管理片段」（动作 ID：`<包名>.open`，可在快捷键设置中绑定按键）。
2. 在面板中新增片段：
   - **触发词**：可用空格分隔多个同义词触发词（例如 `addr home`）。
   - **片段内容**：支持多行文本；内容中的 `$`、`\` 会按字面插入，不会被当作 snippet 变量展开。
   - 支持顶部输入框按触发词或内容筛选。
3. 插入：在编辑器补全弹窗中输入 `/ <触发词>`（如 `/addr`）选择对应片段即可。

## 数据保存

- 默认保存到 Dubuqi Note 用户数据目录下的 `<包名>.snippets.json` 文件（经宿主 `user-file` 接口），同时维护一份本地存储备份。
- 首次升级会自动把旧版 localStorage 数据迁移到用户文件（写入成功后才清理旧 localStorage 键）；写入失败会弹出提示并在关闭前重试。

## 源码与许可

对应源码位于维护仓库的 `packages/extension-snippet`（见 `package.json` 的 `repository.directory`）。许可证：MIT（Copyright (c) 2022 洋子）。
