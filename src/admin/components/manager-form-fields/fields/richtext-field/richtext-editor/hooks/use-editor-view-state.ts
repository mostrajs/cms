import { useMemo, useState } from "react"
import type { EditorView, EditorViewState } from "../types/editor-view"

/**
 * Holds the view one editor shows, rich text when it mounts. The editor provides the result through
 * `EditorViewContext`.
 *
 * @returns The view.
 */
export const useEditorViewState = (): EditorViewState => {
  const [view] = useState<EditorView>("richText")

  return useMemo(() => ({ view }), [view])
}
