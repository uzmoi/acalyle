import { createFileRoute, useLoaderData } from "@tanstack/solid-router";
import type { Component } from "solid-js";
import { NoteListPage } from "#/pages/note-list";

const RouteComponent: Component = () => {
  const loaderData = useLoaderData({ from: Route.parentRoute.id });

  return <NoteListPage book={loaderData().book} />;
};

export const Route = /* #__PURE__ */ createFileRoute("/books/$bookRef/")({
  component: RouteComponent,
});
