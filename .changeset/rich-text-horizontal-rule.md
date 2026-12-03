---
"@mostrajs/cms": patch
---

A rich text field can hold horizontal rules, which `HorizontalRuleFeature()` turns on.

**Features**

- **`HorizontalRuleFeature()`** - a toolbar button inserts a rule between blocks, and `---` alone on a line makes one. Off by default.
- The renderers write a rule as `<hr>`, under the component key `horizontalRule`.
- `RichTextFeatureKey` has the key `horizontalRule`, which an exhaustive `switch` handles.
