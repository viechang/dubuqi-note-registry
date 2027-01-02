# Kroki

> 本包由 Dubuqi Note 社区维护，发布在 `@viechang` 命名空间下，**非 Yank Note 官方扩展**；上游版权与 AGPL-3.0 许可保持不变（见 `UPSTREAM.md` 与 `LICENSE`）。

通过 Kroki 服务在 Markdown 预览中渲染 PlantUML、Mermaid、Graphviz、D2、BPMN、Vega 等近 30 种图表。

## 截图说明

![Kroki 图表预览截图](https://registry.dubuqi.cn/assets/kroki/kroki.png)

图中左侧为 `kroki` 代码块 代码块源码，右侧预览实时显示经宿主 `proxyFetch` 拉取并转成 `data:` URL 渲染的 SVG 图表，零跨域头泄漏且支持本地 `http://` 自建图床。除了 `kroki` 代码块（首行写图表类型），也支持 `// --kroki-- <type>` 注释写法；图床模板在「设置 → 扩展 → Kroki」中修改（默认为 `https://kroki.io/{type}/svg/{payload}`）。

## 使用方式

支持两种写法：

1. `kroki` 代码块：首行为图表类型，其余为源码。

   ````
   ```kroki
   plantuml
   Alice -> Bob: Hello
   ```
   ````

2. 任意语言代码块首行加 `--kroki-- <type>` 注释标记（例如 `// --kroki-- wavedrom`）。

## 设置与本地服务

- 默认地址模板：`https://kroki.io/{type}/svg/{payload}`。
- 自托管 Kroki：在「设置 → 扩展 → Kroki」分组的图床地址模板项填入 `http://localhost:8000/{type}/svg/{payload}` 或内网 `https://` 地址。插件通过宿主受控代理 `proxyFetch` 获取 SVG，因此本地 HTTP 服务也能正常渲染。
- 本扩展为高级版功能（`requirements.premium: true`），未授权时会显示升级引导按钮。

## 源码与许可

对应源码位于维护仓库的 `packages/extension-kroki`（见 `package.json` 的 `repository.directory`）。许可证：AGPL-3.0。
