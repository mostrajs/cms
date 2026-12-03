---
"@mostrajs/cms": patch
---

The rich text editor gains Markdown shortcuts, a Markdown view and a drag handle, and each of its tools is a feature a field can leave out.

**Behaviour changes - read before upgrading**

- A field whose `features` is a list of its own shows no full-screen button until the list holds `FullScreenFeature()`. A field on the defaults, or with a function of `defaultFeatures` or `rootFeatures`, keeps it.

**Features**

- **`MarkdownShortcutsFeature()`** - Markdown typed or pasted, such as `## `, `- ` or `**bold**`, turns into what the field's features allow. On by default.
- **`DragHandleFeature()`** - a paragraph, heading, list or quote moves above or below another by the handle beside it. On by default.
- **`FullScreenFeature()`** - the button that opens the editor over the whole Admin. On by default.
- **`MarkdownViewFeature()`** - the field edited as Markdown from the editor's **Actions** menu, and saved as the same document. Underline, subscript and superscript lose their format when the view opens, and undo brings it back. Off by default.
- `RichTextFeatureKey` has the keys `markdownShortcuts`, `dragHandle`, `fullScreen` and `markdownView`, which an exhaustive `switch` handles.
