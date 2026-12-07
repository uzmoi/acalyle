import { List } from "@acalyle/ui";
import { createFileRoute } from "@tanstack/solid-router";
import type { Component } from "solid-js";
import { Link } from "#/shared/ui";

const RouteComponent: Component = () => {
  return (
    <div class=":uno: mx-auto max-w-screen-xl px-8 py-4">
      <h1 class=":uno: inline text-xl">Acalyle Tools</h1>
      <List variant="default" class=":uno: my-4">
        <List.Item class=":uno: text-lg">
          <Link to="/tools/theme-builder">Theme Builder</Link>
        </List.Item>
      </List>
    </div>
  );
};

export const Route = createFileRoute("/tools/")({
  component: RouteComponent,
});
