# 1.3.1 (2027-01-02)

### 设置界面与菜单写入审查修复
- 设置项由共享的英文硬编码 `Plugin` 分组改为新版设置「扩展」分区下独立的 `Kroki` 分组（`group: kroki`），在左侧导航拥有专属入口与独立分区标题，不再与其它插件的开关/输入框混排。
- README 新增界面截图与简要说明：补充当前 Dubuqi Note 界面下的真实截图、托管到自有 registry 的图片链接与简短入口/设置位置图注（`docs/images/` 同时随包发布），并同步修正 README 中过时的「命令面板 / 旧分组路径」表述。


# 1.3.0 (2027-01-02)

### 更新与重构

- **经宿主代理加载 SVG（`proxyFetch` → `data:image/svg+xml`）替代直接 `<img src="https://...">`**：
  - 支持本地自建 Kroki 服务（如 `http://localhost:8000/{type}/svg/{payload}`）——旧版直接 `<img>` 会被宿主 CSP `img-src`（仅允许 `'self'`/`data:`/`blob:`/`https:`）拦截本地 HTTP 地址；现在浏览器只请求同源 `/api/proxy-fetch/`，由主进程代理访问上游。
  - 具备加载中状态、错误提示框（悬停查看详情）与一键「重试」按钮；返回非 SVG 内容或 HTTP 非 2xx 时明确报错而非显示破图。
- **竞态与资源治理**：每次请求使用独立 `AbortController` 并在组件卸载/参数变化时取消上游请求；单调序号保证过期响应不覆盖新结果；内置 60 条 LRU 缓存避免滚动/重渲染重复请求同一图表。
- **离线导出友好**：`<img>` 的 `src` 已是内联 `data:` URL，导出 HTML/图片时不再依赖外网可达性。
- **安全与体验修复**：
  - 移除 `href="javascript:ctx.showPremium();"`（严格 CSP `script-src 'self'` 下会被拦截），改为原生 `<button>` 调用 `ctx.showPremium()`，并监听 `PREMIUM_STATUS_CHANGED` 在授权状态变化后即时刷新。
  - 修复 `encode` 中 `String.fromCharCode.apply(null, compressed)` 在大图压缩字节超调用栈上限时抛 `RangeError` 的问题（改为分块编码）。
  - 修复无换行的单行 Kroki 代码块 `substring(content.indexOf('\n') + 1)` 把类型名重复拼进正文的 bug；图表类型名白名单校验并小写规范化。
  - 监听 `SETTING_CHANGED` 在修改 Kroki 地址模板后自动刷新已渲染图表。
- **依赖与规范**：升级 Vite `8.4.6`、TypeScript `7.1.2`（`strict` + `noImplicitAny`、零 `any`）、`markdown-it@15.3.0` 类型、`@yank-note/runtime-api@3.92.1`；移除 runtime-api 运行时 `ctx` 依赖，四语言 i18n（`en`/`zh-CN`/`zh-TW`/`ru`）随宿主切换语言自动更新界面。
