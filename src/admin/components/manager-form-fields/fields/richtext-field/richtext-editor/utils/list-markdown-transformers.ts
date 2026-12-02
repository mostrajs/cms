import {
  BOLD_ITALIC_STAR,
  BOLD_ITALIC_UNDERSCORE,
  BOLD_STAR,
  BOLD_UNDERSCORE,
  type ElementTransformer,
  HEADING,
  INLINE_CODE,
  ITALIC_STAR,
  ITALIC_UNDERSCORE,
  ORDERED_LIST,
  QUOTE,
  STRIKETHROUGH,
  type Transformer,
  UNORDERED_LIST,
} from "@lexical/markdown"
import { findFeature } from "../../../../../../../shared/rich-text/utils/find-feature"
import type {
  ResolvedRichTextFeature,
  RichTextHeading,
} from "../../../../../../../shared/rich-text/types/feature"

/**
 * Builds the heading shortcut of a field: `#` to `######` make a heading of their level only when the
 * field offers that level, as Lexical's `HEADING` makes `h1` to `h6`.
 *
 * @param levels - The heading levels the field offers.
 * @returns The transformer.
 */
const buildHeadingTransformer = (
  levels: readonly RichTextHeading[]
): ElementTransformer => ({
  ...HEADING,
  // `false` leaves the typed text as it is.
  replace: (parentNode, children, match, isImport) =>
    levels.includes(`h${match[1].length}` as RichTextHeading) &&
    HEADING.replace(parentNode, children, match, isImport),
})

/**
 * Lists the Markdown shortcuts a field's features allow, in the order Lexical tries them: its heading
 * levels, the quote, the bulleted and numbered lists, and the text formats Markdown writes. A feature
 * the field lacks adds no shortcut, and no shortcut makes a link, as a link passes the link popover's
 * check only.
 *
 * @param features - The field's resolved features.
 * @returns The transformers, for `registerMarkdownShortcuts`.
 */
export const listMarkdownTransformers = (
  features: readonly ResolvedRichTextFeature[]
): Transformer[] => {
  const heading = findFeature(features, "heading")
  const bold = findFeature(features, "bold") !== undefined
  const italic = findFeature(features, "italic") !== undefined

  return [
    ...(heading
      ? [buildHeadingTransformer(heading.props.enabledHeadingSizes)]
      : []),
    ...(findFeature(features, "blockquote") ? [QUOTE] : []),
    ...(findFeature(features, "unorderedList") ? [UNORDERED_LIST] : []),
    ...(findFeature(features, "orderedList") ? [ORDERED_LIST] : []),
    ...(findFeature(features, "inlineCode") ? [INLINE_CODE] : []),
    ...(bold && italic ? [BOLD_ITALIC_STAR, BOLD_ITALIC_UNDERSCORE] : []),
    ...(bold ? [BOLD_STAR, BOLD_UNDERSCORE] : []),
    ...(italic ? [ITALIC_STAR, ITALIC_UNDERSCORE] : []),
    ...(findFeature(features, "strikethrough") ? [STRIKETHROUGH] : []),
  ]
}
