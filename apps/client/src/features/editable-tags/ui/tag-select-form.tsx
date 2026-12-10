import { TextInput } from "@acalyle/ui";
import { type Component, createSignal, createUniqueId } from "solid-js";
import type { BookId } from "#/entities/book";
import type { TagSymbol } from "#/entities/tag";
import { TagSelectList } from "./tag-select-list";

const focus = (el: HTMLElement | null): void => {
  el?.focus();
};

export const TagSelectForm: Component<{
  bookId: BookId;
  selection: ReadonlySet<TagSymbol>;
  addTag: (tag: TagSymbol) => void;
  removeTag: (tag: TagSymbol) => void;
}> = props => {
  const id = createUniqueId();

  const [query, setQuery] = createSignal("");

  return (
    <div class=":uno: line-height-none">
      <div class=":uno: b b-b-zinc-600 b-b-solid p-1">
        <label for={id} class=":uno: px-1 text-xs">
          タグ検索
        </label>
        <TextInput
          ref={focus}
          id={id}
          value={query()}
          onValueChange={query => {
            setQuery(query);
          }}
          class=":uno: mt-1"
        />
      </div>
      <TagSelectList
        bookId={props.bookId}
        query={query()}
        selection={props.selection}
        addTag={props.addTag}
        removeTag={props.removeTag}
      />
    </div>
  );
};
