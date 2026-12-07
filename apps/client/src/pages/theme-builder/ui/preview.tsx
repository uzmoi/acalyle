import { type Theme, createTheme } from "@acalyle/ui";
import { style } from "asarina";
import { type Component, Match, Switch } from "solid-js";
import { tth } from "#/entities/theme";
import { EditableNote } from "#/features/editable-note";
import { BookShelf } from "#/widgets/book-shelf";
import {
  type PreviewPage,
  dummyBookId,
  dummyBooks,
  dummyNote,
} from "../model/preview";

export const Preview: Component<{
  page: PreviewPage;
}> = props => {
  return (
    <div
      class={[
        ":uno: p-4 overflow-auto h-full",
        style({
          // 移行するまでの繋ぎ
          ...createTheme({
            control: {
              text: tth("$ui-text"),
              bg: tth("$ui-control-bg"),
              outline: tth("$ui-border"),
            },
          } as Theme),
          ...tth.style("app-bg", "ui-text"),
        }),
      ]}
    >
      <Switch>
        <Match when={props.page === "note"}>
          <EditableNote bookId={dummyBookId} note={dummyNote} />
        </Match>
        <Match when={props.page === "bool-shelf"}>
          <BookShelf books={dummyBooks} />
        </Match>
      </Switch>
    </div>
  );
};
