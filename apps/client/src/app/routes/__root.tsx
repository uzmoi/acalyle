import { Outlet, createRootRoute } from "@tanstack/solid-router";
import type { Component } from "solid-js";

const Root: Component = () => {
  return (
    <div>
      <Outlet />
    </div>
  );
};

export const Route = createRootRoute({
  component: Root,
});
