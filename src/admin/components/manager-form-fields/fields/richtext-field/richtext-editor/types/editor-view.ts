/** What the editor shows: its rich text, or the text area of the Markdown view. */
export type EditorView = "richText" | "markdown"

/** The view one editor shows. */
export type EditorViewState = {
  view: EditorView
}
