---
"@mostrajs/cms": patch
---

A rich text field can be edited as Markdown from the editor's **Actions** menu, which `MarkdownViewFeature()` in `features` turns on.

**Features**

- `MarkdownViewFeature()` is a feature like the others, in the config's `richText.features` or a field's `features`. It is off by default, and a field without it shows no **Actions** menu.
- Saving in the Markdown view stores the same document as in rich text. Underline, subscript and superscript lose their format when the view opens, and undo brings it back.
- A host's exhaustive `switch` over `RichTextFeatureKey` handles the key `markdownView`.
