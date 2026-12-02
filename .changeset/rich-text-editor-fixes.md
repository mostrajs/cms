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
