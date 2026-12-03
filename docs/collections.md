# Collections, drafts and singletons

This page explains a collection's config, its drafts and versions, the document actions, and singletons, which hold one-of-a-kind content. [The Admin](./admin.md) covers how the Admin lays out each of them, and [Models](./models.md) lists the columns a collection's model needs.

## A collection's config at a glance

A collection is one entry of the config's `collections`. These are its keys, with the page that explains each:

| Key | What it does | More |
|---|---|---|
| `slug` | The collection's name in the API and the Admin, in snake_case: `/store/cms/<slug>` | [Store API](./store-api.md) |
| `model` | The DML model in your module that holds the collection's documents | [Models](./models.md) |
| `labels` | `{ singular, plural }`, the names the Admin shows, each a text or a translation | [Translations](./translations.md) |
| `fields` | The model's columns that the form edits, each with its type and rules | [Fields](./fields.md) |
| `serverValidation`, `serverPublishValidation` | Rules that check several fields together, at every save or when a document is published | [Validation](./validation.md) |
| `drafts` | `true` turns drafts and versions on, and without it the collection is live | [Drafts and versions](./drafts.md) |
| `singleton` | `true` keeps the collection to one document | [Singletons](#singletons) |
| `store` | `false` keeps the collection out of the Store API, and an object sets the collection's list and retrieve routes | [Store API](./store-api.md#a-collections-store-config) |
| `areas` | The areas of blocks that a document holds | [Blocks](./blocks.md) |
| `admin.sections` | The form's sections, each field and area in one of them | [Forms](./forms.md#a-collections-form-sections) |
| `admin.useAsTitle` | The field that titles a document | [The Admin](./admin.md#a-collections-table-and-how-its-rows-are-edited) |
| `admin.table` | The columns, order, page size, and filters of the collection's table | [The Admin](./admin.md#a-collections-table-and-how-its-rows-are-edited) |
| `admin.edit` | Where a row is edited: `"page"` (the default) or `"drawer"` | [Editing on a page or in a drawer](#editing-on-a-page-or-in-a-drawer) |
| `admin.actions` | The buttons in the header of the collection's table | [The Admin](./admin.md#the-admins-routes-and-the-tables-buttons) |
| `admin.description` | The description the table shows under its heading | [The Admin](./admin.md#the-admins-routes-and-the-tables-buttons) |

Two keys at the config's root act on collections too:

- **`admin.routes`** places each collection on a page of the Admin, as [The Admin](./admin.md#the-admins-routes-and-the-tables-buttons) explains.
- **`versions.maxPerDocument`** caps the history, as [Drafts and versions](./drafts.md#how-many-versions-a-document-keeps) explains.

> [!NOTE]
> When the config does not fit its models, Medusa does not start. It reports the first problem it finds as `The CMS config is invalid: <where>: <problem>`. `<where>` names the place in the config, such as `collection "page"`. The docs quote only the `<problem>` part.

### Editing on a page or in a drawer

`admin.edit` sets where a row of the collection's table is edited. It also decides whether the collection can have drafts:

- **`"page"`** (the default) - a row opens the document's page with the form and the areas. If the collection has drafts, the page also shows the status and history. The collection needs a route in `admin.routes`, which each collection has by default.
- **`"drawer"`** - a row opens a drawer over the table. The drawer saves the document's fields live and has no status, publish actions, history, or blocks. The collection cannot have drafts or areas, and Medusa does not start if it has either ([When Medusa does not start](#when-medusa-does-not-start)). You delete a row from the table, after a confirmation.

[The Admin](./admin.md#a-collections-table-and-how-its-rows-are-edited) covers the table's settings, with an example.

## Singletons

A collection with `singleton: true` holds one document, such as settings or a footer, and that document cannot be deleted. A singleton has no drafts, as every save goes live at once, and no areas. Medusa does not start if it has either ([When Medusa does not start](#when-medusa-does-not-start)). Each section of a singleton needs a `label`, which titles the section's card and drawer.

```ts
{
  slug: "page_settings",
  model: PageSettings,
  singleton: true,
  labels: { singular: "Page settings", plural: "Page settings" },
  admin: {
    sections: [{ key: "homepage", label: "Homepage", fields: ["homepage_default_id"] }],
  },
}
```

### How the Admin shows a singleton

The Admin shows a singleton's sections on the page of its route:

- **A card per section.** Each card has **Edit**, which opens a drawer that saves only that section's fields.
- **Created on the first save.** The document exists once an editor saves it for the first time.
- **No `admin.edit` or `admin.table`.** A singleton takes neither, as editors edit its sections from their cards.

Your storefront reads a singleton with `GET /store/cms/:collection?limit=1`.

### Your own cards on a page

You add your own cards to a route's page or a document's page with a widget in one of these zones:

| Zone | Page | Column | `data` |
|---|---|---|---|
| `cms.route.details` | a route's page | main | `RouteWidgetData` |
| `cms.route.details.side` | a route's page | side | `RouteWidgetData` |
| `cms.document.details` | a document's page | main | `DocumentWidgetData` |
| `cms.document.details.side` | a document's page | side | `DocumentWidgetData` |

All route pages share these zones, so your widget checks which route it is on. The widget's `data` holds the route and the collections the route shows, including a singleton's `document`:

```ts
// @mostrajs/cms/admin-extensions
type RouteWidgetData = {
  route: { slug: string; label: string }
  collections: {
    slug: string
    labels: { singular: string; plural: string }
    singleton: boolean
    // A singleton's document, null before the first save; none for a list.
    document?: { id: string; [column: string]: unknown } | null
  }[]
}
```

```tsx
// src/admin/widgets/page-settings-preview.tsx
import { defineWidgetConfig } from "@medusajs/admin-sdk"
import type { DetailWidgetProps } from "@medusajs/framework/types"
import { Container } from "@medusajs/ui"
import type { RouteWidgetData } from "@mostrajs/cms/admin-extensions"

const PageSettingsPreview = ({ data }: DetailWidgetProps<RouteWidgetData>) => {
  const settings = data.collections.find(({ slug }) => slug === "page_settings")

  if (!settings) {
    return null
  }

  return <Container>...</Container>
}

export const config = defineWidgetConfig({ zone: "cms.route.details" })

export default PageSettingsPreview
```

A document's page takes widgets the same way. There, `data` holds the collection and the document:

```ts
// @mostrajs/cms/admin-extensions
type DocumentWidgetData = {
  collection: { slug: string; labels: { singular: string; plural: string } }
  document: { id: string; [column: string]: unknown }
}
```

In its column, a widget follows the plugin's own cards, tables, and form. **Customize layout** moves and hides only the widgets. The plugin's own parts stay where the config puts them.

### Typing the zones

The zone types ship with the package's root types, in its `index.d.ts`. For every installed plugin, Medusa references that file in the generated `.medusa/types/augmentation-refs.d.ts`. Your Admin code can name the zones in `defineWidgetConfig` once your `src/admin/tsconfig.json` includes the generated file:

```jsonc
// src/admin/tsconfig.json
{
  // ...
  "include": [".", "../../.medusa/types/augmentation-refs.d.ts"]
}
```

## When Medusa does not start

The plugin refuses a collection, and Medusa does not start, in these cases:

- **An `admin.edit` other than `"page"` or `"drawer"`**: `admin "edit" needs "page" or "drawer"`.
- **Edited in a drawer, with `drafts: true`**: `admin "edit" "drawer" takes no "drafts: true", as a drawer shows no status and cannot publish`.
- **Edited in a drawer, with `areas`**: `admin "edit" "drawer" cannot have areas, as a drawer has no blocks`.
- **A singleton with `drafts: true`**, as every save of a singleton goes live at once: `a singleton takes no "drafts: true", as its page shows no status, publish actions, or version history`.
- **A singleton with `areas`**: `a singleton cannot have areas`.
- **A singleton with `admin.edit` or `admin.table`**: `a singleton takes no admin "edit" or "table", as its sections are edited from their cards`.
- **A singleton with `admin.actions`**: `a singleton takes no admin "actions", as its page has no header`.
- **A singleton's section without a `label`**: `a singleton's admin section [<index>] needs a "label", which titles its card and its drawer`.
