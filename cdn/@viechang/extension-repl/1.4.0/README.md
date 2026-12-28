> 本包由 `viechang` 维护，基于 `purocean/yank-note-extension` 的 `extension-repl@1.4.0` 与 Dubuqi Note 内置改动（内置版本 `1.4.0+dbq.1`），非 Yank Note 官方扩展。源码与问题反馈：https://github.com/viechang/dubuqi-note-extension
>
> 已内置 Dubuqi Note 的用户请优先使用应用内扩展管理里的开关；本包用于其它发行版、手动分发或独立备份。若同时启用内置项（ID 为 `@yank-note/...`）与本包（ID 为 `@viechang/extension-repl`），两者会重复注册同一功能，请二选一。

# Repl

Build and run Vue interactive apps in Yank Note.

![img](https://viechang.github.io/dubuqi-note-registry/cdn/@viechang/extension-repl/1.4.0/0dfa2071-5651-4d43-a4a8-f3c031dba6fe.png)
![image](https://viechang.github.io/dubuqi-note-registry/cdn/@viechang/extension-repl/1.4.0/162cc1cc-573f-463a-a092-72f206f9619d.png)

## Dubuqi Note 安全说明

本扩展是 Dubuqi Note 内置的官方扩展（`1.4.0+dbq.1`，基于上游 `1.4.0`），默认禁用，可在扩展管理中手动启用。启用需要有效的 Dubuqi Note 高级版授权。

`vue --applet--` 代码块会在两层不透明源（opaque origin）的受限 iframe 中自动运行，仅保留 Vue SFC 编译、预览、高度同步和受控的 Toast 提示能力。

小工具无法读取宿主 `ctx`、`window.__YN_BRIDGE__` 或父页面 DOM，也不能发起网络请求、加载外部脚本、弹出窗口或导航宿主页面。主进程还会拦截内层预览发起的跨文档自导航，只保留同一份 `about:srcdoc` 的刷新。`useYnCtx()` 仅提供受限 Toast 和 `resize`。如需访问文件或网络，请使用桌面端受信任的原生扩展，不要依赖 Markdown Applet。

`.vueapp.zip` 仍通过独立的可信扩展编辑器进行编辑和保存。其预览同样运行在受限 iframe 中，并固定使用随扩展分发的离线 Vue 运行时。

## Security notes for Dubuqi Note

This bundled official extension (`1.4.0+dbq.1`, based on upstream `1.4.0`) is disabled by default and can be enabled manually from Extension Management. Enabling requires a valid Dubuqi Note Premium license.

Vue applets run automatically inside two restricted, opaque-origin iframes with offline Vue compilation, preview, size reporting, and a rate-limited info/warning toast channel. They cannot access the host `ctx`, `window.__YN_BRIDGE__`, or parent DOM, make network requests, load external scripts, open windows, or navigate the host. The main process also blocks cross-document self-navigation from the preview frame and retains only reloading the same inert `about:srcdoc` document.

`.vueapp.zip` files remain editable through the trusted extension editor. Their preview uses the same restricted iframe boundary and a bundled offline Vue runtime.
