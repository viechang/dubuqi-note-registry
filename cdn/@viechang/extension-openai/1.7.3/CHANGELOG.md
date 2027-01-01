# 1.7.3 (2027-01-01)

### Changes

* API Token 改由本地 `ctx.utils.storage` 持久化（宿主 `settings-policy` 将 `-token` 结尾的设置键列为受保护键、禁止通用设置接口写入）；新增 `OpenAI: Set API Token` 动作并在 AI 面板提供 Token 密码输入框

### Release

* 迁入自有命名空间 `@viechang` 并通过自有 registry 分发，适配 Dubuqi Note P3 新宿主安全姿态（具体源码改动见仓库提交说明）
