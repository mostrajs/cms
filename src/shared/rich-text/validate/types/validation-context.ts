import type { RichTextError, RichTextSettings } from "../../types/feature"

/** Where a node sits in its document, as an error names it. */
export type Path = RichTextError["path"]

/** What checking one document reads at every node, and the errors it collects. */
export type ValidationContext = {
  settings: RichTextSettings
  /** The bits of `format` the field's features allow. */
  allowedFormats: number
  errors: RichTextError[]
}
