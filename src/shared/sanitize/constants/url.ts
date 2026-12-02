import type { LinkPolicy } from "../types/link-policy"

/** The policy of a field and a config that set none. */
export const DEFAULT_LINK_POLICY: LinkPolicy = {
  protocols: ["http", "https", "mailto", "tel"],
  relative: true,
}

/** A scheme's name as RFC 3986 writes it. */
export const SCHEME_NAME = /^[a-z][a-z0-9+.-]*$/

/** Schemes that run code or embed content where a link is followed, so no link may use them. */
export const UNSAFE_SCHEMES = ["javascript", "data", "vbscript"]

/** A link's scheme: its start up to the first `:` that comes before any `/`, `?` or `#`. */
export const SCHEME = /^([a-z][a-z0-9+.-]*):/i

/** The schemes whose links name a host after `//`. */
export const HOST_SCHEMES = ["http", "https"]

/** A host after `//`, up to the path, the query or the fragment. */
export const HOST = /^\/\/[^/?#]+/

/** The message of a text refused for a control character. */
export const CONTROL_CHARACTERS_MESSAGE =
  "Remove the control characters from this text"

/** The characters HTML reads as markup, in text and in a quoted attribute value, and their entities. */
export const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}

export const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/

export const CONTROL_CHARACTERS_BUT_LINE_BREAKS =
  /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/
