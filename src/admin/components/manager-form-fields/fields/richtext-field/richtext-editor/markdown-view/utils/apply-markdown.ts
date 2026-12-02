import { $convertFromMarkdownString } from "@lexical/markdown"
import { $setSelection, HISTORY_MERGE_TAG, type LexicalEditor } from "lexical"
import type { ResolvedRichTextFeature } from "../../../../../../../../shared/rich-text/types/feature"
import { listMarkdownViewTransformers } from "./list-markdown-view-transformers"

/**
 * Reads the Markdown view's whole text back into the editor's document with the field's transformers.
 * The update merges into the history entry the view opened with, and leaves no selection, which would
 * move the browser's into the hidden editable area.
 *
 * @param editor - The field's editor.
 * @param markdown - The text area's text.
 * @param features - The field's resolved features.
 */
export const applyMarkdown = (
  editor: LexicalEditor,
  markdown: string,
  features: readonly ResolvedRichTextFeature[]
) => {
  editor.update(
    () => {
      $convertFromMarkdownString(
        markdown,
        listMarkdownViewTransformers(features)
      )
      $setSelection(null)
    },
    { tag: HISTORY_MERGE_TAG, discrete: true }
  )
}
