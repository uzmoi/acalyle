import type { Component } from "solid-js";
import { type Book, BookThumbnail, bookRefOf } from "#/entities/book";
import { Link } from "#/shared/ui";

export const BookPagesHeader: Component<{
  book: Book;
}> = props => {
  return (
    <header class=":uno: flex gap-4 items-center">
      <BookThumbnail
        thumbnail={props.book.thumbnail}
        class=":uno: size-14 rounded-2"
      />
      <div>
        <h2 class=":uno: text-2xl">
          <Link
            to="/books/$bookRef"
            params={{ bookRef: bookRefOf(props.book) }}
            class=":uno: decoration-none"
          >
            {props.book.title}
          </Link>
        </h2>
        <p class=":uno: text-xs text-gray">{props.book.description}</p>
      </div>
    </header>
  );
};
