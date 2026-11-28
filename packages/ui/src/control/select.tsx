import type { ComponentProps, JSX } from "@solidjs/web";
import { style } from "asarina";
import { type Component, omit } from "solid-js";
import { theme } from "../theme";
import { base, reset } from "./base";

export interface SelectProps extends ComponentProps<"select"> {
  unstyled?: boolean;
  onChange?: JSX.ChangeEventHandler<HTMLSelectElement, Event>;
  onValueChange?: (value: string) => void;
}

export const Select: Component<SelectProps> & {
  Group: SelectOptionGroupComponent;
  Option: SelectOptionComponent;
} = props => {
  const rest = omit(props, "unstyled", "onChange", "onValueChange", "class");

  const onChange: JSX.ChangeEventHandler<HTMLSelectElement, Event> = event => {
    props.onChange?.(event);
    props.onValueChange?.(event.target.value);
  };

  return (
    <select
      {...rest}
      onChange={onChange}
      class={[reset, !props.unstyled && base, props.class]}
    />
  );
};

type SelectOptionGroupComponent = Component<ComponentProps<"optgroup">>;
Select.Group = props => {
  return <optgroup {...props} />;
};

type SelectOptionComponent = Component<ComponentProps<"option">>;
Select.Option = props => {
  const rest = omit(props, "class");

  return (
    <option
      {...rest}
      class={[style({ backgroundColor: theme("control-bg") }), props.class]}
    />
  );
};
