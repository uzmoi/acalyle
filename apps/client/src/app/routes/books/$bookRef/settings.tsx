import { createFileRoute, useLoaderData } from "@tanstack/solid-router";
import type { Component } from "solid-js";
import { BookSettingsPage } from "#/pages/book-settings";

const RouteComponent: Component = () => {
  const loaderData = useLoaderData({ from: Route.parentRoute.id });

  return <BookSettingsPage book={loaderData().book} />;
};

export const Route = createFileRoute("/books/$bookRef/settings")({
  component: RouteComponent,
});
