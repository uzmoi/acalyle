import { ModalContainer, center } from "@acalyle/ui";
import { style } from "asarina";
import type { Component, Element } from "solid-js";
import { tth } from "#/entities/theme";
import { type ModalInput, type Modals, modal } from "../model/store";
import { ConfirmForm } from "./confirm";

type ModalRenderers = {
  [P in keyof Modals]: Modals[P] extends (input: infer I) => infer O ?
    (input: I, close: (output: O) => void) => Element
  : never;
};

const modals: ModalRenderers = {
  confirm({ message }, close) {
    return <ConfirmForm message={message} close={close} />;
  },
};

const renderModal = (data: () => ModalInput): Element => (
  <div
    class={[
      ":uno: rounded shadow-lg",
      style({ ...center(), ...tth.style("app-bg") }),
    ]}
  >
    {modals[data().type](data().input, result => {
      void data().close(result);
    })}
  </div>
);

export const QuickModalContainer: Component = () => {
  return <ModalContainer modal={modal} render={renderModal} />;
};
