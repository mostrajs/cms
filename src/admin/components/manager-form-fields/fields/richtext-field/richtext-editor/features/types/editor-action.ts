import type { RichTextActionKey } from "../../../../../../../../shared/rich-text/types/action"
import type { EditorItem } from "../../types/editor-item"

/** An action's part of the editor: its items of the "Actions" menu, each shown while the field turns it on. */
export type EditorAction<TKey extends RichTextActionKey = RichTextActionKey> = {
  key: TKey
  /** Its items, each of `placement: "actions"`. */
  items: EditorItem[]
}
