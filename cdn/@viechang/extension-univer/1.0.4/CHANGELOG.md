# 1.0.4 (2027-01-02)

### 设置界面与菜单写入审查修复
- `registerDocCategory` 的分类与类型 `displayName` 改为响应式 getter：在新版「新建文件」弹窗（`CreateFilePanel` 类型卡片网格）中语言切换后可即时显示当前语言文案，无需重启窗口。
- 复核确认文件树右键「新建 ▸」（`id: create` 子菜单 `children`）中的「创建 Univer 文件」插入位置（紧跟创建文件/文件夹之后、分隔线与「添加文件」之前）与新版 `ContextMenu` 契约一致；标签栏「切换编辑器」菜单中的 `Univer` 自定义编辑器注册正常。
- README 新增界面截图与简要说明：补充当前 Dubuqi Note 界面下的真实截图、托管到自有 registry 的图片链接与简短入口/设置位置图注（`docs/images/` 同时随包发布），并同步修正 README 中过时的「命令面板 / 旧分组路径」表述。


# 1.0.3 (2027-01-01)

### Fixes

* 适配 Dubuqi Note P3 强制 CSP（script-src self 无 unsafe-inline）：嵌入页配置由内联可执行脚本改为 application/json 非执行数据块，运行时读取并解析 JSON 块，严格 CSP 下可正常启动 Univer 表格
* 包含 1.0.2 的 Electron 46 pagehide 监听兼容；修正单测中残留的旧扩展资源路径断言，补充 JSON 配置块解析与生成 HTML 往返单测

# 1.0.2 (2026-12-30)

### Release

* 兼容 Electron 46：构建时将 Univer @univerjs/ui 关闭服务的 unload 监听迁移为 pagehide，避免 --url-mode=dev/prod 的 http 页面下关闭回调失效
* 产物校验新增 unload / pagehide 监听断言

# 1.0.1 (2026-12-28)

### Release

* 补丁发布：验证 npm OIDC Trusted Publisher（GitHub Actions `publish.yml`）自动发布与 provenance；无功能变更

# 1.0.0 (2026-12-28)

### Release

* 发布到自有 npm scope `@viechang/extension-univer`（纯 semver `1.0.0`，对应 Dubuqi Note 内置版本 `1.0.0+dbq.1`）
* 扩展 ID 改为 `@viechang/extension-univer`；包内附上游源码与构建脚本，可独立重建

# 1.0.0+dbq.1 (2026-12-24)

### Features

* **extension-univer:** 基于 Univer 1.7.0 重新实现表格扩展，替代原 Luckysheet 集成
* 支持公式、数字格式、样式、合并单元格、行列尺寸/隐藏、冻结、多工作表、条件格式、数据验证、筛选、排序、查找替换、超链接、插入图片/形状、批注、表格等能力
* 兼容读取旧 `.luckysheet` 文件与旧 `link-type="luckysheet"` 链接；保存时同时写回旧格式字段与 `__univer` 无损快照
* 支持图表：兼容渲染旧文件图表数据，并可插入/删除柱状图、条形图、折线图、面积图、饼图、散点图
* 支持只读嵌入、编辑弹窗、独立窗口编辑、`Ctrl/Cmd+S` 保存、未保存关闭确认、深色模式与多语言界面
* 文件树目录右键菜单新增“创建 Univer 文件”，默认生成 `.univer` 文件
* 原 `@yank-note/extension-luckysheet` 扩展标记为退役，不再显示在扩展库中
