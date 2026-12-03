# Rich text

A rich text field holds formatted text, which an editor writes in the Admin with a rich text editor. This page covers its features, the editor's tools, and what the server checks on a save. Rendering a document in your storefront is in [Rendering rich text](./rendering-rich-text.md).

The field's type is `richtext`, and the editor is built on [Lexical](https://lexical.dev):

```ts
// src/cms/config.ts, in a collection's or a block's fields
summary: { type: "richtext", label: "Summary" },
```

- **The column.** It is a text column (`model.text()`, not `.searchable()`) that holds the document as JSON, in [the plugin's rich text format](./rendering-rich-text.md#the-rich-text-format).
- **What you read.** The Admin and the Store API give you the document as an object.
- **Where Lexical runs.** Lexical runs in the Admin only. The server checks a document against the features of its field without Lexical.
- **No stored HTML.** The plugin stores no HTML. Your storefront renders the document with the plugin's renderers or your own, as [Rendering rich text](./rendering-rich-text.md) shows.

A rich text field works in a collection and in a block. A table cannot show it as a column.

## Features

The features of a field set what the rich text editor offers and what the server accepts on a save. `@mostrajs/cms` exports a factory for each feature:

| Factory                                   | Key                 | What it adds                                                                             | Default                        |
| ----------------------------------------- | ------------------- | ---------------------------------------------------------------------------------------- | ------------------------------ |
| `BoldFeature()`                           | `bold`              | bold text                                                                                | on                             |
| `ItalicFeature()`                         | `italic`            | italic text                                                                              | on                             |
| `UnderlineFeature()`                      | `underline`         | underlined text                                                                          | on                             |
| `StrikethroughFeature()`                  | `strikethrough`     | struck-through text                                                                      | on                             |
| `InlineCodeFeature()`                     | `inlineCode`        | code within a line of text                                                               | on                             |
| `SubscriptFeature()`                      | `subscript`         | subscript text                                                                           | on                             |
| `SuperscriptFeature()`                    | `superscript`       | superscript text                                                                         | on                             |
| `HeadingFeature({ enabledHeadingSizes })` | `heading`           | headings of the listed levels, from `h1` to `h6`, or all six when the option is left out | on, `h2` to `h4`               |
| `UnorderedListFeature()`                  | `unorderedList`     | bulleted lists, nested ones included                                                     | on                             |
| `OrderedListFeature()`                    | `orderedList`       | numbered lists, nested ones included                                                     | on                             |
| `BlockquoteFeature()`                     | `blockquote`        | quotes                                                                                   | on                             |
| `HorizontalRuleFeature()`                 | `horizontalRule`    | horizontal rules between blocks, written `---` in Markdown                               | off                            |
| `LinkFeature({ linkPolicy })`             | `link`              | links whose URL the policy allows                                                        | on, by the default link policy |
| `MarkdownShortcutsFeature()`              | `markdownShortcuts` | [Markdown shortcuts](#markdown-shortcuts), typed and pasted                              | on                             |
| `FullScreenFeature()`                     | `fullScreen`        | the [full-screen](#full-screen) button                                                   | on                             |
| `DragHandleFeature()`                     | `dragHandle`        | the handle that [moves paragraphs](#moving-paragraphs)                                   | on                             |
| `MarkdownViewFeature()`                   | `markdownView`      | the [Markdown view](#markdown-view)                                                      | off                            |

The last four add tools to [the rich text editor](#the-rich-text-editor) and change nothing a document may hold, so the server checks nothing for them.

Paragraphs, text, and line breaks need no feature.

## Where a field's features come from

A field takes the first of these that is set:

1. the field's own `features`
2. the config's `richText.features`
3. the built-in features, `DEFAULT_FEATURES` from `@mostrajs/cms/shared/rich-text` (every feature the table marks on, headings `h2` to `h4`, and links by the default link policy)

| Option                            | Type                                                                      | Default                          | Description                                          |
| --------------------------------- | ------------------------------------------------------------------------- | -------------------------------- | ---------------------------------------------------- |
| `richText.features` in the config | `RichTextFeature[]`, or a function of `{ defaultFeatures }`               | the built-in features            | The features of every rich text field in the config. |
| `features` in a field             | `RichTextFeature[]`, or a function of `{ defaultFeatures, rootFeatures }` | the config's `richText.features` | The field's own features.                            |

- **A list** replaces the features it would otherwise fall back to, the editor's tools included. A field with `[BoldFeature(), ItalicFeature(), LinkFeature()]` has no Markdown shortcuts, full-screen button or drag handle.
- **A function** runs once, when Medusa starts. `defaultFeatures` holds the built-in features, and `rootFeatures` holds the features of the config.
- **When two features share a key**, the last one wins.

```ts
// src/cms/config.ts
import {
  BoldFeature,
  HeadingFeature,
  ItalicFeature,
  LinkFeature,
  defineConfig,
} from "@mostrajs/cms"

export const cmsConfig = defineConfig({
  // ...module, collections
  richText: {
    // the built-in features, with links to https and mailto only
    features: ({ defaultFeatures }) => [
      ...defaultFeatures.filter(({ key }) => key !== "link"),
      LinkFeature({ linkPolicy: { protocols: ["https", "mailto"] } }),
    ],
  },
})
```

```ts
// in a collection's or a block's fields
summary: {
  type: "richtext",
  label: "Summary",
  // a list replaces the config's features
  features: [BoldFeature(), ItalicFeature(), LinkFeature()],
},
body: {
  type: "richtext",
  label: "Body",
  // the config's features, with two heading levels
  features: ({ rootFeatures }) => [
    ...rootFeatures.filter(({ key }) => key !== "heading"),
    HeadingFeature({ enabledHeadingSizes: ["h2", "h3"] }),
  ],
},
```

## When the features stop Medusa from starting

Medusa does not start when it finds any of these:

- a feature that is not one of the plugin's
- feature props that are not an object
- `enabledHeadingSizes` that is not a list of `h1` to `h6`
- a link policy that the plugin cannot use

## Links in rich text

A link in rich text follows the `linkPolicy` of its link feature. The `linkPolicy` of the config applies to `url` fields only.

Each key of the feature's policy replaces the same key of the default policy, which allows `http`, `https`, `mailto`, `tel`, and relative links.

> [!WARNING]
> `LinkFeature()` without a policy uses the default policy. This holds even in a field whose feature list replaces a narrower link feature from the config.

A link opens in the same tab, or in a new tab with `target: "_blank"`. The server checks a link in rich text by the same rules as a `url` field, which [Fields](./fields.md#text-links-and-safe-output) explains.

## The rich text editor

The editor's toolbar shows the controls of the field's features. Four features add tools to the editor itself, and three of them are on by default.

### Markdown shortcuts

With `MarkdownShortcutsFeature()`, the editor turns Markdown you type into what the field's other features allow:

| You type                                 | You get                 | Feature                             |
| ---------------------------------------- | ----------------------- | ----------------------------------- |
| `# ` to `###### ` at the start of a line | a heading of that level | `heading`, when it offers the level |
| `> `                                     | a quote                 | `blockquote`                        |
| `- `, `* ` or `+ `                       | a bulleted list         | `unorderedList`                     |
| `1. `                                    | a numbered list         | `orderedList`                       |
| `---` alone on a line                    | a horizontal rule       | `horizontalRule`                    |
| `**text**` or `__text__`                 | bold text               | `bold`                              |
| `*text*` or `_text_`                     | italic text             | `italic`                            |
| `~~text~~`                               | struck-through text     | `strikethrough`                     |
| `` `text` ``                             | inline code             | `inlineCode`                        |

Markdown you paste, from a text editor, a `.md` file or a page that shows Markdown, turns the same way. A shortcut of a feature the field lacks stays as you typed or pasted it. A link has no shortcut: add it with the link button, which checks its URL.

### Full screen

With `FullScreenFeature()`, the toolbar has an **Open full screen** button. It lays the editor over the whole Admin, with the field's label above the toolbar. **Close full screen** or Escape brings it back. The button works in a disabled field too, so an editor can read a long text at full size.

### Markdown view

The Markdown view lets an editor edit a rich text field as Markdown, in a plain text area. It is off by default. Turn it on with `MarkdownViewFeature()` in `features`, for every rich text field in the config's `richText`, or for one field:

```ts
// src/cms/config.ts
import { MarkdownViewFeature, defineConfig } from "@mostrajs/cms"

export const cmsConfig = defineConfig({
  // ...module, collections
  richText: {
    // the built-in features, with the Markdown view
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      MarkdownViewFeature(),
    ],
  },
})
```

```ts
// in a collection's or a block's fields
body: {
  type: "richtext",
  label: "Body",
  // the config's features, with the Markdown view
  features: ({ rootFeatures }) => [...rootFeatures, MarkdownViewFeature()],
},
```

The server checks nothing for the Markdown view, as it changes nothing a document may hold. A field without it shows no **Actions** menu.

In the Admin, the editor opens the toolbar's **Actions** menu and picks **Edit as Markdown**. The field's text shows as Markdown, and each change turns back into rich text at once with the field's features, so saving stores the same document in either view. The other toolbar buttons are disabled in the view, full screen still works, and **Edit as rich text** leads back.

- **Underline, subscript and superscript** have no Markdown. When the view opens, their text stays and the format goes. Undo, back in rich text, brings the formats back.
- **Formatting the field does not allow** stays as its Markdown text, such as `## Title` in a field without headings.
- **A link** written as `[text](url)` is checked against the field's link policy when the document is saved.

### Moving paragraphs

With `DragHandleFeature()`, point at a paragraph, a heading, a list or a quote, and a handle shows on its left. Drag the handle to move it above or below another. A list moves whole. The handle does not show in a disabled field or in the Markdown view.

## Turning an existing field into rich text

You can change a field's `type` from `"text"` or `"textarea"` to `"richtext"` with no change to the model. The stored text still loads, as one paragraph per line.

> [!WARNING]
> The change breaks the storefront code that reads the field. The Store API returns the field as an object, where it returned a string. Update that code in the same release, for example with [the plugin's renderers](./rendering-rich-text.md).

## When the server refuses a document

The server checks every document against the features of its field, without the rich text editor. When a document breaks a rule, the server refuses it at the field with the message of the first problem, and rewrites nothing. The server refuses a document that holds:

- a node of a type that no feature of the field allows, such as a heading in a field without `HeadingFeature`
- an element the plugin does not know, with `Remove the "<type>" element: this field does not allow it`
- a node inside a parent that cannot hold it, such as a list inside a heading
- a text format that the features of the field do not add, a text that is both subscript and superscript, or an inline style
- an alignment, or an indent outside a list item
- a heading of a level the field does not offer, or a link the policy refuses
- a control character in the text other than a tab or a line break

The plugin stores a document without text, such as an empty paragraph or only line breaks, as `null`. So, as for any field, a schema that refuses `null` makes the field required.
