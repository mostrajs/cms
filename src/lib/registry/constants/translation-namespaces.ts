import {
  CMS_I18N_NS,
  MANAGER_FORM_FIELDS_I18N_NS,
} from "../../../shared/i18n/constants/i18n-namespaces"

/** The keys of a list's entry that a singleton's entry leaves out: its column, heading and table. */
export const LIST_KEYS = [
  "position",
  "label",
  "description",
  "columns",
  "defaultSort",
  "pageSize",
  "filters",
]

export const SNAKE_CASE = /^[a-z][a-z0-9_]*$/

/** How many levels of areas a document can nest when the config does not say. */
export const DEFAULT_MAX_DEPTH = 4

/**
 * The namespaces of Medusa's Admin texts and of the plugin's own, where the dashboard's deep merge would
 * put a project's keys over theirs.
 */
export const RESERVED_TRANSLATION_NS = [
  "translation",
  CMS_I18N_NS,
  MANAGER_FORM_FIELDS_I18N_NS,
]
