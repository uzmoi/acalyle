import { Button, ControlGroup, Popover, Spinner } from "@acalyle/ui";
import { ChevronDownIcon } from "@lucide/solid";
import { useNavigate } from "@tanstack/solid-router";
import { style } from "asarina";
import { type Component, Loading } from "solid-js";
import { type Book, bookRefOf } from "~/entities/book";
import { createNote } from "../model/mutation";
import { NoteTemplateSelectList } from "./note-template-select-list";

export const NoteCreateButton: Component<{
  book: Book;
}> = props => {
  const navigate = useNavigate();

  const createNoteFromTemplateOrNone = async (
    templateName?: string,
  ): Promise<void> => {
    const result = await createNote(props.book.id, templateName);
    const noteId = result.unwrap();
    await navigate({
      to: "/books/$bookRef/$noteId",
      params: { bookRef: bookRefOf(props.book), noteId },
    });
  };

  const createNoteWithoutTemplate = (): void => {
    void createNoteFromTemplateOrNone();
  };

  return (
    <Popover class=":uno: inline-block">
      <ControlGroup>
        <Button onClick={createNoteWithoutTemplate}>Add note</Button>
        <Popover.Button aria-haspopup="true">
          <ChevronDownIcon />
        </Popover.Button>
      </ControlGroup>
      <Popover.Content
        class={style({
          top: "calc(100% + 0.5em)",
          right: 0,
          overflow: "hidden",
          minWidth: "8em",
          whiteSpace: "nowrap",
        })}
      >
        <Loading
          fallback={
            <Spinner
              class={[
                ":uno: relative left-50% my-2 text-3",
                style({ translate: "-50%", "--size": "1.5em" }),
              ]}
            />
          }
        >
          <NoteTemplateSelectList
            bookId={props.book.id}
            onSelectTemplate={createNoteFromTemplateOrNone}
          />
        </Loading>
      </Popover.Content>
    </Popover>
  );
};
