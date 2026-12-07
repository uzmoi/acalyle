import { createFileRoute } from "@tanstack/solid-router";
import type { Component } from "solid-js";

const HomeComponent: Component = () => {
  return <div class=":uno: p-2">Home</div>;
};

export const Route = /* #__PURE__ */ createFileRoute("/")({
  component: HomeComponent,
});
