/** The props of an action that takes no option. */
type NoProps = Record<string, never>

/** Per action key, the options its factory takes. */
export type RichTextActionProps = {
  markdownView: NoProps
}

/** Per action key, its options as the registry resolves them, every one filled. */
export type ResolvedRichTextActionProps = {
  markdownView: NoProps
}

/** The key of a built-in rich text action. */
export type RichTextActionKey = keyof RichTextActionProps

/** An action of one key, as its factory returns it. */
export type RichTextActionOf<TKey extends RichTextActionKey> = {
  key: TKey
  props?: RichTextActionProps[TKey]
}

/** An action of one key, its options resolved. */
type ResolvedRichTextActionOf<TKey extends RichTextActionKey> = {
  key: TKey
  props: ResolvedRichTextActionProps[TKey]
}

/**
 * An item of the rich text editor's "Actions" menu, which a host turns on in `admin.actions`, as a
 * factory such as `MarkdownViewAction()` returns it. It changes nothing a save accepts.
 */
export type RichTextAction = {
  [TKey in RichTextActionKey]: RichTextActionOf<TKey>
}[RichTextActionKey]

/** A rich text action as the registry resolves it: every option filled. */
export type ResolvedRichTextAction = {
  [TKey in RichTextActionKey]: ResolvedRichTextActionOf<TKey>
}[RichTextActionKey]
