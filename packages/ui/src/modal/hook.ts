import { timeout } from "emnorst";
import { createSignal, onSettled } from "solid-js";
import type { Modal } from "./modal";

export type State<TData> =
  { type: "open"; data: TData } | { type: "closing"; data: TData } | null;

export const TRANSITION_DURATION = 200;

export const useModalContainer = <TData, TResult>(
  modal: Modal<TData, TResult>,
): [() => State<TData>, () => "open" | "closing" | "closed"] => {
  const [state, setState] = createSignal<State<TData>>(null);

  onSettled(() => {
    return modal.registerContainer({
      open(data: TData) {
        setState({ type: "open", data });
      },
      async close() {
        // open直後にcloseすると順番が入れ替わるので同じく待つ。
        // あと、closeの側にも同じ問題があるかもしれないので。
        await Promise.resolve();

        setState(state => state && { type: "closing", data: state.data });
        await timeout(TRANSITION_DURATION);
        setState(null);
      },
    });
  });

  onSettled(() => {
    const onKeyDown = (e: KeyboardEvent): void => {
      if (!e.defaultPrevented && e.key === "Escape" && modal.isOpen()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        void modal.close();
      }
    };
    // oxlint-disable-next-line unicorn/prefer-global-this
    window.addEventListener("keydown", onKeyDown);
    return () => {
      // oxlint-disable-next-line unicorn/prefer-global-this
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  const status = (): "open" | "closing" | "closed" => state()?.type ?? "closed";

  return [state, status];
};
