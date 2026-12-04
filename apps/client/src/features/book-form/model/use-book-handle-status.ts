import { createMemo, createSignal, isPending } from "solid-js";
import { fetchBookByHandle } from "#/entities/book";
import { isValidBookHandle, normalizeBookHandle } from "./validation";

export type BookHandleStatus =
  "no-change" | "invalid" | "loading" | "available" | "unavailable" | "unknown";

export const useBookHandleStatus = (
  initial: string | null,
): [
  handle: () => string,
  status: () => BookHandleStatus | null,
  update: (handle: string) => void,
] => {
  const [handle, setHandle] = createSignal<string>(initial ?? "");

  const asyncStatus = createMemo<BookHandleStatus | null>(async () => {
    if (handle() === "") return null;
    if (!isValidBookHandle(handle())) return "invalid";
    const normalizedHandle = normalizeBookHandle(handle());
    if (normalizedHandle === "") return null;
    if (normalizedHandle === initial) return "no-change";
    const result = await fetchBookByHandle(normalizedHandle);
    return result.mapOr("unknown", book =>
      book == null ? "available" : "unavailable",
    );
  });

  const status = (): BookHandleStatus | null =>
    isPending(asyncStatus) ? "loading" : asyncStatus();

  return [
    handle,
    status,
    handle => {
      setHandle(handle);
    },
  ];
};
