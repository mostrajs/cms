# Docs Structure

**Date:** 2026-12-03
**Status:** active
**Area:** tooling
**Related:** [main-spec](../2026-11-04-main-spec.md),
[sub-rich-text](../2026-11-17-sub-rich-text.md) ("Rich text docs (3k)", its "Later" items)

> Folder: `.ai/specs/cms/`
> Filename: `2026-12-03-sub-docs-structure.md`

## TLDR

A review of `README.md` and every `docs/*.md` page against the code found pages that mix topics, rules
explained twice, config with no page at all, a first page on the docs site that is the README, and a
navigation whose groups and headings read badly in the site's sidebars. This sub-spec gives the docs a
new map of 26 pages in five groups, an Overview of their own, API references laid out as Medusa's,
headings written for a table of contents, and links to Medusa's docs where the pages repeated them.
It also fixes three code comments and one line of `AGENTS.md`, caps the Admin's document list at 100,
and removes the health route. Text that changes place moves word for word before it is edited.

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
- **The docs describe the config check as it works today** (Q1, answer A). Medusa starts with any
  config, the plugin checks it at the first CMS call, and every CMS route then answers `500` with the
  first problem. One section, "Config errors" in `docs/getting-started.md`, explains
  it, and every other page says "the plugin refuses the config". `sub-config-start-check` stays
  `review`, and brings "does not start" back when it lands.
- **Store API and Admin API follow Medusa's API reference**, as `codee-medusa-plugin-docs`,
  `references/docs-folder.md`, "An API reference", now sets out: general sections first, then the routes
  by resource, each a `###` title in words with its method and path in a code span, its workflow, its
  parameters, body, responses with their errors, and an example in code tabs (JS SDK, cURL, Result).
  The parts of a route are bold labels, so the site's table of contents lists only resources and
  routes.
- **What Medusa documents is linked, not repeated**: authentication, the publishable API key, `fields`,
  pagination, the error format, and the JS SDK get a `[!NOTE]` with a link to Medusa's docs. The rule is
  in the same skill, "A page".
- **The `store` config moves** to `collections.md` ("A collection's `store` config") and `fields.md`
  ("A field's `store` config"), as it configures a collection and a field. Store API links to both.
- **No method badges.** The route's title in words, with its method and path in a code span under it,
  stays as it is (user, 2026-12-03).
- **`fields.md` splits** into `fields.md` (types, shared config, Store config), `text-and-links.md`
  (text, slugs, links, safe text), `options.md` ("Select and combobox") and `relationships.md`, as
  headless CMSs give a page to each kind of field (user, 2026-12-03).
- **Headings are short noun phrases**, read out of their page in the site's table of contents: no
  article, no possessive, and errors as `<Part> errors`. The rule is `codee-medusa-plugin-docs`,
  `references/docs-folder.md`, "Section layout", "Headings" (user, 2026-12-03).
- **Three more pages split**, as their tables of contents passed 15 entries (user, 2026-12-03):
  `media.md` keeps the field, and `media-providers.md` takes the providers.
  `workflows.md`, titled "Workflows", keeps the workflows and the cache, and `events-and-hooks.md` takes
  the events and the `validate` hook, which leaves `validation.md` for the config's rules alone.
- **Two folders in the sidebar**, for the pages that are a parent and its child (user, 2026-12-03):
  `docs/rich-text/index.md` with `rendering.md`, and `docs/media/index.md` with `providers.md`. Each
  folder has a `meta.json` in mostra-docs listing its child, and Fumadocs takes `index` as the folder's
  own page. Every other group stays flat. The old addresses of the moved pages get no redirect.
- **A user guide for editors, apart from the developer pages**, as Medusa keeps its User Guide apart
  from its developer docs (user, 2026-12-03). It is Phase 2 of this sub-spec, in `docs/user-guide/`,
  and a tab of its own on the site. The developer pages keep what a developer needs, such as what an
  action does to the data, and link the guide for what an editor clicks.
- **`working-with-blocks.md` merges back into `blocks.md`** once the user guide took its editor-facing
  text (user, 2026-12-03): saving from the Admin and from code is one section, "Saving areas", and the
  Store API part was a copy of `store-api.md`, now a link.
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

`meta.json` in mostra-docs, and the README's Documentation list in the same order (user, 2026-12-03,
after the review of the navigation):

```json
"index", "getting-started",
"---Content---", "models", "collections", "blocks", "drafts",
"---Fields---", "fields", "text-and-links", "options", "relationships", "rich-text", "media", "validation",
"---Admin---", "admin", "forms", "field-components", "translations",
"---API---", "store-api", "admin-api", "workflows", "events-and-hooks",
"---Contributing---", "development", "tests"
```

Each group answers one question of the reader: what the content is, which fields it has, how the
Admin shows it, and how code reads and writes it. No group holds a single page. `admin.md` is titled
"Pages and tables".

### One rule in one place

| Rule | Owner | Other pages link |
|---|---|---|
| What happens when the config breaks a rule | `getting-started.md`, "Config errors" | every page with a list of config errors |
| Widget zones and their types | `admin.md` | `collections.md` |
| Editing on a page or in a drawer | `admin.md` | `collections.md` |
| Drafts and versions | `drafts.md` | `collections`, `store-api`, `workflows` |
| The form's sections and nodes | `forms.md` | `admin`, `field-components`, `translations` |
| The Admin routes | `admin-api.md` | `relationships`, `media/index`, `blocks` |
| A field's type and its column | `fields.md` | `models.md` |
| Relations in the model | `relationships.md` | `models.md` |
| Control characters in text | `text-and-links.md` | `rich-text/index.md` |
| A media field's `mimeTypes` | `media/index.md` | `fields.md`, `media/providers.md` |
| The `store` config | `collections.md`, `fields.md` | `store-api.md` |
| The `validate` hook | `events-and-hooks.md` | `validation`, `workflows`, `admin-api`, `drafts` |
| The cache | `workflows.md` | `store-api.md`, `admin-api.md` |
| What Medusa documents | Medusa's docs, behind a `[!NOTE]` link | every page that meets it |

### The pages

| Page | Holds |
|---|---|
| `index.md` | Overview: what the plugin is, its parts, a reading path |
| `getting-started.md` | Installation, a first collection, config errors, `validateConfig` in a test |
| `models.md` | The module, a collection's model, ids, content columns, `metadata`, unique values, migrations, a checklist |
| `collections.md` | A collection's keys, live or with drafts, the `store` config, singletons |
| `blocks.md` | Areas and block types: models, config, nesting, saving areas, errors, deleting |
| `drafts.md` | Live collections, drafts, document actions, edit conflicts, history, restoring, the version limit |
| `fields.md` | Field types and their columns, the shared config, required fields, editor hints, the `store` config |
| `text-and-links.md` | Slugs, safe text, `url` fields and rendering links |
| `options.md` | Select and combobox, and options from a hook |
| `relationships.md` | Model relations and the `relationship` field |
| `rich-text/index.md`, `rich-text/rendering.md` | The `richtext` field, then rendering it, in one sidebar folder |
| `media/index.md`, `media/providers.md` | The media field, then its providers, in one sidebar folder |
| `validation.md` | Rules over a model's fields |
| `admin.md` | Pages and tables: routes, tables, editing a row, widgets |
| `forms.md` | Sections and their nodes |
| `field-components.md` | A host's own inputs |
| `translations.md` | The config's texts and the plugin's own |
| `store-api.md`, `admin-api.md` | The routes, laid out as Medusa's API reference |
| `workflows.md` | The workflows, running one, the cache |
| `events-and-hooks.md` | The events and the `validate` hook |
| `development.md`, `tests.md` | For contributors |

Every heading is a short noun phrase, a part's errors are `<Part> errors`, and a page lists at most
about 15 headings, `admin-api.md` aside as a reference of routes.

### Outside the docs

Done in 1c, PR #36: `index.d.ts`, the JSDoc of the default rich text features, `AGENTS.md`'s "Plugin
Contract", the document list's cap, and the health route removed.

## Proposed Solution

Commits in two repositories. A `docs/` branch holds docs alone (SDLC.md, "Branches"), so 1c went first,
on `fix/admin-routes` with its own PR (user, 2026-12-03). On `docs/structure`, in this order:

1. **The spec**: this sub-spec's state.
2. **The move of 1a**, word for word, from the patch kept since 1a.
3. **The renames** of `rich-text.md`, `rendering-rich-text.md` and `media.md` into their folders, alone,
   so git records them as `R` (AGENTS.md, "MUST commit a rename before the content change").
4. **The edits**: every other change, the splits included.

In mostra-docs, after the release that carries `docs/index.md`: `sync-docs.ts`, `meta.json` and the
folders' `meta.json`.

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
- [ ] Every heading follows `codee-medusa-plugin-docs`, "Headings", and no page but `admin-api.md`
      lists more than 15.
- [ ] What Medusa documents is a link, not an explanation.

## Phasing

### Phase 1 - The new map

**Goal:** the docs follow the map, each rule in one place, every config key and Admin route on a page,
and the site shows the Overview and the API group.

**Prerequisites:** None.

**Exit gate:** the user reads the pages on the PR, then the site after the release.

### Phase 2 - The user guide

**Goal:** an editor finds how to edit, publish and restore a document, and how to use blocks, the
rich text editor and media, in a guide of their own, without config.

**Prerequisites:** Phase 1 written.

**Exit gate:** the user reads the guide, and the site shows it as a tab of its own.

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
rich text page, and every change of "The other pages". The user asked for no commit of 1a (2026-12-03),
so 1a and 1b share the working tree, and the move's diff is kept apart as a patch until it is
committed. Q1 is settled as answer A, described in Decisions.

1. **P1b.1 - The way in**
   - **Outcome:** `docs/index.md`, the README's short Basic setup and the opening of
     `docs/getting-started.md`.
   - **Areas:** `docs/index.md`, `docs/getting-started.md`, `README.md`.
   - **Verification:** the README follows `codee-medusa-plugin-docs`, `references/readme.md`.

2. **P1b.2 - Collections and drafts**
   - **Outcome:** `collections.md` and `drafts.md` as "The new pages" and "The other pages" set out.
   - **Areas:** `docs/collections.md`, `docs/drafts.md`.
   - **Verification:** each rule of "One rule in one place" for both pages.

3. **P1b.3 - Forms and the Admin**
   - **Outcome:** the nodes in `forms.md`, and `admin.md`'s column keys and route entry defaults.
   - **Areas:** `docs/forms.md`, `docs/admin.md`.
   - **Verification:** every key of `src/lib/config/types/layout.ts`, `table.ts` and `route.ts` is on a
     page, and every message quoted is in `src/lib/layout/`.

4. **P1b.4 - The Admin API**
   - **Outcome:** `admin-api.md` with every route of `src/api/admin/cms/`.
   - **Areas:** `docs/admin-api.md`.
   - **Verification:** each route's parameters against its validator and its answer against its
     handler.

5. **P1b.5 - Fields, media and models**
   - **Areas:** `docs/fields.md`, `docs/media.md`, `docs/models.md`.
   - **Verification:** every key of `src/lib/config/types/field.ts` is on a page.

6. **P1b.6 - Rich text**
   - **Areas:** `docs/rich-text.md`.
   - **Verification:** every message quoted is in `src/shared/rich-text/` or `src/lib/`.

7. **P1b.7 - The other pages**
   - **Areas:** `docs/rendering-rich-text.md`, `docs/blocks.md`, `docs/store-api.md`,
     `docs/workflows.md`, `docs/translations.md`, `docs/tests.md`.

8. **P1b.8 - The check**
   - **Verification:** the link and anchor script, the checks of `codee-technical-writing` and
     `codee-writing-style` on every page touched, and the Acceptance Criteria but the site's.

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

### Sub-phase 2a - The guide's pages

**Goal:** `docs/user-guide/` holds `index.md` ("User guide"), `documents.md` ("Editing documents"),
`blocks.md`, `rich-text-editor.md` and `media.md`, written for an editor in the imperative, each label
in bold as the Admin shows it. The editor-facing text of `drafts.md`,
`rich-text/index.md` and `media/index.md` moves there, and each developer page keeps one sentence and a
link.

1. **P2a.1 - The pages**
   - **Outcome:** the five pages, with the moved text adapted to an editor, and every label checked
     against `src/admin/i18n/json/en.json` and `src/admin/components/manager-form-fields/i18n/json/en.json`.
   - **Areas:** `docs/user-guide/`, `docs/blocks.md`, `docs/drafts.md`,
     `docs/rich-text/index.md`, `docs/media/index.md`, `README.md`.
   - **Verification:** the link and anchor script, and the mostra-docs sync of the local docs.

### Sub-phase 2b - The site's tab

**Goal:** in mostra-docs, `content/docs/cms/user-guide/meta.json` makes the guide a root folder, which
Fumadocs shows as a tab of its own. It lands with 1d, after the release.

## Short Tracker

- `done` - 1c, merged in PR #36 (2026-12-03): the document list's cap, the health route removed, the
  comments and `AGENTS.md`. The gate and CI pass. The HTTP case "a limit over 100" waits for the user's
  run. No release.
- `done` - 1a and 1b, written and checked, uncommitted (user, 2026-12-03): 26 pages, every link and
  anchor resolving, every heading under the rule, and the mostra-docs sync of the local docs building
  every page into the sidebar. Committed in the order of "Proposed Solution" and opened as PR #38
  (2026-12-03). Left: the review and merge of PR #38.
- `done` - 2a, written and checked, in PR #38: five pages in `docs/user-guide/`, each label checked
  against the Admin's English texts. The developer pages keep what a developer needs and link the
  guide. Left: the user's read.
- `blocked` - 2b, prepared in mostra-docs: `user-guide/meta.json` makes "CMS user guide" a root folder,
  a tab of its own, with its `index` listed, as Fumadocs takes no index of a root folder by itself.
  The sync of the local docs builds 31 pages. It lands with 1d, after the release.
- `blocked` - 1d, prepared in mostra-docs on `chore/cms-docs-structure`, uncommitted: it lands after
  the next release, which the maintainer cuts outside this sub-spec.
