/**
 * The rule of the theme's one class the dashboard holds no class for: underline with strikethrough.
 * Lexical gives such text that class alone, and `underline` and `line-through` each set
 * `text-decoration-line`, so two of the dashboard's classes would draw one line. The editor renders the
 * rule in a `style` element, as the Admin's Tailwind generates no class only the plugin uses. The class
 * is the plugin's own, so the rule reaches nothing else on the page.
 */
export const EDITOR_STYLES =
  ".cms-rich-text-underline-strikethrough { text-decoration-line: underline line-through; }"
