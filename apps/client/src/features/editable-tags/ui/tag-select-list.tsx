import { List } from "@acalyle/ui";
import { type Component, For, Show, createUniqueId } from "solid-js";
import type { BookId } from "#/entities/book";
import { Tag, type TagSymbol } from "#/entities/tag";
import { useFilteredTags } from "../model/use-filtered-tags";

export const TagSelectList: Component<{
  bookId: BookId;
  query: string;
  selection: ReadonlySet<TagSymbol>;
  addTag: (tag: TagSymbol) => void;
  removeTag: (tag: TagSymbol) => void;
}> = props => {
  const id = createUniqueId();

  const tags = useFilteredTags(
    () => props.bookId,
    () => props.query,
  );

  return (
    <Show
      when={tags().length > 0}
      fallback={
        <div class=":uno: p-2 text-center text-sm">タグが見つかりません。</div>
      }
    >
      <List class=":uno: max-h-sm overflow-y-auto">
        <For each={tags()} keyed={tag => tag.symbol}>
          {tag => (
            <List.Item class=":uno: relative select-none px-2 py-1 has-focus-visible:bg-zinc-700 hover:bg-zinc-700">
              {/* TODO: <Checkbox /> として切り出す */}
              <input
                type="checkbox"
                id={id + tag().symbol}
                class=":uno: before:(absolute inset-0 cursor-pointer content-empty)"
                checked={props.selection.has(tag().symbol)}
                onChange={event => {
                  if (event.target.checked) {
                    props.addTag(tag().symbol);
                  } else {
                    props.removeTag(tag().symbol);
                  }
                }}
              />
              <label for={id + tag().symbol} class=":uno: ml-2">
                <Tag tag={tag().symbol} />
              </label>
              <p class=":uno: text-xs text-gray">{tag().description}</p>
            </List.Item>
          )}
        </For>
      </List>
    </Show>
  );
};
