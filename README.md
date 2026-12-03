# Mostra

`@mostrajs/cms`

Mostra is a CMS for Medusa v2 that keeps your content in your store's own project. You define it as data models, editors manage it in the Admin, and the Store API serves it to your storefront.

Your content shares the store's database, Admin, users, and roles.

You don't host a separate CMS, and you don't copy product data between two systems.

## Features

- Content as Medusa data models in a module of your own, described by one typed config
- Admin screens under **Content**: tables with filters and sorting, forms in sections and tabs, editing on a page or in a drawer, and routes that group collections into pages
- Drafts and versions per collection: **Publish**, **Unpublish**, **Discard**, and a version history to restore from
- Singletons for one-of-a-kind content such as site settings
- Blocks in areas, ordered and nested, for page builders and repeated content
- Fields: text, number, boolean, date, select, combobox, text list, slug, URL, rich text, media, and relationships between collections
- Rich text edited with [Lexical](https://lexical.dev), with the formatting each field allows, and rendered in your storefront with React or as HTML
- Media through Medusa's File Module, or a media provider of your own
- Server-side validation with Zod schemas, mirrored in the Admin, and your own rules at every write
- Admin extensions: your own field components, options loaded by a hook, and widgets in the plugin's pages
- The Admin in English and Polish, with the texts of your config translatable
- Store API for published documents, with field selection, filters, and lookup by slug
- Workflows exported for your own routes and subscribers

## Compatibility

- Medusa: `^2.22.7`, any 2.x release from 2.22.7
- Node.js: `>=22.22.0`

## Installation

```bash
npm install @mostrajs/cms
# or
yarn add @mostrajs/cms
```

## Basic setup

The first setup is in [Getting started](./docs/getting-started.md).

## Documentation

- [Getting started](./docs/getting-started.md)
- [Models](./docs/models.md)
- [Collections, drafts and singletons](./docs/collections.md)
- [Drafts and versions](./docs/drafts.md)
- [Blocks and areas](./docs/blocks.md)
- [Fields](./docs/fields.md)
- [Rich text](./docs/rich-text.md)
- [Media](./docs/media.md)
- [Validation](./docs/validation.md)
- [The Admin](./docs/admin.md)
- [Forms](./docs/forms.md)
- [Field components](./docs/field-components.md)
- [Translations](./docs/translations.md)
- [Rendering rich text](./docs/rendering-rich-text.md)
- [Store API](./docs/store-api.md)
- [Admin API](./docs/admin-api.md)
- [Workflows and events](./docs/workflows.md)
- [Development](./docs/development.md)
- [Tests](./docs/tests.md)

## Exports

- **`@mostrajs/cms`** - `defineConfig`, `translationKey`, `validateConfig`, the config types, the media providers (`FileMediaProvider`, `AbstractMediaProvider`), the rich text features, and the document events
- **`@mostrajs/cms/workflows`** - the plugin's workflows and steps, for your own routes and subscribers
- **`@mostrajs/cms/admin-extensions`** - `defineFieldComponent`, `defineOptionsHook`, `useDocumentValue`, and `useBlockPlace`, with their types, for your Admin
- **`@mostrajs/cms/shared`** - code that runs on the server and in a browser, such as `sanitizeUrl`, `escapeHtml`, and `normalizeSlug`
- **`@mostrajs/cms/shared/rich-text`** - the rich text helpers, such as `formatHtml`, `parseDocument`, and `validateDocument`, which run on the server and in a browser
- **`@mostrajs/cms/shared/rich-text/renderers/react`** - `RichText`, which renders a rich text field in React, and its types

## License

MIT

## Author

Codee Team ([https://codee.dev](https://codee.dev))
