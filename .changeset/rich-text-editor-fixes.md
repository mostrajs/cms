---
"@mostrajs/cms": patch
---

The rich text editor shows lists and bold italic text as they are saved on a project that installs the plugin from npm, and it follows a field that is disabled or enabled after it shows.

**Behaviour changes - read before upgrading**
- `DEFAULT_RICH_TEXT_FEATURES` and the features a `richText.features` function gets are typed as read-only lists. A config that pushes into `DEFAULT_RICH_TEXT_FEATURES`, `defaultFeatures` or `rootFeatures`, or types them as `ResolvedRichTextFeature[]`, fails to compile. Build a new list instead:

  ```ts
  features: ({ defaultFeatures }) => [
    ...defaultFeatures.filter(({ key }) => key !== "heading"),
    HeadingFeature({ enabledHeadingSizes: ["h2"] }),
  ]
  ```

**Fixes**
- A bulleted list shows its bullets and a numbered list its numbers, where both showed no marker.
- Text that is both bold and italic shows in italic too.
- The last paragraph leaves no empty space below it.
- A rich text field of the form toolkit that a form disables after it shows becomes read-only, and editable again once enabled, where only its toolbar changed.
- A save refuses a rich text document nested more than 64 levels deep with a `400` at the field, where a very deep one failed with a `500`. The renderers already drop what sits below that level.
- A save refuses a link whose title holds a control character, and a text format holding a bit Lexical gives no format.
- A rich text field whose editor fails, on a stored text it cannot read or a chunk that fails to load, shows a message in its place, and the rest of the form keeps its changes.
