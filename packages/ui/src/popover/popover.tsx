import type { ComponentProps, JSX } from "@solidjs/web";
import { style } from "asarina";
import { timeout } from "emnorst";
import { onSet } from "nanostores";
import {
  type Component,
  createContext,
  createEffect,
  omit,
  useContext,
} from "solid-js";
import { useTransitionStatus } from "../base/use-transition-status";
import { Button } from "../control/button";
import { theme } from "../theme";
import type { Omit } from "../types";
import { $popover, useStore } from "./store";

const PopoverIdContext = createContext<string>();

export interface PopoverProps extends ComponentProps<"div"> {
  onOpen?: () => void;
  onClose?: () => void;
}

export const Popover: Component<PopoverProps> & {
  Button: typeof PopoverButton;
  Content: typeof PopoverContent;
} = props => {
  const rest = omit(props, "class", "onOpen", "onClose", "children");

  // oxlint-disable-next-line no-magic-numbers
  const popoverId = `popover-${Math.random().toString(32).slice(2)}`;

  createEffect(
    () => [props.onOpen, props.onClose],
    ([onOpen, onClose]) => {
      if (onOpen == null && onClose == null) return;

      return onSet($popover, ({ newValue: openedPopoverId }) => {
        const prevPopoverId = $popover.get();

        if (prevPopoverId !== popoverId && openedPopoverId === popoverId) {
          onOpen?.();
        }

        if (prevPopoverId === popoverId && openedPopoverId !== popoverId) {
          onClose?.();
        }
      });
    },
  );

  return (
    <div {...rest} class={[style({ position: "relative" }), props.class]}>
      <PopoverIdContext value={popoverId}>{props.children}</PopoverIdContext>
    </div>
  );
};

export interface PopoverButtonProps extends Omit<
  ComponentProps<typeof Button>,
  "aria-expanded" | "aria-controls"
> {
  onClick?: JSX.EventHandler<HTMLButtonElement, MouseEvent>;
}

const PopoverButton: Component<PopoverButtonProps> = props => {
  const popoverId = useContext(PopoverIdContext);
  const openedPopoverId = useStore($popover);
  const isOpen = (): boolean => popoverId === openedPopoverId();

  const onClick: JSX.EventHandler<HTMLButtonElement, MouseEvent> = (
    event,
  ): void => {
    event.stopPropagation();
    props.onClick?.(event);
    $popover.set($popover.get() === popoverId ? null : (popoverId ?? null));
  };

  return (
    <Button
      {...props}
      aria-expanded={`${isOpen()}`}
      aria-controls={popoverId}
      onClick={onClick}
    />
  );
};

Popover.Button = PopoverButton;

const TRANSITION_DURATION = 200;
const transition = (): Promise<void> => timeout(TRANSITION_DURATION);

export interface PopoverContentProps extends Omit<ComponentProps<"div">, "id"> {
  closeOnClick?: boolean;
  onClick?: JSX.EventHandler<HTMLDivElement, MouseEvent>;
}

const PopoverContent: Component<PopoverContentProps> = props => {
  const rest = omit(props, "class", "closeOnClick", "onClick", "children");
  const popoverId = useContext(PopoverIdContext);
  const openedPopoverId = useStore($popover);
  const isOpen = (): boolean => popoverId === openedPopoverId();
  const status = useTransitionStatus({ show: isOpen, transition });

  const onClick: JSX.EventHandler<HTMLDivElement, MouseEvent> = event => {
    if (!props.closeOnClick) {
      event.stopPropagation();
    }
    props.onClick?.(event);
  };

  return (
    <div
      {...rest}
      id={popoverId}
      data-open={`${isOpen()}`}
      data-status={status()}
      class={[
        style({
          position: "absolute",
          background: theme("paper-bg"),
          border: `1px solid ${theme("paper-outline")}`,
          borderRadius: theme("paper-radius"),
          boxShadow: `2px 2px 12px ${theme("paper-shadow")}`,
          transition: `opacity ${TRANSITION_DURATION}ms`,
          '&[data-open="false"]': { opacity: 0 },
          '&[data-status="exited"]': { visibility: "hidden" },
        }),
        props.class,
      ]}
      onClick={onClick}
    >
      {status() === "exited" || props.children}
    </div>
  );
};

Popover.Content = PopoverContent;
