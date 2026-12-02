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
