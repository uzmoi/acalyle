import type { JSX } from "@solidjs/web";
import { keyframes, style } from "asarina";
import type { Component } from "solid-js";

const spin = /* #__PURE__ */ keyframes({ to: { transform: "rotate(360deg)" } });

export const Spinner: Component<{
  class?: JSX.ClassValue;
}> = props => {
  return (
    <div
      class={[
        style({
          width: "var(--size)",
          height: "var(--size)",
          border: "solid calc(var(--size) * 0.125)",
          borderColor: "transparent currentcolor",
          borderRadius: "50%",
          animation: `${spin} 1s ease-in-out infinite`,
        }),
        props.class,
      ]}
    />
  );
};
