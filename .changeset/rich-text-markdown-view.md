---
"@mostrajs/cms": patch
---

A rich text field can be edited as Markdown from the editor's **Actions** menu, which `MarkdownViewAction()` in `admin.actions` turns on.

**Features**

- `richText.admin.actions` in the config and `admin.actions` on a `richtext` field take a list or a function, as `features` do, with `MarkdownViewAction()` the first action. No action is on by default, and a field without one shows no **Actions** menu.
- Saving in the Markdown view stores the same document as in rich text. Underline, subscript and superscript lose their format when the view opens, and undo brings it back.
