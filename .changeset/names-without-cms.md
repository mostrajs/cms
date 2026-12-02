---
"@mostrajs/cms": minor
---

The plugin's exports drop the `Cms` prefix, as the package name already says it. The workflows, the steps and their inputs keep it, as Medusa holds their ids for every plugin.

**Behaviour changes - read before upgrading**
- Rename each import. If a name clashes with one of your own, rename it on import, as `import { defineConfig as defineCmsConfig } from "@mostrajs/cms"` does.
  - `@mostrajs/cms`: `CmsText` is `ConfigText`, and `CmsTranslate` is `Translate`. `CmsTableConfig`, `CmsTableColumn`, `CmsRoute`, `CmsRouteEntry` and `CmsRouteEntryConfig` are `TableConfig`, `TableColumn`, `Route`, `RouteEntry` and `RouteEntryConfig`. `AbstractCmsMediaProvider`, `CmsMedia`, `CmsMediaList`, `CmsMediaListQuery`, `CmsMediaStore` and `CmsMediaUpload` are `AbstractMediaProvider`, `Media`, `MediaList`, `MediaListQuery`, `MediaStore` and `MediaUpload`.
  - `@mostrajs/cms/admin-extensions`: `defineCmsFieldComponent` and `defineCmsOptionsHook` are `defineFieldComponent` and `defineOptionsHook`. `CmsFieldComponent`, `CmsFieldComponentProps`, `CmsFieldComponentLoader` and `AnyCmsFieldComponent` are `FieldComponent`, `FieldComponentProps`, `FieldComponentLoader` and `AnyFieldComponent`. `CmsOptionsHook`, `CmsOptionsHookInput` and `CmsOptionsHookResult` are `OptionsHook`, `OptionsHookInput` and `OptionsHookResult`. `CmsDocumentValue`, `CmsBlockValue`, `CmsBlockPlace`, `CmsRouteWidgetData` and `CmsDocumentWidgetData` are `DocumentValue`, `BlockValue`, `BlockPlaceLevel`, `RouteWidgetData` and `DocumentWidgetData`.
  - `@mostrajs/cms/workflows`: `CmsDocument` is `DocumentRow`, and `CmsDocumentStatus` is `DocumentStatus`. `CmsCollectionOptions`, `CmsCollectionWithCount`, `CmsReference`, `CmsRelatedDocuments`, `CmsStoreDocument`, `CmsTakenValues` and `PreparedCmsDocument` are `CollectionOptions`, `CollectionWithCount`, `Reference`, `RelatedDocuments`, `StoreDocument`, `TakenValues` and `PreparedDocument`.
