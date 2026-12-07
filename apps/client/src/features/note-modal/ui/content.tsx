import { Button } from "@acalyle/ui";
import { MaximizeIcon, XIcon } from "@lucide/solid";
import { style } from "asarina";
import type { Component } from "solid-js";
import { useNote } from "#/entities/note";
import { EditableNote } from "#/features/editable-note";
import { Link } from "#/shared/ui";
import { type NoteModalInput, close } from "../model/modal";

export const NoteModalContent: Component<NoteModalInput> = props => {
  const note = useNote(() => props.noteId);

  return (
    <section class=":uno: h-full flex flex-col flex-nowrap gap-4">
      <header class=":uno: flex flex-[0_0] flex-basis-8 rounded-4 px-3 py-2 align-middle">
        <p class=":uno: flex-auto overflow-hidden text-ellipsis ws-pre">
          Note / <span class=":uno: select-all">{props.noteId}</span>
        </p>
        <div
          class={style({
            flex: "0 0 auto",
            "& + &": { paddingLeft: "0.5em" },
          })}
        >
          <Link
            to="/books/$bookRef/$noteId"
            params={{ bookRef: props.bookRef, noteId: props.noteId }}
            onClick={close}
            aria-label="view on page"
          >
            <MaximizeIcon />
          </Link>
          <Button unstyled onClick={close}>
            <XIcon>
              <title>Close</title>
            </XIcon>
          </Button>
        </div>
      </header>
      <div class=":uno: flex-1 overflow-x-hidden">
        <EditableNote bookId={props.bookId} note={note()} />
      </div>
    </section>
  );
};
