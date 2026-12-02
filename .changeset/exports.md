---
"@mostrajs/cms": minor
---

The plugin's exports drop the `Cms` prefix: `CmsTableConfig` is `TableConfig`, `defineCmsOptionsHook` is `defineOptionsHook`. Three take another name: `CmsText` is `ConfigText`, `CmsDocument` is `DocumentRow`, and `CmsBlockPlace` is `BlockPlaceLevel`. The workflows and steps keep their names. `ConfigValue`, `DefaultsValue`, `RichTextTextFormat`, `ResolvedRichTextFeatureOf` and `CmsDocumentSource` are no longer exported.
