# 1.1.1 (2027-01-02)

- **README 新增界面截图与简要说明**：补充文本片段管理面板的高清中文界面截图与入口/触发词使用说明（`docs/images/snippet.png` 同时随包发布），并将原文中的「命令面板」表述修正为与宿主一致的「设置 → 键盘快捷键」动作入口。

# 1.1.0 (2027-01-02)

### 更新与重构

- **存储层重写（`ctx.api.existsUserFile` / `readUserFile` / `writeUserFile` + 本地备份）**：
  - 用宿主 `existsUserFile` 先做存在性探测，替代旧版捕获 `ENOENT` 错误字符串判断（旧方式会在主进程服务端留下 ENOENT 报错日志）；`readUserFile` 严格检查 `Response.ok`。
  - **写失败不再静默**：写文件失败时返回 `false`、触发告警回调并弹出本地化提示，同时把最新内容写入本地存储备份；旧 localStorage 迁移到用户文件时**只有写入成功才删除旧键**；磁盘文件存在但读取/解析失败时不覆盖原文件。
  - **消除读写竞态**：`update()` 先等待初始化完成再写入，避免启动异步读取覆盖刚输入的片段；所有写入经串行队列合并为最新快照执行，保证最终落盘的是最后一次状态。
  - 数据校验与规范化：非数组 JSON、缺字段条目、空触发词自动过滤并去重；外部文件手动修改后再次打开面板能正确读到最新内容（`whenReady` 后再装载编辑行）。
- **补全体验**：补全项 `insertText` 按字面转义 `\`、`$`、`}`，避免片段中的 `$HOME`、`$1` 被 Monaco snippet 引擎误当变量/占位符吞掉；`detail` 压缩为单行摘要并截断，避免长多行文本撑爆补全弹窗；触发词支持空格分隔多个且忽略大小写筛选。
- **管理面板重构**：
  - 新增命令面板动作 `<扩展ID>.open`（可绑定快捷键，不必只找状态栏菜单）；状态栏菜单 `title`/`tips` 使用本地化纯字符串（`tips` 由宿主状态栏统一渲染，符合 Tooltip 规范）。
  - 支持关键字筛选、稳定 `row.key` 渲染（替代 `:key="idx"` 导致删除行后输入框错位/焦点漂移的问题）、显式保存按钮、输入自动防抖保存并在关闭/Esc 时冲刷保存（替代旧版 `setTimeout(..., 500)` 裸定时器）、点击遮罩或 `×` 关闭。
  - 样式全面接入主程序语义 token（`--g-surface-elev`、`--g-border-default`、`--g-shadow-popover`、`--g-text-primary` 等），移除 `backdrop-filter`、硬编码灰阶与内联 `style="resize: vertical"`；补齐 `aria-label` 与原生 `title` 提示；全部按钮 `type="button"`。
  - 修复旧版 `console.debug` 裸日志与多处 `as any`；挂载容器挂到 `document.body`（不再对 `document.querySelector('.content')` 用非空断言硬崩）。
- **i18n 与依赖**：四语言（`en`/`zh-CN`/`zh-TW`/`ru`）全部文案，语言切换即时刷新面板文字（模板改用响应式 `i18n.t`，不再手写 `$t.value(...)`）；升级 Vite `8.4.6`、TypeScript `7.1.2`（`strict` + `noImplicitAny`、零 `any`）、Sass `1.56.1` → `2.3.0`、`@types/node` `26.6.12`、`@yank-note/runtime-api` `3.92.1`。保留 MIT LICENSE 与原作者署名。
