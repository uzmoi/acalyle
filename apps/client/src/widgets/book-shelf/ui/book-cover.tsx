import { style } from "asarina";
import { type Component, Show } from "solid-js";
import { type Book, BookThumbnail, bookRefOf } from "#/entities/book";
import { tth } from "#/entities/theme";
import { Link } from "#/shared/ui";

export const BookCover: Component<{
  book: Book;
}> = props => {
  return (
    <div
      data-book-id={props.book.id}
      data-book-handle={props.book.handle}
      class={[
        ":uno: relative h-24 flex rounded-2",
        style(tth.style("book-cover-bg", "book-cover-text")),
      ]}
    >
      <div
        class={[
          ":uno: flex-1 overflow-hidden px-4 py-2 rounded-l-2",
          style({ border: tth("1px solid $ui-border") }),
        ]}
      >
        <div>
          <Show when={props.book.handle}>
            {handle => (
              <p
                class={[
                  ":uno: truncate text-xs font-mono",
                  style(tth.style("ui-muted-text")),
                ]}
              >
                {handle()}
              </p>
            )}
          </Show>
        </div>
        <p class=":uno: truncate text-xl">
          <Link
            to="/books/$bookRef"
            params={{ bookRef: bookRefOf(props.book) }}
            class={[
              ":uno: decoration-none outline-none before:absolute before:inset-0 before:content-empty before:rounded-2",
              style({
                "&::before": {
                  transition: "outline-color 150ms",
                  outline: "2px solid transparent",
                },
                "&:hover::before, &:focus-visible::before": {
                  outlineColor: "#4dd4",
                },
              }),
            ]}
          >
            {props.book.title}
          </Link>
        </p>
        <hr
          class={[
            ":uno: border-none my-2",
            style({ borderTop: tth("1px solid $ui-border") }),
          ]}
        />
        <p
          class={[":uno: truncate text-xs", style(tth.style("ui-muted-text"))]}
        >
          {props.book.description}
        </p>
      </div>
      <BookThumbnail
        thumbnail={props.book.thumbnail}
        class=":uno: flex-none rounded-r-2"
      />
    </div>
  );
};
