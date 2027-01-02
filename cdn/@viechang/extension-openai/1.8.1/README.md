# OpenAI Assistant

> 本包由 Dubuqi Note 社区维护，发布在 `@viechang` 命名空间下，**非 Yank Note 官方扩展**；上游版权与 AGPL-3.0 许可保持不变（见 `UPSTREAM.md` 与 `LICENSE`）。

兼容 OpenAI API 的 AI 写作助手，支持 **Chat（对话问答）**、**Edit（选区改写/翻译/润色）** 与 **Completion（FIM 补全）** 三种模式，基于宿主受控代理 `proxyFetch`（`sse` 流式档、`jsonBody`、业务凭证隔离）实现。

## 截图说明

![OpenAI 助手面板截图](https://registry.dubuqi.cn/assets/openai/openai.png)

图中是右下角的 OpenAI 写作助手面板：支持 `Chat` 对话、`Edit` 改写、`Completion` 补全三种模式，Token 输入框、模型名（可直接手输自定义模型）与流式生成的结果区一屏可见。安装启用后点击右下角悬浮 AI 图标（或在状态栏「工具 → OpenAI 助手」勾选启用后打开）；接口地址、代理地址与补全接口模式位于「设置 → 扩展 → OpenAI」分组，`Ctrl/Cmd + Alt + .` 可显式触发内联补全。

## 快速开始

1. 安装并启用扩展后（高级版功能），点击编辑器右下角的悬浮 AI 图标（动作 ID `<包名>.open-panel`，可在「设置 → 键盘快捷键」绑定按键；快捷键 `Ctrl/Cmd + Alt + .` 触发内联补全）。
2. 设置接口地址（「设置 → 扩展 → OpenAI」分组中的接口地址项，默认 `https://api.openai.com/v1`）：
   - 兼容网关示例：`https://api.deepseek.com/v1`；
   - 本地 Ollama 示例：`http://localhost:11434/v1`（免鉴权服务可留空 Token，模型名填你本地拉取的模型如 `qwen2.5`）。
3. 配置凭证（任选其一）：
   - 在「设置 → 键盘快捷键」搜索「Token」运行设置 Token 动作（`<包名>.set-api-token`）；
   - 面板顶部的 Token 密码输入框直接输入并失焦保存。
   - Token 仅持久化在本机 `localStorage`（`ctx.utils.storage`），不进入通用设置接口（宿主 `settings-policy` 对 `-token` 键的保护机制不受影响）。
4. 在面板中选择 Chat / Edit / Completion，点击「拉取模型列表」选择或直接输入任意自定义模型名，点击「发送」查看流式输出，再点击「插入到光标处 / 替换选中内容」写回编辑器。

## 常用动作与 MCP 工具

- 内联补全：`<包名>.trigger`（默认 `Ctrl/Cmd + Alt + .`，仅显式触发、避免与打字自动提示冲突）。
- 打开助手面板：`<包名>.open-panel`（支持参数 `visible?: boolean`，暴露为宿主 MCP 工具）。
- 测试连接：`<包名>.test-connection`（请求 `GET /models` 返回模型数量，暴露为 MCP 工具并返回 `{ ok, count? , error? }`）。
- 设置 Token：`<包名>.set-api-token`（仅限用户在界面执行，**不对 MCP 暴露**以保护凭证）。

## 高级设置

- `plugin.editor-openai.proxy-url`：显式代理地址（留空自动使用 Dubuqi Note 全局代理设置）。
- `plugin.editor-openai.completion-endpoint`：`chat`（Chat FIM，推荐）或 `legacy`（`/completions`）。
- `plugin.editor-openai.extra-params`：额外 JSON 参数（例如推理模型需要的 `max_completion_tokens`）。
- 高级参数折叠区还支持 `temperature`（0~2）、`top_p`（0~1）、`penalties`（-2~2）、`max_tokens`（-1 省略）与停止序列。

## 与内置 AI Copilot 的关系

Dubuqi Note 已内置默认启用的 AI Copilot（`@yank-note/extension-ai-copilot`）。两者可独立配置使用；本扩展的内联补全只响应**显式触发**且可通过状态栏菜单「OpenAI 助手」勾选一键开关，不与内置 AI 的日常自动补全抢占输入。

## 源码与许可

对应源码位于维护仓库的 `packages/extension-openai`（见 `package.json` 的 `repository.directory`）。许可证：AGPL-3.0。
