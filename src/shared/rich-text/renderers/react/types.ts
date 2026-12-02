import type { ComponentType, ReactNode } from "react"
import type {
  RenderKey,
  RichTextRenderOptions,
} from "../../render/types/render-tree"
import type { RichTextNode } from "../../types/feature"

/** What a host's React component gets for one element of the render tree. */
export type ReactRichTextComponentProps = {
  /** The element the plugin renders by default. */
  tag: string
  /** The element's attributes, already checked, such as a link's `href`. React escapes them. */
  attributes: Record<string, string>
  /** The element's content. */
  children?: ReactNode
  /** The stored node. */
  node: RichTextNode
}

/** A host's React components, by the key of the elements each replaces. */
export type ReactRichTextComponents = Partial<
  Record<RenderKey, ComponentType<ReactRichTextComponentProps>>
>

/** The props of `RichText`. */
export type RichTextProps = RichTextRenderOptions & {
  /** The value as stored: the Store API's object, or the column's text. */
  value: unknown
  /** The host's components; an element without one renders as the plugin's default. */
  components?: ReactRichTextComponents
}
