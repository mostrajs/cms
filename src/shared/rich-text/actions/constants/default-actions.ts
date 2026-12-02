import type { ResolvedRichTextAction } from "../../types/action"

/**
 * The built-in actions a field has when neither it nor the config turns one on, its `defaultActions`:
 * none, so no field shows the "Actions" menu until the host asks for it.
 */
export const DEFAULT_ACTIONS: readonly ResolvedRichTextAction[] = []
