---
"@mostrajs/cms": patch
---

A storefront installs the plugin without Medusa's backend and renders a rich text field with the plugin's own code: `RichText` from `@mostrajs/cms/shared/rich-text/renderers/react`, or HTML from `formatHtml` in `@mostrajs/cms/shared`.

**Features**
- `RichText`, a React component that renders in a server or a client component, on React 18 or 19, and takes your own component for any element, such as a router's link.
- `formatHtml`, for a storefront in any framework, and `buildRichTextRenderTree` for a renderer of your own.
- Every text and attribute is escaped, and a link is written only when its URL is safe. A node the renderer does not know renders as its children, with a warning.
- `escapeHtml` and `isSafeLinkUrl` in `@mostrajs/cms/shared`, for any value you write into HTML.
- Every peer dependency is optional and `react` takes 18 or 19, so a storefront that installs the plugin gets no Medusa package and no Admin library.
