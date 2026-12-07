import { Menu } from "@acalyle/ui";
import { type Component, For } from "solid-js";
import type { NoteId } from "#/entities/note";
import { noteActions } from "../model/actions";

export const NoteActionList: Component<{
  noteIds: ReadonlySet<NoteId>;
}> = props => {
  return (
    <Menu>
      <For each={noteActions(props.noteIds)} keyed={false}>
        {action => (
          <Menu.Item
            disabled={action().disabled}
            onClick={() => {
              void action().action?.();
            }}
            data-type={action().type}
            class=":uno: enabled:data-[type=danger]:is-[:hover,:focus]:text-red"
          >
            {action().icon}
            <span class=":uno: ml-2 align-middle">{action().text}</span>
          </Menu.Item>
        )}
      </For>
    </Menu>
  );
};
