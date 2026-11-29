---
{"title": "A pushed build in a pnpm host cannot reach the plugin's dependencies", "modules": [], "areas": ["tooling", "admin"], "topics": ["tooling"]}
---

# A pushed build in a pnpm host cannot reach the plugin's dependencies

pnpm installs a package under `node_modules/.pnpm/<name>@<version>/node_modules/<name>`, with its own
dependencies beside it. It links `node_modules/<name>` in the project to that folder. A file the package
holds then resolves a bare import from the folder beside it.

`medusa plugin:add` and `yalc publish --push` copy the plugin into the project's
`node_modules/@mostrajs/cms` as a plain directory instead. On 2026-11-29, in a pnpm host, that path was no
longer a link after a push. Meanwhile `node_modules/.pnpm/@mostrajs+cms@file+...+.yalc+@mostrajs+cms_.../node_modules`
still held `@lexical/*`, `lexical` and `react-hook-form`.

The push carried a `yarn build`, so the host's Admin used the plugin's built Admin bundle. Its chunks
import `@lexical/selection` and `@lexical/react/useExtensionSignalValue`. The host's Vite stopped with
`Could not resolve "@lexical/selection"`. From the plain directory, the lookup reached the host's
`node_modules`, which does not list Lexical.

Under `yarn dev`, the same yalc copy worked. The push then carries `medusa-plugin-options.json` and no
Admin bundle. The host serves the Admin from the plugin's source and resolves Lexical from the plugin's own
`node_modules`. The server code resolves only `@medusajs/*`, which the host lists itself.

A storefront linked the same way also works: `./shared` imports no package, and
`./shared/rich-text/renderers/react` only `react`, which the storefront holds.

In a pnpm host, run the plugin's `yarn dev`, not a pushed build. To try a built plugin in a pnpm host, pack
it with `yarn build` and `yarn pack`. Then install the tarball with `pnpm add <path>/package.tgz`, which
pnpm lays out with its dependencies.
