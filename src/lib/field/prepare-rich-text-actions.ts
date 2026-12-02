import { ACTION_KEYS } from "../../shared/rich-text/actions/constants/action-keys"
import type {
  ResolvedRichTextAction,
  RichTextAction,
  RichTextActionKey,
} from "../../shared/rich-text/types/action"
import { buildConfigError } from "../config/build-config-error"
import { prepareConfigValue } from "../config/prepare-config-value"
import type { ConfigValue } from "../config/types/config-value"

/**
 * Checks that a value is a plain object, as an action and its props are.
 *
 * @param value - The value.
 * @returns Whether it is one.
 */
const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value)

/**
 * Resolves one action: a built-in action's key, and props that are an object when it gives any. No
 * action takes an option yet, so its props resolve to none.
 *
 * @param action - The action, as the config gives it.
 * @param path - Where the list sits, for error messages.
 * @returns The action, resolved.
 * @throws When the key is not a built-in action's, or its props are not an object.
 */
const prepareRichTextAction = (
  action: unknown,
  path: string
): ResolvedRichTextAction => {
  if (
    !isPlainObject(action) ||
    !ACTION_KEYS.includes(action.key as RichTextActionKey)
  ) {
    throw buildConfigError(
      `${path}: "admin.actions" must hold the plugin's actions, such as MarkdownViewAction(); their keys are ${ACTION_KEYS.join(", ")}`
    )
  }

  const key = action.key as RichTextActionKey

  if (!isPlainObject(action.props ?? {})) {
    throw buildConfigError(
      `${path}: the "${key}" action: its props must be an object`
    )
  }

  return { key, props: {} }
}

/**
 * Checks that the actions are a list.
 *
 * @param actions - The list, as the config or its function gives it.
 * @param path - Where the list sits, for error messages.
 * @returns The list.
 * @throws When the value is not a list.
 */
const validateActionList = (actions: unknown, path: string): unknown[] => {
  if (!Array.isArray(actions)) {
    throw buildConfigError(
      `${path}: "admin.actions" must be a list of actions, such as [MarkdownViewAction()]`
    )
  }

  return actions
}

/**
 * Resolves a list of actions: each resolved, and of two with one key the last kept, at its own
 * position.
 *
 * @param actions - The list, as the config or its function gives it.
 * @param path - Where the list sits, for error messages.
 * @returns The actions, resolved.
 * @throws When the value is not a list, or an action cannot be used.
 */
const prepareRichTextActionList = (
  actions: unknown,
  path: string
): readonly ResolvedRichTextAction[] => {
  const resolved = validateActionList(actions, path).map((action) =>
    prepareRichTextAction(action, path)
  )

  return resolved.filter(
    (action, index) =>
      !resolved.slice(index + 1).some((later) => later.key === action.key)
  )
}

/**
 * Resolves the `admin.actions` of the config's `richText` or of a `richtext` field: a list, or a
 * function of the params, run once, each action resolved; the fallback when left out. The function
 * gets a copy of the params, so it cannot change them.
 *
 * @param actions - The `admin.actions`, or nothing to take the fallback.
 * @param params - What an `admin.actions` function gets: `defaultActions`, and at a field `rootActions`.
 * @param fallback - The actions when it is left out.
 * @param path - Where the `admin.actions` sit, for error messages.
 * @returns The actions, resolved.
 * @throws When a function throws or returns anything but a list, or an action cannot be used.
 */
export const prepareRichTextActions = <
  TParams extends Record<string, readonly ResolvedRichTextAction[]>,
>(
  actions: ConfigValue<RichTextAction[], TParams> | undefined,
  params: TParams,
  fallback: readonly ResolvedRichTextAction[],
  path: string
): readonly ResolvedRichTextAction[] => {
  if (actions === undefined) {
    return fallback
  }

  const list: unknown = prepareConfigValue(
    actions,
    structuredClone(params),
    `${path}: the "admin.actions" function`
  )

  return prepareRichTextActionList(list, path)
}
