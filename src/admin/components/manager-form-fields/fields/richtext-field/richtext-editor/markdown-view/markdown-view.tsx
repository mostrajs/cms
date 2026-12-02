import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext"
import { HISTORY_MERGE_TAG } from "lexical"
import { useEffect, useRef } from "react"
import type { ResolvedRichTextFeature } from "../../../../../../../shared/rich-text/types/feature"
import { EDITOR_MIN_HEIGHT } from "../../constants/editor-height"
import type { FormControlAttributes } from "../../../types/input-props"
import { useEditorView } from "../hooks/use-editor-view"
import { useTextAreaHeight } from "./hooks/use-text-area-height"
import { applyMarkdown } from "./utils/apply-markdown"

type MarkdownViewProps = FormControlAttributes & {
  /** The field's features, which the text is read back with. */
  features: readonly ResolvedRichTextFeature[]
  /** Whether the field is disabled, which leaves the text read-only. */
  disabled?: boolean
  onBlur: () => void
}

/**
 * The Markdown view's text area, in place of the editable area. Each change is read back into the
 * editor's document at once, so the form always holds what the text says. It takes the focus when it
 * opens and gives it back to the editable area when it closes. It grows with its text, and takes the
 * attributes `Form.Control` hands the field.
 *
 * @param props - The field's features, whether it is disabled, its blur handler, and what `Form.Control`
 * hands it.
 */
export const MarkdownView = ({
  features,
  disabled,
  onBlur,
  ...control
}: MarkdownViewProps) => {
  const [editor] = useLexicalComposerContext()
  const { markdown, setMarkdown } = useEditorView()
  const textArea = useRef<HTMLTextAreaElement>(null)
  const text = markdown ?? ""

  useTextAreaHeight(textArea, text, EDITOR_MIN_HEIGHT)

  // The focus comes in when the view opens, and goes back to the editable area when it closes.
  useEffect(() => {
    textArea.current?.focus()

    return () => editor.focus()
  }, [editor])

  return (
    <textarea
      {...control}
      ref={textArea}
      value={text}
      readOnly={disabled}
      onBlur={onBlur}
      onChange={(event) => {
        applyMarkdown(editor, event.target.value, features, HISTORY_MERGE_TAG)
        setMarkdown(event.target.value)
      }}
      className="txt-small text-ui-fg-base block w-full resize-none bg-transparent px-3 py-2 outline-none"
    />
  )
}
