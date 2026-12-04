import { style } from "asarina";
import { type Component, Show } from "solid-js";
import { tth } from "#/entities/theme";
import type { Tag as TagType } from "../model/types";
import { parseTag } from "../model/tag";

export const Tag: Component<{
  tag: TagType;
}> = props => {
  return (
    <Show when={parseTag(props.tag)}>
      {tag => (
        <span
          class={[
            ":uno: tag inline-block max-w-sm overflow-hidden text-ellipsis rounded px-1 py-0.5 align-top text-xs font-mono",
            style({
              ...tth.style("tag-bg", "tag-text"),
              border: tth("1px solid $tag-outline"),
            }),
          ]}
          data-symbol={tag().symbol}
          data-prop={tag().prop}
        >
          <span>{tag().symbol}</span>
          <Show when={tag().prop}>
            :<span>{tag().prop}</span>
          </Show>
        </span>
      )}
    </Show>
  );
};
