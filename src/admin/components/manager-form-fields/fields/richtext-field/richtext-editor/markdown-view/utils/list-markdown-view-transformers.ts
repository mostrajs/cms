import { LINK, type Transformer } from "@lexical/markdown"
import { findFeature } from "../../../../../../../../shared/rich-text/utils/find-feature"
import type { ResolvedRichTextFeature } from "../../../../../../../../shared/rich-text/types/feature"
import { listMarkdownTransformers } from "../../utils/list-markdown-transformers"

/**
 * Lists what the Markdown view reads a text back with: the field's Markdown shortcuts, and `[text](url)`
 * when the field has links. Unlike a shortcut, such a link skips the popover's check of its URL: the
 * server checks it on a save.
 *
 * @param features - The field's resolved features.
 * @returns The transformers, for `$convertFromMarkdownString`.
 */
export const listMarkdownViewTransformers = (
  features: readonly ResolvedRichTextFeature[]
): Transformer[] => [
  ...listMarkdownTransformers(features),
  ...(findFeature(features, "link") ? [LINK] : []),
]
