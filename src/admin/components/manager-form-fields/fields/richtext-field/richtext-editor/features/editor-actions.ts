import type { RichTextActionKey } from "../../../../../../../shared/rich-text/types/action"
import { MARKDOWN_VIEW_EDITOR_ACTION } from "./markdown-view-action/markdown-view-action"
import type { EditorAction } from "./types/editor-action"

/** Every built-in action's part of the editor, by its key. A new action joins as one more entry. */
export const EDITOR_ACTIONS: {
  [TKey in RichTextActionKey]: EditorAction<TKey>
} = {
  markdownView: MARKDOWN_VIEW_EDITOR_ACTION,
}
