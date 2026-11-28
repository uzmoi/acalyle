import {
  type Editor,
  type PlainEditorOptions,
  createPlainEditor,
} from "editate";
import { createEffect } from "solid-js";

type PlainDoc = {
  children: {
    children: { text: string }[];
  }[];
};

export const useEditatePlainEditor = <T extends HTMLElement>(
  options: PlainEditorOptions,
): readonly [React.RefCallback<T | null>, Editor<PlainDoc>] => {
  const editor = createPlainEditor(options);

  const ref: React.RefCallback<T> = editorEl => {
    if (editorEl == null) return;

    return editor.input(editorEl);
  };

  createEffect(
    () => !!options.readonly,
    readonly => {
      if (readonly !== editor.readonly) {
        editor.readonly = readonly;
      }
    },
  );

  return [ref, editor];
};
