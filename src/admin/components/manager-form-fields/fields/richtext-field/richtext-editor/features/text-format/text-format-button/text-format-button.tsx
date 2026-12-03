import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext"
import { FORMAT_TEXT_COMMAND } from "lexical"
import { useManagerFormFieldsTranslation } from "../../../../../../hooks/use-manager-form-fields-translation"
import type { EditorItemProps } from "../../../types/editor-item"
import { getTextFormat } from "../../../utils/get-text-format"
import { listTextFormats } from "../../../toolbar/utils/list-text-formats"
import { ToolbarButton } from "../../../toolbar-button"

/**
 * The text format buttons, each pressed while the selection has its format.
 *
 * @param props - What every editor item gets; it reads the field's features and the selection's
 * formats.
 */
export const FormatButtons = ({
  settings,
  selection,
  disabled,
}: EditorItemProps) => {
  const [editor] = useLexicalComposerContext()
  const { t } = useManagerFormFieldsTranslation()

  return (
    <>
      {listTextFormats(settings, selection).map(
        ({ key, labelKey, glyph, glyphClassName, glyphStyle }) => (
          <ToolbarButton
            key={key}
            label={t(labelKey)}
            pressed={selection.formats[key]}
            disabled={disabled}
            onClick={() =>
              editor.dispatchCommand(FORMAT_TEXT_COMMAND, getTextFormat(key))
            }
          >
            <span className={glyphClassName} style={glyphStyle}>
              {glyph}
            </span>
          </ToolbarButton>
        )
      )}
    </>
  )
}
