# Docs Structure

**Date:** 2026-12-03
**Status:** active
**Area:** tooling
**Related:** [main-spec](./2026-11-04-main-spec.md),
[sub-rich-text](./2026-11-17-sub-rich-text.md) ("Rich text docs (3k)", its "Later" items)

> Folder: `.ai/specs/cms/`
> Filename: `2026-12-03-sub-docs-structure.md`

## TLDR

A review of `README.md` and every `docs/*.md` page against the code found pages that mix topics, rules
explained twice, config with no page at all, and a first page on the docs site that is the README. This
sub-spec gives the docs a new map: five new pages (an Overview, Getting started, Drafts and versions,
Forms, Admin API), "Collections, drafts and singletons" renamed "Collections", an API group in the
site's menu, and a rebuilt rich text page. It also fixes three code comments and one line of
`AGENTS.md` the review found stale, caps the Admin's document list at 100, and removes the health
route. Text that changes place moves word for word before it is edited.

## Open Questions

- Q1, before 1b. The docs say in 33 places that Medusa "does not start", or that a rule "stops Medusa
  from starting", when the config breaks a rule. Nothing checks the config at start. `getRegistry`
  (`src/lib/registry/get-registry.ts`) builds the registry at the first CMS call and logs the problem
  once with `[cms]`, and every CMS route then answers `500` with it. `validateConfig(config)` finds the
  problem in a host's test. Do the docs describe that, or does `sub-config-start-check` (`review`)
  land first, so the start does stop?

## Decisions

All by the user, 2026-12-03.

- **The README and the Overview are two texts.** The README is the npm and GitHub page of a reader
  deciding to install. The Overview is the docs' first page, for a reader who is past that. The
  Overview is `docs/index.md` in the plugin, and the docs site stops building its first page from the
  README.
- **The first setup moves to `docs/getting-started.md`.** The README's "Basic setup" keeps the
  registration in `medusa-config.ts` and `db:migrate`, and says that the plugin needs a module and a
  config first, with a link, which `codee-medusa-plugin-docs`, `references/readme.md`, "Basic setup"
  already allows. The registration snippet stays in both places, the one copy this sub-spec keeps.
- **"Collections, drafts and singletons" becomes "Collections"**, the "Later" item of 3k. The file stays
  `collections.md`, so no address on the docs site changes.
- **Drafts and versions get a page of their own, `docs/drafts.md`.** Settles the question 3k left open.
- **The form's layout gets a page, `docs/forms.md`, titled "Forms".** "Form layout" was turned down:
  "layout" already names Medusa's **Customize layout** and the routes that lay out the Admin's pages.
- **The Admin routes get a reference, `docs/admin-api.md`**, shaped as `docs/store-api.md` is and grouped
  by resource, as Medusa's Admin API reference is. The routes stay in the public contract (AGENTS.md,
  "Plugin Contract").
- **The site's menu gets an API group** holding Store API and Admin API, as Medusa keeps its API
  references apart from its guides.
- **`docs/rich-text.md` is rebuilt** from the findings below. Its order stays that of "Rich text docs
  (3k)".
- **The findings outside the docs are in scope:** `index.d.ts`, two JSDoc comments, and `AGENTS.md`.
- **The stale-version message stays as the code writes it**, with the author's id, and the docs quote
  it that way: `Version 7 was saved by user_01J... after the one you edited. Reload to see it.`
- **The Admin's document list takes a `limit` of 100 at most**, as every other list route does. The
  Admin never asks for more: a table's page holds at most 100 rows (`TableConfig.pageSize`), and
  `RelationTitles` reads the ids of one column on one page.
- **No release in this sub-spec.** Both branches reach `develop`, and the release waits for the
  maintainer. The site keeps the old map until that release, and commit 4 follows it.
- **`GET /admin/cms/health` is removed.** Medusa's own `GET /health` covers the server, and a config
  that does not resolve answers `500` with its problem on every CMS route.

## Problem

- The docs site's first page is the README (`mostra-docs`, `scripts/sync-docs.ts`), so it repeats the
  menu in "Documentation" and opens with Compatibility and Exports, which a reader of the docs does not
  need first.
- `docs/collections.md` holds three topics: a collection's config, drafts and versions (about 110
  lines), and singletons. It also copies the widget zones, their types and the `tsconfig` setup from
  `docs/admin.md`, and repeats `admin.md`'s "Where a row is edited".
- The form's nodes `row`, `group`, `collapsible` and `tabs` (`src/lib/config/types/layout.ts`) have no
  page, though the README's Features promise "forms in sections and tabs".
- The Admin routes are public contract, and the docs describe three of fourteen.
- Smaller gaps and errors on most pages, listed per page in Target Behavior.

## Current State and Evidence

- `README.md` - 157 lines. Its Documentation list puts "Rendering rich text" after "Rich text", where
  the site's menu has it under Storefront.
- `mostra-docs/scripts/sync-docs.ts` - copies `README.md` to `content/docs/cms/index.mdx`, dropping
  only "License" and "Author" (`README_DROPPED_SECTIONS`). It reports a page that no `meta.json` lists.
  It syncs the latest release of the plugin (`mostra-docs/netlify.toml`).
- `mostra-docs/content/docs/cms/meta.json` - the menu, its groups Content modeling, Admin, Storefront,
  Extending and Contributing.
- `docs/collections.md:35-153` - drafts, versions and the page-or-drawer choice, and `:182-253` the widget
  zones, copied from `docs/admin.md:247-311`.
- `src/lib/config/types/layout.ts` - `LayoutRowConfig`, `LayoutGroupConfig`, `LayoutCollapsibleConfig`
  (`initCollapsed`), `LayoutTabsConfig`, `LayoutComponentConfig`, and `description` on a section.
- `src/lib/config/types/table.ts` - a field column's `label` and `sortable`, absent from `docs/admin.md`.
- `src/lib/config/types/route.ts` - `RouteEntryConfig`'s `label` defaults to the collection's plural
  label and `description` to its description, where `docs/admin.md:62-63` says "-".
- `src/lib/config/types/field.ts` - the slug field's `from`, `serverTransform`, `admin.lockOnEdit`, and
  the text field's `recommendedLength` and `placeholderFrom`. `docs/fields.md` names them in a table
  row or an example only. The default message of a required field is `Required` (`FieldValidation`'s
  JSDoc).
- `src/api/admin/cms/**/route.ts` - fourteen Admin routes, of which `docs/fields.md:299,310` and
  `docs/media.md:213-254` describe three.
- `src/lib/document/stale-version.ts:14` - a second stale-version message, `The document changed after
  you opened it. Reload to see it.`, absent from `docs/collections.md:106-110`.
- `docs/rendering-rich-text.md:3` - the link text "Fields" leads to `rich-text.md`, and `:15` says "Both
  entry points" after naming three.
- `docs/tests.md:3,19,25` - text written for an agent: the `codee-medusa-testing` skill, "the user runs
  it", "as `AGENTS.md` sets out".
- `index.d.ts:9,15` - the comments name `CmsRouteWidgetData` and `CmsDocumentWidgetData`, while the
  types are `RouteWidgetData` and `DocumentWidgetData` (`src/admin-extensions/types/widget-data.ts`).
- `src/lib/config/types/rich-text.ts`, `src/shared/rich-text/features/constants/default-features.ts` -
  the JSDoc calls the defaults "every feature", while `horizontalRule` and `markdownView` are off.
- `AGENTS.md`, "Plugin Contract" - lists the public entry points without `./admin-extensions`, which
  `package.json` exports and the README lists.
- Rich text, against `src/shared/rich-text/` and the Admin editor
  (`src/admin/components/manager-form-fields/fields/richtext-field/richtext-editor/`):
  - The horizontal rule's shortcut is `---`, `***` or `___`
    (`features/horizontal-rule/horizontal-rule-feature.ts:18`), and the page names `---` only.
  - `***text***` and `___text___` make bold italic text when the field has both features
    (`features/bold/bold-feature.ts`), which the page does not say.
  - A save also refuses a node deeper than 64 levels, a value that is no document, a list of another
    `listType`, and a link `target` other than `_blank` (`validate/`, `features/link-feature.ts`).
    The page lists none of them and quotes one message of the eleven the check has.
  - Medusa also does not start when `features` is not a list, when a `richtext` field sits on a
    `.searchable()` column (`src/lib/field/validate-field-column.ts:86`), or in a table's column
    (`src/lib/collection/validate-table-columns.ts:41`).
  - The toolbar's controls, the link's Cmd+K, the paste rule when the clipboard holds HTML
    (`markdown-paste-extension.ts`) and Escape closing full screen only with the focus inside
    (`hooks/use-full-screen-escape.ts`) are not on the page.
- A script checked every relative link and anchor of `README.md` and `docs/`, and every semicolon, dash and
  en or em dash in their prose: all links resolve, and the prose has none of them.

### The second check, 2026-12-03

- **Sentences over 25 words.** A script found 16 in `README.md` and `docs/`. Thirteen run long only
  with a quoted message or a bold lead-in. Three run long in their own words: the README's Features
  item on the Admin screens, `docs/admin.md:350`, and `docs/rich-text.md:183`.
- **Defaults in `docs/media.md` and `docs/store-api.md`.** All match the code: `DEFAULT_MAX_FILE_SIZE`
  10 MB (`src/lib/media-provider/constants/file-size.ts`), `DEFAULT_MEDIA_MIME_TYPES` JPG, PNG and WebP
  (`src/lib/field/constants/media-field.ts`), `MEDIA_PAGE_SIZE` 10, `STORE_PAGE_SIZE` 20 and
  `STORE_PAGE_SIZE_MAX` 100 (`src/lib/collection/constants/store-query.ts`), 50 documents with areas
  (`list-cms-documents.ts:48`), and `-published_at` (`list-published-cms-documents.ts:35`). One
  difference: the media route's `offset` defaults to `0`, where `docs/media.md:234` says "-".
- **Startup messages of `FileMediaProvider`** are not quoted in `docs/media.md:72-78`:
  `"maxFileSize" must be a positive number of bytes` and `"mimeTypes" must list MIME types, such as
  "image/png" or "image/*"` (`file-media-provider.ts`). The other media messages match.
- **The form's startup errors** (`src/lib/layout/`). `docs/admin.md:240-245` lists four of fourteen.
  Missing:
  - a section that lists no fields or areas
  - a name that is no editable field, or no area
  - a node where it may not sit, `<node> cannot sit in a <container>`
  - tabs with fewer than two tabs, and a row with fewer than two fields
  - a group, a collapsible or a tab with no fields
  - the component node's six messages

  Where a node may sit (`src/lib/layout/constants/`):
  - a section takes every node
  - a tab takes a group, a row, a collapsible and a component
  - a collapsible takes a group, a row and a component
  - a group takes a row and a component
  - a row and a component take field names only
- **The Admin routes** (`src/api/admin/cms/`, their validators and middlewares):
  - Medusa authenticates every `/admin` route for the actor `user`, by bearer token, session or secret
    API key (`@medusajs/framework/dist/http/router.js:98`). With a secret API key, `actor_id` is the
    key's id (`authenticate-middleware.js:29`), so `created_by`, `updated_by` and a version's author hold
    it.
  - Each route answers its workflow's result, with these exceptions: `DELETE` answers
    `{ id, object: "cms_document", deleted: true }`, `references` answers `{ references }`, a version
    answers `{ version }`, and an upload answers `{ media }`. `validate` answers `{ errors }` with a
    `200` even when the document would be refused. The lists add `limit` and `offset`.
  - Query parameters: the document list takes `id` (one or several), `q`, `status`, `order`, `limit`
    (default 20, no maximum until 1c), `offset`, and the collection's filters. Versions take `limit` (1 to 100,
    default 20) and `offset`. `taken-values` takes `column`, `value` and `id`, and `validate` takes `id`.
  - A save, a publish, a discard and a restore take `base_version` in the body, and a save or a create
    body is limited to 2 MB.
  - The stale-version message names `created_by` of the latest version, an id
    (`validate-cms-base-version.ts:30`), and the Admin shows the message as the server wrote it. The
    Admin's history resolves the id to a name with `useUser`, and the message does not.

## Target Behavior

### The map

`meta.json` in mostra-docs, and the README's Documentation list in the same order:

```json
"index", "getting-started",
"---Content modeling---", "models", "collections", "drafts", "blocks", "fields", "rich-text", "media", "validation",
"---Admin---", "admin", "forms", "field-components", "translations",
"---Storefront---", "rendering-rich-text",
"---API---", "store-api", "admin-api",
"---Extending---", "workflows",
"---Contributing---", "development", "tests"
```

### One rule in one place

| Rule | Owner | Other pages link |
|---|---|---|
| Widget zones and their types | `admin.md` | `collections.md` |
| Editing on a page or in a drawer | `admin.md` | `collections.md` |
| Drafts and versions | `drafts.md` | `collections`, `store-api`, `workflows`, `validation` |
| The form's sections and nodes | `forms.md` | `admin`, `field-components`, `translations` |
| The Admin routes | `admin-api.md` | `fields`, `media`, `blocks` |
| A field's type and its column | `fields.md` | `models.md` |
| Control characters in text | `fields.md` | `rich-text.md` |
| A media field's `mimeTypes` | `media.md` | `fields.md` |
| Reading a singleton | `store-api.md` | `collections.md` |
| The cache | `workflows.md` | `store-api.md` |

### The new pages

- **`index.md`, "Overview"** - three parts:
  - what the plugin is, in two or three sentences
  - how its parts fit, each with its page: a module of models, the config, the Admin's **Content**
    screens, the Store API, workflows and events
  - where to start, as a short path rather than a list of every page
- **`getting-started.md`, "Getting started"** - the README's four setup steps, the sentence on
  `translationKey` turned into a link to Translations.
- **`drafts.md`, "Drafts and versions"** - from `collections.md`: a live collection and one with drafts,
  the statuses, the document actions, two editors on one document with both stale-version messages,
  the history, restoring, and `versions.maxPerDocument`.
- **`forms.md`, "Forms"** - from `admin.md`, the sections. Then `description` on a section, each node
  (`row`, `group`, `collapsible` with `initCollapsed`, `tabs`, `component` with a link to Field
  components) with an example, where each node may sit, every startup error of "The second check" with
  its message (the component node's stay in `field-components.md`), and a block card's sections.
- **`admin-api.md`, "Admin API"** - authentication as for Medusa's own `/admin` routes: a bearer token,
  a session or a secret API key, and with a key, its id as the author of every write. Then the routes by
  resource: Collections, Documents (list, create, read, save, delete, publish, unpublish, discard,
  references), Versions (list, read, restore), Validation (`validate`, `taken-values`), Media, and
  no health route. Each route: its method and path, one sentence, its parameters or body, an
  example answer, its errors, and a link to `workflows.md` for the shape a workflow returns. The
  answers that are not the workflow's result, the 2 MB body limit and the list parameters are as "The
  second check" records them.

### The other pages

| Page | Change |
|---|---|
| `README.md` | the short Basic setup<br>the Documentation list in the map's order<br>`validateConfig` described on a page or dropped from Exports<br>the Features item on the Admin screens split |
| `drafts.md` | the stale-version message with the author's id, as the code writes it, and the author as a secret API key's id when a key made the write |
| `collections.md` | the title "Collections"<br>drafts move out<br>links in place of the widget zones, the page-or-drawer choice and reading a singleton |
| `admin.md` | the sections move out<br>a field column's `label` and `sortable`<br>`RouteEntry`'s defaults<br>line 350 split into two sentences |
| `fields.md` | `mimeTypes` and the `references` route move out<br>a section on slugs (`from`, `serverTransform`, `normalizeSlug`, `admin.lockOnEdit`)<br>a table of the text field's hints (`recommendedLength`, `placeholderFrom`, `admin.description`)<br>the `Required` message and `z.string({ error })`<br>the opening no longer names rich text<br>links to `admin-api.md` |
| `media.md` | takes `mimeTypes`<br>its Admin routes move to `admin-api.md`<br>`FileMediaProvider`'s two startup messages quoted (the media route's `offset` default goes with the route to `admin-api.md`, as `0`) |
| `models.md` | links in place of the field type table and of the `serverValidation` paragraph<br>"does not start" in place of "fails at boot" |
| `rich-text.md` | the rebuild below |
| `rendering-rich-text.md` | the link text "Rich text" on line 3<br>"These entry points" on line 15 |
| `blocks.md` | a full sentence opens the page<br>"the Admin API" links its page |
| `store-api.md` | link texts that match the pages' titles<br>the cache as one sentence and a link |
| `workflows.md` | the link text "Collections"<br>line 19's colon before a plain sentence |
| `translations.md` | the example as on every other page: `defineConfig`, `export const cmsConfig` |
| `tests.md` | no text written for an agent |

### The rich text page

- The horizontal rule's three shortcuts, and `***text***` and `___text___` for bold italic text.
- "When the server refuses a document" as a list, each case its condition and its message in a code
  span, with the four missing cases.
- "When the features stop Medusa from starting" with the missing cases and the messages.
- The toolbar: which feature adds a button and which an entry of the block type menu, undo and redo,
  and Cmd+K for a link.
- One sentence on a paste that holds HTML, and Escape closing full screen with the focus inside.
- "Where a field's features come from", "Links in rich text" and "When the features stop Medusa from
  starting" as `###` under Features, as 3k orders them.
- One config example in "Markdown view", and a link to `fields.md` for control characters.
- Line 183 split into two sentences.

### Outside the docs

- `index.d.ts` names `RouteWidgetData` and `DocumentWidgetData`.
- The JSDoc of `RichTextConfig.features` and of `DEFAULT_FEATURES` names the features that are off.
- `AGENTS.md`, "Plugin Contract", lists `./admin-extensions` with the other public entry points.
- `GET /admin/cms/collections/:collection/documents` refuses a `limit` over 100 with a `400`, as the
  versions and media lists do.
- `src/api/admin/cms/health/` is gone, and the contract table of `sub-collections-and-documents` no
  longer lists the route.

## Proposed Solution

Four commits in two repositories. A `docs/` branch holds docs alone (SDLC.md, "Branches"), so commit 3
goes first, on `fix/admin-routes` with its own PR, and commits 1 and 2 follow on `docs/structure`
(user, 2026-12-03).

1. **The move** (plugin). Every text that changes page moves word for word, with the links the move
   breaks and the README's new entries. The diff shows text only changing place.
2. **The edits** (plugin). The new texts and every change of Target Behavior.
3. **Outside the docs** (plugin). The comments, `AGENTS.md`, the list's cap and the removed route, with
   their changeset.
4. **The site** (mostra-docs). `sync-docs.ts` takes `docs/index.md` as the page `index` and no longer
   copies the README, and `meta.json` takes the map.

### Alternatives Considered

- **The Overview built from the README, with "Documentation" dropped by the sync:** keeps one text for
  two readers with different questions.
- **The Overview written in mostra-docs:** one docs page would live outside the plugin and its
  releases, against the sync's rule that the plugin holds the docs' text.
- **The full first setup only in the README:** the site's reader would leave the site at the first
  step.
- **Drafts and the form's layout as sections of `collections.md` and `admin.md`:** `admin.md` would grow
  to about 450 lines, and drafts are linked from four pages apart from a collection's config.
- **The Admin routes left internal:** `docs/fields.md` already sends a host's hook to
  `GET /admin/cms/collections/<slug>/documents`, so the routes are public in practice.
- **Admin API under the Admin group and Store API under Storefront:** both pages share one layout and are
  read together, as Medusa's two references are.

## Data Model and Persistence

None. The sub-spec changes text and comments only.

## Contracts

Two Admin routes change, and `docs/admin-api.md` documents the routes after the change:

- `GET /admin/cms/collections/:collection/documents` answers `400` to a `limit` over 100, as
  `AdminGetCmsDocumentVersionsParams` and `AdminGetCmsMediaParams` do.
- `GET /admin/cms/health` answers `404`, as any route that does not exist.

No project depends on a published version yet, so neither change is marked breaking and neither keeps
a bridge (AGENTS.md, "Plugin Contract"). `AGENTS.md` names an entry point the package already
exports.

## Edge Cases and Failure Scenarios

| Scenario | Expected behavior | Verification |
|---|---|---|
| The site syncs a release without `docs/index.md` after commit 4 | The site has no Overview | Commit 4 lands only after the release that carries `docs/index.md` |
| A new page is missing from `meta.json` | `sync-docs.ts` reports it as unlisted | Commit 4 lists every page of the map |
| A heading is renamed in commit 2 | Links to its old anchor break | The link and anchor check of P1a.3, run again in 1b |
| A route's documented answer drifts from the code | The reference misleads a host | Each answer in `admin-api.md` is read from the route and its workflow, not from memory |

## Risks, Rollout, and Rollback

| Risk / failure scenario | Severity | Affected area | Mitigation | Residual risk |
|---|---|---|---|---|
| Commit 1 mixes edits into the move | medium | review of the move | The diff of commit 1 holds moved lines and link paths only | None |
| The docs reach the site only with the next release | low | the docs site | Commit 4 waits for the release the maintainer cuts, as the site syncs the latest release | The site shows the old map until then |
| Commit 4 lands before that release | high | the docs site | The site would sync a release without `docs/index.md` and list pages it does not have, so commit 4 is the last step and checks the release first | None |
| A caller of the document list asks for more than 100 | low | a host's own code | The answer is a `400` naming the limit, and the reference documents it | A host that relied on it pages its reads |

**Rollout:** `docs/structure` (commits 1 and 2) and `fix/admin-routes` (commit 3) reach `develop`
through their PRs (SDLC.md). `fix/admin-routes` carries one `patch` changeset, written when its PR is
about to open, for the list's cap and the removed route. The changeset waits in the release PR, and
this sub-spec cuts no release. Commit 4 in mostra-docs follows the next release, whenever the maintainer
merges the release PR.

**Rollback:** reverting commit 4 restores the site's README-based first page, and reverting the
plugin's commits restores the old pages. No address on the site disappears, as no file is renamed.

## Dependencies

- 3k of `sub-rich-text`, done: `docs/rich-text.md` exists.
- `codee-medusa-plugin-docs`, `codee-technical-writing` and `codee-writing-style` for every page.

## Acceptance Criteria

- [ ] The README, `docs/` and `meta.json` follow the map, and the README's Documentation list has the
      map's order.
- [ ] Each rule of "One rule in one place" is explained on its owner page only.
- [ ] Every config key of `src/lib/config/types/` that a host sets has a page that explains it.
- [ ] Every Admin route of `src/api/admin/cms/` that a host may call is in `docs/admin-api.md`.
- [ ] Every message a page quotes matches the code, and every relative link and anchor resolves.
- [ ] The docs site's first page is the Overview, and its menu has the API group.
- [ ] `GET /admin/cms/collections/:collection/documents?limit=101` answers `400`, and
      `GET /admin/cms/health` answers `404`.

## Phasing

### Phase 1 - The new map

**Goal:** the docs follow the map, each rule in one place, every config key and Admin route on a page,
and the site shows the Overview and the API group.

**Prerequisites:** None.

**Exit gate:** the user reads the pages on the PR, then the site after the release.

## Implementation Plan

### Sub-phase 1a - The move

**Goal:** every text that changes page sits on its new page, word for word, and every link resolves.

1. **P1a.1 - The new pages from moved text**
   - **Outcome:** each text sits on its new page:
     - the README's Basic setup in `docs/getting-started.md`
     - `collections.md`'s "Drafts and versions" in `docs/drafts.md`
     - `admin.md`'s "A collection's form sections" in `docs/forms.md`
     - `media.md`'s "The Admin's media routes", and `fields.md`'s `references` route with its answer,
       in `docs/admin-api.md`
     - `fields.md`'s "The types a media field takes" in `media.md`

     Each new page has its `#` title, and a moved heading changes only its level.
   - **Areas:** `README.md`, `docs/`.
   - **Verification:** the diff holds moved lines, heading levels and titles only.

2. **P1a.2 - Links and the README's list**
   - **Outcome:** every link to a moved section points at its new page, and the README's Documentation
     list holds the new pages in the map's order. `docs/index.md` is not written yet, so the list gains
     Getting started, Drafts and versions, Forms and Admin API.
   - **Areas:** `README.md`, `docs/`, `CONTRIBUTING.md`.
   - **Verification:** a search finds no link to a moved anchor on its old page.

3. **P1a.3 - The check**
   - **Outcome:** every relative link and anchor of `README.md`, `CONTRIBUTING.md` and `docs/`
     resolves.
   - **Areas:** the same.
   - **Verification:** the link and anchor script of the review, and `yarn format:check`. The commit
     shows each moved file without `RM`.

**Exit gate of 1a:** the user reads the diff of the move and finds text only changing place.

### Sub-phase 1b - The new texts

**Goal:** `docs/index.md`, the node and route sections of `forms.md` and `admin-api.md`, the rebuilt
rich text page, and every change of "The other pages".

### Sub-phase 1c - Outside the docs

**Goal:** the code and `AGENTS.md` say what the docs will say: the document list stops at 100, the
health route is gone, and the comments name the current types and defaults. It goes first, on
`fix/admin-routes` (user, 2026-12-03).

1. **P1c.1 - The document list's cap**
   - **Outcome:** `AdminGetCmsDocumentsParams.limit` takes 1 to 100, and the contract table of
     `sub-collections-and-documents` says so.
   - **Areas:** `src/api/admin/cms/collections/[collection]/documents/validators.ts`,
     `integration-tests/http/cms/admin-cms-documents.spec.ts`.
   - **Verification:** the case "a limit over 100" of the list's `400` table, in
     `yarn test:integration:http integration-tests/http/cms/admin-cms-documents.spec.ts`, run by the user.

2. **P1c.2 - The health route removed**
   - **Outcome:** `src/api/admin/cms/health/` is gone, and so is its row in the contract table of
     `sub-collections-and-documents`. No test covered it.
   - **Areas:** `src/api/admin/cms/health/route.ts`.
   - **Verification:** a search finds no `health` in `src/`, `integration-tests/`, `docs/` or
     `README.md`, and `yarn typecheck` passes.

3. **P1c.3 - Comments and the contract's entry points**
   - **Outcome:** `index.d.ts` names `RouteWidgetData` and `DocumentWidgetData`, the JSDoc of
     `RichTextConfig.features` and `DEFAULT_FEATURES` leaves out the horizontal rule and the Markdown
     view, and `AGENTS.md`, "Plugin Contract", names `./admin-extensions`.
   - **Areas:** `index.d.ts`, `src/lib/config/types/rich-text.ts`,
     `src/shared/rich-text/features/constants/default-features.ts`, `AGENTS.md`.
   - **Verification:** `yarn lint`, `yarn typecheck`, `yarn format:check` and `yarn test:unit` pass.

4. **P1c.4 - The changeset and the PR**
   - **Outcome:** one `patch` changeset for the cap and the removed route, and a PR from
     `fix/admin-routes` into `develop`, merged once CI passes. No release follows.
   - **Areas:** `.changeset/`, `.ai/pr-description.md`.
   - **Verification:** CI passes on the PR.

**Exit gate of 1c:** the PR is merged into `develop`, and the release PR waits.

### Sub-phase 1d - The site

**Goal:** in mostra-docs, once the maintainer has released 1a to 1c, which this sub-spec does not do, `sync-docs.ts` takes `docs/index.md`
as the page `index` and no longer copies the README, and `meta.json` takes the map.

## Short Tracker

- `in_progress` - 1c / P1c.4: the changeset and the PR of `fix/admin-routes`. P1c.1 to P1c.3 are
  written. The HTTP test of P1c.1 waits for the user's run.
- `pending` - 1a / P1a.1: the new pages from moved text, on `docs/structure` after 1c.
- `blocked` - 1d: waits for the next release, which the maintainer cuts outside this sub-spec.
