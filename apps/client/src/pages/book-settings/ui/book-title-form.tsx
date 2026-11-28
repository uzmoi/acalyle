import { Button } from "@acalyle/ui";
import { type Component, createSignal } from "solid-js";
import type { BookId } from "#/entities/book";
import { TitleField } from "#/features/book-form";
import { submit } from "#/shared/utils";
import { changeBookTitle } from "../model";

export const BookTitleForm: Component<{
  bookId: BookId;
  currentTitle: string;
}> = props => {
  const [title, setTitle] = createSignal(() => props.currentTitle);

  const action = async (): Promise<void> => {
    await changeBookTitle(props.bookId, title());
  };

  return (
    <form onSubmit={submit(action)} class=":uno: flex items-end gap-4">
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
