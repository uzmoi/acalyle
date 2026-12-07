import { Intersection } from "@acalyle/ui";
import { style } from "asarina";
import { type Component, For } from "solid-js";
import type { Book } from "#/entities/book";
import { $noteConnection } from "#/features/search-notes";
import { useConnection } from "#/shared/graphql";
import { rebrand } from "#/shared/utils";
import { NoteWarpListItem } from "./wrap-list-item";

export const NoteWarpList: Component<{
  book: Book;
  query: string;
}> = props => {
  const connection = useConnection(() =>
    $noteConnection(props.book.id, props.query),
  );

  const onIntersection = (entry: IntersectionObserverEntry): void => {
    if (entry.isIntersecting) {
      void $noteConnection(props.book.id, props.query).loadNextPage();
    }
  };

  return (
    <div>
      <div
        class={[
          ":uno: grid gap-y-4 gap-x-5 grid-auto-rows-48",
          style({
            gridTemplateColumns: "repeat(auto-fill, minmax(24em, 1fr))",
          }),
        ]}
      >
        <For each={connection().nodeIds}>
          {noteId => (
            <NoteWarpListItem book={props.book} noteId={rebrand(noteId)} />
          )}
        </For>
      </div>
      <Intersection onIntersection={onIntersection} rootMargin="25% 0px" />
    </div>
  );
};
