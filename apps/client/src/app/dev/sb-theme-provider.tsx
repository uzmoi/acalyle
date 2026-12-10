import { type Theme, createTheme } from "@acalyle/ui";
import { createJSXDecorator } from "storybook-solidjs-vite";
import { style } from "asarina";
import type { FlowComponent } from "solid-js";
import {
  FALLBACK_THEME,
  createThemeDefinitionStyle,
  tth,
} from "#/entities/theme";
import { defaultThemeClassName } from "../theme";

const ThemeProvider: FlowComponent = props => {
  return (
    <div
      class={[
        defaultThemeClassName,
        ":uno: font-sans",
        style({
          minHeight: "100%",
          ...createTheme({
            control: {
              text: tth("$ui-text"),
              bg: tth("$ui-control-bg"),
              outline: tth("$ui-border"),
            },
          } as Theme),
          ...tth.style("ui-text"),
        }),
      ]}
      style={createThemeDefinitionStyle(FALLBACK_THEME)}
    >
      {props.children}
    </div>
  );
};

export const withThemeProvider = createJSXDecorator(Story => (
  <ThemeProvider>
    <Story />
  </ThemeProvider>
));
