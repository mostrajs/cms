import { $convertFromMarkdownString } from "@lexical/markdown"
import {
  $setSelection,
  type HISTORY_MERGE_TAG,
  type HISTORY_PUSH_TAG,
  type LexicalEditor,
} from "lexical"
import type { ResolvedRichTextFeature } from "../../../../../../../../shared/rich-text/types/feature"
import { listMarkdownViewTransformers } from "./list-markdown-view-transformers"

/**
 * Reads a Markdown text into the editor's document with the field's transformers, replacing what it
 * held. It leaves no selection, which would move the browser's into the hidden editable area.
 *
 * The Markdown view opens with `HISTORY_PUSH_TAG`, which gives the visit a history entry of its own,
 * and reads each change with `HISTORY_MERGE_TAG`, which merges it into that entry: one undo returns the
 * document from before the view.
 *
 * @param editor - The field's editor.
 * @param markdown - The text.
 * @param features - The field's resolved features.
 * @param historyTag - How the update joins the history.
 */
export const applyMarkdown = (
  editor: LexicalEditor,
  markdown: string,
  features: readonly ResolvedRichTextFeature[],
  historyTag: typeof HISTORY_PUSH_TAG | typeof HISTORY_MERGE_TAG
) => {
  editor.update(
    () => {
      $convertFromMarkdownString(
        markdown,
        listMarkdownViewTransformers(features)
      )
      $setSelection(null)
    },
    { tag: historyTag, discrete: true }
  )
}
