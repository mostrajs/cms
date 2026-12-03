---
{"title": "Lexical's history is off where there is no window", "modules": ["cms"], "areas": ["admin", "testing"], "topics": ["testing"]}
---

# Lexical's history is off where there is no window

`HistoryExtension` of `@lexical/history` 0.53.0 sets its `disabled` config to
`typeof window === 'undefined'` (`dist/LexicalHistory.dev.js`, the extension's `config`). The plugin's
Jest runs with `testEnvironment: "node"`, so a headless editor built with `HistoryExtension` keeps no
history at all. Its update listener never runs, the undo stack stays empty, and `UNDO_COMMAND` returns
`true` while it changes nothing. A test of undo, or of a history tag such as `HISTORY_MERGE_TAG`, then
fails with the document as it was after the last update, which reads like a bug in the code under test.
In the browser `window` exists, so the editor's history works there.

Build a headless test editor with `configExtension(HistoryExtension, { disabled: false })` whenever the
test reads the history. Leave the field's own editor on the default, as it only runs in the browser.
