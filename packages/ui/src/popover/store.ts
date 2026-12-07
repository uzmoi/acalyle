// oxlint-disable unicorn/prefer-global-this
import { type ReadableAtom, atom, onMount } from "nanostores";
import { createSignal, onSettled } from "solid-js";

export const $popover = /* #__PURE__ */ atom<string | null>(null);

export const closePopover = (): void => {
  $popover.set(null);
};

onMount($popover, () => {
  const onKeyDown = (e: KeyboardEvent): void => {
    if (!e.defaultPrevented && e.key === "Escape" && $popover.get() != null) {
      e.preventDefault();
      e.stopImmediatePropagation();
      closePopover();
    }
  };
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("click", closePopover);
  return () => {
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("click", closePopover);
  };
});

export const useStore = <T>(store: ReadableAtom<T>): (() => T) => {
  // onMountが何回も発動しないように
  // oxlint-disable-next-line no-empty-function
  const unbind = store.lc ? store.listen(() => {}) : null;

  const [value, set] = createSignal(() => store.get());

  onSettled(() => {
    return store.subscribe(value => {
      set(() => value);
    });
  });

  unbind?.();

  return value;
};
