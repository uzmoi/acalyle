import { createFileRoute, notFound, useParams } from "@tanstack/solid-router";
import type { Component } from "solid-js";
import { type BookRef, fetchBookByRef } from "#/entities/book";
import { Link } from "#/shared/ui";

const ErrorComponent: Component = () => {
  const params = useParams({ from: Route.fullPath });

  return (
    <div class=":uno: px-8 py-4 text-center">
      <p>Book {params().bookRef} not found</p>
      <Link to="/books">Return /books</Link>
    </div>
  );
};

export const Route = /* #__PURE__ */ createFileRoute("/books/$bookRef")({
  notFoundComponent: ErrorComponent,
  async loader({ params }) {
    const { bookRef } = params;
    const result = await fetchBookByRef(bookRef as BookRef);
    // FIXME: unwrap
    const book = result.unwrap();
    if (book == null) {
      // oxlint-disable-next-line typescript/only-throw-error
      throw notFound();
    }
    return { book };
  },
});
