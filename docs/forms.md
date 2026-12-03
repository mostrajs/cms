# Forms

## A collection's form sections

`admin.sections` lays out a collection's form. Every field and every area sits in exactly one section.

```ts
// src/cms/config.ts, in a collection
admin: {
  sections: [
    { key: "page", label: "Page", fields: ["title", "slug"] },
    { key: "content", label: "Content", fields: [], areas: ["sections"] },
    { key: "seo", label: "SEO", fields: ["seo_title", "og_image"], position: "side" },
  ],
}
```

A section is a `LayoutSectionConfig`:

| Option | Type | Default | Description |
|---|---|---|---|
| `key` | `string` | Required | The section's name, unique in the collection. |
| `label` | `ConfigText` | - | The section's heading. |
| `fields` | `LayoutItemConfig[]` | Required | The section's fields, in the order shown. |
| `areas` | `string[]` | - | The areas drawn after the section's fields. |
| `position` | `"main" \| "side"` | `"main"` | The column the section stands in: `main`, or `side` beside it. |

A section without a `label` draws its fields with no heading, which suits the one section of a small form. Each section of a singleton needs a `label`, because the label titles the section's card and drawer.

### How the sections are drawn

- A section lays out only the fields and areas of its own collection. A table of another collection stands on a route, beside the collection ([The Admin's routes](./admin.md#the-admins-routes-and-the-tables-buttons)).
- A document's page draws a card for each section under the page header, which holds **Save**.
- A singleton draws a card for each section on the route that shows it. Each card stands in its section's column, and an editor edits the section's fields in a drawer.
- A block's card can take sections, which have no `key`. The card draws the fields that sit in no section before the sections.

### When a section stops Medusa from starting

- A collection without sections.
- A section without a `key`, or with the `key` of another section.
- A section that names a `type` or a `collection`.
- A field or an area in no section, or in two.
