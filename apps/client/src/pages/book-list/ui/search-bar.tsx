import { Button, ControlGroup, TextInput, visuallyHidden } from "@acalyle/ui";
import { RefreshCwIcon } from "@lucide/solid";
import { useRouter } from "@tanstack/solid-router";
import { type Component, createUniqueId } from "solid-js";

export const SearchBar: Component<{
  initialQuery?: string | undefined;
}> = props => {
  const router = useRouter();

  const setQuery = (query: string): void => {
    void router.navigate({ to: "/books", search: { query } });
  };

  const refetch = (): void => {
    void router.invalidate();
  };

  const id = createUniqueId();

  return (
    <form
      onSubmit={event => {
        event.preventDefault();
        refetch();
      }}
      class=":uno: flex-1"
    >
      <label for={id} class={visuallyHidden}>
        Search Books
      </label>
      <ControlGroup class=":uno: flex">
        <TextInput
          id={id}
          type="search"
          class=":uno: flex-1"
          placeholder="Find a book"
          defaultValue={props.initialQuery ?? ""}
          onValueChange={setQuery}
        />
        <Button type="submit" class=":uno: p-1">
          <RefreshCwIcon size="1.25em" class=":uno: align-top">
            <title>Refresh</title>
          </RefreshCwIcon>
        </Button>
      </ControlGroup>
    </form>
  );
};
