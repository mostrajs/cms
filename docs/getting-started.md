# Getting started

**1. A module with your content models.** Each collection's model carries the columns the plugin writes: `status`, `published_at`, `created_by`, and `updated_by`. [Models](./models.md) covers what else a model needs.

```typescript
// src/modules/content/index.ts
import { MedusaService, Module, model } from "@medusajs/framework/utils"

export const ContentPage = model.define("content_page", {
  id: model.id({ prefix: "cntpage" }).primaryKey(),
  title: model.text().nullable(),
  slug: model.text().nullable(),
  status: model.enum(["draft", "published"]).default("draft"),
  published_at: model.dateTime().nullable(),
  created_by: model.text().nullable(),
  updated_by: model.text().nullable(),
})

class ContentModuleService extends MedusaService({ ContentPage }) {}

export const CONTENT_MODULE = "content"

export default Module(CONTENT_MODULE, { service: ContentModuleService })
```

**2. The CMS config.** It tells the plugin how editors edit each model and how the Store API serves it:

```typescript
// src/cms/config.ts
import { defineConfig } from "@mostrajs/cms"
import { z } from "@medusajs/framework/zod"
import { CONTENT_MODULE, ContentPage } from "../modules/content"

export const cmsConfig = defineConfig({
  module: CONTENT_MODULE,
  collections: [
    {
      slug: "page",
      model: ContentPage,
      drafts: true,
      labels: { singular: "Page", plural: "Pages" },
      admin: {
        useAsTitle: "title",
        sections: [{ key: "page", fields: ["title", "slug"] }],
      },
      fields: {
        title: { type: "text", label: "Title", serverValidation: z.string() },
        slug: { type: "slug", label: "Slug", from: "title", serverPublishValidation: z.string() },
      },
    },
  ],
})
```

**3. Register both** in `medusa-config.ts`:

```typescript
import { cmsConfig } from "./src/cms/config"

module.exports = defineConfig({
  // ...
  modules: [{ resolve: "./src/modules/content" }],
  plugins: [
    {
      resolve: "@mostrajs/cms",
      options: { config: cmsConfig },
    },
  ],
})
```

**4. Create the tables** of your module and of the plugin:

```bash
npx medusa db:generate content
npx medusa db:migrate
```

The pages appear under **Content** in the Admin, and the Store API serves them at `/store/cms/page`.

The Admin shows a label written as a string the same in every language. To show it in the editor's language, give it a key with `translationKey`, as [Translations](./translations.md) explains.

Continue with the guides under [Documentation](../README.md#documentation).
