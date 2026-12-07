import type { ComponentProps } from "@solidjs/web";
import { style } from "asarina";
import { type Component, omit } from "solid-js";
import { theme } from "../theme";
import type { Omit } from "../types";
import { Button } from "./button";

export const Menu: Component<ComponentProps<"div">> & {
  Item: typeof MenuItem;
} = props => {
  return <div {...props} role="menu" />;
};

const MenuItem: Component<
  Omit<ComponentProps<typeof Button>, "unstyled">
> = props => {
  const rest = omit(props, "class");

  return (
    <Button
      {...rest}
      role="menuitem"
      unstyled
      class={[
        style({
          display: "block",
          width: "100%",
          padding: "0.25em 1em",
          fontSize: "0.9em",
          fontWeight: "normal",
          textAlign: "start",
          transition: "background-color 200ms, color 200ms",
          "& + &": {
            borderTop: `1px solid ${theme("control-outline")}`,
          },
          "&:enabled:is(:hover, :focus)": {
            backgroundColor: "#fff2",
          },
        }),
        props.class,
      ]}
    />
  );
};

Menu.Item = MenuItem;
