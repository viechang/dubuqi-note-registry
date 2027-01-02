# 1.8.1 (2027-01-02)

### 设置界面与菜单写入审查修复
- 修复设置面板「补全接口模式」下拉显示原始 `chat` / `legacy` 而非本地化标题的问题：字段名由错误的 `options.enumTitles`（camelCase，JSONEditor 忽略）改为契约要求的 `options.enum_titles`。
- 设置项迁入新版设置「扩展」分区下独立的 `OpenAI` 分组（`group: openai`）；状态栏「工具」菜单的启用开关补充固定 `order: 300`，使菜单项排列稳定、不被相邻插件的分隔线挤压错位。
- README 新增界面截图与简要说明：补充当前 Dubuqi Note 界面下的真实截图、托管到自有 registry 的图片链接与简短入口/设置位置图注（`docs/images/` 同时随包发布），并同步修正 README 中过时的「命令面板 / 旧分组路径」表述。


# 1.8.0 (2027-01-02)

### 系统重构与新特性

- **三种模式真正可用并流式输出（`sse: true` + `idleTimeout`）**：
  - 旧版面板 `Submit` 只触发 Monaco 内联补全，chat/edit 模式从不写回或展示结果，等于形同虚设。重构后新增实时流式结果区，边生成边显示，支持随时「停止」（`AbortController` 取消宿主代理流）与一键「插入到光标处 / 替换选中内容」（通过 `editor.executeEdits` 干净写入并聚焦编辑器）、「复制结果」。
  - 全面使用宿主新版 `proxyFetch` 能力：`jsonBody: true` 自动序列化请求头与 JSON body；流式使用 `sse: true` 与 `idleTimeout: 120000`（按活跃空闲超时而非非流式档 5 分钟硬寿命，同时关闭并行对冲避免重复连接 SSE）；支持独立 `plugin.editor-openai.proxy-url` 代理覆盖设置，留空自动沿用主程序网络代理调度器。
  - 自研增量 SSE 解码器（`src/openai-core.ts`）：正确处理多字节 UTF-8 跨块半字符、CRLF、跨块半行、多行 `data:` 与 `[DONE]`；未收到 `[DONE]` 就 EOF 的非主动取消流判定为截断报错；非 `text/event-stream` 响应自动按普通 JSON 兼容解析（兼容不支持流式的网关）。
- **接口现代化与自定义兼容网关**：
  - 移除 OpenAI 早已关停的 `/v1/edits` 端点调用，改写编辑（Edit）统一走 `/chat/completions` 系统指令 + 原文格式；Completion 默认走 Chat FIM（兼容 gpt-4o 等纯对话模型），可选 Legacy `/completions` 模式服务传统补全模型；Chat 默认 `gpt-4o-mini`。
  - **不再强制覆盖自定义模型名**：删除旧版「不在硬编码列表就重置为 `models[0]`」逻辑；模型输入改为 `<input list>` + `<datalist>`（预设 + 一键从 `GET /models` 拉取的真实模型列表），支持任意自定义模型名（DeepSeek、Qwen、Ollama 本地模型等）。
  - 参数范围修正：Temperature 上限修正为 `0~2`、Penalties 支持 `-2~2`、`maxTokens = -1` 时不传 `max_tokens`；新增可选「额外 JSON 参数」合并进请求体（如推理模型 `max_completion_tokens`），格式错误给出明确本地化提示不静默忽略；Stop 支持普通字符串或 JSON 字符串数组。
- **凭证与本地免鉴权服务**：
  - 去掉硬编码 `token.length < 40` 限制：任意非空 token 均可使用；**支持空 token 免鉴权本地服务**（如 Ollama `http://localhost:11434/v1`），空 token 时不发送 `Authorization` 头；401/403 时给出明确引导并弹出 Token 输入框。
  - Token 继续只存 `ctx.utils.storage`（不放 `-token` 保护 settings 键），支持 `OpenAI: Set API Token` 动作与面板密码框。`Set API Token` **不暴露给 MCP**（避免凭证进入 MCP 调用日志）；`Test Connection`、`Open Panel` 暴露给宿主 MCP 工具并返回结构化 JSON 结果（规避 MCP 30s 超时长生成动作）。
- **内联补全与双 AI 共存细节**：只在显式触发时提供内联建议；取消请求静默返回空列表（移除旧版每次 Esc 取消都弹 "Canceled" 警告的噪音提示）；建议 `insertText` 使用纯字符串避免 `$` 被 snippet 引擎误解析。
- **UI 与工程规范**：面板改为干净可折叠卡片 + 启动图标（通过 `GroupTabs` 切换 Chat / Edit / Completion），移除旧版 `::after` 假遮罩、`conic-gradient` 硬编码色与旧灰阶；全部使用宿主语义 token、原生 `title`/`aria-label` 和 `type="button"` 按钮，符合组合行 `align-items: baseline` 与 Tooltip 硬规范。四语言 i18n（`en`/`zh-CN`/`zh-TW`/`ru`）实时切换；保留全部旧动作 ID 与 `plugin.editor-openai.base-url` 键名。
- **修复补全端点与额外 JSON 参数在设置面板修改后不生效**：宿主 `ctx.setting.getSetting` 读取普通非响应式对象，`watch(() => getSetting(...))` 永远不会在 `setSetting` 后再次触发。现改为监听宿主原生 `SETTING_CHANGED` 钩子按 `changedKeys` 同步 `plugin.editor-openai.completion-endpoint` 与 `plugin.editor-openai.extra-params` 到运行时选项（已真机验证 Legacy 非流式 `jsonBody` 与 Chat SSE 流切换即时生效）。
- **依赖升级**：Vite `8.4.6`（Rolldown，Vue 外链宿主 `ctx.lib.vue`）、TypeScript `7.1.2`（`strict` + `noImplicitAny`、零 `any` 双检查）、Sass `2.3.0`（显式声明修复幻影依赖）、`@types/node` `26.6.12`、`@yank-note/runtime-api` `3.92.1`。配套 Vitest 单元测试覆盖请求体构造、SSE 流解码与设置恢复。

### Build metadata

- 包名与扩展 ID 保持 `@viechang/extension-openai`，`requirements.premium` 保持 `true`。
