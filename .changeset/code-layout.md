---
"@mostrajs/cms": patch
---

The package exports only what a project uses: `ConfigValue` and `DefaultsValue` leave the package root, `RichTextTextFormat` and `ResolvedRichTextFeatureOf` leave `@mostrajs/cms/shared/rich-text`, and `CmsDocumentSource` leaves `@mostrajs/cms/admin-extensions`.
