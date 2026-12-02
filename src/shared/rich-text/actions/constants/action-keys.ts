import type { RichTextActionKey } from "../../types/action"

/** Each built-in action's key, which the typecheck holds to `RichTextActionKey`, every key once. */
const KEYS = { markdownView: true } satisfies Record<RichTextActionKey, true>

/** Every built-in action's key, which the registry checks a config's actions against. */
export const ACTION_KEYS = Object.keys(KEYS) as RichTextActionKey[]
