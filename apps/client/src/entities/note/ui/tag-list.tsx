import { List } from "@acalyle/ui";
import type { JSX } from "@solidjs/web";
import { type Component, For } from "solid-js";
import { Tag } from "#/entities/tag";

export const TagList: Component<{
  tags: readonly Tag[];
  class?: JSX.ClassValue;
}> = props => {
  return (
    <List class={[":uno: flex flex-wrap gap-1", props.class]}>
      <For each={props.tags}>
        {tag => (
          <List.Item>
            <Tag tag={tag} />
          </List.Item>
        )}
      </For>
    </List>
  );
};
