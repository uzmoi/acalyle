import { Spacer } from "@acalyle/ui";
import { type Component, Errored, Loading } from "solid-js";
import type { Book } from "#/entities/book";
import type { NoteId } from "#/entities/note";
import { Alert } from "#/widgets/alert";
import { BookPagesHeader } from "#/widgets/book-pages-header";
import { Note } from "./note";

export const NotePage: Component<{
  book: Book;
  noteId: NoteId;
}> = props => {
  return (
    <main class=":uno: mx-auto max-w-screen-xl px-8 py-4">
      <BookPagesHeader book={props.book} />
      <Spacer size={1} axis="horizontal" />
      <Loading>
        <Errored
          fallback={error => (
            <Alert title="ノートを取得できませんでした。" error={error} />
          )}
        >
          <Note bookId={props.book.id} noteId={props.noteId} />
        </Errored>
      </Loading>
    </main>
  );
};
