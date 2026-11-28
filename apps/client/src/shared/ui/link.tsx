import { base, theme } from "@acalyle/ui";
import { type UseLinkPropsOptions, useLinkProps } from "@tanstack/solid-router";
import { style } from "asarina";
import type { Component } from "solid-js";
import { tth } from "#/entities/theme";

export interface LinkProps extends UseLinkPropsOptions {
  target?: React.HTMLAttributeAnchorTarget;
  button?: boolean;
}

export const Link: Component<LinkProps> = props => {
  const linkProps = useLinkProps(props);

  // if ("disabled" in props) delete props.disabled;

  const buttonStyle = style({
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
    "&:not(:any-link)": {
      color: theme("control:disabled-text"),
      background: theme("control:disabled-bg"),
      borderColor: theme("control:disabled-outline"),
      cursor: "not-allowed",
    },
  });

  return (
    <a
      {...linkProps}
      class={[
        ":uno: text-inherit",
        style({ "&:not(:any-link)": tth.style("ui-muted-text") }),
        props.button && [base, buttonStyle],
        props.class,
      ]}
    >
      {props.children}
    </a>
  );
};
