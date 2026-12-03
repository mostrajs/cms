import type { ResolvedRichTextFeature } from "../../types/feature"
import { DEFAULT_LINK_POLICY } from "../../../sanitize/constants/link-policy"

/**
 * The built-in features, a field's `defaultFeatures`, resolved: every feature, headings `h2` to `h4`,
 * links by the default link policy - `http`, `https`, `mailto`, `tel` and relative links - and the
 * editor's Markdown shortcuts, full screen and drag handle. The Markdown view is off by default.
 */
export const DEFAULT_FEATURES: readonly ResolvedRichTextFeature[] = [
  { key: "bold", props: {} },
  { key: "italic", props: {} },
  { key: "underline", props: {} },
  { key: "strikethrough", props: {} },
  { key: "inlineCode", props: {} },
  { key: "subscript", props: {} },
  { key: "superscript", props: {} },
  { key: "heading", props: { enabledHeadingSizes: ["h2", "h3", "h4"] } },
  { key: "unorderedList", props: {} },
  { key: "orderedList", props: {} },
  { key: "blockquote", props: {} },
  { key: "link", props: { linkPolicy: DEFAULT_LINK_POLICY } },
  { key: "markdownShortcuts", props: {} },
  { key: "fullScreen", props: {} },
  { key: "dragHandle", props: {} },
]
