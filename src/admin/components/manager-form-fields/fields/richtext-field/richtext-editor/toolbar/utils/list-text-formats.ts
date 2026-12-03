import { findFeature } from "../../../../../../../../shared/rich-text/utils/find-feature"
import { TEXT_FORMATS } from "../constants/text-formats"
import type { RichTextSettings } from "../../../../../../../../shared/rich-text/types/settings"
import type { TextFormat } from "../../types/text-format"
import type { SelectionState } from "../../types/selection-state"

/**
 * Lists the text formats a field's toolbar shows: those of its features, and any the selection holds,
 * so a stored format can be removed.
 *
 * @param settings - The field's features.
 * @param selection - What the selection holds.
 * @returns The formats, in the toolbar's order.
 */
export const listTextFormats = (
  settings: RichTextSettings,
  selection: SelectionState
): TextFormat[] =>
  TEXT_FORMATS.filter(
    ({ key }) =>
      findFeature(settings.features, key) !== undefined ||
      selection.formats[key]
  )
