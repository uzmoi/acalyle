import { Button, List } from "@acalyle/ui";
import { SquarePenIcon, XIcon } from "@lucide/solid";
import { style } from "asarina";
import { type Component, For, Show } from "solid-js";
import type { Book } from "#/entities/book";
import { type NoteId, TagList } from "#/entities/note";
import { type Tag, tagToString } from "#/entities/tag";
import { tth } from "#/entities/theme";
import { useEditableTags } from "../model/hook";
import { TagUpsertForm } from "./tag-upsert-form";

// TODO: 編集中にタグリストをクリックしてTagUpsertFormに反映させる。
// TODO: symbolが一致するタグがあったら一致するタグをハイライトする。

export const EditableTags: Component<{
  book: Book;
  noteId: NoteId;
  tags: readonly Tag[];
}> = props => {
  const [state, { start, end, upsertTag, removeTag }] = useEditableTags();

  const onOpen = (): void => {
    start(props.tags);
  };
  const onClose = (): void => {
    end(props.noteId, props.tags);
  };

  return (
    // IDEA: Popoverかmodal使う？
    <div class=":uno: relative">
      <Show
        when={state()}
        fallback={<TagList tags={props.tags} class=":uno: inline-block" />}
      >
        {state => (
          <List class=":uno: inline-block">
            <For each={state().tags} keyed={tag => tag.symbol}>
              {tag => (
                <List.Item class=":uno: inline-block px-0.5">
                  <span>{tagToString(tag())}</span>
                  <Button
                    onClick={() => {
                      removeTag(tag().symbol);
                    }}
                    unstyled
                  >
                    <XIcon>
                      <title>Remove</title>
                    </XIcon>
                  </Button>
                </List.Item>
              )}
            </For>
          </List>
        )}
      </Show>
      {state() == null && (
        <Button unstyled onClick={onOpen}>
          <SquarePenIcon>
            <title>Edit</title>
          </SquarePenIcon>
        </Button>
      )}
      {state() != null && (
        <div
          class={[
            ":uno: absolute top-[calc(100%+0.5em)] px-3 py-2 rounded-4",
            style(tth.style("note-bg")),
          ]}
        >
          <TagUpsertForm
            book={props.book}
            noteId={props.noteId}
            onUpsert={upsertTag}
          />
          <Button onClick={onClose}>save</Button>
        </div>
      )}
    </div>
  );
};
