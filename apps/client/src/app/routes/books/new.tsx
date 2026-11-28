import { createFileRoute } from "@tanstack/solid-router";
import type { Component } from "solid-js";
import { NewBookPage } from "#/pages/new-book";

const RouteComponent: Component = () => {
  return <NewBookPage />;
};

export const Route = /* #__PURE__ */ createFileRoute("/books/new")({
  component: RouteComponent,
});
