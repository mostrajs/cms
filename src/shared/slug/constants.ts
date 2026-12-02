/** Letters that Unicode does not decompose into a base letter and a mark. */
export const LETTER_REPLACEMENTS: Record<string, string> = {
  ł: "l",
  ß: "ss",
  æ: "ae",
  ø: "o",
  đ: "d",
}

/** The format every slug must have: lowercase ASCII letters and digits, in groups joined by single hyphens. */
export const SLUG_FORMAT = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
