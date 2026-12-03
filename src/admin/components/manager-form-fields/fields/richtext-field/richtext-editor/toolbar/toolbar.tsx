import { Fragment } from "react"
import type { EditorItem } from "../types/editor-item"
import { useSelectionState } from "./hooks/use-selection-state"
import { isItemDisabled } from "./utils/is-item-disabled"
import { ActionsMenu } from "./actions-menu"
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
 * in the given order, then the "Actions" menu when one of its items shows, a separator between two. It
 * knows no item itself, so a new one only joins the list it is given. It disables an item outside the
 * views it works in, or in a disabled field unless the item works read-only.
 *
 * @param props - The field's settings, the editor's items, and whether the field is disabled.
 */
export const Toolbar = ({ settings, items, disabled }: ToolbarProps) => {
  const selection = useSelectionState()
  const { view } = useEditorView()
  const context = { settings, selection, view }
  const shown = items.filter((item) => item.isShown?.(context) ?? true)
  const actions = shown.filter((item) => item.placement === "actions")
  const groups = [
    ...shown
      .filter((item) => item.placement === "toolbar")
      .map((item) => (
        <item.Component
          key={item.key}
          {...context}
          disabled={isItemDisabled(item, view, disabled)}
        />
      )),
    ...(actions.length > 0
      ? [
          <ActionsMenu
            key="actions"
            {...context}
            items={actions}
            disabled={disabled}
          />,
        ]
      : []),
  ]

  return (
    <div className="flex flex-wrap items-center gap-x-1 border-b px-1 py-1">
      {groups.map((group, index) => (
        <Fragment key={group.key}>
          {index > 0 && (
            <div aria-hidden className="bg-ui-border-base mx-1 h-4 w-px" />
          )}
          {group}
        </Fragment>
      ))}
    </div>
  )
}
