import {
  type Editor,
  type PlainEditorOptions,
  createPlainEditor,
} from "editate";
import { type Omit, createEffect, onSettled, untrack } from "solid-js";

type PlainDoc = {
  children: {
    children: { text: string }[];
  }[];
};

export const useEditatePlainEditor = <T extends HTMLElement>(
  options: Omit<PlainEditorOptions, ["readonly"]> & {
    readonly?: () => boolean;
  },
): readonly [(el: T) => void, Editor<PlainDoc>] => {
  const readonly = (): boolean => !!options.readonly?.();

  const editor = createPlainEditor({
    ...(options as Omit<PlainEditorOptions, ["readonly"]>),
    readonly: untrack(readonly),
  });

  let editorEl: T;

  const ref = (el: T): void => {
    editorEl = el;
  };

  onSettled(() => editor.input(editorEl));

  createEffect(readonly, readonly => {
    if (readonly !== editor.readonly) {
      editor.readonly = readonly;
    }
  });

  return [ref, editor];
};
