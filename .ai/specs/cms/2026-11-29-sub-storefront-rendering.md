# Storefront Rendering

**Date:** 2026-11-29
**Status:** done
**Area:** cross-cutting
**Related:** [main-spec](./2026-11-04-main-spec.md), [sub-rich-text](./2026-11-17-sub-rich-text.md),
[sub-input-safety](./ended/2026-11-17-sub-input-safety.md)

## TLDR

A host's storefront gets a rich text value as it is stored and renders it with the plugin's own code, so a
host writes no renderer of its own.

1. **A storefront can install the plugin.** Every peer becomes optional and `react` takes 19, so installing
   `@mostrajs/cms` in a storefront brings none of Medusa's packages, none of the Admin's libraries and no
   peer conflict.
2. **The rich text format is the plugin's own.** The document the Store API serves is a documented node
   set that grows only by addition, through features. Lexical is the plugin's one editor and writes this
   format; the renderers read the format, never Lexical.
3. **A rendering core in `./shared`, free of any framework.** It turns the stored value into a render
   tree - every tag, attribute and link decided and made safe - and the tree into HTML.
4. **A React adapter, `./shared/rich-text/renderers/react`.** `<RichText>` maps the render tree to React elements, in a server or a
   client component, with the host's components for any node.

Any other framework renders the core's HTML; an Astro storefront may also render the React adapter. Blocks
inside rich text build on this in [sub-rich-text-blocks](./2026-11-29-sub-rich-text-blocks.md).

## Decisions

- **Scope (user, 2026-11-29).** The four changes above. Blocks in rich text, rendering a document's areas
  and helpers that fetch from the Store API each wait for a sub-spec of their own.
- **Lexical is the plugin's one editor (user, 2026-11-29).** No option to swap the editor. The format is
  the plugin's contract all the same: renderers depend on a documented node set, not on how a Lexical
  release serialises its state, and `validateRichText` keeps every save inside it.
- **The format is the plugin's contract (user, 2026-11-29).** Amends main spec D25, which said each
  storefront renders Lexical's nodes. What is an editor's presentation - colour, alignment, inline
  style - stays out of the format, as D36 refuses it today. No stored document changes.
- **The plugin ships the rendering of its own format (user, 2026-11-29).** Amends D17 ("a storefront's
  integration belongs to its own project"): the renderers render the plugin's rich text format only. A
  host's own blocks get the host's components, its layout and data stay its own, and the Store API keeps
  serving data, not HTML.
- **React only (user, 2026-11-29).** `./shared/rich-text/renderers/react` is the one adapter. Astro is deferred: an Astro storefront
  renders the core's HTML, or the React adapter through Astro's React integration. Payload ships the same
  pair, React and HTML.
- **The Medusa peers are optional (user, 2026-11-29)**, `@medusajs/framework` included: a host's backend
  holds every one of them, and a storefront needs none.
- **The storefront renders the stored value (user, 2026-11-29).** The Store API serves the document as
  stored, as today; the core takes that object, or the column's text, and returns HTML or the render tree.
- **Blocks in rich text are a sub-spec of their own (user, 2026-11-29).** They change the format, the
  server's checks, the Admin's editor and the renderers, with a rollback of their own;
  [sub-rich-text-blocks](./2026-11-29-sub-rich-text-blocks.md) holds them and their decisions.
- **The Admin's libraries stay optional peers (user, 2026-11-29).** `@medusajs/icons`, `@medusajs/ui`,
  `react-hook-form`, `@hookform/resolvers` and `zod` are brought by `@medusajs/dashboard`, which every
  host's backend holds, as `@tanstack/react-query`, `react-i18next` and `react-router-dom` already are
  without being declared (AGENTS.md, "Plugin Contract"). Optional, they reach no storefront.
- **A storefront installs Lexical (user, 2026-11-29).** Lexical is the one library only the plugin brings,
  so it stays in `dependencies`, and `@lexical/react` requires `react` and `react-dom`: a storefront gets
  them in its `node_modules`, never in its bundle, which imports `./shared` or `./shared/rich-text/renderers/react` only. Payload's
  `/react` and `/html` ship the same way, inside the package that brings Lexical. A package of its own
  for storefronts, in a yarn workspace, was declined.
- **A feature that adds a node or a format bit adds its row to the render table in the same change
  (2026-11-29)**, so a storefront never meets a node of the plugin's own as unknown.
- **Names (user, 2026-11-29).** `formatHtml` beside `formatPlainText`, both `format-`: a value turned
  into text. `escapeHtml` takes `escape-`, a verb added to the naming table of `codee-ts-code-conventions`
  for it: it encodes the characters HTML reads as markup, where `sanitize-` would drop them. `reportUnknownNode` takes
  `report-`, also added (user, 2026-11-29): it hands a finding to the host's handler or the log. `listWords`
  becomes `formatWordList`, as it writes a sentence, not a list.
- **An unknown node warns by default (user, 2026-11-29).** A node a renderer does not know comes, in
  practice, from a backend on a newer version of the plugin than the storefront, so the warning tells the
  storefront's developer to upgrade. Without `onUnknownNode`, the core calls `console.warn` once per node
  type and render; `false` silences it. It is the one side effect in `./shared`, an exception to "plain
  functions are pure" (`codee-ts-code-conventions`, `references/code-layout.md`), kept in
  `reportUnknownNode`, the one place the core logs, so a test silences it with `false` or passes a
  callback of its own.
- **The renderer checks safety, not a field's policy (review, 2026-11-29).** A field's link policy lives
  in its `LinkFeature` and is enforced at every save; the Store API does not serve it, and copying it into
  a storefront would be the copy AGENTS.md forbids. The renderer refuses only what is unsafe whatever the
  policy (see "The rendering core"), and a host may narrow it with its own `linkPolicy`.
- **The React renderer's place (user, 2026-11-29).** `src/shared/rich-text/renderers/react/`, the entry
  `@mostrajs/cms/shared/rich-text/renderers/react`, the path one to one with the folder: shared code, for
  rich text, a renderer, for React. A top-level `src/react/` did not say what it was for. `renderers/`,
  not `adapters/`: the word "editor" is kept for the rich text editor, Lexical today, and an editor
  provider such as TipTap later would be an adapter of its own, in the Admin. The renderers read the
  plugin's format and change with no editor. `renderers/` names a kind of code, which
  `codee-ts-code-conventions` (`references/code-layout.md`, "Folders by domain") rules out; it is kept on
  purpose, as the path is what tells a host what it imports. A renderer for another framework is a folder
  beside `react/`. The rest of `src/shared/` imports no renderer.
- **The React adapter is written in `.ts` with `createElement` (review, 2026-11-29).** The unit tests
  transform `.ts` only (`jest.config.js:3`) and `yarn dev` rebuilds `.ts` and `.js` only
  (`compiler.js:395-399`): a `.tsx` would escape both.

## Problem

- **A host renders rich text by hand.** D25 says each storefront renders its nodes, and the docs give a
  table of node types to read (`docs/fields.md`, "Reading rich text in the storefront"). Every host
  writes, tests and keeps in step its own renderer, link safety included.
- **A storefront cannot install the plugin cleanly**, though `./shared` is meant for it (main spec D36,
  `AGENTS.md`). The package lists Medusa's backend, the dashboard and `react ^18.3.1` as required peers:
  a package manager that installs peers - pnpm with `auto-install-peers`, npm 7 and later - brings them
  into the storefront, and a storefront on React 19 gets a peer conflict. A storefront deployed on its
  own downloads the whole backend at every build to call `sanitizeUrl`.

## Current State and Evidence

- `package.json` - `peerDependencies`: `@hookform/resolvers`, `@medusajs/admin-sdk`, `cli`, `dashboard`,
  `framework`, `icons`, `medusa`, `@medusajs/ui`, `react ^18.3.1`, `react-hook-form`, `zod`; no
  `peerDependenciesMeta`. `dependencies`: seven Lexical packages at 0.53.0. `exports` has `./shared`, and
  `./*` maps to `.medusa/server/src/*.js`; `files` is `.medusa/server/**` and `index.d.ts`.
  `devDependencies` hold `react` and `react-dom` 18.3.1; `prepublishOnly` runs `medusa plugin:build`.
- The built Admin, `.medusa/server/src/admin/_chunks/` of 0.1.2, imports and does not bundle `react`,
  `@medusajs/ui`, `@medusajs/icons`, `@medusajs/dashboard`, `@medusajs/admin-sdk`, `@medusajs/js-sdk`,
  `react-hook-form`, `@hookform/resolvers`, `zod`, `@tanstack/react-query`, `react-i18next`,
  `react-router-dom`, `motion` and the Lexical packages: the host's backend resolves each.
- `@medusajs/dashboard` 2.22.7 `dependencies` - every one of those but Lexical, at the versions the
  plugin's peers name. The plugin resolves them through the host's hoisting - yarn and npm hoist, pnpm's
  default hoists into `node_modules/.pnpm/node_modules`. **Inference:** a host on pnpm with `hoist=false`
  cannot resolve the undeclared `@tanstack/react-query` today either; the optional peers change nothing
  for it.
- `@medusajs/draft-order` 2.22.7 `package.json` - Medusa's own plugin marks 9 of its 10 peers optional
  and keeps `@medusajs/framework` required.
- `@medusajs/dashboard` 2.22.7 depends on `react ^18.3.1`: the Admin runs on React 18, so the plugin's
  `@types/react` stays at 18.
- `@lexical/react` 0.53.0 `package.json` - peers `react` and `react-dom` `>=18.x`, required; only `yjs`
  and `typescript` optional.
- `AGENTS.md`, "Plugin Contract" - the public contract lists the config types, the root and `./workflows`
  exports, the routes, workflows and events; not `./shared` or the rich text format. Medusa packages are
  `peerDependencies` from the installed version within 2.x. This sub-spec amends both.
- `src/shared/index.ts` - exports `sanitizeUrl`, `validateUrl`, `normalizeSlug`, `parseRichText`,
  `validateRichText`, `formatPlainText`, `isRichTextEmpty`, the rich text features and types; uses
  `export type *`, which needs TypeScript 5.0 or later in a consumer.
- `src/shared/sanitize/validate-url.ts:44` - `validateUrl(url, policy)` answers `true` or why the URL is
  refused; `sanitizeUrl` answers `#` for a refusal, which a link to `#` also answers.
- `src/shared/rich-text/parse-rich-text.ts:74-84` - a string that is not a document's JSON becomes a
  document of plain-text paragraphs, as the plugin reads a column written before rich text.
- `src/shared/rich-text/validate-rich-text.ts` - checks a document against a field's features without
  Lexical, and refuses every node type outside them (sub-rich-text, "Proposed Solution", "Features").
- `eslint.config.ts` - `SHARED_BOUNDARY` keeps `src/shared/` free of Medusa and the plugin's other
  folders; one `no-restricted-imports` setting per file, so each folder's block lists every pattern that
  applies to it (`:66-67`), with a catch-all block for the rest (`:104-108`).
- `@medusajs/framework` 2.22.7 `dist/build-tools/compiler.js` - the backend build compiles everything but
  `src/admin` and the tests (`:56-60,204-220`); the watcher of `yarn dev` takes `.ts` and `.js` files only
  (`:395-399`). `jest.config.js:3` transforms `.ts` and `.js` only.
- `docs/development.md` - a contributor links the plugin into a host with yalc; `yarn dev` writes no
  declarations, refreshed with `npx tsc -p tsconfig.json --emitDeclarationOnly` and
  `npx yalc publish --push --no-scripts`.
- How established CMSs ship storefront rendering (read 2026-11-29):
  - [Payload](https://payloadcms.com/docs/rich-text/converting-jsx) - one package,
    `@payloadcms/richtext-lexical`, which depends on Lexical, with `/react` (`<RichText data converters />`)
    and [`/html`](https://payloadcms.com/docs/rich-text/converting-html); blocks in rich text render
    through `blocks: { <slug>: ... }`. Its HTML converters write `escapeHTML(sanitizeUrl(url))`; its JSX
    converter does not sanitise (`.ai/specs/references/local/payload-4-beta-7-analysis.md`, 6.6a).
  - [Sanity Portable Text](https://github.com/portabletext/react-portabletext) - its own format, separate
    of any editor; `<PortableText value components onMissingComponent />`, `components` keyed by type and
    mark, `unknown*` fallbacks, a warning for a missing component, silenced with `false`.
    [`@portabletext/to-html`](https://github.com/portabletext/to-html) takes the same `components`,
    leaves escaping a host's own output to the host, and renders only the children of an unsafe link.
  - [Contentful](https://github.com/contentful/rich-text/tree/master/packages/rich-text-react-renderer) -
    separate React and HTML packages, `renderNode` and `renderMark`.
  - [Strapi](https://github.com/strapi/blocks-react-renderer) - React only, `blocks` and `modifiers`.
- [Astro's React integration](https://docs.astro.build/en/guides/integrations-guide/react/) renders a React
  component in an Astro page, on the server unless a client directive hydrates it.

## Target Behavior

- A storefront installs `@mostrajs/cms` with no `@medusajs/*` package and none of the Admin's
  libraries, and no peer warning on React 18 or 19 (Lexical comes with it: Decisions). A host's backend
  installs and runs the plugin as today.
- A storefront in any framework turns a stored rich text value into HTML with one call from
  `@mostrajs/cms/shared`.
- A React storefront renders `<RichText>` from `@mostrajs/cms/shared/rich-text/renderers/react` in a server or a client component,
  and gives its own component for any node type or mark.
- Every text and attribute is escaped by the plugin's output; a link is rendered only when its address is
  safe; a host's component gets the checked address.
- A node the renderer does not know, or one that breaks the format's shape, renders its children, so no
  text is lost, and is reported once per node type and render.
- No entry a storefront imports pulls Lexical, Medusa or the plugin's server code into its bundle.

## Proposed Solution

### Layout

Each entry is one folder of `src/`, and each imports only downward:

| Entry | Folder | Holds | May import |
|---|---|---|---|
| `@mostrajs/cms/shared` | `src/shared/` | sanitising, slugs, the rich text format, features, validation, and the rendering core | nothing of the plugin's other folders, Medusa, React or Lexical |
| `@mostrajs/cms/shared/rich-text/renderers/react` | `src/shared/rich-text/renderers/react/`, entry `src/shared/rich-text/renderers/react/index.ts` | the React adapter, `.ts` files only | `src/shared/`, `react` |
| the package root, `./workflows`, the Admin | `src/lib/`, `src/workflows/`, `src/admin/` | the plugin itself, as today | `src/shared/` among the rest |

Inside `src/shared/rich-text/`, the format, its checks and its rendering are siblings:

```
src/shared/rich-text/
├── types.ts            - the format: RichTextDocument, RichTextNode (exists)
├── features/           - what a field allows, each feature's node types and format bit (exists)
├── validate-rich-text.ts, parse-rich-text.ts, ... (exist)
├── renderers/react/   - new: the React renderer, an entry of its own
└── render/             - new: the rendering core
    ├── types.ts                       - RenderNode, RichTextRenderOptions, HtmlComponents
    ├── build-rich-text-render-tree.ts - stored value -> render tree
    └── format-html.ts                 - render tree -> HTML text, an element's default HTML private in it

src/shared/sanitize/
├── escape-html.ts      - new: any text written into HTML, not only rich text
├── find-url-scheme.ts  - new: a link's scheme, taken out of `validate-url.ts` for a second reader
└── is-safe-link-url.ts - new: the safety floor of a link, beside `validateUrl`, whose checks it reuses

src/shared/message/
├── format-word-list.ts - moved from `rich-text/` and renamed from `listWords`: a list of words for any message
└── log-prefix.ts       - moved from `src/lib/`: the one prefix of every line the plugin logs
```

An adapter for another framework, later, is a folder beside `src/shared/rich-text/renderers/react/` that maps the same render tree.

### The format

The format is the set the features define today - `root`, `paragraph`, `text`, `linebreak` always;
`heading`, `quote`, `list` and `listitem`, `link` and `autolink`, and the `bold` and `italic` bits of a
`text` node's `format` through their features - with the keys `docs/rendering-rich-text.md`, "The rich
text format", lists for each. That page states it as the contract: it grows only by addition, a new node type or format bit comes with a
feature, and an old one is never renamed or removed. A Lexical upgrade that would serialise outside the
format is caught by `validateRichText` and its tests before release, as a save would be refused. The
format carries no version field: being additive only, a renderer needs none.

### The rendering core

`buildRichTextRenderTree(value, options)` turns a stored value into a tree an adapter maps one to one:

```ts
type RenderNode =
  | { kind: "text"; text: string }
  | {
      kind: "element"
      /** The key a host's component is found by. */
      key: "paragraph" | "heading" | "quote" | "list" | "listitem" | "link" | "linebreak"
        | "bold" | "italic"
      /** The HTML element, always one of the plugin's own. */
      tag: string
      /** DOM attributes only, raw: an adapter or the HTML writer escapes them. */
      attributes: Record<string, string>
      children: RenderNode[]
      /** The stored node, for a host's component that needs more. */
      node: RichTextNode
    }
  | { kind: "unknown"; node: RichTextNode; children: RenderNode[] }
```

What each stored node becomes:

| Stored node | `key` | `tag` | `attributes` | Ignored |
|---|---|---|---|---|
| `paragraph` | `paragraph` | `p` | - | `textFormat`, `textStyle`, `direction`, `indent`; an empty one stays an empty `p` |
| `heading` with `tag` `h1`-`h6` | `heading` | the stored `tag` | - | the rest |
| `quote` | `quote` | `blockquote` | - | |
| `list` with `listType` `bullet` / `number` | `list` | `ul` / `ol` | `start` when `number` and greater than 1 | `tag` |
| `listitem` | `listitem` | `li` | - | `value`, `checked` |
| `link`, `autolink` with a safe `url` | `link` | `a` | `href`; `target` only when `_blank`, then `rel="noopener noreferrer"`; `title` when a string | the stored `rel` |
| `linebreak` | `linebreak` | `br` | - | |
| `text` | - | - | - | `style`, `mode`, `detail`, format bits other than bold and italic |
| `format` bit 1 / 2 on a text | `bold` / `italic` | `strong` / `em` | - | wrapped outside in, bold around italic |

- **Value:** an object or the column's text, read through `parseRichText`: a document as it is, a string
  that is not a document's JSON as plain-text paragraphs, anything else as an empty tree.
- **Links:** `isSafeLinkUrl(url)` is the safety floor - it refuses an empty URL, whitespace, a backslash,
  a control character, `//host`, and the schemes of `UNSAFE_SCHEMES` - `javascript:`, `data:`, `vbscript:`, the ones no
  policy may allow - and lets through every other scheme a field's policy may allow. With `options.linkPolicy`, a host narrows it:
  `validateUrl(url, linkPolicy) === true` must hold too. An unsafe link becomes its children, as
  `@portabletext/to-html` does; a link to `#` stays a link.
- **Unknown or broken node:** a type outside the table, a `heading` without a `tag` of `h1`-`h6`, or a
  `list` without a `listType` of the two becomes `kind: "unknown"` with its children. A link without a
  safe `url` renders its children, a `text` without text renders nothing, and a child that is no object
  with a `type` is skipped. `options.onUnknownNode(node)` is called once per node type and render; without it,
  `console.warn` once per node type and render; `false` silences it.
- **Depth:** nodes nested deeper than 64 levels are dropped and reported as unknown, so JSON from outside
  the plugin cannot overflow the stack.

`formatHtml(value, options)` builds the tree and writes HTML: every text and attribute value
escaped, an element as `options.components[key]` returns it when the host gives one, or as
a private `formatHtmlElement` writes it: the tag the tree decided, each attribute quoted and
escaped, `br` without a closing tag. An HTML component is
`({ tag, attributes, children, node }) => string`: `attributes` arrive raw and `children` already
rendered, so a host's component escapes what it writes with the exported `escapeHtml`.

### The React adapter

`src/shared/rich-text/renderers/react/rich-text.ts` and `src/shared/rich-text/renderers/react/index.ts`, `<RichText value components? linkPolicy? onUnknownNode? />`.
It builds the tree and maps each node with `createElement` to `components[key]` or its `tag`, the
attributes as props (`rel`, `target`, `href`, `start`, `title`); a text is a string child, which React
escapes. No hook and no `"use client"`, so it renders in a server component. A host's component takes
`{ tag, attributes, children, node }` with `children` as React nodes. Types come from `react` by import -
`ReactElement`, `ReactNode`, `ComponentType` - never from a global `JSX`, so the declarations hold on
`@types/react` 18 and 19.

The option is `components`, keyed by node type and mark, the shape Sanity uses across its HTML and
framework renderers; Payload's `converters` names functions rather than the components a host passes.
`onUnknownNode` is Sanity's `onMissingComponent`, named after what is missing here: a node type.

### Package and build

- `peerDependencies`: every peer marked `optional` in `peerDependenciesMeta`; `react` becomes
  `^18.3.1 || ^19.0.0`. `dependencies` keep Lexical alone.
- `exports`: `./shared/rich-text/renderers/react` to `./.medusa/server/src/react/index.js`; the build needs no change for `.ts`.
- `eslint.config.ts`: `SHARED_BOUNDARY` also refuses `react`; a `src/shared/rich-text/renderers/react/` block refuses Medusa, Lexical
  and the plugin's folders but `src/shared/`, and the catch-all block leaves `src/shared/rich-text/renderers/react/` out.
- `AGENTS.md`: "Plugin Contract" adds `./shared`, `./shared/rich-text/renderers/react` and the rich text format to the public
  contract and states the peers' rule; "Project Structure" gains `src/shared/rich-text/renderers/react/`.
- The docs state that a consumer's TypeScript needs 5.0 or later and `moduleResolution` `bundler` or
  `node16`, which read `exports`.

### Alternatives Considered

- **A package of its own for storefronts:** only `./shared` and `./shared/rich-text/renderers/react` in a storefront's
  `node_modules`, at the cost of a yarn workspace and two packages to release; declined (Decisions).
- **HTML served by the Store API:** one call fewer for a storefront, but D25 keeps the API to data, a
  host's components could not take part, and every read would render.
- **Moving `src/shared/` to a package without dependencies:** reverses sub-input-safety, for
  the same gain as a package of its own.
- **An adapter reading the document itself:** it would repeat link safety and the node table; the render
  tree keeps them in one place for every adapter.
- **The field's link policy in the renderer:** the Store API does not serve it, and a host would copy it
  per field (Decisions).
- **A `.tsx` adapter:** outside the tests' transform and the `yarn dev` watcher (Decisions).
- **An Astro adapter now:** its value over the core's HTML is drawing blocks with Astro components; the
  React adapter runs in Astro, and testing `.astro` files needs Astro's experimental Container API or a
  built fixture app. Deferred.
- **An editor provider beside the media provider:** declined, Lexical is the one editor.

## Contracts

New public exports, additive:

- `@mostrajs/cms/shared`: `buildRichTextRenderTree`, `formatHtml`, `escapeHtml`, `isSafeLinkUrl`, the
  types `RenderNode`, `RenderTextNode`, `RenderElementNode`, `RenderUnknownNode`, `RenderKey`,
  `RichTextRenderOptions`, `RichTextHtmlOptions`, `HtmlComponents`, `HtmlComponent`, `HtmlComponentProps`.
- `@mostrajs/cms/shared/rich-text/renderers/react`: `RichText`, the types `RichTextProps`, `ReactRichTextComponents`,
  `ReactRichTextComponentProps`.

Unchanged: the Store API's answers, the stored documents, the config, the workflows.

## Edge Cases and Failure Scenarios

| Scenario | Expected behavior | Verification |
|---|---|---|
| `null`, `{}`, or a number as the value | empty output, no throw | core unit test |
| a string that is not a document's JSON, such as `{"root":` | one plain-text paragraph of it, as `parseRichText` reads it | core unit test |
| text holding `<script>` or `&` | escaped in HTML; a string child in React | core and React unit tests |
| a link to `javascript:alert(1)`, written around the plugin | renders its text, no `<a>` | core unit test |
| a link to `#`, or to `sms:` a field allows | stays a link | core unit test |
| a host's link component | receives the checked `href` in `attributes`; `node.url` is the stored one | core and React unit tests |
| a heading with `"tag": "script"`, or `"` and `<` in a URL | the heading renders as its children; the attribute is escaped | core unit test |
| a node type from a later version of the format | renders its children, reported once | core unit test |
| a document nested 1,000 levels deep | nodes past 64 levels dropped and reported, no stack overflow | core unit test |
| bold and italic on one text | `<strong><em>text</em></strong>` in every renderer | core unit test |
| a storefront on React 19 installs the package | no `@medusajs/*` package, no Admin library, no peer warning | 1d |
| a host's backend after the peer change, on pnpm's default and on yarn | starts; Admin and editor work | 1d |

## Risks, Rollout, and Rollback

| Risk / failure scenario | Severity | Affected area | Mitigation | Residual risk |
|---|---|---|---|---|
| An Admin library, now an optional peer, does not resolve in a host's backend | medium | a host's Admin | `@medusajs/dashboard` brings each one, as it brings the undeclared ones today; 1d runs on pnpm's default and on yarn | a host on pnpm with `hoist=false`, unsupported today already |
| A Lexical upgrade serialises outside the format | medium | every renderer | `validateRichText` refuses it at save; its tests run on upgrade | none known |
| A host's component writes HTML without escaping | medium | a storefront | `escapeHtml` exported; the contract says `attributes` arrive raw | a host ignoring the contract |
| The CommonJS build fails to load in a Vite-built storefront, such as TanStack Start | medium | non-Next storefronts | a Node ESM import of `./shared` works (review, 2026-11-29); a Vite app is not checked in this sub-spec (user, 2026-11-29) | until the first host on Vite |

**Rollout:** before a release, a host runs the change through the plugin's `yarn dev`, linked with yalc
into its backend and its storefront, and the Admin and the storefront are checked by hand. What a
storefront installs was listed once, in 1a. Then a `patch` changeset per phase: every change is additive
(user, 2026-11-29: no packed tarball, as `yarn dev` already shows the change in each host).

**Rollback:** revert the release; no stored data or API answer changed.

## Dependencies

- `sub-rich-text` 1a-1d (done): the format, features and `validateRichText`.
- A host's backend on pnpm and one on yarn, and a host's storefront, for 1d.

## Acceptance Criteria

- [x] A storefront installs the package with no `@medusajs/*` package, none of the Admin's libraries, and
      no peer warning on React 19.
- [ ] A host's backend on pnpm and on yarn starts, and its Admin edits and saves rich text. Not recorded
      after 1c; the user closed the sub-spec without it (2026-12-01).
- [x] `formatHtml` renders every row of the node table, escapes text and attributes, and makes
      links safe.
- [x] `<RichText>` from `./shared/rich-text/renderers/react` renders in a React server component with a host's components.
- [x] `./shared` and `./shared/rich-text/renderers/react` import in a Next.js storefront and typecheck there on React 19.
- [x] No storefront entry imports Lexical, Medusa or the plugin's server code, enforced by lint.
- [x] `AGENTS.md` lists `./shared`, `./shared/rich-text/renderers/react` and the format in the public contract; the docs state the
      format and show both renderers.

## Phasing

- **1a - The storefront installs the plugin.** Optional peers and the AGENTS rules. _Detailed below._
- **1b - The rendering core.** The render tree, the safety floor and HTML in `./shared`, the boundary, the
  format's docs. Try: a host renders a document's HTML with one call.
- **1c - The React adapter.** `./shared/rich-text/renderers/react`. Try: a host's Next.js page renders rich text with its own link,
  and the host's typecheck passes on React 19 after `tsc --emitDeclarationOnly` and a yalc push.
- **1d - The release.** The dev version through `yarn dev` and yalc in a host's backend, whose Admin
  edits rich text, and in the host's Next.js storefront end to end; the docs; the two changesets merged
  into one. A React app built by Vite is left to its first host (user, 2026-11-29). Once the release is
  published, `rendering-rich-text` joins the "Storefront" section of `content/docs/cms/meta.json` in the
  docs site's repository, which syncs the docs of the latest release: listed before it, the sidebar would
  name a page the published docs lack. Its sync already builds the page from this branch
  (`CMS_DOCS_DIR`, 2026-11-29), with no broken link.

## Implementation Plan

### Sub-phase 1a - The storefront installs the plugin

**Goal:** the package declares what a storefront needs and nothing more. **Prerequisites:** none.
**Exit gate:** the checks of P1a.1 pass and `yarn.lock` is refreshed; installing it in hosts waits for 1d,
when there is something to render (user, 2026-11-29).

1. **P1a.1 - Optional peers**
   - **Outcome:** every peer optional; `react` taking 19.
   - **Areas:** `package.json`.
   - **Verification:** `yarn lint`, `yarn typecheck`, `yarn typecheck:admin`, `yarn test:unit` to show
     nothing else moved; the user runs `yarn install`, then `yarn build`.

2. **P1a.2 - The rules in AGENTS.md**
   - **Outcome:** "Plugin Contract" lists `./shared`, `./shared/rich-text/renderers/react` and the rich text format in the public
     contract, and states that every peer is optional and Lexical the one dependency, and why, with a link
     to this sub-spec.
   - **Areas:** `AGENTS.md`.
   - **Verification:** read by the user.

### Sub-phase 1b - The rendering core

**Goal:** `./shared` turns a stored rich text value into a safe render tree and into HTML.
**Prerequisites:** 1a. **Exit gate:** the unit tests of every step and the rows of "Edge Cases" marked
"core unit test" pass; `yarn lint`, `yarn typecheck`, `yarn format:check` and `yarn test:unit` pass; the
user renders a document with `formatHtml` from the built package.

1. **P1b.1 - Escaping and the link floor**
   - **Outcome:** `escapeHtml(text)` escapes `&`, `<`, `>`, `"` and `'`; `isSafeLinkUrl(url)` refuses an
     empty URL, whitespace, a backslash, a control character, `//host`, and the schemes of
     `UNSAFE_SCHEMES` in any case, and lets every other scheme, a relative URL and `#` through.
   - **Areas:** `src/shared/sanitize/escape-html.ts`, for any text written into HTML; `is-safe-link-url.ts`,
     with `find-url-scheme.ts` taken out of `validate-url.ts` for it and `UNSAFE_SCHEMES` exported from
     `link-policy.ts`; their `__tests__`.
   - **Verification:** unit tests for each character and each refused form, `JaVaScRiPt:` and
     `\u0000javascript:` among them, and for `sms:`, `/about`, `#top` passing.

2. **P1b.2 - The render tree**
   - **Outcome:** `buildRichTextRenderTree(value, options)` and the types `RenderNode` and
     `RichTextRenderOptions`, mapping every row of the node table, marks bold around italic, links through
     `isSafeLinkUrl` and `options.linkPolicy` with `validateUrl`, unknown and broken nodes to
     `kind: "unknown"` with `onUnknownNode` once per node type and render, nodes past 64 levels dropped
     and reported.
   - **Areas:** `src/shared/rich-text/render/types.ts`, `build-rich-text-render-tree.ts`, and one helper file per
     subject if `build-rich-text-render-tree.ts` would find, check and build in one body (AGENTS.md, "small units");
     their `__tests__`.
   - **Verification:** a unit test per row of the node table and per "core unit test" row of "Edge
     Cases" that concerns the tree.

3. **P1b.3 - HTML**
   - **Outcome:** `formatHtml(value, options)` and the type `HtmlComponents`: every text and
     attribute value escaped, `options.components[key]` used when given, `formatHtmlElement`
     otherwise; a `linebreak` as `<br>`, an empty paragraph as `<p></p>`.
   - **Areas:** `src/shared/rich-text/render/format-html.ts`, `format-html-element.ts`, their
     `__tests__`.
   - **Verification:** unit tests of the HTML of a document holding every node and mark, of escaping in
     text and in `href` and `title`, of a host's component replacing `link`, and of the "core unit test"
     rows that concern HTML.

4. **P1b.4 - The entry and its boundary**
   - **Outcome:** `src/shared/index.ts` exports `buildRichTextRenderTree`, `formatHtml`,
     `escapeHtml`, `isSafeLinkUrl` and the types; `SHARED_BOUNDARY` in `eslint.config.ts` also refuses
     `react` and `lexical`, with a message naming why.
   - **Areas:** `src/shared/index.ts`, `eslint.config.ts`.
   - **Verification:** `yarn lint` passes, and fails on a trial `import "react"` in `src/shared/`, which
     is then removed; `yarn typecheck`; the user runs `yarn build` and renders a document with
     `node -e` from `.medusa/server/src/shared/index.js`.

5. **P1b.5 - The format's page**
   - **Outcome:** a docs page stating the rich text format as the plugin's contract - each node type and
     its keys, additive only - and showing `formatHtml`; `docs/fields.md`, "Reading rich text
     in the storefront", links to it instead of its own table. The React adapter joins the page in 1c.
   - **Areas:** `docs/`, `README.md`'s list of pages.
   - **Verification:** read by the user, after `codee-medusa-plugin-docs` and `codee-technical-writing`.

### Sub-phase 1c - The React adapter

**Goal:** a React storefront renders rich text with `<RichText>` from `@mostrajs/cms/shared/rich-text/renderers/react`.
**Prerequisites:** 1b. **Exit gate:** the unit tests of P1c.1 pass; `yarn lint`, `yarn typecheck`,
`yarn format:check` and `yarn test:unit` pass; the user renders a page of a host's Next.js
storefront with `<RichText>` and runs its typecheck on React 19.

1. **P1c.1 - The component**
   - **Outcome:** `RichText` with `RichTextProps` (`value`, `components`, `linkPolicy`, `onUnknownNode`)
     and `ReactRichTextComponents`: it builds the render tree and maps each node with `createElement` -
     a text as a string child, an unknown node as a fragment of its children, an element as the host's
     component for its key or as its tag with its attributes as props. No hook, no `"use client"`, no
     JSX, so it renders in a server component and the `.ts` file passes the tests' transform and
     `yarn dev`.
   - **Areas:** `src/shared/rich-text/renderers/react/rich-text.ts`, `src/shared/rich-text/renderers/react/types.ts`, `src/shared/rich-text/renderers/react/__tests__/`.
   - **Verification:** unit tests rendering with `react-dom/server`'s `renderToStaticMarkup`: every row
     of the node table, escaping, an unsafe link, an unknown node, a host's component with its props.

2. **P1c.2 - The entry and its boundary**
   - **Outcome:** `src/shared/rich-text/renderers/react/index.ts`; `exports` maps `./shared/rich-text/renderers/react` to
     `./.medusa/server/src/react/index.js`; an ESLint block keeps `src/shared/rich-text/renderers/react/` to `src/shared/` and
     `react`, and the catch-all block leaves it out; "Project Structure" in `AGENTS.md` names it.
   - **Areas:** `src/shared/rich-text/renderers/react/index.ts`, `package.json`, `eslint.config.ts`, `AGENTS.md`.
   - **Verification:** `yarn lint`, failing on a trial import of `@medusajs/framework` in `src/shared/rich-text/renderers/react/`,
     then removed; `yarn typecheck`; `RichText` renders from `.medusa/server/src/react/index.js` under Node.

3. **P1c.3 - The docs**
   - **Outcome:** `docs/rendering-rich-text.md` shows `<RichText>` first for a React storefront, its
     props and a component replacing a link with `next/link`.
   - **Areas:** `docs/rendering-rich-text.md`.
   - **Verification:** read by the user.

4. **P1c.4 - A host's storefront**
   - **Outcome:** evidence it works in a Next.js storefront on React 19.
   - **Areas:** a host's Next.js storefront, outside this repository.
   - **Changes:** none here; the plugin's `yarn dev` linked into the storefront with `npx yalc add
     @mostrajs/cms`, its declarations pushed with `npx tsc -p tsconfig.json --emitDeclarationOnly` and
     `npx yalc publish --push --no-scripts`, and a page's rich text rendered with `<RichText>`.
   - **Verification:** the page renders in a server component; the storefront's typecheck passes.

## Short Tracker

- `done` - approved (user, 2026-11-29); D17 and D25 amended in the main spec.
- `done` - 1a / P1a.1 and P1a.2 (2026-11-29): every peer optional, `react` `^18.3.1 || ^19.0.0`; AGENTS.md
  "Plugin Contract" names `./shared`, `./shared/rich-text/renderers/react` and the format, and the peers' rule. Lint, typecheck,
  admin typecheck and 1119 unit tests pass.
- `done` - 1a exit gate (2026-11-29): the user refreshed `yarn.lock`; a packed tarball installed in empty
  folders with npm and with pnpm brought Lexical, `react` and `react-dom`, and no `@medusajs/*` package or
  Admin library. 1d repeats it with the renderers.
- `done` - 1b / P1b.1 (2026-11-29): `escapeHtml`, `isSafeLinkUrl` on `UNSAFE_SCHEMES` and `validateUrl`,
  `findUrlScheme`; 168 unit tests of `src/shared` pass.
- `done` - 1b / P1b.2 (2026-11-29): `buildRichTextRenderTree` and its types; node types looked up in a
  `Map`, so a stored `constructor` never reaches a prototype; `LOG_PREFIX` moved from `src/lib/` to
  `src/shared/message/` for its warning, and `listWords` beside it. 204 unit tests of `src/shared` pass.
- `done` - 1b / P1b.3 (2026-11-29): `formatHtml`, `formatHtmlElement` in place of a map of default
  components, as the tree already decides each tag; `HtmlComponents` take raw attributes and rendered
  children.
- `done` - 1b / P1b.4 (2026-11-29): `./shared` exports `escapeHtml`, `isSafeLinkUrl`,
  `buildRichTextRenderTree`, `formatHtml` and the render types; `SHARED_BOUNDARY` refuses `react` (Lexical
  was refused already), shown on a trial import. 1193 unit tests, lint, typecheck and format pass; the
  compiled `.medusa/server/src/shared` renders a document under Node.
- `done` - 1b / P1b.5 (2026-11-29): `docs/rendering-rich-text.md`, the storefront section of
  `docs/fields.md` moved to it as it was (staged on its own), then rewritten: `formatHtml`, the options,
  `components`, links, unknown nodes, the format as the plugin's contract, `buildRichTextRenderTree`,
  the safe output helpers. Awaits the user's reading.
- `done` - 1b exit gate: no separate review is recorded. The docs page went out with 0.1.3, and the
  user closed the sub-spec (2026-12-01).
- `done` - 1c / P1c.1-P1c.3 (2026-11-29): `RichText` in `src/shared/rich-text/renderers/react/` with `createElement`, `./shared/rich-text/renderers/react` in
  `exports`, its ESLint boundary shown on trial imports, `AGENTS.md` "Project Structure", the React
  section of `docs/rendering-rich-text.md`. 1200 unit tests, lint, typecheck and format pass; the compiled
  `.medusa/server/src/react` renders under Node.
- `done` - 1c / P1c.4 (2026-11-29): linked with yalc into a host's Next.js storefront on React 19.0.5;
  `RichText` from `@mostrajs/cms/shared/rich-text/renderers/react` passes the storefront's typecheck and
  renders its pages (user, 2026-11-29). 1c is done.
- `done` - review against the skills (2026-11-29), two reviewers and the spec against the code; fixed:
  a `linebreak` holding children, which crashed `RichText`, now renders as unknown; the marks, heading
  levels and list types are read from the features; `formatHtmlElement` private in `format-html.ts`;
  `listWords` renamed `formatWordList`; the ESLint boundaries close `src/shared/` to `src/shared/rich-text/renderers/react/` and
  cover `.tsx` in `src/shared/rich-text/renderers/react/`; the depth limit is a `Symbol`, apart from node types; the docs page
  reordered and corrected, the safe output helpers documented once, in `docs/fields.md`. 236 unit tests
  of `src/shared` and `src/react`, lint, typecheck and format pass.
- `done` - 1d (2026-11-29): the two changesets merged into one (`a2328f0`), the release PR (#20) merged,
  and `@mostrajs/cms@0.1.3` published with the renderers in its release notes. `rendering-rich-text`
  joined the "Storefront" section of the docs site's sidebar after the release (`512012c` in the docs
  site's repository). The check of a host's backend and Admin on `yarn dev` is not recorded.
- `done` - closed (user, 2026-12-01). Phase 1 is released in 0.1.3. The sub-spec moves to `ended/`.
