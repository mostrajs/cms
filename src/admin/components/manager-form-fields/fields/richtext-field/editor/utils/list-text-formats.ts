import { findRichTextFeature } from "../../../../../../../shared/rich-text/find-rich-text-feature"
import type { RichTextSettings } from "../../../../../../../shared/rich-text/types"
import { TEXT_FORMATS } from "../toolbar/text-formats"
import type { SelectionState, TextFormat } from "../types"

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
      findRichTextFeature(settings.features, key) !== undefined ||
      selection.formats[key]
  )
