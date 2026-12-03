import { registerMarkdownShortcuts } from "@lexical/markdown"
import { defineExtension, type LexicalEditor, safeCast } from "lexical"
import type { ResolvedRichTextFeature } from "../../../../../../../../../shared/rich-text/types/feature"
import { listMarkdownTransformers } from "../../../utils/list-markdown-transformers"

/** What the shortcuts may make: the field's features. */
export type MarkdownShortcutsConfig = {
  features: readonly ResolvedRichTextFeature[]
}

/**
 * Registers the Markdown shortcuts of the field's features.
 *
 * @param editor - The editor.
 * @param config - The field's features.
 * @returns What unregisters them.
 */
const registerFieldMarkdownShortcuts = (
  editor: LexicalEditor,
  { features }: MarkdownShortcutsConfig
): (() => void) =>
  registerMarkdownShortcuts(editor, listMarkdownTransformers(features))

/**
 * Turns Markdown typed into the editor into what the field allows: `## ` into a heading of a level it
 * offers, `> ` into a quote, `- ` and `1. ` into lists, and `**bold**`, `*italic*`, `~~struck~~` and
 * `` `code` `` into text formats. A shortcut of a feature the field lacks stays as typed.
 */
export const MarkdownShortcutsExtension = defineExtension({
  name: "@mostrajs/cms/markdown-shortcuts",
  config: safeCast<MarkdownShortcutsConfig>({ features: [] }),
  register: registerFieldMarkdownShortcuts,
})
