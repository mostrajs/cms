---
{"title": "A yalc copy in a pnpm host cannot reach the plugin's dependencies", "modules": [], "areas": ["tooling", "admin"], "topics": ["tooling"]}
---

# A yalc copy in a pnpm host cannot reach the plugin's dependencies

pnpm installs a package under `node_modules/.pnpm/<name>@<version>/node_modules/<name>` with its own
dependencies beside it, and links `node_modules/<name>` in the project to that folder. A file a package
holds then resolves a bare import from the folder beside it.

`medusa plugin:add` and `yalc publish --push` copy the plugin into the project's
`node_modules/@mostrajs/cms` as a plain directory instead. On 2026-11-29, in a pnpm host, that path was no
longer a link after a push, while `node_modules/.pnpm/@mostrajs+cms@file+...+.yalc+@mostrajs+cms_.../node_modules`
still held `@lexical/*`, `lexical` and `react-hook-form`. The push carried a `yarn build`, so the host's
Admin used the plugin's built Admin bundle. Its chunks import `@lexical/selection` and
`@lexical/react/useExtensionSignalValue`, and the host's Vite stopped with
`Could not resolve "@lexical/selection"`: from the plain directory, the lookup reached the host's
`node_modules`, which does not list Lexical.

Under `yarn dev` the same host worked. The push then carries `medusa-plugin-options.json` and no Admin
bundle, so the host serves the Admin from the plugin's source and resolves Lexical from the plugin's own
`node_modules`. The server code resolves only `@medusajs/*`, which the host lists itself.

In a pnpm host, run the plugin's `yarn dev`, not a pushed build. To try a built plugin in a pnpm host, pack
it with `yarn build` and `yarn pack`, then install the tarball with `pnpm add <path>/package.tgz`, which
pnpm lays out with its dependencies.
