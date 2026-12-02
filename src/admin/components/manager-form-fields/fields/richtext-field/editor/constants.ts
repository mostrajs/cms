import type { EditorThemeClasses } from "lexical"

/**
 * The classes Lexical gives what the editor renders, from Medusa's design system, so the text reads as
 * the rest of the form does in light and dark mode. Each is a class the dashboard's own styles hold, as
 * the Admin's Tailwind never reads a plugin's built bundle: a quote takes `border-l-4`, not
 * `border-l-2`, and a link Medusa's interactive colours. A `cms-rich-text-*` class is the plugin's own,
 * drawn by `EDITOR_STYLES`, where the dashboard holds none.
 */
export const EDITOR_THEME: EditorThemeClasses = {
  paragraph: "cms-rich-text-paragraph mb-2",
  heading: {
    h1: "h1-core mb-2",
    h2: "h2-core mb-2",
    h3: "h3-core mb-2",
    h4: "txt-compact-large-plus mb-2",
    h5: "txt-compact-medium-plus mb-2",
    h6: "txt-compact-small-plus mb-2",
  },
  quote: "border-ui-border-strong text-ui-fg-subtle mb-2 border-l-4 pl-3",
  list: {
    ul: "cms-rich-text-bullet-list mb-2 pl-5",
    ol: "cms-rich-text-numbered-list mb-2 pl-5",
    nested: { listitem: "list-none" },
  },
  link: "text-ui-fg-interactive hover:text-ui-fg-interactive-hover",
  // Lexical renders bold, inline code, subscript and superscript as `strong`, `code`, `sub` and `sup`,
  // which the dashboard's base styles draw. Italic is `em` only without bold, so it takes a class of
  // its own; so does underline with strikethrough.
  text: {
    italic: "cms-rich-text-italic",
    underline: "underline",
    strikethrough: "line-through",
    underlineStrikethrough: "cms-rich-text-underline-strikethrough",
  },
}
