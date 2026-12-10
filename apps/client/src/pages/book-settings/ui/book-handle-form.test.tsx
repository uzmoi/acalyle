import { render, screen } from "@solidjs/testing-library";
import { useNavigate } from "@tanstack/solid-router";
import { userEvent } from "@testing-library/user-event";
import { Ok } from "@uzmoi/ut/fp";
import { expect, test, vi } from "vitest";
import { type BookId, fetchBookByHandle } from "#/entities/book";
import { confirm } from "#/features/dialog";
import { changeBookHandle } from "../model";
import { BookHandleForm } from "./book-handle-form";

vi.mock(import("@tanstack/solid-router"));
vi.mock(import("#/entities/book"));
vi.mock(import("#/features/dialog"));
vi.mock(import("../model"), { spy: true });

test("submit", async () => {
  const bookId = "<book-id>" as BookId;
  vi.mocked(fetchBookByHandle).mockResolvedValue(Ok(null));
  vi.mocked(confirm).mockResolvedValue(true);
  vi.mocked(changeBookHandle).mockResolvedValue(void 0);
  const navigate = vi.fn<(opts: object) => Promise<void>>();
  vi.mocked(useNavigate).mockReturnValue(navigate);

  render(() => <BookHandleForm bookId={bookId} currentHandle={null} />);

  await userEvent.type(screen.getByRole("textbox"), "hoge");
  await userEvent.click(screen.getByRole("button"));

  expect(changeBookHandle).toHaveBeenCalledWith(bookId, "hoge");
  expect(navigate).toHaveBeenCalledWith({
    to: "/books/$bookRef/settings",
    params: { bookRef: "hoge" },
  });
});
