import type { ComponentProps } from "@solidjs/web";
import { style } from "asarina";
import { type Component, omit } from "solid-js";
import { vars } from "../theme";
import type { Omit } from "../types";

export interface AlertProps extends Omit<ComponentProps<"div">, "role"> {
  type: "error" | "warning" | "success";
}

export const Alert: Component<AlertProps> = props => {
  const rest = omit(props, "type", "class");

  return (
    <div
      {...rest}
      role="alert"
      data-alert={props.type}
      class={[
        style({
          padding: "0.75em 1.25em",
          border: "1px solid var(--alert-color)",
          borderRadius: vars.radius.block,
          '&[data-alert="error"]': {
            "--alert-color": vars.color.danger,
          },
          '&[data-alert="warning"]': {
            "--alert-color": vars.color.warning,
          },
          '&[data-alert="success"]': {
            "--alert-color": vars.color.success,
          },
        }),
        props.class,
      ]}
    />
  );
};
