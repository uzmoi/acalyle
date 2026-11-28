import { style } from "asarina";
import type { Component } from "solid-js";
import { tth } from "#/entities/theme";

export const NoteContentsView: Component<{
  contents: string;
}> = props => {
  return (
    <div
      class={[
        ":uno: py-1 px-3 min-h-4 ws-pre-wrap break-all",
        style(tth.style("note-bg", "note-text")),
      ]}
    >
      {props.contents}
    </div>
  );
};
