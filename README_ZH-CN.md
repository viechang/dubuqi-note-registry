# Dubuqi Note Registry

Dubuqi Note 扩展注册表：`extensions.json` 登记扩展包与版本，`build.js` 从 npm 拉取元数据并缓存图标 / README / CHANGELOG 到 `cdn/`，生成 `index.json`，通过 GitHub Pages 提供静态资源，并发布注册表 npm 包 `@viechang/dubuqi-note-registry`。

> 本仓库由 `viechang` 维护，不是 Yank Note 官方注册表；结构参照上游 [purocean/yank-note-registry](https://github.com/purocean/yank-note-registry)。

## 内容

| 路径 | 说明 |
|---|---|
| `extensions.json` | 登记需要收录的扩展（`official` / `registry` 两个数组，每项 `{ id, version }`） |
| `build.js` | 读取 `extensions.json` → 拉取 npm 元数据 → 缓存资源到 `cdn/` → 生成 `index.json` |
| `index.json` | 生成的注册表索引（npm 包 `main`） |
| `cdn/` | 生成的静态资源：`cdn/<包名>/<版本>/icon.*`、`README.md`、`CHANGELOG.md` 及 README 引用的 GitHub 图片 |
| `scripts/verify-index.mjs` | 校验 `index.json` 与 `extensions.json` 一致、资源落盘、CDN 前缀正确 |

当前收录（均为 `origin: "registry"`）：

| 包 | 版本 |
|---|---|
| `@viechang/extension-reveal-js` | `1.10.0` |
| `@viechang/extension-sublime-merge` | `1.6.0` |
| `@viechang/extension-spellchecker` | `1.0.8` |
| `@viechang/extension-univer` | `1.0.0` |
| `@viechang/extension-repl` | `1.4.0` |

## 构建与校验

要求 Node.js ≥ 22（使用原生 `fetch`），无第三方依赖。

```bash
npm run build    # 清空并重建 cdn/ 与 index.json
npm run verify   # 校验 index.json / cdn 与 extensions.json 一致
```

环境变量：

- `CDN_BASE`：静态资源基址，默认 `https://registry.dubuqi.cn/`（末尾斜杠会自动补齐）；
- `SYNC_NPMMIRROR=1`：构建后触发 npmmirror 同步（默认关闭）。

## 静态资源与 npm 包

- GitHub Pages：`https://registry.dubuqi.cn/`（仓库 Settings → Pages → Deploy from a branch → `main` / root；自定义域名 `registry.dubuqi.cn` 由仓库根 `CNAME` 声明，DNS 添加 `registry` 的 CNAME 记录指向 `viechang.github.io`，HTTPS 证书由 GitHub Pages 自动签发）；
- npm 包：`@viechang/dubuqi-note-registry`（`files: ["index.json"]`，`main: "index.json"`）；
- 发布流程：`.github/workflows/npm-publish.yml`（`workflow_dispatch`：构建 → 校验 → 提交 `index.json`/`cdn/` → `npm version patch` → 推送 → `npm publish --provenance`）。

首次发布前需要在 npmjs.com 为 `@viechang/dubuqi-note-registry` 配置 Trusted Publisher（GitHub Actions，owner `viechang`，repo `dubuqi-note-registry`，workflow `npm-publish.yml`），或改用仓库 secret `NPM_TOKEN`。

## 更新扩展版本

1. 修改 `extensions.json` 中对应包的 `version`；
2. 本地（或 CI）执行 `npm run build && npm run verify`；
3. 提交 `extensions.json`、`index.json`、`cdn/`；
4. 触发 `Build and Publish Registry` workflow 或手动 `npm publish --access public`。

## 许可

MIT，见 [LICENSE](./LICENSE)。
