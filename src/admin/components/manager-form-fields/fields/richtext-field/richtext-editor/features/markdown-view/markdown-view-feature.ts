import type { EditorAction } from "../types/editor-action"
import { MarkdownViewMenuItem } from "./markdown-view-menu-item"

/** The way into the Markdown view and back, in the "Actions" menu of a field that turned it on. */
export const MARKDOWN_VIEW_EDITOR_ACTION: EditorAction<"markdownView"> = {
  key: "markdownView",
  items: [
    {
      key: "markdownView",
      placement: "actions",
      views: ["richText", "markdown"],
      // A field turned disabled with the view open still leads back to rich text.
      readOnly: ["markdown"],
      Component: MarkdownViewMenuItem,
    },
  ],
}
