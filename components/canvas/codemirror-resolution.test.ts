import { createRequire } from "node:module";

import { expect, test } from "vitest";

const canvas = createRequire(import.meta.url);
const editor = createRequire(canvas.resolve("@uiw/react-codemirror"));
const basicSetup = createRequire(editor.resolve("@uiw/codemirror-extensions-basic-setup"));

test.each([
  "@codemirror/lang-css",
  "@codemirror/lang-html",
  "@codemirror/lang-javascript",
  "@codemirror/lang-markdown",
])("%s shares its language and state with the canvas editor", (extension) => {
  const mode = createRequire(canvas.resolve(extension));

  expect(mode.resolve("@codemirror/language")).toBe(basicSetup.resolve("@codemirror/language"));
  expect(mode.resolve("@codemirror/state")).toBe(editor.resolve("@codemirror/state"));
});
