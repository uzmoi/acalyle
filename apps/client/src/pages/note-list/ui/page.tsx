import { type Component, createDeferred, createSignal } from "solid-js";
import type { Book } from "#/entities/book";
import { NoteCreateButton } from "#/features/create-note";
import { NoteModalContainer } from "#/features/note-modal";
import { SearchBox } from "#/features/search-notes";
import { BookPagesHeader } from "#/widgets/book-pages-header";
import { NoteWarpList } from "./warp-list";

export const NoteListPage: Component<{
  book: Book;
}> = props => {
  const [query, setQuery] = createSignal("");
  const deferredQuery = createDeferred(query);

  return (
    <main class=":uno: mx-auto max-w-screen-xl px-8 py-4">
      <BookPagesHeader book={props.book} />
      <div class=":uno: my-4">
        <SearchBox
          bookId={props.book.id}
          query={query()}
          setQuery={query => {
            setQuery(query);
          }}
        />
        <NoteCreateButton book={props.book} />
      </div>
      <NoteWarpList book={props.book} query={`-@relate:* ${deferredQuery()}`} />
      <NoteModalContainer />
    </main>
  );
};
