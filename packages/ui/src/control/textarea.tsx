import type { ComponentProps, JSX } from "@solidjs/web";
import { style } from "asarina";
import { type Component, omit } from "solid-js";
import { theme } from "../theme";
import { base } from "./base";

const ZeroWidthSpace = "\u200B";

export interface TextAreaProps extends ComponentProps<"textarea"> {
  unstyled?: boolean;
  onChange?: JSX.ChangeEventHandler<HTMLTextAreaElement, Event>;
  onValueChange?: (value: string) => void;
}

export const TextArea: Component<TextAreaProps> = props => {
  const rest = omit(props, "unstyled", "onChange", "onValueChange", "class");

  // oxlint-disable-next-line no-unassigned-vars
  let dummyEl!: HTMLDivElement;

  const onChange: JSX.ChangeEventHandler<
    HTMLTextAreaElement,
    Event
  > = event => {
    if (props.value == null && dummyEl) {
      dummyEl.textContent = event.target.value + ZeroWidthSpace;
    }
    props.onChange?.(event);
    props.onValueChange?.(event.target.value);
  };

  return (
    <div
      class={[
        !props.unstyled && base,
        style({
          position: "relative",
          overflowWrap: "break-word",
          whiteSpace: "pre-wrap",
          "--caret-color": theme("control-text"),
        }),
        props.class,
      ]}
    >
      <textarea
        defaultValue={props.defaultValue}
        onChange={onChange}
        class={[
          style({
            position: "absolute",
            inset: 0,
            padding: "inherit",
            overflow: "hidden",
            backgroundColor: "transparent",
            border: "none",
            outline: "none",
            appearance: "none",
            font: "inherit",
            color: "transparent",
            textAlign: "inherit",
            textIndent: "inherit",
            textTransform: "inherit",
            letterSpacing: "inherit",
            overflowWrap: "inherit",
            whiteSpace: "inherit",
            resize: "none",
            wordSpacing: "inherit",
            caretColor: "var(--caret-color)",
          }),
        ]}
        autocomplete="off"
        autocapitalize="off"
        autocorrect="off"
        spellcheck="false"
        {...rest}
      />
      <div
        ref={dummyEl}
        class={style({
          minHeight: "1em",
          pointerEvents: "none",
          userSelect: "none",
        })}
        aria-hidden="true"
      >
        {props.value ?? props.defaultValue}
        {ZeroWidthSpace}
      </div>
    </div>
  );
};
