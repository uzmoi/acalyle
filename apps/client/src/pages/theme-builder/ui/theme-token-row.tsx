import { Button, Popover, Select, Spacer, TextInput } from "@acalyle/ui";
import { LinkIcon, UnlinkIcon } from "@lucide/solid";
import { style } from "asarina";
import { HexAlphaColorPicker } from "react-colorful";
import { type Component, createSignal } from "solid-js";
import {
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

  const value = props.theme[props.tokenKey];
  const color = getColor(props.theme, props.tokenKey);

  if (isLinkTokenValue(value)) {
    return (
      <Popover class=":uno: flex gap-3 items-center">
        <Button
          class=":uno: align-middle p-0 size-7"
          onClick={() => {
            props.onChange(color);
          }}
        >
          <LinkIcon class=":uno: align-bottom [:is(:hover,:focus-visible)>&]:hidden">
            <title>Unlink</title>
          </LinkIcon>
          <UnlinkIcon class=":uno: align-bottom [:not(:hover,:focus-visible)>&]:hidden">
            <title>Unlink</title>
          </UnlinkIcon>
        </Button>
        <div class=":uno: font-mono">
          <p>{props.tokenKey}</p>
          <p class={[":uno: text-xs", style(tth.style("ui-muted-text"))]}>
            {/* slice で先頭の '$' を取り除く */}
            Linked to {value.slice(1)}
          </p>
        </div>
      </Popover>
    );
  }

  const hexColor: `#${string}` = color === "transparent" ? "#0000" : color;

  return (
    <Popover class=":uno: flex gap-3 items-center">
      <Popover.Button
        class=":uno: align-middle p-0 size-7"
        style={{ "background-color": color }}
        aria-label="Color picker"
      />
      <Popover.Content class=":uno: top-[calc(100%+0.25rem)] z-1 p-2">
        <HexAlphaColorPicker
          color={hexColor}
          onChange={newColor => {
            // newColor は color prop に有効な hex color を渡す限り hex color
            props.onChange(newColor as ThemeTokenValue);
          }}
        />
        <Spacer size="0.5rem" />
        <TextInput
          value={string() ?? color}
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
          onValueChange={value => {
            // オプションは全て有効なリンク
            props.onChange(value as ThemeTokenValue);
          }}
          aria-label="Link"
        >
          <Select.Option value="" disabled class=":uno: hidden">
            Link
          </Select.Option>
          {THEME_TOKEN_KEYS.map(key => (
            <Select.Option
              value={`$${key}`}
              disabled={
                key === props.tokenKey || isLinkTokenValue(props.theme[key])
              }
            >
              {key}
            </Select.Option>
          ))}
        </Select>
      </Popover.Content>
      <div class=":uno: font-mono">
        <p>{props.tokenKey}</p>
        <p class={[":uno: text-xs", style(tth.style("ui-muted-text"))]}>
          {normalizeColor(color)}
        </p>
      </div>
    </Popover>
  );
};
