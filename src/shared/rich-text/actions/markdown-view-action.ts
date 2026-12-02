import type { RichTextActionOf } from "../types/action"

/**
 * The Markdown view: the field edited as Markdown in a text area, and saved as the same document.
 *
 * @returns The action.
 */
export const MarkdownViewAction = (): RichTextActionOf<"markdownView"> => ({
  key: "markdownView",
  props: {},
})
