---
"@mostrajs/cms": patch
---

The rich text editor's Markdown shortcuts, full screen and drag handle are features a field can leave out: `MarkdownShortcutsFeature()`, `FullScreenFeature()` and `DragHandleFeature()`, on by default.

**Behaviour changes - read before upgrading**

- A rich text field whose `features` is a list of its own loses the Markdown shortcuts, pasted Markdown, the full-screen button and the drag handle, as the list replaces the defaults. Add the features to keep them:

  ```ts
  features: [
    BoldFeature(),
    ItalicFeature(),
    LinkFeature(),
    MarkdownShortcutsFeature(),
    FullScreenFeature(),
    DragHandleFeature(),
  ],
  ```

  A field on the defaults, or with a function of `defaultFeatures` or `rootFeatures`, keeps them with no change.

- A host's exhaustive `switch` over `RichTextFeatureKey` handles the keys `markdownShortcuts`, `fullScreen` and `dragHandle`.
