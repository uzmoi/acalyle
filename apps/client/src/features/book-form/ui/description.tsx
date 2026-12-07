import { TextInput } from "@acalyle/ui";
import { style } from "asarina";
import type { Component } from "solid-js";
import { tth } from "#/entities/theme";
import { MAX_DESCRIPTION_LENGTH } from "../model/validation";

export const DescriptionField: Component<{
  value: string;
  onChange: (description: string) => void;
}> = props => {
  // oxlint-disable-next-line typescript/no-misused-spread
  const descriptionLength = (): number => [...props.value].length; // code points length
  const id = "book_description_field";

  return (
    // FIXME: ここに flex-grow あるのよくない。
    <div class=":uno: flex-grow line-height-none">
      <label for={id} class=":uno: mb-1 inline-block text-sm font-bold">
        Description
      </label>
      <TextInput
        id={id}
        class=":uno: w-full"
        aria-invalid={`${descriptionLength() > MAX_DESCRIPTION_LENGTH}`}
        value={props.value}
        onValueChange={props.onChange}
      />
      <p
        class={[
          ":uno: mt-1 text-xs [[aria-invalid=true]+&]:text-red",
          style(tth.style("ui-muted-text")),
        ]}
      >
        {descriptionLength()} / {MAX_DESCRIPTION_LENGTH} 文字
      </p>
    </div>
  );
};
