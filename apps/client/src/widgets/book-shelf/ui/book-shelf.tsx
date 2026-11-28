import { style } from "asarina";
import { type Component, For } from "solid-js";
import type { Book } from "#/entities/book";
import { BookCover } from "./book-cover";

export const BookShelf: Component<{
  books: readonly Book[];
}> = props => {
  return (
    <div
      class={[
        ":uno: grid gap-x-5 gap-y-3",
        style({ gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))" }),
      ]}
    >
      <For each={props.books} keyed={book => book.id}>
        {book => <BookCover book={book()} />}
      </For>
    </div>
  );
};
