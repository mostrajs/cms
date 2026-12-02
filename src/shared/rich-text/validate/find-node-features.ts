import { UNREADABLE_NODE_MESSAGE } from "../constants"
import { FEATURE_DEFINITIONS } from "../features/feature-definitions"
import { findFeature } from "../utils/find-feature"
import type {
  ResolvedRichTextFeature,
  RichTextFeatureDefinition,
  RichTextNode,
} from "../types"
import type { ValidationContext } from "./types"

/** The node types every field takes, which no feature registers. */
const PLAIN_TYPES = ["paragraph", "text", "linebreak"]

/** Per node type features register, the message of a node of it no feature owns. */
const UNOWNED_NODE_MESSAGES: Record<string, string> = {
  list: "Use a bulleted or a numbered list",
}

/** Every built-in feature's definition. */
const DEFINITIONS = Object.values(
  FEATURE_DEFINITIONS
) as RichTextFeatureDefinition[]

/**
 * Finds the field's features owning a node, or the error refusing it: a type no feature registers, a
 * node of a registered type none owns, such as a list of another `listType`, or one owned only by
 * features the field lacks.
 *
 * @param context - The check, with its errors.
 * @param node - The node.
 * @returns The field's features owning it, none for a plain node, or the message refusing it.
 */
export const findNodeFeatures = (
  context: ValidationContext,
  node: RichTextNode
): readonly ResolvedRichTextFeature[] | string => {
  const { type } = node
  const registering = DEFINITIONS.filter((definition) =>
    definition.nodeTypes.includes(type)
  )

  if (!registering.length) {
    return PLAIN_TYPES.includes(type)
      ? []
      : `Remove the "${type}" element: this field does not allow it`
  }

  const owning = registering.filter(
    (definition) => definition.ownsNode?.(node) ?? true
  )

  if (!owning.length) {
    return UNOWNED_NODE_MESSAGES[type] ?? UNREADABLE_NODE_MESSAGE
  }

  const features = owning
    .map((definition) => findFeature(context.settings.features, definition.key))
    .filter((feature): feature is ResolvedRichTextFeature => !!feature)

  return features.length ? features : owning[0].missingMessage!
}
