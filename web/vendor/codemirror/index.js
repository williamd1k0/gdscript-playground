export { basicSetup, EditorView } from "codemirror";
export { EditorState, Prec, StateEffect, StateField } from "@codemirror/state";
export { Decoration, keymap } from "@codemirror/view";
export { indentUnit } from "@codemirror/language";
export { indentWithTab, insertNewlineKeepIndent } from "@codemirror/commands";
export { acceptCompletion, autocompletion, selectedCompletion } from "@codemirror/autocomplete";
export { gdscriptCompletions } from "./completion.js";
export { gdscript } from "@fazelstudio/codemirror-lang-gdscript";
export { dracula } from "@uiw/codemirror-theme-dracula";

// The output pane only needs the Night palette for plain text.
import { EditorView } from "codemirror";
export const night = EditorView.theme({
	"&": { backgroundColor: "#0a001f", color: "#f8f8f8" },
	".cm-content ::selection": { backgroundColor: "#444477" },
}, { dark: true });
