import { Button } from "@acalyle/ui";
import { type Component, createSignal } from "solid-js";
import type { BookId } from "#/entities/book";
import { DescriptionField, MAX_DESCRIPTION_LENGTH } from "#/features/book-form";
import { changeBookDescription } from "../model";

export const BookDescriptionForm: Component<{
  bookId: BookId;
  currentDescription: string;
}> = props => {
  const [description, setDescription] = createSignal(
    () => props.currentDescription,
  );

  const onSubmit = (event: SubmitEvent): void => {
    event.preventDefault();
    void changeBookDescription(props.bookId, description());
  };

  return (
    <form onSubmit={onSubmit} class=":uno: flex items-end gap-4">
      <DescriptionField
        value={description()}
        onChange={description => {
          setDescription(description);
        }}
      />
      <Button
        type="submit"
        class=":uno: mb-5"
        disabled={description().length > MAX_DESCRIPTION_LENGTH}
      >
        Change
      </Button>
    </form>
  );
};
