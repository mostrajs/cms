import type { Path, ValidationContext } from "./types/validation-context"

/**
 * Adds an error at a node.
 *
 * @param context - The check, with its errors.
 * @param path - The node's path.
 * @param message - Why the node is refused.
 */
export const pushError = (
  context: ValidationContext,
  path: Path,
  message: string
): void => {
  context.errors.push({ path, message })
}
