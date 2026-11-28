import { Undo2Icon } from "@lucide/solid";
import { useNavigate } from "@tanstack/solid-router";
import { style } from "asarina";
import type { Component } from "solid-js";
import { Link } from "#/shared/ui";
import type { BookRef } from "#/entities/book";
import { tth } from "#/entities/theme";
import { CreateBookForm } from "./form";

export const NewBookPage: Component = () => {
  const navigate = useNavigate();

  const onCreatedBook = async (bookRef: BookRef): Promise<void> => {
    await navigate({
      to: "/books/$bookRef",
      params: { bookRef },
    });
  };

  return (
    <div class=":uno: mx-auto w-screen-md px-8 py-4">
      <Link
        to="/books"
        class=":uno: text-sm decoration-none transition-colors hover:text-indigo"
      >
        <Undo2Icon />
        <span class=":uno: ml-1 align-bottom">Return to books</span>
      </Link>
      <hr
        class={[
          ":uno: mb-3 mt-1 border-none",
          style({ borderTop: tth("1px solid $ui-border") }),
        ]}
      />
      <CreateBookForm onCreatedBook={onCreatedBook} />
    </div>
  );
};
