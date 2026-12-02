# Code Layout

**Date:** 2026-12-02
**Status:** done
**Area:** backend | admin | shared
**Related:** [main-spec](../2026-11-04-main-spec.md),
[sub-rich-text](../2026-11-17-sub-rich-text.md),
[sub-lib-structure-review](./2026-11-21-sub-lib-structure-review.md),
[sub-skill-code-conventions](./2026-11-21-sub-skill-code-conventions.md)

> Folder: `.ai/specs/cms/ended/`
> Filename: `2026-12-02-sub-code-layout.md`

## TLDR

The codee-skills now keep a domain's types and constants in `types/` and `constants/`, one file per
subject, and a unit's own in the unit's file (`codee-ts-code-conventions`, `code-layout.md`). The plugin
still holds 50 `types.ts` and `constants.ts` files. Phase 1 splits them, area by area, and removes the
public exports nothing needs. Phase 2 gives the Admin's grouped components a folder each and applies
the same split to `src/workflows` and `src/modules`. Phase 3 drops the `Cms` prefix from public names,
except where Medusa holds the name in one namespace for the whole app. No behavior changes.

## Settled

User, 2026-12-02:

- **`types/` and `constants/` do not count as subfolders** for the rule that a domain with subfolders
  keeps its helpers in `utils/`. A domain of `lib/` with only these two keeps its functions flat
  (`code-layout.md`, codee-skills `c178a33`).
- **A unit's contract stays in the unit's file for good.** `DocumentSubmission`,
  `DocumentSchemaOptions`, `StoreQueryInput` and `FileMediaProviderOptions` move to the file of the
  function or class they describe, and another caller imports them from there. React's props and the
  options of `buildRenderTree` and `formatHtml` move the same way.
- **A message, a limit or a rule of a domain goes to `constants/`, even while one unit reads it.**
  `STALE_VERSION_HINT`, both `PATH` constants, `DEFAULT_MAX_FILE_SIZE` and `LIST_KEYS` get files in
  their domain's `constants/`. `prepare-area-model.ts` drops its own copy of `PATH = "area"`.
  `ERROR_LINE` stays in `document-errors.ts`, as that file writes and reads the format it describes.
- **The public API sheds what nothing needs.** The plugin is published as 0.1.3, but no project
  depends on it yet, so its contract may change.
  - `ConfigValue` and `DefaultsValue` leave the package root.
  - `RichTextTextFormat` is removed.
  - `ResolvedRichTextFeatureOf` is no longer exported.
  - `CmsDocumentSource` leaves `./admin-extensions`.
  - `INLINE_TYPES`, `BlocksFieldItem`, `MediaListQuery`, `MediaListPage`, `MediaListResult` and
    `RegistryCollectionPlace` are no longer exported. None of them is public.
  - `RenderTextNode`, `RenderUnknownNode` and `HtmlComponent` stay public, as a host types its own
    renderer with them.
- **The form toolkit stays independent of `lib/`.** Its `Layout*Config`, `OptionsHook`, `MediaStore`
  and `MediaListQuery` keep their own declarations beside the config's.
- **Public names drop the `Cms` prefix**, and a host that has a clashing name aliases it on import.
  Three groups keep a longer name (`function-and-file-names.md` and `step-and-workflow-names.md`,
  codee-skills `c178a33` and `7f38fe6`):
  - Workflow and step ids keep the prefix, with the exports named after them and their input and
    output types, as Medusa holds the ids of the app and of every plugin in one namespace.
  - The names Medusa generates from the `cms_version` model keep the prefix, such as `listCmsVersions`
    and `CmsVersion`.
  - The names that would clash without the prefix get a new name. `CmsText` and `CmsDocument` would clash with
    DOM's `Text` and `Document`. `useCmsTranslation` would clash with `react-i18next`. `CmsBlockPlace`
    would clash with `BlockPlace` in `lib/document`, and `useCmsCollections` with `useCollections`.
    `CmsOptionsHook`, `CmsMediaStore` and `CmsMediaListQuery` would clash with the toolkit's types.
    Each takes a noun that says more about its role, chosen in Phase 3.
- **`document-fields/values/types.ts` splits with Phase 2,** as the `values/` folder itself changes
  there.
- **`AGENTS.md`, "Plugin Contract",** points at `src/lib/config/types/`. The contract changes freely
  until a project depends on a published version, not until the first release to npm.

The split replaces the Settled rule of [sub-rich-text](../2026-11-17-sub-rich-text.md) (2026-12-02) that
put a folder's shared constants in `constants.ts`.

## Problem

`code-layout.md` at codee-skills `04c67c9` names `types.ts` and `constants.ts` as files named after a
kind of code. Each one collects declarations that share only their kind, and grows without a limit.
`src/lib/config/types.ts` holds 764 lines, with 44 exported types and 10 private ones. A reader looking
for a block's config opens a file that also holds the media provider, the routes and the rich text
settings.

## Current State and Evidence

- **50 files** under `src/`: 20 in `lib/`, 14 in `shared/`, 15 in `admin/` and 1 in
  `admin-extensions/` (`find src -name types.ts -o -name constants.ts`).
- **`src/lib/index.ts:18`** exports the config's types with `export type * from "./config/types"`. 89
  imports in 89 files read that file, one of them in `integration-tests/`.
- **`package.json` `exports`** maps the package root and `./workflows`, `./admin-extensions`,
  `./shared`, `./shared/rich-text` and `./shared/rich-text/renderers/react`. Its `"./*"` also reaches
  any built file, such as `lib/config/types`. `AGENTS.md`, "Plugin Contract", leaves those deep paths
  out of the contract.
- **The hosts** (`audo-medusa-b2b`, `medusa-backend-demo`) import only through the mapped entries, and
  none of the names Settled removes. They use `CmsMedia`, `CmsMediaList`, `CmsMediaListQuery`,
  `CmsMediaStore`, `CmsMediaUpload`, `CmsOptionsHook`, `CmsOptionsHookInput`, `CmsOptionsHookResult`,
  `CmsFieldComponentProps`, `CmsRouteWidgetData`, `CmsText`, `AbstractCmsMediaProvider`,
  `defineCmsFieldComponent` and `defineCmsOptionsHook`, which Phase 3 renames.
- **The docs** live in the plugin's `docs/` and `README.md`. mostra-docs builds its pages from them
  with `scripts/sync-docs.ts`, from the latest release tag or from `CMS_DOCS_DIR`, and keeps no copy in
  git. The script fails when a link points at a missing file or heading. `docs/` names none of the
  exports Settled removes and no `types.ts` or `constants.ts` path. It names 75 `Cms` names across 11
  pages: the workflows and steps, which keep them, and `CmsText`, `CmsRouteWidgetData`,
  `CmsDocumentWidgetData`, `CmsMedia`, `defineCmsOptionsHook`, `defineCmsFieldComponent` and others,
  which Phase 3 renames.
- **`@medusajs/orchestration`**, `WorkflowManager.register`, throws `Workflow with id "..." and step
  definition already exists` when an id is registered twice with different steps.
- **Duplicates the toolkit keeps:** `manager-form-fields/layout/types.ts` declares the eight
  `Layout*Config` types with `string` labels, beside the generic ones in `lib/config/types.ts`.
  `manager-form-fields/types.ts` declares `OptionsHook`, which has the shape of `CmsOptionsHook`.
- **References to the old paths outside `src/`:**
  `.ai/lessons/the-admin-styles-no-class-only-the-plugin-uses.md:35`,
  `2026-11-29-sub-rich-text-blocks.md:50,53`, `2026-11-04-sub-collections-and-documents.md:469,2557`
  and `2026-11-23-sub-block-areas.md:65,306`. The lines of steps already built keep their paths, as
  they describe history.

## Target Behavior

- No file under `src/` is named `types.ts` or `constants.ts`.
- Each domain keeps its types and constants in `types/<subject>.ts` and `constants/<subject>.ts`, with
  no `index.ts` in either folder.
- A unit's contract sits in the unit's file.
- Each public entry exports the same names as before, less the ones Settled removes, until Phase 3
  renames them.
- The plugin behaves as before: the same tests pass, with their imports changed.

## Proposed Solution

### The split

Each area's subjects were mapped from its files and their importers (2026-12-02). The mapping of each
sub-phase is written into its steps when the sub-phase is next. The other areas keep only their goal
here.

- **`shared/`.** 14 files become 26 subject files. `rich-text/renderers/react/types.ts` moves into
  `rich-text.ts`. The render options move into `build-render-tree.ts`, and the HTML options and
  components into `format-html.ts`.
- **`lib/config/types.ts`.** It becomes 13 files in `lib/config/types/`: `config-value`, `text`,
  `field`, `content-type`, `layout`, `table`, `route`, `area`, `collection`, `block`, `media`,
  `rich-text` and `config`.
  - The 10 private types are the members of the `FieldConfig` union and stay private in `field.ts`.
  - `table.ts` stands apart from `collection.ts`, so `route.ts` does not import `collection.ts`. The
    files form no cycle.
- **The rest of `lib/`.** 19 files become 40 subject files, and the contracts of Settled move to their
  units. `RegistryLayoutSection` moves from `field/` to `layout/types/layout-section.ts`, as
  `layout/prepare-field-sections.ts` builds it.
- **`admin/` and `admin-extensions/`.** 15 files become about 28 subject files. The toolkit's
  `index.ts` files re-export from the new paths.
  - `DocumentRowAction`, `BlocksFieldRenderBlock` and `ToolbarControlProps` stay in `types/`,
    although one unit reads each. Moving them into that unit's file would make an import cycle.

### The order

`lib/config` imports `shared/`, the rest of `lib/` imports `lib/config`, and the Admin imports all
three. The sub-phases follow that order, so each one changes only the imports of what it moves.

Each sub-phase commits its renames first (`AGENTS.md`). A file with one subject moves with `git mv` to
its new path. A file with several moves to the file of its largest subject, and a second commit splits
the other subjects out. The largest part keeps its history.

### Alternatives Considered

- **One commit for the whole plugin:** it would be a diff of about 300 files that no one can review,
  with history lost on every split.
- **Keep the 50 files and name them after their folder:** the skill names `types.ts` and
  `constants.ts` as files of a kind of code, and a folder of several subjects would still hold one file.
- **The toolkit imports the config's layout and options types:** rejected (user, 2026-12-02). The
  toolkit stays usable without the CMS.

## Contracts

- **Package root.** It exports each file of `lib/config/types/` but `config-value.ts`, and the
  other types from their new paths. `export type * from "./media-provider/types"` becomes named
  exports from `types/media.ts`, `types/media-list.ts` and `file-media-provider.ts`.
- **`./shared`, `./shared/rich-text` and `./shared/rich-text/renderers/react`.** They export the
  same names from the new paths, less the removals of Settled. `RichTextError` is exported by name,
  so that `Path` beside it stays private.
- **`./admin-extensions`.** It exports each file of `types/` but `document-source.ts`.
- **Phase 3.** It renames the public names of Settled. One short `minor` changeset, `exports.md`, states the rule, the
  three names that take another noun and the removed exports (user, 2026-12-02). `docs/` and `README.md` use the new names, following `codee-medusa-plugin-docs`, and
  mostra-docs takes them at the next release through `sync:docs`.

## Edge Cases and Failure Scenarios

| Scenario | Expected behavior | Verification |
|---|---|---|
| An import still points at a removed `types.ts` | The typecheck fails on it | `yarn typecheck`, `yarn typecheck:admin` |
| A public entry loses a name Settled keeps | The entry's list of names differs from the expected one | The names of each entry, read with the TypeScript compiler before and after |
| A split file becomes `RM` instead of `R` | Its history is lost | `git status --short` before the renames' commit |
| A new subject file imports one that imports it back | The lint rule for cycles or the typecheck fails | `yarn lint` |
| A renamed heading in `docs/` breaks a link to it | `sync:docs` fails and writes nothing | `CMS_DOCS_DIR=<plugin> yarn sync:docs` in mostra-docs |

## Risks, Rollout, and Rollback

| Risk / failure scenario | Severity | Affected area | Mitigation | Residual risk |
|---|---|---|---|---|
| A host deep-imports a moved path through `"./*"` | low | hosts | The two known hosts use only the mapped entries | An unknown project's deep import breaks |
| Phase 3 renames break the hosts' imports | medium | hosts | The changeset states the rule and its three exceptions, and the hosts change their imports when they take the release | None once the hosts are updated |
| A rename commit carries content changes | low | history | `git status --short` shows `R` before each renames' commit | None |

**Rollout:** each sub-phase merges on its own. The hosts take Phase 1 with no change. They take Phase 3
with their imports renamed.

**Rollback:** a revert of the sub-phase's commits. No data or schema changes.

## Dependencies

- codee-skills `c178a33` and `7f38fe6`, installed in the plugin (2026-12-02).
- 4a of [sub-rich-text](../2026-11-17-sub-rich-text.md), built on the same branch, whose
  `constants.ts` and `types.ts` this sub-spec splits.

## Acceptance Criteria

- [ ] No `types.ts` or `constants.ts` is left under `src/`.
- [ ] Each public entry exports the names Contracts lists.
- [ ] `yarn lint`, `yarn typecheck`, `yarn typecheck:admin`, `yarn format:check` and `yarn test:unit`
      pass after each sub-phase.
- [ ] The hosts' Admin and storefront work after Phase 1 with no change in the hosts.
- [ ] After Phase 3, no public name carries `Cms` outside the three groups of Settled.
- [ ] `docs/` and `README.md` name no removed or renamed export, and `sync:docs` in mostra-docs passes
      on the plugin's checkout.

## Phasing

| Sub-phase | Goal | The user can try |
|---|---|---|
| **1a `shared/`** | The split of `shared/`, its contracts in their units, the removals of Settled in its entries | A storefront renders rich text through `./shared/rich-text` |
| **1b `lib/config`** | 13 files in `lib/config/types/`, the package root, "Plugin Contract" in `AGENTS.md` | A host's config typechecks as before |
| **1c The rest of `lib/`** | The split, the contracts and constants of Settled, the root's paths | The host starts and serves its pages |
| **1d `admin/` and `admin-extensions/`** | The split without `values/`, `./admin-extensions` without `CmsDocumentSource`, the lesson's and specs' paths, a changeset of the removals, `docs/` checked for the removed names | The host's Admin edits and saves a document |
| **2 Component folders** | `document-fields/` and `values/` give each component a folder, with `values/types.ts` split. `singleton-page/` and `layouts/` get their component file and `index.ts`. The split reaches `src/workflows` and `src/modules` | The host's Admin edits and saves a document |
| **3 Without `Cms`** | Public names without the prefix, new nouns for the clashing names, `docs/` and `README.md` with the new names, a short `minor` changeset | A host builds against the new names, and mostra-docs syncs the docs from the plugin's checkout |

## Implementation Plan

### Sub-phase 1a - `shared/`

1. **P1a.1 - The renames**
   - **Outcome:** each file moves with `git mv` to its subject's path, with only the import paths that
     keep the build working, in a commit of its own.
     - `i18n/constants.ts` to `i18n/constants/i18n-namespaces.ts`
     - `media/constants.ts` to `media/constants/mime-type.ts`
     - `message/constants.ts` to `message/constants/log-prefix.ts`
     - `slug/constants.ts` to `slug/constants/letter-replacements.ts`
     - `sanitize/types.ts` to `sanitize/types/link-policy.ts`
     - `sanitize/constants.ts` to `sanitize/constants/url.ts`
     - `rich-text/constants.ts` to `rich-text/constants/format-bits.ts`
     - `rich-text/types.ts` to `rich-text/types/feature.ts`
     - `rich-text/features/constants.ts` to `rich-text/features/constants/default-features.ts`, with
       its test to `features/constants/__tests__/default-features.unit.spec.ts`
     - `rich-text/render/constants.ts` to `rich-text/render/constants/elements.ts`
     - `rich-text/render/types.ts` to `rich-text/render/types/render-tree.ts`
     - `rich-text/validate/types.ts` to `rich-text/validate/types/validation-context.ts`
     - `rich-text/validate/constants.ts` to `rich-text/validate/constants/validation-messages.ts`
   - **Areas:** `src/shared/`, and the imports of these files in `src/lib/`, `src/admin/` and
     `src/workflows/`.
   - **Verification:** `git status --short` shows `R`, not `RM`. `yarn typecheck`,
     `yarn typecheck:admin` and `yarn test:unit` pass.
2. **P1a.2 - The subjects, the contracts and the entries**
   - **Outcome:** each file holds one subject.
     - **`slug/constants/`:** `slug-format.ts` takes `SLUG_FORMAT`.
     - **`sanitize/constants/`:** `link-policy.ts` takes `DEFAULT_LINK_POLICY`, `control-characters.ts`
       the three control-character constants, and `html-entities.ts` takes `HTML_ENTITIES`.
     - **`rich-text/constants/`:** `max-depth.ts` takes `MAX_DEPTH`, and `unreadable-node.ts` takes
       `UNREADABLE_NODE_MESSAGE`.
     - **`rich-text/types/`:** `document.ts`, `feature-definition.ts`, `text-format.ts` and
       `settings.ts` take their types. `NoProps` stays private in `feature.ts`.
     - **`validate/types/validation-error.ts`:** takes `RichTextError` and `Path`.
     - **`validate/constants/node-types.ts`:** takes `INLINE_TYPES`, no longer exported,
       `CHILD_TYPES` and `PLAIN_TYPES`.
     - **The contracts:** `RichTextRenderOptions` moves into `build-render-tree.ts`.
       `RichTextHtmlOptions`, `HtmlComponents`, `HtmlComponent` and `HtmlComponentProps` move into
       `format-html.ts`. The React renderer's props move into `rich-text.ts`, and
       `renderers/react/types.ts` is removed.
     - **The removals:** `RichTextTextFormat` is removed, and `ResolvedRichTextFeatureOf` is no longer
       exported.
     - **The entries:** `src/shared/index.ts`, `src/shared/rich-text/index.ts` and
       `src/shared/rich-text/renderers/react/index.ts` export from the new paths, with `RichTextError`
       exported by name.
   - **Areas:** `src/shared/`, its importers.
   - **Verification:** the gate (`yarn lint`, `yarn typecheck`, `yarn typecheck:admin`,
     `yarn format:check` and `yarn test:unit`) passes. The TypeScript compiler reads the names of the
     three entries before and after. The lists differ only by `RichTextTextFormat` and
     `ResolvedRichTextFeatureOf`.

**Exit gate of 1a:** the gate passes, and the host's storefront renders rich text through
`./shared/rich-text` after `yalc publish`.

### Sub-phase 1b - `lib/config`

1. **P1b.1 - The rename**
   - **Outcome:** `src/lib/config/types.ts` moves with `git mv` to `src/lib/config/types/field.ts`, its
     largest subject, with only the import paths that keep the build working, in a commit of its own.
     `src/lib/index.ts` exports it from the new path.
   - **Areas:** `src/lib/config/`, the 89 files that import it, `integration-tests/`.
   - **Verification:** `git status --short` shows `R`, not `RM`. The gate passes.
2. **P1b.2 - The subjects, the root and the contract**
   - **Outcome:** `src/lib/config/types/` holds the 13 files of Proposed Solution, each declaration in
     its subject's file, and the 10 private members of `FieldConfig` stay private in `field.ts`. Each
     importer reads the subject's file. `src/lib/index.ts` exports each file but `config-value.ts`.
     `AGENTS.md`, "Plugin Contract", points at `src/lib/config/types/` and lets the contract change
     until a project depends on a published version.
   - **Areas:** `src/lib/config/types/`, its importers, `src/lib/index.ts`, `AGENTS.md`.
   - **Verification:** the gate passes. The names the package root exports differ only by
     `ConfigValue` and `DefaultsValue`.

**Exit gate of 1b:** the gate passes, and the host's config typechecks against the plugin after
`yalc publish`.

### Sub-phase 1c - The rest of `lib/`

1. **P1c.1 - The renames**
   - **Outcome:** each of the 19 files moves with `git mv` to the file of its largest subject, with only
     the import paths that keep the build working, in a commit of its own.
     - `area/`: `constants/area-columns.ts`, `types/area.ts`
     - `block/`: `constants/block-columns.ts`, `types/block.ts`
     - `collection/`: `constants/document-columns.ts`, `types/collection.ts`
     - `document/`: `constants/tree-columns.ts`, `types/document-shape.ts`
     - `field/`: `constants/field-types.ts`, `types/field.ts`
     - `layout/`: `constants/container-children.ts`, `types/layout-container.ts`
     - `media-provider/`: `constants/media-stores.ts`, `types/media.ts`
     - `media/`: `constants/provider-methods.ts`, `types/media.ts`
     - `model/`: `types/model-description.ts`
     - `registry/`: `constants/translation-namespaces.ts`, `types/route.ts`
   - **Areas:** `src/lib/`, the files that import these, `integration-tests/`.
   - **Verification:** `git status --short` shows `R`, not `RM`. The gate passes.
2. **P1c.2 - The subjects, the contracts and the root**
   - **Outcome:** each file holds one subject, as Proposed Solution and Settled place them.
     - **`area/`:** `constants/config-path.ts` takes `PATH`, which `prepare-area-model.ts` imports in
       place of its own copy. `types/area-model.ts` takes `RegistryAreaModel` and `RegistryAreaLink`.
     - **`collection/`:** `constants/table.ts` takes `PAGE_SIZE_MAX`, `NON_SCALAR_TYPES`, `EDIT_MODES`
       and `ACTION_TYPES`. `constants/table-filters.ts` takes `FILTER_FIELD_TYPES`, `TABLE_PARAMS` and
       `ADMIN_FILTER_KINDS`. `constants/store-query.ts` takes the two `STORE_PAGE_SIZE` constants.
       `types/store-query.ts` takes `StoreRouteQuery` and `StoreQuery`. `StoreQueryInput` moves into
       `prepare-store-query.ts`. `RegistryCollectionPlace` is no longer exported.
     - **`document/`:** `constants/document-events.ts`, `constants/document-schema.ts` and
       `constants/stale-version.ts` take `DocumentEvents`, `REQUIRED_MESSAGE` and
       `STALE_VERSION_HINT`. `ERROR_LINE` moves into `document-errors.ts`. The types go to
       `document-errors.ts`, `document-schema.ts`, `document-areas.ts`, `document-write.ts`,
       `read-placement.ts`, `store-selection.ts`, `media-read.ts` and `document-events.ts` in
       `types/`. `DocumentSchemaOptions` moves into `build-document-schema.ts`, and
       `DocumentSubmission` into `prepare-document-write.ts`.
     - **`field/`:** `constants/media-field.ts` and `constants/timestamp-columns.ts` take their
       constants. `types/field-config.ts`, `types/field-schemas.ts`, `types/field-defaults.ts` and
       `types/prepared-fields.ts` take theirs. `RegistryLayoutSection` moves to
       `layout/types/layout-section.ts`.
     - **`layout/`:** `constants/own-input-kinds.ts` takes `OWN_INPUT_KINDS`.
     - **`media-provider/`:** `constants/file-size.ts` takes `DEFAULT_MAX_FILE_SIZE`.
       `types/media-list.ts` takes `CmsMediaListQuery` and `CmsMediaList`. `FileMediaProviderOptions`
       moves into `file-media-provider.ts`.
     - **`media/`:** `constants/config-path.ts` takes `PATH`.
     - **`registry/`:** `constants/max-depth.ts`, `constants/content-type-slug.ts` and
       `constants/route-entry-keys.ts` take `DEFAULT_MAX_DEPTH`, `SNAKE_CASE` and `LIST_KEYS`.
       `types/registry.ts` takes `Registry`.
     - **The root:** `src/lib/index.ts` exports from the new paths, with named exports in place of
       `export type * from "./media-provider/types"`.
   - **Areas:** `src/lib/`, their importers in `src/` and `integration-tests/`.
   - **Verification:** the gate passes. The names the package root exports are the same as after 1b.

**Exit gate of 1c:** the gate passes, and the host starts and serves its pages after `yalc publish`.

### Sub-phase 1d - `admin/` and `admin-extensions/`

1. **P1d.1 - The renames**
   - **Outcome:** each of the 15 files but `document-fields/values/types.ts` moves with `git mv` to the
     file of its largest subject, with only the import paths that keep the build working, in a commit of
     its own.
     - `admin-extensions/types/field-component.ts`
     - `admin/cms/`: `common/types/document-form.ts`, `document-list-table/types/document-row-action.ts`,
       `page-layout/types/page-blocks.ts`, `route-list-table/types/route-row.ts`
     - `manager-form-fields/`: `types/field-config.ts`, `fields/types/input-props.ts`,
       `layout/types/layout-config.ts`, `blocks-field/types/blocks-field-items.ts`
     - `richtext-field/`: `constants/editor-height.ts`, `richtext-editor/constants/editor-theme.ts`,
       `richtext-editor/types/full-screen.ts`, `toolbar/constants/text-formats.ts` with its test in
       `toolbar/constants/__tests__/text-formats.unit.spec.ts`, `toolbar/types/toolbar-control.ts`
     - `admin/components/media/types/media-source.ts`
   - **Areas:** `src/admin/`, `src/admin-extensions/`, their importers.
   - **Verification:** `git status --short` shows `R`, not `RM`. The gate passes.
2. **P1d.2 - The subjects, the entry and the paths outside `src/`**
   - **Outcome:** each file holds one subject.
     - **`admin-extensions/types/`:** `options-hook.ts`, `document-value.ts`, `document-source.ts`,
       `block-place.ts` and `widget-data.ts` take their types. `index.ts` exports each file but
       `document-source.ts`.
     - **The toolkit:** `types/options-hook.ts` takes `OptionsHook`, and `types/custom-field.ts` the four
       custom field types. `layout/types/keyed-item.ts` takes `KeyedItem`, and
       `layout/layout-component/types/layout-component-entry.ts` takes `LayoutComponentEntry`.
       `BlocksFieldItem` is no longer exported, nor re-exported from `blocks-field/index.ts`.
     - **The rich text field:** `richtext-editor/constants/history.ts` takes `HISTORY_MAX_DEPTH`.
       `toolbar/types/` gets `text-format.ts`, `block-type.ts` and `selection-state.ts`.
     - **The media input:** `media/types/media-record.ts` takes `MediaStore` and `MediaRecord`.
       `MediaListQuery`, `MediaListPage` and `MediaListResult` are no longer exported.
     - **Outside `src/`:** the lesson on the editor's styles and the lines of active specs that
       describe the current contract point at the new paths: `sub-rich-text-blocks` (50, 53) and
       `sub-collections-and-documents` (469). The lines of steps already built keep theirs.
     - **The changeset:** `exports.md` names the exports Phase 1 removes.
   - **Areas:** `src/admin/`, `src/admin-extensions/`, `.ai/lessons/`, `.ai/specs/cms/`, `.changeset/`.
   - **Verification:** the gate passes. `./admin-extensions` exports the same names, less
     `CmsDocumentSource`. `docs/` and `README.md` name none of the removed exports.

**Exit gate of 1d:** the gate passes, and the host's Admin edits and saves a document after
`yalc publish`.

### Phase 2 - Component folders, workflows and modules

Medusa reads each file of `src/admin/layouts/` as a layout and needs its default export and its
`config` there (`@medusajs/admin-vite-plugin`, `generateLayouts`), so that folder takes no `index.ts`.
Its file mounts the layout component, as a route's page mounts its own.

1. **P2.1 - The renames**
   - **Outcome:** each component moves with `git mv` into the folder of the component that renders it,
     with only the import paths that keep the build working, in a commit of its own.
     - **`common/document-form-layout/`:** `document-form-layout.tsx`, with `document-field/` holding
       `document-field.tsx` and `checked-document-field.tsx`. `document-fields/index.ts` becomes its
       `index.ts`.
     - **`common/document-field-value/`:** `document-field-value.tsx`, with `text-value.tsx`,
       `media-value.tsx` and `select-value.tsx` beside it, `combobox-value/` holding
       `combobox-value.tsx` and `hook-option-labels.tsx`, `relationship-value/` holding
       `relationship-value.tsx` and `relation-titles.tsx`, and `types/document-value-props.ts` from
       `values/types.ts`.
     - **`singleton-page/`:** `singleton-section-card.tsx` moves into `route-page/`, its one user, and
       `hooks/use-singleton-documents.ts` into `common/hooks/`, as `route-page/` and a route's page use
       it.
     - **`layouts/cms-two-column-layout.tsx`** moves to `cms/two-column-layout/two-column-layout.tsx`.
       A new `layouts/cms-two-column-layout.tsx` keeps the `config` and default-exports the component.
   - **Areas:** `src/admin/cms/`, `src/admin/layouts/`, `src/admin/routes/`.
   - **Verification:** `git status --short` shows `R`, not `RM`, for each moved file. The gate passes.
2. **P2.2 - The entries of the component folders**
   - **Outcome:** `document-form-layout/`, `document-form-layout/document-field/`,
     `document-field-value/`, `combobox-value/`, `relationship-value/` and `two-column-layout/` each
     have an `index.ts` that exports their component, and their users import through it.
     `singleton-page/index.ts` is removed. The layout component is `TwoColumnLayout`, as its folder
     already says CMS.
   - **Areas:** `src/admin/cms/`, `src/admin/layouts/`, `src/admin/routes/`.
   - **Verification:** the gate passes. No folder under `src/admin/cms/` holds two components without
     a folder each.
3. **P2.3 - The data shapes of the workflows and the module**
   - **Outcome:** the shapes the steps and the Admin read leave the files of the steps that return
     them for `src/workflows/cms/types/`: `document.ts` (`CmsDocument`, `CmsDocumentStatus`),
     `version-record.ts`, `version-snapshot.ts`, `collection.ts` (`CmsCollectionOptions`,
     `CmsCollectionWithCount`), `reference.ts`, `related-documents.ts`, `taken-values.ts`,
     `prepared-document.ts`, `store-document.ts` and `admin-document.ts` (the four `Admin*` types of
     `utils/build-admin-document.ts`). `CmsVersionChangeType` moves to
     `src/modules/cms/types/version-change-type.ts`. Each step's and workflow's `*Input` and `*Output`
     stay in its file. `src/workflows/index.ts` exports the new files.
   - **Areas:** `src/workflows/cms/`, `src/modules/cms/`, their importers.
   - **Verification:** the gate passes. `./workflows` exports the same names as before.

**Exit gate of Phase 2:** the gate passes, and the host's Admin lists, edits and saves a document, and
shows a singleton's sections, after `yalc publish`.

### Phase 3 - Names without `Cms`

The user chose the new names (2026-12-02). The scope is every name of the plugin, not the public ones
alone. What keeps `Cms`:

- the steps and workflows, with their ids, files, `*Input` and `*Output`;
- what Medusa derives from the module and its model: `CMS_MODULE`, `CmsModuleService`,
  `CmsModuleOptions`, the service's generated methods and `CmsVersion*`;
- the routes' validators, middlewares and query configs, named after their route under `/admin/cms` as
  Medusa names `AdminGetProductsParams` after `/admin/products`;
- `CMS_I18N_NS`, which names the `cms` namespace beside `MANAGER_FORM_FIELDS_I18N_NS`;
- `layouts/cms-two-column-layout.tsx`, named after the layout id `cms:two-column`, which the Admin holds
  for every plugin.

| Today | New name |
|---|---|
| `CmsText` | `ConfigText`, and `prepareCmsText` becomes `prepareConfigText` |
| `CmsDocument`, `CmsDocumentStatus` | `DocumentRow`, `DocumentStatus` |
| `useCmsTranslation`, `useCmsCollections` | `useAdminTranslation`, `useCollectionList` |
| `CmsBlockPlace` | `BlockPlaceLevel` |
| `CmsOptionsHook`, `CmsMediaStore` | `OptionsHook`, `MediaStore`; the toolkit's own become `FieldOptionsHook` and `MediaFieldStore`, as `MediaRecordStore` is taken |
| `CmsMediaList` | `MediaList`, shadowing the DOM's `MediaList` where it is imported (user, 2026-12-02) |
| every other name | the same name without `Cms`, such as `TableConfig`, `Media`, `defineFieldComponent`, `useRoute` and `buildPath` |

1. **P3.1 - The file renames**
   - **Outcome:** the files named after a renamed export move with `git mv`, with their tests, in a
     commit of their own: `build-cms-path.ts`, `prepare-cms-text.ts`, and `use-cms-collection.ts`,
     `use-cms-collections.ts`, `use-cms-route.ts` and `use-cms-translation.ts`.
   - **Verification:** `git status --short` shows `R`, not `RM`. The gate passes.
2. **P3.2 - The names**
   - **Outcome:** the toolkit's `OptionsHook` and `MediaStore` take their new names first. Then each
     name of the table changes in `src/`, `integration-tests/`, `docs/`, `README.md` and `.ai/lessons/`.
     The changeset `exports.md` states the rule and the names it does not cover.
   - **Verification:** the gate passes. No name outside the kept groups carries `Cms`. The public entries
     export the same names, each renamed by the table. `CMS_DOCS_DIR=<plugin> yarn sync:docs` passes
     in mostra-docs.

**Exit gate of Phase 3:** the gate passes, and the hosts build against the new names after
`yalc publish`, their imports renamed.

## Short Tracker

- `done` - **1a, `shared/`** (user, 2026-12-02). P1a.1 and P1a.2 are built. The renames are
  in a commit of their own. `src/shared/` holds no `types.ts` or `constants.ts`, and its three entries
  lose only `RichTextTextFormat` and `ResolvedRichTextFeatureOf`. The gate passes, with 1295 unit tests.
  Beyond the steps: `eslint.config.ts` no longer lists `types` among the server folders, as a domain's
  `types/` shares the name of `src/types/`, which holds only `multer.d.ts`. Next: the exit gate, the
  host's storefront rendering rich text through `./shared/rich-text` after `yalc publish`.
- `done` - **1b, `lib/config`** (user, 2026-12-02). P1b.1 and P1b.2 are built. The rename to
  `types/field.ts` is in a commit of its own, and `lib/config/types/` holds the 13 subject files with no
  cycle. The package root loses only `ConfigValue` and `DefaultsValue`. `AGENTS.md` points at the
  folder and lets the contract change until a project depends on a published version. The gate passes,
  with 1295 unit tests. Next: the exit gate, the host's config typechecking after `yalc publish`.
- `done` - **1c, the rest of `lib/`** (user, 2026-12-02). P1c.1 and P1c.2 are built. The 19
  renames are in a commit of their own. `src/lib/` holds no `types.ts` or `constants.ts`, the contracts
  of Settled sit in their units, and `prepare-area-model.ts` imports `PATH` in place of its own copy.
  The package root exports the same names as after 1b. The gate passes, with 1295 unit tests. Next: the
  exit gate, the host starting and serving its pages after `yalc publish`.
- `done` - **1d, `admin/` and `admin-extensions/`** (user, 2026-12-02). P1d.1 and P1d.2 are
  built. The 16 renames are in a commit of their own. Only `document-fields/values/types.ts` is left,
  for Phase 2. `./admin-extensions` loses only `CmsDocumentSource`. The lesson and three lines of active
  specs point at the new paths, the changeset names the removed exports, and `docs/` names none of
  them. The gate passes, with 1295 unit tests. Next: the exit gates of 1a to 1d in the host after
  `yalc publish`.
- `done` - **Phase 2** (user, 2026-12-02). P2.1 to P2.3 are built. The component moves are in a
  commit of their own, with the layout's file removed there and mounted again in P2.2, so its history
  follows the component. `document-form-layout/` and `document-field-value/` hold their parts in
  folders with an `index.ts`, `singleton-page/` is gone, and `layouts/cms-two-column-layout.tsx` mounts
  `TwoColumnLayout`. The workflows' data shapes sit in `src/workflows/cms/types/`, and
  `CmsVersionChangeType` in `src/modules/cms/types/`. `./workflows` exports the same names, the
  `Admin*` types staying private. No `types.ts` or `constants.ts` is left in `src/`. The gate passes,
  with 1295 unit tests. Next: the exit gates of Phases 1 and 2 in the host after `yalc publish`.
- `done` - **Phase 3** (user, 2026-12-02). P3.1 and P3.2 are built. The six file renames are in
  a commit of their own. 747 names changed in `src/`, `integration-tests/`, `docs/`, `README.md` and
  `.ai/lessons/`, after the toolkit's `OptionsHook` and `MediaStore` became `FieldOptionsHook` and
  `MediaFieldStore`. No name outside the kept groups carries `Cms`, but the integration tests' own
  `listCmsEvents` and `listCmsEventNames`, which read the global `cms.*` events. The public entries
  export the names the table gives, the `minor` changeset `exports.md` states the rule, and `sync:docs` builds the 15
  pages from the plugin's checkout. The gate passes, with 1295 unit tests. `AGENTS.md` names
  `useAdminTranslation`.
- `done` - the hosts' imports (2026-12-02). The declarations reached `audo-medusa-b2b` and
  `medusa-backend-demo` through `tsc --emitDeclarationOnly` and `yalc publish --push --no-scripts`. Only
  the names each file imports from `@mostrajs/cms` changed, 7 files in one and 5 in the other, so a
  host's own `CmsMedia` or `CmsPage` stays. Their typechecks show no error in the changed files, where
  the old names gave 8 and 5. What remains failing was there before: `product-variants.spec.ts` and
  `import.meta` in Audo's Admin, React's types in the demo's checkout. Their lint and Audo's CMS unit
  tests pass. The hosts' changes are not committed. Next: the exit gates of Phases 1 to 3 in the hosts,
  under the user's `yarn dev`.
- `done` - the exit gates of Phases 1 to 3 (user, 2026-12-02): the host's walkthrough passes, and
  0.2.0 releases the change. Closed (user, 2026-12-02).
