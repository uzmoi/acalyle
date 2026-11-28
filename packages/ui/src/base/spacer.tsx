import type { ComponentProps } from "@solidjs/web";
import { type Component, omit } from "solid-js";

export interface SpacerProps extends ComponentProps<"div"> {
  size?: number | string;
  axis?: "horizontal" | "vertical";
}

export const Spacer: Component<SpacerProps> = props => {
  const rest = omit(props, "size", "axis");

  const axis = (): "horizontal" | "vertical" => props.axis ?? "vertical";
  const size = (): string | undefined =>
    typeof props.size === "number" ? `${props.size}px` : props.size;

  return (
    <div
      style={
        axis() === "vertical" ?
          { height: size() }
        : { width: size(), display: "inline-block" }
      }
      data-space-axis={axis()}
      {...rest}
    />
  );
};
