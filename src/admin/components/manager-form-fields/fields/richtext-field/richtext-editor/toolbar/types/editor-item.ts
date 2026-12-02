import type { ComponentType } from "react"
import type { RichTextEditorSettings } from "../../../types/editor-settings"
import type { EditorView } from "../../types/editor-view"
import type { SelectionState } from "./selection-state"

/** What decides whether an editor item shows. */
export type EditorItemContext = {
  /** The field's features and actions, each with its options. */
  settings: RichTextEditorSettings
  /** What the selection holds. */
  selection: SelectionState
  /** The view the editor shows. */
  view: EditorView
}

/** What every editor item gets. */
export type EditorItemProps = EditorItemContext & {
  /** Set by the toolbar or the menu: outside the item's views, or in a disabled field. */
  disabled?: boolean
}

/**
 * An item of the editor: a group of the toolbar, or an entry of the "Actions" menu. A feature's item
 * shows when the field has one of its features or the selection holds what it sets, so a stored
 * document can be cleaned up; an action's when the field turned the action on. The toolbar and the menu
 * render every item they are given the same way, in its order, and work out `disabled` for it.
 */
export type EditorItem = {
  /** Unique among the editor's items. */
  key: string
  /** Where it shows: the toolbar, or the "Actions" menu. */
  placement: "toolbar" | "actions"
  /** The views it works in. In any other view it shows disabled. Rich text alone when left out. */
  views?: EditorView[]
  /**
   * Whether it works in a disabled field: in every view, as full screen does, or in the views listed,
   * as the way back from the Markdown view does.
   */
  readOnly?: boolean | EditorView[]
  /**
   * Whether the item shows for the field, the selection and the view. It always shows when left out.
   *
   * @param context - The field's settings, the selection and the view.
   * @returns Whether to render the item.
   */
  isShown?: (context: EditorItemContext) => boolean
  Component: ComponentType<EditorItemProps>
}
