---
"@mostrajs/cms": patch
---

A rich text field offers underline, strikethrough, inline code, subscript, and superscript, and the plugin's renderers draw them as `<u>`, `<s>`, `<code>`, `<sub>`, and `<sup>`.

**Behaviour changes - read before upgrading**
- A rich text field that uses the default features shows the five new format buttons after the upgrade. So does a config whose `richText.features` is a function of `defaultFeatures`. To keep the fields as they were, filter the five out in the config's `richText.features`:

  ```ts
  features: ({ defaultFeatures }) =>
    defaultFeatures.filter(
      ({ key }) =>
        !["underline", "strikethrough", "inlineCode", "subscript", "superscript"].includes(key)
    )
  ```

- A storefront that renders rich text by hand and ignores the new format bits shows such text unstyled. [The rich text format](https://github.com/mostrajs/cms/blob/develop/docs/rendering-rich-text.md#the-rich-text-format) lists every bit.

**Features**
- `UnderlineFeature()`, `StrikethroughFeature()`, `InlineCodeFeature()`, `SubscriptFeature()`, and `SuperscriptFeature()`, from the package root and `@mostrajs/cms/shared/rich-text`.
- The render keys `underline`, `strikethrough`, `inlineCode`, `subscript`, and `superscript`, for your own component of each.
- A save refuses a text that is both subscript and superscript.
