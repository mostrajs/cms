# Rendering rich text

## Reading rich text in the storefront

The Store API returns the document as an object, in the node shapes of the Lexical editor. Render each node your storefront knows, and pass the `url` of every link through `sanitizeUrl` with the policy of the field.

```json
{
  "root": {
    "type": "root",
    "children": [
      {
        "type": "heading",
        "tag": "h2",
        "children": [{ "type": "text", "text": "Opening hours", "format": 0 }]
      },
      {
        "type": "paragraph",
        "children": [
          { "type": "text", "text": "Open ", "format": 0 },
          { "type": "text", "text": "every day", "format": 1 },
          { "type": "linebreak" },
          {
            "type": "link",
            "url": "/contact",
            "target": "_blank",
            "children": [{ "type": "text", "text": "Contact us", "format": 0 }]
          }
        ]
      },
      {
        "type": "list",
        "listType": "bullet",
        "children": [
          {
            "type": "listitem",
            "children": [{ "type": "text", "text": "Monday to Friday", "format": 0 }]
          }
        ]
      }
    ]
  }
}
```

The example shows the keys a storefront reads. Each node also carries keys that Lexical uses for itself, such as `version`.

| Node `type` | Keys to read |
|---|---|
| `root` | `children`, the blocks of the document |
| `paragraph` | `children` |
| `heading` | `tag` (the level) and `children` |
| `quote` | `children` |
| `list` | `listType` (`bullet` or `number`) and `children` (the `listitem` nodes) |
| `listitem` | `children` |
| `link`, `autolink` | `url`, `target`, and `children` |
| `linebreak` | none |
| `text` | `text` and `format` (bit `1` for bold, bit `2` for italic) |

The types `RichTextDocument` and `RichTextNode`, from `@mostrajs/cms/shared`, describe a document:

```ts
type RichTextNode = {
  type: string
  children?: RichTextNode[]
  [key: string]: unknown
}

type RichTextDocument = {
  root: RichTextNode & { type: "root"; children: RichTextNode[] }
}
```

`@mostrajs/cms/shared` holds the helpers below, which run in a browser.

## `parseRichText(value)`

Returns the document that a field holds:

```ts
import { parseRichText } from "@mostrajs/cms/shared"

const summary = parseRichText(page.summary)
```

- **A document** is returned as it is.
- **JSON from the column** is parsed into a document.
- **Plain text** becomes one paragraph per line. This also covers a column that held plain text before its field became a rich text field.
- **An empty text or `null`** gives `null`.

## Other rich text helpers

| Function | Returns | Description |
|---|---|---|
| `formatPlainText(document)` | a text | The text without formatting, one line per block and per list item (for a meta description, for example), or an empty text for `null`. |
| `isRichTextEmpty(document)` | a boolean | Whether a document holds no text. |
| `validateRichText(document, { features })` | `RichTextError[]`, each `{ path, message }` | The errors a save would return, each with the path to its node. |
| `findRichTextFeature(features, key)` | a feature, or `undefined` | The feature with that key, including its options. |
| `DEFAULT_RICH_TEXT_FEATURES` | a list of features | The built-in features. |
| `RICH_TEXT_HEADINGS` | a list of levels | The heading levels. |
