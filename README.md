# Dubuqi Note Registry

Extension registry for Dubuqi Note. `extensions.json` lists packages and versions; `build.js` pulls npm metadata, caches icons / README / CHANGELOG under `cdn/`, generates `index.json`, serves static assets via GitHub Pages and publishes the npm package `@viechang/dubuqi-note-registry`.

> Maintained by `viechang`. This is not an official Yank Note registry. The layout follows the upstream [purocean/yank-note-registry](https://github.com/purocean/yank-note-registry).

## Contents

| Path | Description |
|---|---|
| `extensions.json` | Packages to include (`official` / `registry` arrays of `{ id, version }`) |
| `build.js` | Reads `extensions.json` → fetches npm metadata → caches assets into `cdn/` → writes `index.json` |
| `index.json` | Generated registry index (npm package `main`) |
| `cdn/` | Generated static assets: `cdn/<package>/<version>/icon.*`, `README.md`, `CHANGELOG.md` and GitHub images referenced by README |
| `scripts/verify-index.mjs` | Verifies `index.json` matches `extensions.json`, assets exist, CDN prefixes are correct |

Currently listed (all `origin: "registry"`):

| Package | Version |
|---|---|
| `@viechang/extension-univer` | `1.0.3` |
| `@viechang/extension-sublime-merge` | `1.6.2` |
| `@viechang/extension-spellchecker` | `1.0.10` |
| `@viechang/extension-reveal-js` | `1.10.2` |
| `@viechang/extension-repl` | `1.4.2` |
| `@viechang/extension-background` | `1.0.4` |
| `@viechang/extension-milkdown` | `1.2.3` |
| `@viechang/extension-drawio` | `2.7.1` |
| `@viechang/extension-excalidraw` | `1.7.5` |
| `@viechang/extension-git-push` | `1.5.1` |
| `@viechang/extension-kroki` | `1.2.1` |
| `@viechang/extension-markmap` | `1.8.1` |
| `@viechang/extension-openai` | `1.7.3` |
| `@viechang/extension-snippet` | `1.0.4` |

## Build and verify

Requires Node.js >= 22 (native `fetch`), no third-party dependencies.

```bash
npm run build    # clean and rebuild cdn/ and index.json
npm run verify   # verify index.json / cdn against extensions.json
```

Environment variables:

- `CDN_BASE`: static asset base URL, default `https://registry.dubuqi.cn/`;
- `SYNC_NPMMIRROR=1`: trigger npmmirror sync after build (disabled by default).

## Static assets and npm package

- GitHub Pages: `https://registry.dubuqi.cn/` (Settings → Pages → Deploy from a branch → `main` / root; custom domain `registry.dubuqi.cn` via repo `CNAME`, DNS `registry` CNAME → `viechang.github.io`; HTTPS certificate issued by GitHub Pages);
- npm package: `@viechang/dubuqi-note-registry` (`files: ["index.json"]`, `main: "index.json"`);
- Publish workflow: `.github/workflows/npm-publish.yml` (`workflow_dispatch`: build → verify → commit `index.json`/`cdn/` → `npm version patch` → push → `npm publish --provenance`).

Before the first CI publish, configure a Trusted Publisher on npmjs.com for `@viechang/dubuqi-note-registry` (GitHub Actions, owner `viechang`, repo `dubuqi-note-registry`, workflow `npm-publish.yml`), or use the `NPM_TOKEN` repository secret instead.

## Updating an extension

1. Bump `version` in `extensions.json`;
2. Run `npm run build && npm run verify` locally (or in CI);
3. Commit `extensions.json`, `index.json`, `cdn/`;
4. Trigger the `Build and Publish Registry` workflow or run `npm publish --access public` manually.

## License

MIT, see [LICENSE](./LICENSE).
