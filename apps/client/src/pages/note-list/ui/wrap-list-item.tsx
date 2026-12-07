import { visuallyHidden } from "@acalyle/ui";
import type { JSX } from "@solidjs/web";
import { style } from "asarina";
import type { Component } from "solid-js";
import { type Book, bookRefOf } from "#/entities/book";
import { type NoteId, TagList, useNote } from "#/entities/note";
import { tth } from "#/entities/theme";
import { openNoteInModal } from "#/features/note-modal";
import { Link } from "#/shared/ui";
import { NoteContents } from "~/entities/note/ui/contents";

export const NoteWarpListItem: Component<{
  book: Book;
  noteId: NoteId;
}> = props => {
  const note = useNote(() => props.noteId);

  const onClickLink: JSX.EventHandler<HTMLAnchorElement, MouseEvent> = (
    event,
  ): void => {
    // NOTE: noscript環境でなるべく正しく動くようにLinkのままpreventDefaultしている。
    // これが本当正しいのかはわからない。
    event.preventDefault();
    void openNoteInModal(bookRefOf(props.book), props.book.id, props.noteId);
  };

  return (
    <article
      data-note-id={props.noteId}
      class={[
        ":uno: relative overflow-hidden rounded p-2",
        style({
          ...tth.style("note-bg", "note-text"),
          border: tth("1px solid $ui-border"),
        }),
      ]}
    >
      <Link
        to="/books/$bookRef/$noteId"
        params={{ bookRef: bookRefOf(props.book), noteId: props.noteId }}
        onClick={onClickLink}
        class=":uno: absolute inset-0"
      >
        <span class={visuallyHidden}>Open note.</span>
      </Link>
      <NoteContents contents={note().contents} />
      <TagList tags={note().tags} class=":uno: absolute pos-bottom-1 mx-2" />
    </article>
  );
};
