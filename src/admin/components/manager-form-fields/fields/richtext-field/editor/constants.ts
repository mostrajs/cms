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

/** The most undo steps a field keeps, each a whole editor state. */
export const HISTORY_MAX_DEPTH = 100

/**
 * The rules of the theme's classes the dashboard holds no class for. The editor renders them in a
 * `style` element, as the Admin's Tailwind generates no class only the plugin uses. Each class is the
 * plugin's own, so its rule reaches nothing else on the page.
 *
 * - Italic: Lexical renders text that is bold and italic as `strong` alone and marks the italic only by
 *   the theme's class, and the dashboard holds no `italic`.
 * - Underline with strikethrough: Lexical gives such text that class alone, and `underline` and
 *   `line-through` each set `text-decoration-line`, so two of the dashboard's classes would draw one line.
 * - Lists: the dashboard's base styles take every list's marker away, and it holds no `list-disc` or
 *   `list-decimal`.
 * - The last paragraph drops its bottom margin; the dashboard holds no `last:mb-0`.
 */
export const EDITOR_STYLES = [
  ".cms-rich-text-italic { font-style: italic; }",
  ".cms-rich-text-underline-strikethrough { text-decoration-line: underline line-through; }",
  ".cms-rich-text-bullet-list { list-style-type: disc; }",
  ".cms-rich-text-numbered-list { list-style-type: decimal; }",
  ".cms-rich-text-paragraph:last-child { margin-bottom: 0; }",
].join("\n")
