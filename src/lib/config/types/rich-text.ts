import type {
  ResolvedRichTextAction,
  RichTextAction,
} from "../../../shared/rich-text/types/action"
import type {
  ResolvedRichTextFeature,
  RichTextFeature,
} from "../../../shared/rich-text/types/feature"
import type { ConfigValue } from "./config-value"

/** The editor hints every `richtext` field takes unless it sets its own. The server never reads them. */
export type RichTextAdminConfig = {
  /**
   * The items of the editor's "Actions" menu, written with the plugin's factories: a list, or a
   * function, run once at start, of `defaultActions`, the built-in ones, which turn on none. A field
   * without `admin.actions` takes these, e.g. `[MarkdownViewAction()]` for the Markdown view.
   */
  actions?: ConfigValue<
    RichTextAction[],
    { defaultActions: readonly ResolvedRichTextAction[] }
  >
}

/** What every `richtext` field allows unless it sets its own. */
export type RichTextConfig = {
  /**
   * The features, written with the plugin's factories: a list, or a function, run once at start, of
   * `defaultFeatures`, the built-in ones - every feature, headings `h2` to `h4`, links by the default
   * link policy - which a field without `features` takes when this is left out. A link policy for every
   * rich text field goes here, in `LinkFeature({ linkPolicy })`.
   */
  features?: ConfigValue<
    RichTextFeature[],
    { defaultFeatures: readonly ResolvedRichTextFeature[] }
  >
  admin?: RichTextAdminConfig
}
