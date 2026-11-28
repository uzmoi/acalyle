import type { Component } from "solid-js";
import type { BookId } from "#/entities/book";
import { type NoteId, useNote } from "#/entities/note";
import { EditableNote } from "#/features/editable-note";

export const Note: Component<{
  bookId: BookId;
  noteId: NoteId;
}> = props => {
  const note = useNote(() => props.noteId);

  return <EditableNote bookId={props.bookId} note={note()} />;
};
