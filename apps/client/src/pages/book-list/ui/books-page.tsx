import { ChevronLeftIcon, ChevronRightIcon } from "@lucide/solid";
import { style } from "asarina";
import { type Component, createMemo } from "solid-js";
import { tth } from "#/entities/theme";
import { Link } from "#/shared/ui";
import { BookShelf } from "#/widgets/book-shelf";
import type { BooksPage as IBooksPage } from "../api";

export const BooksPage: Component<{
  query: string | undefined;
  fetchingPage: Promise<IBooksPage>;
}> = props => {
  const page = createMemo(() => props.fetchingPage);

  return (
    <div>
      <BookShelf books={page().books} />
      <div
        class={[
          ":uno: mt flex justify-between pt-1",
          style({ borderTop: tth("1px solid $ui-border") }),
        ]}
      >
        <Link
          to="/books"
          search={{
            query: props.query,
            before: page().pageInfo.startCursor ?? undefined,
          }}
          disabled={!page().pageInfo.hasPreviousPage}
        >
          <ChevronLeftIcon />
          <span class=":uno: ml-1">Prev</span>
        </Link>
        <Link
          to="/books"
          search={{
            query: props.query,
            after: page().pageInfo.endCursor ?? undefined,
          }}
          disabled={!page().pageInfo.hasNextPage}
        >
          <span class=":uno: mr-1">Next</span>
          <ChevronRightIcon />
        </Link>
      </div>
    </div>
  );
};
