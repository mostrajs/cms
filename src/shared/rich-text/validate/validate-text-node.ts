import { CONTROL_CHARACTERS_MESSAGE } from "../../sanitize/build-text-schema"
import { hasControlCharacters } from "../../sanitize/has-control-characters"
import { UNREADABLE_NODE_MESSAGE } from "../constants"
import type { RichTextNode } from "../types"
import { pushError } from "./push-error"
import type { Path, ValidationContext } from "./types"
import { validateTextFormat } from "./validate-text-format"
import { validateTextStyle } from "./validate-text-style"

/**
 * Checks a text node: a text without control characters, the formats of the field's features only, and
 * no inline CSS.
 *
 * @param context - The check, with its errors.
 * @param node - The text node.
 * @param path - Its path.
 */
export const validateTextNode = (
  context: ValidationContext,
  node: RichTextNode,
  path: Path
): void => {
  if (typeof node.text !== "string") {
    pushError(context, path, UNREADABLE_NODE_MESSAGE)
    return
  }

  if (hasControlCharacters(node.text, { multiline: true })) {
    pushError(context, path, CONTROL_CHARACTERS_MESSAGE)
  }

  validateTextFormat(context, node.format, path)
  validateTextStyle(context, node.style, path)
}
