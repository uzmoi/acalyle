import { BookPlusIcon } from "@lucide/solid";
import { type Component, Errored, Loading } from "solid-js";
import { Link } from "#/shared/ui";
import { Alert } from "#/widgets/alert";
import { BookShelfSkeleton } from "#/widgets/book-shelf";
import type { BooksPage as IBooksPage } from "../api";
import { BOOKS_PER_PAGE } from "../model";
import { BooksPage } from "./books-page";
import { SearchBar } from "./search-bar";

export const BookListPage: Component<{
  query?: string | undefined;
  fetchingPage: Promise<IBooksPage>;
}> = props => {
  return (
    <main class=":uno: mx-auto max-w-screen-xl px-8 py-4">
      <div class=":uno: mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <SearchBar initialQuery={props.query} />
        <Link to="/books/new" button>
          <BookPlusIcon />
          <span class=":uno: ml-1">New</span>
        </Link>
      </div>
      <Errored
        fallback={error => (
          <Alert title="本の一覧を取得できませんでした。" error={error} />
        )}
      >
        <Loading fallback={<BookShelfSkeleton count={BOOKS_PER_PAGE} />}>
          <BooksPage query={props.query} fetchingPage={props.fetchingPage} />
        </Loading>
      </Errored>
    </main>
  );
};
