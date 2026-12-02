---
"@mostrajs/cms": minor
---

Rich text has an entry of its own, `@mostrajs/cms/shared/rich-text`, with shorter names, and `@mostrajs/cms/shared` keeps the sanitizers and the slug.

**Behaviour changes - read before upgrading**
- This is a breaking change. Import rich text from `@mostrajs/cms/shared/rich-text`, and rename what you use:

  | Before, from `@mostrajs/cms/shared` | Now, from `@mostrajs/cms/shared/rich-text` |
  |---|---|
  | `validateRichText` | `validateDocument` |
  | `parseRichText` | `parseDocument` |
  | `isRichTextEmpty` | `isDocumentEmpty` |
  | `buildRichTextRenderTree` | `buildRenderTree` |
  | `findRichTextFeature` | `findFeature` |
  | `DEFAULT_RICH_TEXT_FEATURES` | `DEFAULT_FEATURES` |
  | `RICH_TEXT_HEADINGS` | `HEADINGS` |

  `formatHtml`, `formatPlainText`, the feature factories and the `RichText*` and `Render*` types keep their names and move to the new entry too. The package root exports `findFeature` in place of `findRichTextFeature`. `RichText` stays in `@mostrajs/cms/shared/rich-text/renderers/react`.

  ```ts
  // before
  import { escapeHtml, formatHtml, parseRichText } from "@mostrajs/cms/shared"
  // now
  import { escapeHtml } from "@mostrajs/cms/shared"
  import { formatHtml, parseDocument } from "@mostrajs/cms/shared/rich-text"
  ```
