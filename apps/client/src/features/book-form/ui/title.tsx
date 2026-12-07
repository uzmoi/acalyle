import { TextInput } from "@acalyle/ui";
import type { Component } from "solid-js";

export const TitleField: Component<{
  value: string;
  onChange: (title: string) => void;
}> = props => {
  const id = "book_title_field";

  return (
    // FIXME: ここに flex-grow あるのよくない。
    <div class=":uno: flex-grow line-height-none">
      <label for={id} class=":uno: mb-1 inline-block text-sm font-bold">
        Title
        <span class=":uno: ml-2">(required)</span>
      </label>
      <TextInput
        id={id}
        class=":uno: w-full"
        value={props.value}
        onValueChange={props.onChange}
        required
      />
    </div>
  );
};
