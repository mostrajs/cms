import { Fragment } from "react"
import type { EditorItem } from "./types/editor-item"
import { useSelectionState } from "./hooks/use-selection-state"
import { isItemDisabled } from "./utils/is-item-disabled"
import { useEditorView } from "../hooks/use-editor-view"
import type { RichTextEditorSettings } from "../../types/editor-settings"

type ToolbarProps = {
  settings: RichTextEditorSettings
  /** The editor's items, in their order; the toolbar renders those placed on it. */
  items: EditorItem[]
  /** Whether the field is disabled. */
  disabled?: boolean
}

/**
 * The rich text toolbar: each item placed on it that shows for the field, the selection and the view,
 * in the given order, a separator between two. It knows no item itself, so a new one only joins the
 * list it is given. It disables an item outside the views it works in, or in a disabled field unless
 * the item works read-only.
 *
 * @param props - The field's settings, the editor's items, and whether the field is disabled.
 */
export const Toolbar = ({ settings, items, disabled }: ToolbarProps) => {
  const selection = useSelectionState()
  const { view } = useEditorView()
  const context = { settings, selection, view }
  const shown = items.filter(
    (item) => item.placement === "toolbar" && (item.isShown?.(context) ?? true)
  )

  return (
    <div className="flex flex-wrap items-center gap-x-1 border-b px-1 py-1">
      {shown.map((item, index) => (
        <Fragment key={item.key}>
          {index > 0 && (
            <div aria-hidden className="bg-ui-border-base mx-1 h-4 w-px" />
          )}
          <item.Component
            {...context}
            disabled={isItemDisabled(item, view, disabled)}
          />
        </Fragment>
      ))}
    </div>
  )
}
