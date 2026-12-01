import type { RichTextFeatureDefinition, RichTextFeatureOf } from "../types"

/**
 * Underlined text, Lexical's format bit 8.
 *
 * @returns The feature.
 */
export const UnderlineFeature = (): RichTextFeatureOf<"underline"> => ({
  key: "underline",
  props: {},
})

/** What the check of a document and the editor read for `underline`. */
export const UNDERLINE_FEATURE_DEFINITION: RichTextFeatureDefinition<"underline"> =
  {
    key: "underline",
    nodeTypes: [],
    formatBit: 8,
    textFormat: "underline",
  }
