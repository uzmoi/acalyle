import {
  createFileRoute,
  useLoaderData,
  useParams,
} from "@tanstack/solid-router";
import type { Component } from "solid-js";
import type { NoteId } from "#/entities/note";
import { NotePage } from "#/pages/note";

const RouteComponent: Component = () => {
  const loaderData = useLoaderData({ from: Route.parentRoute.id });
  const params = useParams({ from: Route.fullPath });

  return (
    <NotePage book={loaderData().book} noteId={params().noteId as NoteId} />
  );
};

export const Route = createFileRoute("/books/$bookRef/$noteId")({
  component: RouteComponent,
});
