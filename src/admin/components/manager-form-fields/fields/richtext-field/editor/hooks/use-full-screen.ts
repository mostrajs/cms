import { createContext, useContext } from "react"

/** Whether the editor fills the whole Admin, and how a control switches it. */
export type FullScreenState = {
  isFullScreen: boolean
  /** Opens full screen when the editor is in its card, and closes it otherwise. */
  toggleFullScreen: () => void
}

/**
 * The full-screen state of one editor, provided by `RichTextEditor` from `useFullScreenState`, so a
 * toolbar control reads it without a prop every other control would carry.
 */
export const FullScreenContext = createContext<FullScreenState | null>(null)

/**
 * Reads the full-screen state of the editor the component sits in.
 *
 * @returns The state and its toggle.
 * @throws When the component sits outside `RichTextEditor`.
 */
export const useFullScreen = (): FullScreenState => {
  const state = useContext(FullScreenContext)

  if (!state) {
    throw new Error("useFullScreen is used outside RichTextEditor")
  }

  return state
}
