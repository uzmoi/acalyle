import { createFileRoute } from "@tanstack/solid-router";
import { ThemeBuilderPage } from "#/pages/theme-builder";

export const Route = createFileRoute("/tools/theme-builder")({
  component: ThemeBuilderPage,
});
