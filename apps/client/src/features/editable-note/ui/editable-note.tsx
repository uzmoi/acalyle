import { Button, Popover } from "@acalyle/ui";
import { BookOpenTextIcon, EllipsisIcon, PencilLineIcon } from "@lucide/solid";
import { type Component, createSignal } from "solid-js";
import type { BookId } from "#/entities/book";
import type { Note } from "#/entities/note";
import { NoteActionList } from "#/features/note-action";
import { saveNoteContents } from "../model/save";
import { NoteContentsEditor } from "./note-contents-editor";
import { NoteContentsView } from "./note-contents-view";

export const EditableNote: Component<{
  bookId: BookId;
  note: Note;
}> = props => {
  const [isRawText, setIsRawText] = createSignal(false);

  const toggleIsRawText = (): void => {
    setIsRawText(!isRawText());
  };

  return (
    <article data-note-id={props.note.id}>
      <header class=":uno: flex gap-2 items-center">
        <div class=":uno: flex-1" />
        <Button
          onClick={toggleIsRawText}
          class=":uno: p-2 rounded text-4 line-height-4 b-none"
        >
          {isRawText() ?
            <BookOpenTextIcon class=":uno: align-top">
              <title>preview</title>
            </BookOpenTextIcon>
          : <PencilLineIcon class=":uno: align-top">
              <title>edit</title>
            </PencilLineIcon>
          }
        </Button>
        <Popover>
          <Popover.Button
            aria-haspopup="true"
            class=":uno: p-2 rounded text-4 line-height-4 b-none"
          >
            <EllipsisIcon class=":uno: align-top">
              <title>note actions</title>
            </EllipsisIcon>
          </Popover.Button>
          <Popover.Content
            closeOnClick
            class=":uno: right-0 top-[calc(100%+0.5rem)] overflow-hidden ws-nowrap"
          >
            <NoteActionList noteIds={new Set([props.note.id])} />
          </Popover.Content>
        </Popover>
      </header>

      {isRawText() ?
        <NoteContentsEditor
          initialValue={props.note.contents}
          onChange={contents => {
            saveNoteContents(props.note.id, contents);
          }}
        />
      : <NoteContentsView contents={props.note.contents} />}
    </article>
  );
};
