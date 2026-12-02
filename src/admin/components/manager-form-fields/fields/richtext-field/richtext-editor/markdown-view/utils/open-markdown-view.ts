import {
  $convertFromMarkdownString,
  $convertToMarkdownString,
} from "@lexical/markdown"
import { $setSelection, HISTORY_PUSH_TAG, type LexicalEditor } from "lexical"
import type { ResolvedRichTextFeature } from "../../../../../../../../shared/rich-text/types/feature"
import { MARKDOWN_EXPORT_TRANSFORMERS } from "../constants/export-transformers"
import { listMarkdownViewTransformers } from "./list-markdown-view-transformers"

/**
 * Opens the Markdown view on the editor's document: writes it as Markdown and reads it straight back
 * with the field's transformers, so the document holds from the start what the text area shows. The
 * update takes a history entry of its own, which the view's changes merge into, so one undo returns the
 * document from before the view. It leaves no selection, which would move the browser's into the hidden
 * editable area.
 *
 * @param editor - The field's editor.
 * @param features - The field's resolved features.
 * @returns The Markdown the text area starts with.
 */
export const openMarkdownView = (
  editor: LexicalEditor,
  features: readonly ResolvedRichTextFeature[]
): string => {
  let markdown = ""

  editor.update(
    () => {
      markdown = $convertToMarkdownString(MARKDOWN_EXPORT_TRANSFORMERS)
      $convertFromMarkdownString(
        markdown,
        listMarkdownViewTransformers(features)
      )
      $setSelection(null)
    },
    { tag: HISTORY_PUSH_TAG, discrete: true }
  )

  return markdown
}
