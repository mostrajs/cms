import type { ComponentType } from "react"
import type { RichTextSettings } from "../../../../../../../../shared/rich-text/types/settings"
import type { SelectionState } from "./selection-state"

/** What every toolbar control gets. */
export type ToolbarControlProps = {
  settings: RichTextSettings
  selection: SelectionState
  disabled?: boolean
}

/**
 * A group of the toolbar: the controls of one or more features, shown when the field has one of them or
 * the selection holds what they set, so a stored document can be cleaned up. The toolbar renders every
 * control it is given the same way, in its order.
 */
export type ToolbarControl = {
  /** Unique among the toolbar's controls. */
  name: string
  /**
   * Whether the control shows for the field and the selection.
   *
   * @param settings - The field's features, each with its options.
   * @param selection - What the selection holds.
   * @returns Whether to render the control.
   */
  isShown: (settings: RichTextSettings, selection: SelectionState) => boolean
  Component: ComponentType<ToolbarControlProps>
}
