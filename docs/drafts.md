# Drafts and versions

A collection is live by default. A document is published when you create it, every change you save goes live at once, and no version is recorded. Set `drafts: true` to turn drafts and versions on, as content pages need:

```ts
{
  slug: "page",
  model: ContentPage,
  drafts: true,
  // ...
}
```

With drafts on:

- Saving a document keeps a draft and records a version.
- **Publish** makes the draft live.
- You restore an earlier version from the document's history.

> [!NOTE]
> A singleton and a collection edited in a drawer cannot have drafts.

## A live collection

Without `drafts: true`, a document is published when you create it, and every change you save goes live at once. So the plugin checks creating and saving a document the way it checks publishing: `serverPublishValidation` runs in addition to `serverValidation`.

- **No history.** The plugin records no version.
- **The document's page** has no status, no publish actions, and no history. Its header says that changes go live when you save, and its button is **Save**.
- **Refused actions.** For a live collection, the server refuses to publish, unpublish, discard changes, or restore a version.
- **Leaving the storefront.** A document leaves the storefront only when you delete it.

> [!NOTE]
> If you turn drafts off, the versions recorded before stay stored, but the plugin no longer reads them.

## A collection with drafts

A document has a status, which the Admin shows as **Draft**, **Published**, or **Published with changes**:

- **A new document** is a draft. Creating it records version 1.
- **A draft** is saved with **Save**. Saving writes the document's row and records a version. The Store API does not serve a draft.
- **A published document** is saved with **Save draft**. The document's row, which the Store API serves, stays as it is. Saving records a draft version only, checked for its shape. When you publish the document, the plugin checks the fields that publishing requires and the unique values.

## Document actions

| Action | Where | Shown for |
|---|---|---|
| **Publish** | the status section | a draft |
| **Publish changes** | the status section | a published document with a newer draft |
| **Unpublish** | the status section | a published document |
| **Discard changes** | the action menu | a published document with a newer draft |
| **Delete** | the action menu | any document except a singleton |

What each action does:

- **Publish** makes the latest saved version live by writing its content to the rows the Store API serves. It also records a published version. Publishing checks:
  - the fields that publishing requires
  - the document's areas
  - the unique values against the other documents
  - the document's relationships
- **Publish changes** does the same for the draft that waits to be published.
- **Unpublish** takes the document off the storefront. The status becomes draft, `published_at` is cleared, and the history records an `unpublish`. If a draft waits to be published, the Admin keeps editing that draft.
- **Discard changes** returns the document to its published content, so the newest published version becomes the one the Admin edits. Nothing is deleted. The discarded drafts stay in the history, and the next version you save is numbered after them.
- **Delete** takes the document off the storefront and deletes it, with its areas, blocks, and versions. The Admin cannot bring it back.

Each action asks you to confirm it. Publishing takes the latest *saved* version:

- Publishing waits while the form holds unsaved changes.
- Publishing is refused when there is nothing new to publish.

In the workflows' `validate` hook, your own code can refuse to create, save, publish, unpublish, or delete a document. For example, it can refuse a write to a document that another document points at. [Validation](./validation.md#your-own-rules-at-a-write) explains how.

## When two editors edit one document

Two editors cannot overwrite each other's work without seeing it. When an editor saves, publishes, discards changes, or restores a version, the Admin sends the number of the version that the editor's form showed.

- **Someone saved a newer version since.** The server refuses the change and names that version and who saved it: `Version 7 was saved by Anna after the one you edited. Reload to see it.` The Admin offers **Reload**.

## Version history

A document's page shows the document's history in the side column. The versions are listed newest first, ten at a time, with **Show more**. The version being edited is marked **Current**. Each version shows:

- its number
- what created it: **Saved**, **Published**, **Unpublished**, or **Restored from version** with the number it came from
- the fields it changed
- who created it and when

When you pick a version, the main column shows that version's content, read-only, with **Restore this version** and **Back to latest**.

## Restoring a version

Restoring a version saves its content as a new draft version. Nothing is overwritten, and nothing goes live until you publish it. Meanwhile, a published document keeps serving its published content.

- **The current config applies.** The plugin passes the old content through the current config first, so a column that is no longer configured is left out.
- **Checked like any save.** You cannot restore a version whose relationship names a document that has since been deleted.
- **Unsaved changes.** Restoring waits while the form holds unsaved changes.
- **The current version.** The version you are editing has nothing to restore.
- **Your `validate` hook.** The hook you attach to the save workflow runs for a restore too, with `change_type: "restore"`.

## How many versions a document keeps

A document keeps 50 versions. When it records one more, the plugin deletes the oldest versions beyond the limit. It never deletes the latest version or the newest published one, which the Admin edits and the history restores. Set your own limit at the config's root:

```ts
// src/cms/config.ts
import { defineConfig } from "@mostrajs/cms"

export const cmsConfig = defineConfig({
  // ...module, collections
  versions: { maxPerDocument: 20 },
})
```
