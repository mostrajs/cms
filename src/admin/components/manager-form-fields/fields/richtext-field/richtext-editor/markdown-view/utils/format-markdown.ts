import { $convertToMarkdownString } from "@lexical/markdown"
import type { LexicalEditor } from "lexical"
import { MARKDOWN_EXPORT_TRANSFORMERS } from "../constants/export-transformers"

/**
 * Writes the editor's document as Markdown, with every node and format the editor loads that Markdown
 * can write, whatever the field allows. It changes nothing in the editor.
 *
 * @param editor - The field's editor.
 * @returns The Markdown.
 */
export const formatMarkdown = (editor: LexicalEditor): string =>
  editor.read(() => $convertToMarkdownString(MARKDOWN_EXPORT_TRANSFORMERS))
