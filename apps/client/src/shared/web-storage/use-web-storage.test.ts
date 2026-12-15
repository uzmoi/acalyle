import { renderHook } from "@solidjs/testing-library";
import { identity } from "es-toolkit";
import { flush } from "solid-js";
import { expect, test, vi } from "vitest";
import { useWebStorage } from "./use-web-storage";
import { declareStorage } from "./web-storage";

test("useWebStorage", () => {
  const storage = vi.mockObject(
    declareStorage({ key: "key", parse: identity, stringify: identity }),
  );
  storage.read.mockReturnValue(null);

  const [value, setValue, reset] = renderHook(useWebStorage<string | null>, [
    storage,
  ]).result;

  expect(value()).toBeNull();

  setValue("value1");

  expect(storage.save).toHaveBeenCalledWith("value1");

  flush();

  expect(value()).toBe("value1");

  setValue(() => "value2");

  expect(storage.save).toHaveBeenCalledWith("value2");

  flush();

  expect(value()).toBe("value2");

  reset();

  expect(storage.saveRaw).toHaveBeenCalledWith(null);

  flush();

  expect(value()).toBeNull();
});
