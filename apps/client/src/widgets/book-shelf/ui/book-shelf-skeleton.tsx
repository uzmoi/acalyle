import { style } from "asarina";
import { type Component, Repeat } from "solid-js";
import { tth } from "#/entities/theme";

export const BookShelfSkeleton: Component<{
  count: number;
}> = props => (
  <div
    class={[
      ":uno: grid gap-x-5 gap-y-3",
      style({ gridTemplateColumns: "repeat(auto-fill, minmax(24rem, 1fr))" }),
    ]}
  >
    <Repeat count={props.count}>
      <div
        class={[
          ":uno: flex h-24 animate-pulse rounded-2",
          style(tth.style("book-cover-bg")),
        ]}
      />
    </Repeat>
  </div>
);
