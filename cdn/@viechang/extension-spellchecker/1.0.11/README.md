> 本包由 `viechang` 维护，基于 `purocean/yank-note-extension` 的 `extension-spellchecker@1.0.8` 与 Dubuqi Note 内置改动（内置版本 `1.0.8+dbq.1`），非 Yank Note 官方扩展。源码与问题反馈：https://github.com/viechang/dubuqi-note-extension
>
> 已内置 Dubuqi Note 的用户请优先使用应用内扩展管理里的开关；本包用于其它发行版、手动分发或独立备份。若同时启用内置项（ID 为 `@yank-note/...`）与本包（ID 为 `@viechang/extension-spellchecker`），两者会重复注册同一功能，请二选一。

# Spellchecker

This extension uses the [hunspell-asm](https://github.com/kwonoj/hunspell-asm) and [monaco-spellchecker](https://github.com/purocean/monaco-spellchecker) libraries to provide spellchecking capabilities in the editor.

![image](https://registry.dubuqi.cn/cdn/@viechang/extension-spellchecker/1.0.11/63075228-b09f-492f-a6fe-14acb82ee0a5.png)

## Enable or disable spellchecking

- You can enable or disable spellchecking by menu `Tool` -> `Check Spelling`.
- 你可以通过菜单 `工具` -> `拼写检查` 来启用或禁用拼写检查。

## 截图说明

![拼写检查设置分组截图](https://registry.dubuqi.cn/assets/spellchecker/spellchecker.png)

图中是启用后在「设置 → 扩展 → 拼写检查」分组下的配置界面：上方「词典」下拉选择当前词典，`description` 说明里会自动给出当前用户数据目录的真实绝对路径（把同名的 `.aff` 和 `.dic` 字典文件放入该目录后重新打开设置页即可在下拉中选择）；下方可自定义单词正则表达式（非法正则会给出本地化校验提示）。启用/禁用也可通过底部「工具 → 拼写检查」菜单或 `Ctrl/Cmd + Alt + X` 完成。

## Change the language

- The default language is English, but you can change it by setting.
- 默认语言是英语，但你可以通过设置来更改。

![image](https://registry.dubuqi.cn/cdn/@viechang/extension-spellchecker/1.0.11/3bde2f91-e338-4e28-8236-867f21192970.png)

1. Download the dictionary file `.dic` and `.aff` from Web (e.g. https://github.com/wooorm/dictionaries/tree/main/dictionaries)
2. Put the dictionary file to the `<home>/yank-note/data/@yank-note$extension-spellchecker` directory
3. Set the language in the settings.
4. Change the word matching regular expression if necessary.

---

1. 下载 `.dic` 和 `.aff` 的字典文件 (例如 https://github.com/wooorm/dictionaries/tree/main/dictionaries)
2. 将字典文件放到 `<home>/yank-note/data/@yank-note$extension-spellchecker` 目录下
3. 在设置中设置语言
4. 如有必要，请更改单词匹配正则表达式。

## Dubuqi Note 补充说明

本扩展已内置为 Dubuqi Note 官方扩展（`1.0.8+dbq.1`，基于上游 `1.0.8`），随应用分发，默认禁用，可在扩展管理中手动启用。

- 扩展管理里只保留这一条内置记录，不提供卸载与重新安装；
- 数据目录路径改由主进程窄接口读取，渲染层不再通过 `api.rpc` 执行 Node 代码。

## Files

- All dictionary files are placed in the `<home>/yank-note/data/@yank-note$extension-spellchecker` directory.
- `ignore.txt`: The words in this file will be ignored by the spellchecker.
- `user-dic.txt`: The words in this file will be added to the dictionary, which can be used for word suggestions.
---

- 所有的字典文件都放置在 `<home>/yank-note/data/@yank-note$extension-spellchecker` 目录中。
- `ignore.txt`: 此文件中的单词将被拼写检查器忽略。
- `user-dic.txt`: 此文件中的单词将被添加到字典中，可用于单词建议。
