import { Button } from "@acalyle/ui";
import { type Component, createSignal } from "solid-js";
import type { BookId } from "#/entities/book";
import { TitleField } from "#/features/book-form";
import { changeBookTitle } from "../model";

export const BookTitleForm: Component<{
  bookId: BookId;
  currentTitle: string;
}> = props => {
  const [title, setTitle] = createSignal(() => props.currentTitle);

  const onSubmit = (event: SubmitEvent): void => {
    event.preventDefault();
    void changeBookTitle(props.bookId, title());
  };

  return (
    <form onSubmit={onSubmit} class=":uno: flex items-end gap-4">
      <TitleField
        value={title()}
        onChange={title => {
          setTitle(title);
        }}
      />
      <Button type="submit">Change</Button>
    </form>
  );
};
