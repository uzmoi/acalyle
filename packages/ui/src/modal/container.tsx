import type { JSX } from "@solidjs/web";
import { style } from "asarina";
import { type Element, Show, untrack } from "solid-js";
import { theme } from "../theme";
import { useModalContainer } from "./hook";
import type { Modal } from "./modal";

export interface ModalContainerProps<T> {
  modal: Modal<T, unknown>;
  render: (data: NoInfer<T>) => Element;
  class?: JSX.ClassValue;
  onClickBackdrop?: JSX.EventHandler<HTMLDivElement, MouseEvent>;
}

const TRANSITION_DURATION = 200;

export const ModalContainer = <T,>(
  props: ModalContainerProps<T>,
): Element | null => {
  const onClickBackdrop: JSX.EventHandler<HTMLDivElement, MouseEvent> = (
    event,
  ): void => {
    if (event.target !== event.currentTarget) return;
    props.onClickBackdrop?.(event);
    if (event.defaultPrevented) return;
    void props.modal.close();
  };

  const [state, status] = useModalContainer(untrack(() => props.modal));

  return (
    <div
      data-modal-status={status()}
      class={[
        style({
          position: "fixed",
          inset: 0,
          background: theme("modal-backdrop"),
          backdropFilter: "blur(1px)",
          transition: `opacity ${TRANSITION_DURATION}ms`,
          opacity: 0,
          '&[data-modal-status="open"]': {
            opacity: 1,
          },
          '&[data-modal-status="closed"]': {
            visibility: "hidden",
          },
        }),
        props.class,
      ]}
      data-testid="modal_backdrop"
      onClick={onClickBackdrop}
    >
      <Show when={state()}>{state => props.render(state().data)}</Show>
    </div>
  );
};
