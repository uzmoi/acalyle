import { noop } from "es-toolkit";
import { createMemo } from "solid-js";
import { mocked } from "storybook/test";
import preview from "#.storybook/preview";
import { createRandomBook, dummyBook } from "#/entities/book/dev";
import type { NoteId } from "#/entities/note";
import { createRandomNote } from "#/entities/note/dev";
import { NotePage } from "./page";

const meta = preview.meta({
  title: "pages/note",
  component: NotePage,
  parameters: { layout: "fullscreen" },
  async beforeEach() {
    const { useNote } = await import("#/entities/note");
    const note = createRandomNote();
    mocked(useNote).mockImplementation(id => {
      if (id() === "id-loading") {
        return createMemo(() => new Promise(noop));
      }
      if (id() === "id-error") {
        throw new Error("mock");
      }
      return () => note;
    });
  },
});

export const Default = meta.story({
  loaders: () => ({
    args: { book: createRandomBook() },
  }),
  args: {
    book: dummyBook,
    noteId: "id-default" as NoteId,
  },
});

export const Loading = Default.extend({
  args: { noteId: "id-loading" as NoteId },
});

export const LoadingError = Default.extend({
  args: { noteId: "id-error" as NoteId },
});
