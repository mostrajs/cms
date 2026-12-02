import type { ResolvedRichTextAction } from "../../../../../../shared/rich-text/types/action"
import type { RichTextSettings } from "../../../../../../shared/rich-text/types/settings"

/**
 * What a rich text field's editor gets: the features a save accepts, each with its options, and the
 * items of its "Actions" menu, which the server never reads.
 */
export type RichTextEditorSettings = RichTextSettings & {
  actions: readonly ResolvedRichTextAction[]
}
