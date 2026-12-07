import { type Theme, createTheme } from "@acalyle/ui";
import { LucideProvider } from "@lucide/solid";
import { RouterProvider } from "@tanstack/solid-router";
import { style } from "asarina";
import type { Component } from "solid-js";
import { tth, useThemeDefinitionStyle } from "#/entities/theme";
import { QuickModalContainer } from "#/features/dialog";
import { router } from "./router";
import { defaultThemeClassName } from "./theme";

export const App: Component = () => {
  const themeStyle = useThemeDefinitionStyle();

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
          ...tth.style("app-bg", "ui-text"),
        }),
      ]}
      style={themeStyle}
    >
      <LucideProvider size={16}>
        <RouterProvider router={router} />
        <QuickModalContainer />
      </LucideProvider>
    </div>
  );
};
