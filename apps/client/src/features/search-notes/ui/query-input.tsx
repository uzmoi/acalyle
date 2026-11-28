import { base } from "@acalyle/ui";
import { createPlainEditor } from "editate";
import { type Component, For, Match, Show, Switch, onSettled } from "solid-js";
import { parseTag } from "#/entities/tag";
import { lexQuery } from "../model/query";

export const QueryInput: Component<{
  query: string;
  setQuery: (query: string) => void;
}> = props => {
  // oxlint-disable-next-line no-unassigned-vars
  let ref!: HTMLDivElement;

  onSettled(() => {
    const editor = createPlainEditor({
      text: "",
      singleline: true,
      onChange(value) {
        props.setQuery(value);
      },
    });
    return editor.input(ref);
  });

  return (
    <div class={base} ref={ref}>
      <For each={[...lexQuery(props.query)]} keyed={false}>
        {part => (
          <Switch>
            <Match when={part().type === "ignore"}>
              <span>{part().content}</span>
            </Match>
            <Match when={part().type === "op"}>
              <span class=":uno: text-orange">{part().content}</span>
            </Match>
            <Match when={part().type === "word:quoted"}>
              <span class=":uno: text-green-2">
                <For each={part().content.split(/(\\.)/gv)} keyed={false}>
                  {(str, index) => (
                    <span
                      data-escape={!!(index & 1)}
                      class=":uno: data-[escape=true]:text-cyan"
                    >
                      {str()}
                    </span>
                  )}
                </For>
              </span>
            </Match>
            <Match when={part().type === "word"}>
              <span>{part().content}</span>
            </Match>
            <Match when={part().type === "tag"}>
              <span>
                <span class=":uno: text-blue-3">
                  {parseTag(part().content)!.symbol}
                </span>
                <Show when={parseTag(part().content)!.prop}>
                  {prop => <span class=":uno: text-fuchsia-3">:{prop()}</span>}
                </Show>
              </span>
            </Match>
          </Switch>
        )}
      </For>
    </div>
  );
};
