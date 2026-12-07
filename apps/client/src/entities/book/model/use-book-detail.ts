import { createMemo } from "solid-js";
import { fetchBookDetail } from "../api";
import type { BookDetail, BookId } from "./types";

export const useBookDetail = (
  bookId: () => BookId,
): (() => BookDetail | null) => {
  const result = createMemo(() => fetchBookDetail(bookId()));
  return () => result().unwrap();
};
