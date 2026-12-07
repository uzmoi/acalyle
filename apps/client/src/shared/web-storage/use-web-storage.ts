import type { WebStorageEntry } from "./web-storage";
import { createSignal } from "solid-js";

// oxlint-disable-next-line typescript/no-unsafe-function-type
type Setter<T> = (value: Exclude<T, Function> | ((value: T) => T)) => void;

export const useWebStorage = <T>(
  entry: WebStorageEntry<T>,
): readonly [() => T, Setter<T>, () => void] => {
  const [value, setValue] = createSignal(() => entry.read());

  const set: Setter<T> = updater => {
    const newValue = setValue(updater);
    entry.save(newValue);
  };

  const reset = (): void => {
    entry.saveRaw(null);
    setValue(() => entry.read());
  };

  return [value, set, reset];
};
