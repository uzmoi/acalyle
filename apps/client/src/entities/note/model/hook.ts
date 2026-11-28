import { createMemo, createSignal, onSettled } from "solid-js";
import { $note } from "./store";
import type { Note, NoteId } from "./types";

export const useNote = (id: () => NoteId): (() => Note) => {
  const [loader, setLoader] = createSignal(() => $note(id()).get());

  onSettled(() => {
    return $note(id()).subscribe(value => {
      setLoader(value);
    });
  });

  const note = createMemo(async () => {
    const noteId = id();
    let l = loader();

    if (l.status === "pending") {
      await l.promise;
      l = $note(noteId).get();
    }

    if (l.status === "fulfilled") {
      if (l.value == null) {
        throw new Error(`Note (id: ${noteId}) not exists`);
      }
      return l.value;
    }

    throw new Error(`Note (id: ${noteId}) fetching error`);
  });

  return note;
};
