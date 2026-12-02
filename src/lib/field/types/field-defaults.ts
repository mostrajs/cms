import type { ResolvedRichTextAction } from "../../../shared/rich-text/types/action"
import type { ResolvedRichTextFeature } from "../../../shared/rich-text/types/feature"
import type { LinkPolicy } from "../../../shared/sanitize/types/link-policy"
/** What every field of a config falls back to where its own config is silent. */
export type FieldDefaults = {
  /** The config's `linkPolicy`, resolved over the default policy: what every `url` field falls back to. */
  linkPolicy: LinkPolicy
  /**
   * The config's `richText.features`, resolved, or the built-in ones: a field's `rootFeatures`, and
   * its features when it sets none.
   */
  richTextFeatures: readonly ResolvedRichTextFeature[]
  /**
   * The config's `richText.admin.actions`, resolved, or the built-in ones: a field's `rootActions`, and
   * its actions when it sets none.
   */
  richTextActions: readonly ResolvedRichTextAction[]
}
