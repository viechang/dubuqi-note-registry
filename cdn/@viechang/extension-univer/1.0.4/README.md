> 本包由 `viechang` 维护，基于 Dubuqi Note 基于 Univer `1.7.0` 的自研实现 与 Dubuqi Note 内置改动（内置版本 `1.0.0+dbq.1`），非 Yank Note 官方扩展。源码与问题反馈：https://github.com/viechang/dubuqi-note-extension
>
> 已内置 Dubuqi Note 的用户请优先使用应用内扩展管理里的开关；本包用于其它发行版、手动分发或独立备份。若同时启用内置项（ID 为 `@yank-note/...`）与本包（ID 为 `@viechang/extension-univer`），两者会重复注册同一功能，请二选一。

# Univer 表格扩展（Dubuqi Note 内置）

本扩展基于 [Univer](https://github.com/dream-num/univer) `1.7.0` 重新实现，用于替代原 Luckysheet 表格集成，并沿用 `.luckysheet` 旧格式兼容能力。

## 使用方式

在 Markdown 中使用带 `link-type="univer"` 属性的链接嵌入表格：

```markdown
[Univer](./test.univer){link-type="univer"}
```

也可以在编辑器里输入补全命令 `/ []() Univer Link` 自动生成链接语法。

旧文档里的 `{link-type="luckysheet"}` 与 `.luckysheet` 文件仍可打开，但新文件默认使用 `.univer` 扩展名与 `link-type="univer"`。

- 在预览中嵌入只读表格，支持切换工作表标签；
- 悬停表格右上角可“重新加载 / 编辑 / 在新窗口打开”；
- 在编辑弹窗或独立窗口中可修改并保存（`Ctrl/Cmd + S`），关闭未保存的独立窗口时会弹出确认；
- 在文件树目录右键菜单的「新建 ▸」子菜单中可选择“创建 Univer 文件”；也可在目录的“创建文件”弹窗类型列表中选择「Univer 表格」（`.univer`）。

## 截图说明

![Univer 表格编辑器截图](https://registry.dubuqi.cn/assets/univer/univer.png)

图中是在标签页内打开的 Univer 表格自定义编辑器，包含工具栏、公式栏与示例单元格数据（表头下方状态条提供「保存 / 插入图表 / 加载状态」）。新建方式：左侧文件树右键目录 →「新建 ▸」→「创建 Univer 文件」，或在「新建文件」弹窗中选择 Univer 表格类型；Markdown 内嵌入仍支持 `[Univer](./test.univer){link-type="univer"}` 链接语法。

## 功能

- 单元格编辑、撤销/重做、复制粘贴、填充柄
- 公式计算、数字格式、字体/颜色/边框/对齐/换行/旋转
- 合并单元格、行高列宽、隐藏行列、冻结窗格
- 多工作表、工作表标签管理
- 条件格式、数据验证、筛选、排序、查找替换、超链接
- 插入图片/形状、批注、表格
- 图表：自动渲染旧文件里的 Luckysheet 图表；编辑模式下可通过“插入图表”按钮从选中区域生成柱状图/条形图/折线图/面积图/饼图/散点图，并随文件保存
- 深色/浅色主题跟随宿主，支持简体中文、繁体中文、英文、俄文界面
- 兼容旧 `.luckysheet` 文件：读取时自动转换，保存时保留旧字段并附带 `__univer` 快照以无损保存新特性；兼容隐藏行列的 `0` 值标记、数字索引字体、富文本 `inlineStr`、图片/图表/批注元数据、公式重算链 `calcChain` 重建，以及 URL 编码的中文旧链接路径

## 构建

扩展产物由仓库脚本生成（需要仓库 devDependencies 中的 `@univerjs/*` 依赖）：

```sh
pnpm run build:univer
```

## Dubuqi Note 补充说明

本扩展已内置为 Dubuqi Note 官方扩展（`1.0.0+dbq.1`，基于 Univer `1.7.0`），随应用分发，默认禁用，可在扩展管理中手动启用。

- 扩展管理里只保留这一条内置记录，不提供卸载与重新安装；
- 原 `@yank-note/extension-luckysheet` 扩展已标记为退役，不再显示在扩展管理/扩展市场中；
- 独立窗口关闭时的未保存确认由主进程窄接口 `dialog.confirmDiscardChanges` 完成，不依赖 `@electron/remote`。
