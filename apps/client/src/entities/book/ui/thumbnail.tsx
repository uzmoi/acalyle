import { type Component, Match, Switch } from "solid-js";
import { resolveResource } from "../model/utils";

const COLOR_THUMBNAIL_PREFIX = "color:";
const SIZE_SCALE = 4;
const DEFAULT_SIZE = 24;

export const BookThumbnail: Component<{
  thumbnail: string;
  size?: number;
  class?: string;
}> = props => {
  const size = (): number => (props.size ?? DEFAULT_SIZE) * SIZE_SCALE;

  return (
    <Switch>
      <Match when={props.thumbnail.startsWith(COLOR_THUMBNAIL_PREFIX)}>
        <svg
          width={size()}
          height={size()}
          viewBox="0 0 1 1"
          class={props.class}
        >
          <rect
            width="1"
            height="1"
            fill={props.thumbnail.slice(COLOR_THUMBNAIL_PREFIX.length)}
          />
        </svg>
      </Match>
      <Match when>
        <img
          src={resolveResource(props.thumbnail).href}
          alt="book thumbnail"
          width={size()}
          height={size()}
          class={props.class}
        />
      </Match>
    </Switch>
  );
};
