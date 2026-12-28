> 本包由 `viechang` 维护，基于 `purocean/yank-note-extension` 的 `extension-reveal-js@1.10.0` 与 Dubuqi Note 内置改动（内置版本 `1.10.0+dbq.1`），非 Yank Note 官方扩展。源码与问题反馈：https://github.com/viechang/dubuqi-note-extension
>
> 已内置 Dubuqi Note 的用户请优先使用应用内扩展管理里的开关；本包用于其它发行版、手动分发或独立备份。若同时启用内置项（ID 为 `@yank-note/...`）与本包（ID 为 `@viechang/extension-reveal-js`），两者会重复注册同一功能，请二选一。

# Reveal.js

This extension integrates [Reveal.js](https://revealjs.com/) into Dubuqi Note (based on Yank Note).

## Screenshots
![image](https://viechang.github.io/dubuqi-note-registry/cdn/@viechang/extension-reveal-js/1.10.0/178923561-85fa9fb0-d997-4dcd-bc33-48713cecf01f.png)

## Usage

~~~markdown
---
defaultPreviewer: 'Reveal.js'
revealJsOpts:
    theme: moon # theme https://revealjs.com/themes/
    progress: true # options https://revealjs.com/config/
    center: true
    customStyle: |
        .reveal h2 {
            font-style: italic;
        }
---

::: section
## Slide 1 {style="color:red"}

```js
await new Promise(r => setTimeout(r, 500))
ctx.ui.useToast().show("info", "HELLOWORLD!")
console.log("hello world!")
```
:::

::: section
## Horizontal Slide

$$
\nabla \cdot \vec{\mathbf{B}}  = 0
$$
:::

::::: section
### Vertical Slide

::: section
### Vertical Slide 1

+ Subject{.mindmap}
    + Topic 1
    + Topic 2
    + Topic 3
    + Topic 4

:::
::: section
### Vertical Slide 2

```mermaid
graph LR
A[Hard] --> |Text| B(Round)
```

:::
::: section
### Vertical Slide 3

@startuml
a -> b
@enduml

:::
:::::
~~~

Click "Tool" -> "Present with Reveal.js " in the status bar.

点击状态栏的菜单：“工具” -> “使用 Reveal.js 演示”。

## Dubuqi Note 补充说明

本扩展已内置为 Dubuqi Note 官方扩展（`1.10.0+dbq.1`，基于上游 `1.10.0`，内置 Reveal.js `6.0.2`），随应用分发，无需手动安装。

### 自动分页

普通 Markdown 文档**不需要**手写 `::: section`。没有显式 `section` 容器时，扩展会按标题层级自动分页：

- 自动在 `h2` / `h3` / `h4` / `h5` / `h6` 中选择合适的最深分页层级（H4 表示 H2/H3/H4 都作为新页起点），使单页平均内容量不超过约 1400 字；
- 单页仍然过长时，会按顶层内容块再拆一次；
- 每页按实测内容高度/宽度自动缩放字号（`autoFit`），确保不溢出 Reveal 画布；
- 默认**左对齐、顶部对齐**（`center: false` + `.reveal .slides { text-align: left }`），可在 `customStyle` 里覆盖；
- 文档里已有 `::: section` 时保持原结构不变；`section` 之外的标题、引言、尾注会被包成独立的页，不再叠在幻灯片上。

可在 front matter 里用 `revealJsOpts` 调整：

```yaml
revealJsOpts:
  autoSplitLevel: h3   # 最深分页层级；设为 false 可关闭自动分页
  autoFit: false       # 关闭自动字号缩放
  center: true         # 恢复垂直居中（默认 false，顶部对齐）
```

### 其他改动

- 修复预览器（`defaultPreviewer: 'Reveal.js'`）在 `Reveal.initialize()` 完成前收到刷新时抛 `TypeError` 的问题；
- 升级内置 Reveal.js 到 `6.0.2`，插件脚本路径同步更新为 `dist/plugin/highlight.js`、`dist/plugin/math.js`；
- 修复独立 HTML 导出中标题转义不完整的问题。
