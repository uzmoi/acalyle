import { renderHook } from "@solidjs/testing-library";
import { Err, Ok } from "@uzmoi/ut/fp";
import { flush } from "solid-js";
import { describe, expect, test, vi } from "vitest";
import { type Book, fetchBookByHandle } from "#/entities/book";
import { useBookHandleStatus } from "./use-book-handle-status";

vi.mock(import("#/entities/book"));

describe("useBookHandleStatus", () => {
  test("no-change", () => {
    const [, status] = renderHook(useBookHandleStatus, [""]).result;

    expect(status()).toBe("no-change");
    expect(fetchBookByHandle).not.toHaveBeenCalled();
  });

  test("invalid", () => {
    const [, status, setHandle] = renderHook(useBookHandleStatus).result;

    flush(() => {
      setHandle("+");
    });

    expect(status()).toBe("invalid");
    expect(fetchBookByHandle).not.toHaveBeenCalled();
  });

  test("unavailable", async () => {
    vi.mocked(fetchBookByHandle).mockResolvedValue(Ok({} as Book));

    const [, status, setHandle] = renderHook(useBookHandleStatus).result;

    flush(() => {
      setHandle("hoge");
    });

    expect(status()).toBe("loading");

    await Promise.resolve();
    await Promise.resolve();

    expect(status()).toBe("unavailable");
  });

  test("available", async () => {
    vi.mocked(fetchBookByHandle).mockResolvedValue(Ok(null));

    const [, status, setHandle] = renderHook(useBookHandleStatus).result;

    flush(() => {
      setHandle("hoge");
    });

    expect(status()).toBe("loading");

    await Promise.resolve();
    await Promise.resolve();

    expect(status()).toBe("available");
  });

  test("unknown", async () => {
    vi.mocked(fetchBookByHandle).mockResolvedValue(
      Err({ name: "NotFoundError" }),
    );

    const [, status, setHandle] = renderHook(useBookHandleStatus).result;

    flush(() => {
      setHandle("hoge");
    });

    expect(status()).toBe("loading");

    await Promise.resolve();
    await Promise.resolve();

    expect(status()).toBe("unknown");
  });
});
