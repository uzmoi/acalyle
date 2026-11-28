import { List, TextInput } from "@acalyle/ui";
import { isNotNil } from "es-toolkit";
import { type Component, For, createSignal } from "solid-js";
import type { Book } from "#/entities/book";
import { type NoteId, useNote } from "#/entities/note";
import { type Tag, parseTag } from "#/entities/tag";
import { complementNoteTag } from "../model/complement";

export const TagUpsertForm: Component<{
  book: Book;
  noteId: NoteId;
  onUpsert?: (tag: Tag) => void;
}> = props => {
  const [tag, setTag] = createSignal("");

  const note = useNote(() => props.noteId);

  const candidate = (): string[] =>
    complementNoteTag(tag(), {
      // 補完から除外するタグを指定。propがあるタグは書き換えをする可能性があるので含めない（==補完に含める）
      tagsOnTargetNote: new Set(
        note()
          .tags.map(parseTag)
          .filter(isNotNil)
          .filter(tag => tag.prop == null)
          .map(tag => tag.symbol),
      ),
      tagSymbolsInBook: [], // TODO: どこかで取得する。
    });

  return (
    // TODO: react-selectとか使う
    <form>
      {/* FIXME: markuplint の警告を消すための label でしかない */}
      <label for="TagUpsertForm" class=":uno: hidden">
        Input
      </label>
      <TextInput
        id="TagUpsertForm"
        value={tag()}
        onValueChange={value => {
          setTag(value);
        }}
        onBlur={() => {
          props.onUpsert?.(tag() as Tag);
        }}
      />
      <List role="listbox">
        <For each={candidate()} keyed={false}>
          {candidate => (
            <List.Item role="option" data-value={candidate()}>
              {candidate()}
            </List.Item>
          )}
        </For>
      </List>
    </form>
  );
};
