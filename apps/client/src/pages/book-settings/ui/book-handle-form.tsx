import { Button } from "@acalyle/ui";
import { useNavigate } from "@tanstack/solid-router";
import { type Component, untrack } from "solid-js";
import { type BookHandle, type BookId, bookRefFromId } from "#/entities/book";
import {
  HandleField,
  normalizeBookHandle,
  useBookHandleStatus,
} from "#/features/book-form";
import { confirm } from "#/features/dialog";
import { changeBookHandle } from "../model";

export const BookHandleForm: Component<{
  bookId: BookId;
  currentHandle: BookHandle | null;
}> = props => {
  const navigate = useNavigate();
  const [handle, status, setHandle] = useBookHandleStatus(
    untrack(() => props.currentHandle),
  );

  const onSubmit = (event: SubmitEvent): void => {
    event.preventDefault();
    const normalizedHandle = normalizeBookHandle(handle());
    const message = `book handleを${handle() === "" ? "削除" : `「${normalizedHandle}」に変更`}しますわ。よろしくて？`;
    void confirm(message).then(async ok => {
      if (ok) {
        await changeBookHandle(props.bookId, normalizedHandle || null);
        void navigate({
          to: "/books/$bookRef/settings",
          params: {
            bookRef: normalizedHandle || bookRefFromId(props.bookId),
          },
        });
      }
    });
  };

  return (
    <form onSubmit={onSubmit} class=":uno: flex items-end gap-4">
      <HandleField value={handle()} status={status()} onChange={setHandle} />
      <Button
        type="submit"
        disabled={status() === "invalid" || status() === "unavailable"}
      >
        Change
      </Button>
    </form>
  );
};
