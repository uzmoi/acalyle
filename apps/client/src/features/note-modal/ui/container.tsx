import { ModalContainer } from "@acalyle/ui";
import { style } from "asarina";
import type { Component, Element } from "solid-js";
import { tth } from "#/entities/theme";
import { type NoteModalInput, modal } from "../model/modal";
import { NoteModalContent } from "./content";

const renderModalContent = ({
  bookRef,
  bookId,
  noteId,
}: NoteModalInput): Element => (
  <div
    class={[
      ":uno: absolute inset-16 m-auto max-w-[min(80%,96rem)] rounded-lg",
      style({
        ...tth.style("app-bg"),
        border: tth("1px solid $ui-border"),
      }),
    ]}
  >
    <NoteModalContent bookRef={bookRef} bookId={bookId} noteId={noteId} />
  </div>
);

export const NoteModalContainer: Component = () => {
  return <ModalContainer modal={modal} render={renderModalContent} />;
};
