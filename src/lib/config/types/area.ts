import type { CmsText } from "./text"
export type AreaConfig<TText = CmsText> = {
  label: TText
  blocks: string[]
  minRows?: number
  maxRows?: number
}
