import type { ComponentProps } from "@solidjs/web";
import { style } from "asarina";
import { type Component, omit } from "solid-js";
import { theme } from "../theme";
import { base, reset } from "./base";

export interface ButtonProps extends ComponentProps<"button"> {
  unstyled?: boolean;
}

export const Button: Component<ButtonProps> = props => {
  const rest = omit(props, "unstyled", "class");

  return (
    <button
      type="button"
      class={[
        reset,
        !props.unstyled && base,
        style({
          fontWeight: "bold",
          cursor: "pointer",
          "&:hover": {
            color: theme("control:hover-text"),
            background: theme("control:hover-bg"),
            borderColor: theme("control:hover-outline"),
          },
          "&:active": {
            color: theme("control:active-text"),
            background: theme("control:active-bg"),
            borderColor: theme("control:active-outline"),
          },
          "&:disabled": {
            color: theme("control:disabled-text"),
            background: theme("control:disabled-bg"),
            borderColor: theme("control:disabled-outline"),
            cursor: "not-allowed",
          },
        }),
        props.class,
      ]}
      {...rest}
    />
  );
};
