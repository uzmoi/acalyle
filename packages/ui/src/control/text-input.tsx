import type { ComponentProps, JSX } from "@solidjs/web";
import { type Component, omit } from "solid-js";
import type { Omit } from "../types";
import { base, reset } from "./base";

// prettier-ignore
type OmitPropNames = (
  // overridden
  | "autocomplete"
  | "autocapitalize"
  | "autocorrect"
  | "spellcheck"
  // numeric
  | "min"
  | "max"
  | "step"
  // type="checkbox", type="radio"
  | "checked"
  | "defaultChecked"
  // type="file"
  | "accept"
  | "capture"
  | "multiple"
  // type="image"
  | "src"
  | "alt"
  | "width"
  | "height"
  // type="image", type="submit"
  | "formaction"
  | "formenctype"
  | "formmethod"
  | "formnovalidate"
  | "formtarget"
);

export interface TextInputProps extends Omit<
  ComponentProps<"input">,
  OmitPropNames
> {
  type?: "text" | "search" | "password" | "url" | "email" | "tel";
  unstyled?: boolean;
  value?: string;
  defaultValue?: string;
  onInput?: JSX.InputEventHandler<HTMLInputElement, InputEvent>;
  onValueChange?: (value: string) => void;
  /** @deprecated */
  maxLength?: number;
}

export const TextInput: Component<TextInputProps> = props => {
  const rest = omit(props, "unstyled", "onInput", "onValueChange", "class");

  const onInput: JSX.InputEventHandler<
    HTMLInputElement,
    InputEvent
  > = event => {
    props.onInput?.(event);
    props.onValueChange?.(event.target.value);
  };

  return (
    <input
      onInput={onInput}
      type="text"
      class={[reset, !props.unstyled && base, props.class]}
      autocomplete="off"
      autocapitalize="off"
      autocorrect="off"
      spellcheck="false"
      {...rest}
    />
  );
};
