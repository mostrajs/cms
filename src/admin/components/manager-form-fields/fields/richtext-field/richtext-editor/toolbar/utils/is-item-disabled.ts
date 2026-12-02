import type { EditorView } from "../../types/editor-view"
import type { EditorItem } from "../types/editor-item"

/** The views an item works in when it names none. */
const DEFAULT_VIEWS: EditorView[] = ["richText"]

/**
 * Tells whether an editor item is disabled: outside the views it works in, or in a disabled field
 * unless it works read-only.
 *
 * @param item - The item's views and whether it works read-only.
 * @param view - The view the editor shows.
 * @param fieldDisabled - Whether the field is disabled.
 * @returns Whether the item is disabled.
 */
export const isItemDisabled = (
  item: Pick<EditorItem, "views" | "readOnly">,
  view: EditorView,
  fieldDisabled: boolean | undefined
): boolean =>
  !(item.views ?? DEFAULT_VIEWS).includes(view) ||
  (Boolean(fieldDisabled) && !item.readOnly)
