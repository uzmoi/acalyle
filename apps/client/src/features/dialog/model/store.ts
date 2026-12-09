import { createRoot, createSignal } from "solid-js";

interface Dialogs {
  confirm(input: string): boolean;
}

type DialogState = {
  [P in keyof Dialogs]: Dialogs[P] extends (input: infer I) => infer O ?
    { type: P; input: I; close: (output?: O) => void }
  : never;
}[keyof Dialogs];

export const { state, openDialog } = createRoot(() => {
  const [state, setDialogState] = createSignal<DialogState>();

  let current: DialogState | undefined;
  const queue: DialogState[] = [];

  const openDialog = <T extends keyof Dialogs>(
    type: T,
    defaultValue: ReturnType<Dialogs[T]>,
    input: Dialogs[T] extends (input: infer I) => unknown ? I : never,
  ): Promise<ReturnType<Dialogs[T]>> => {
    return new Promise(resolve => {
      const state: DialogState = {
        type,
        input,
        close(value = defaultValue) {
          resolve(value as ReturnType<Dialogs[T]>);
          if (state === current) current = queue.shift();
          setDialogState(current);
        },
      } as DialogState;
      if (current == null) {
        current = state;
        setDialogState(state);
      } else {
        queue.push(state);
      }
    });
  };

  return { state, openDialog };
});
