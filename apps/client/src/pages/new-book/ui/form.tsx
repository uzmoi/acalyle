import { Button } from "@acalyle/ui";
import { type Component, createSignal } from "solid-js";
import type { BookRef } from "#/entities/book";
import {
  DescriptionField,
  HandleField,
  MAX_DESCRIPTION_LENGTH,
  TitleField,
  normalizeBookHandle,
  useBookHandleStatus,
} from "#/features/book-form";
import { createBook } from "../model";

export const CreateBookForm: Component<{
  onCreatedBook: (bookRef: BookRef) => Promise<void>;
}> = props => {
  const [title, setTitle] = createSignal("");
  const [handle, status, setHandle] = useBookHandleStatus("");
  const [description, setDescription] = createSignal("");
  // oxlint-disable-next-line typescript/no-misused-spread
  const descriptionLength = (): number => [...description()].length; // code points length

  const onSubmit = (event: SubmitEvent): void => {
    event.preventDefault();
    void createBook(
      normalizeBookHandle(handle()) || null,
      title(),
      description(),
    ).then(bookRef => {
      if (bookRef.ok) {
        void props.onCreatedBook(bookRef.value);
      }
    });
  };

  return (
    <form onSubmit={onSubmit}>
      <h1 class=":uno: text-xl">Create a new book</h1>
      <div class=":uno: my-4 flex flex-col gap-4">
        <TitleField
          value={title()}
          onChange={title => {
            setTitle(title);
          }}
        />
        <HandleField value={handle()} status={status()} onChange={setHandle} />
        <DescriptionField
          value={description()}
          onChange={description => {
            setDescription(description);
          }}
        />
      </div>
      <div class=":uno: text-end">
        <Button
          type="submit"
          class=":uno: bg-green-7"
          disabled={descriptionLength() > MAX_DESCRIPTION_LENGTH}
        >
          Create book
        </Button>
      </div>
    </form>
  );
};
