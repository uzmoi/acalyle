import { Button, Popover, Select, Spacer, TextInput } from "@acalyle/ui";
import { LinkInterlockedIcon, UnlinkIcon } from "@lucide/solid";
import { style } from "asarina";
import { type Component, For, Show, createSignal } from "solid-js";
import {
  type Color,
  THEME_TOKEN_KEYS,
  type Theme,
  type ThemeTokenKey,
  type ThemeTokenValue,
  getColor,
  isColor,
  isLinkTokenValue,
  normalizeColor,
  tth,
} from "#/entities/theme";

export const ThemeTokenRow: Component<{
  tokenKey: ThemeTokenKey;
  theme: Theme;
  onChange: (value: ThemeTokenValue) => void;
}> = props => {
  const [string, setString] = createSignal<string>();

  const value = (): ThemeTokenValue => props.theme[props.tokenKey];
  const color = (): Color => getColor(props.theme, props.tokenKey);

  const hexColor = (): `#${string}` => {
    const c = color();
    return c === "transparent" ? "#0000" : c;
  };

  return (
    <Popover class=":uno: flex gap-3 items-center">
      <Show
        when={!isLinkTokenValue(value())}
        fallback={
          <>
            <Button
              class=":uno: align-middle p-0 size-7"
              onClick={() => {
                props.onChange(color());
              }}
            >
              <LinkInterlockedIcon class=":uno: align-bottom [:is(:hover,:focus-visible)>&]:hidden">
                <title>Unlink</title>
              </LinkInterlockedIcon>
              <UnlinkIcon class=":uno: align-bottom [:not(:hover,:focus-visible)>&]:hidden">
                <title>Unlink</title>
              </UnlinkIcon>
            </Button>
            <div class=":uno: font-mono">
              <p>{props.tokenKey}</p>
              <p class={[":uno: text-xs", style(tth.style("ui-muted-text"))]}>
                {/* slice で先頭の '$' を取り除く */}
                Linked to {value().slice(1)}
              </p>
            </div>
          </>
        }
      >
        <Popover.Button
          class=":uno: align-middle p-0 size-7"
          style={{ "background-color": color() }}
          aria-label="Color picker"
        />
        <Popover.Content class=":uno: top-[calc(100%+0.25rem)] z-1 p-2">
          <hex-alpha-color-picker
            color={hexColor()}
            onColor-Changed={event => {
              // newColor は color prop に有効な hex color を渡す限り hex color
              const newColor = event.detail.value as ThemeTokenValue;
              props.onChange(newColor);
            }}
          />
          <Spacer size="0.5rem" />
          <TextInput
            value={string() ?? color()}
            onValueChange={string => {
              setString(string);
              if (isColor(string)) {
                props.onChange(string);
              }
            }}
            onBlur={() => {
              setString(undefined);
            }}
            class=":uno: font-mono w-[200px]"
          />
          <Spacer size="0.5rem" />
          <Select
            class=":uno: font-mono w-[200px]"
            value=""
            onValueChange={value => {
              // オプションは全て有効なリンク
              props.onChange(value as ThemeTokenValue);
            }}
            aria-label="Link"
          >
            <Select.Option value="" disabled class=":uno: hidden">
              Link
            </Select.Option>
            <For each={THEME_TOKEN_KEYS}>
              {key => (
                <Select.Option
                  value={`$${key}`}
                  disabled={
                    key === props.tokenKey || isLinkTokenValue(props.theme[key])
                  }
                >
                  {key}
                </Select.Option>
              )}
            </For>
          </Select>
        </Popover.Content>
        <div class=":uno: font-mono">
          <p>{props.tokenKey}</p>
          <p class={[":uno: text-xs", style(tth.style("ui-muted-text"))]}>
            {normalizeColor(color())}
          </p>
        </div>
      </Show>
    </Popover>
  );
};
