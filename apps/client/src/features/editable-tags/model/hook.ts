import { isNotNil } from "es-toolkit";
import { createSignal } from "solid-js";
import type { NoteId } from "#/entities/note";
import {
  type Tag,
  type TagObject,
  type TagSymbol,
  parseTag,
  tagToString,
} from "#/entities/tag";
import { updateNoteTagsMutation } from "../api";
import { tagsDiff } from "./diff";

export interface State {
  tags: readonly TagObject[];
}

export type Action =
  | { type: "start"; tags: readonly Tag[] }
  | { type: "end" }
  | { type: "upsert"; tag: Tag }
  | { type: "remove"; tag: TagSymbol };

const reducer =
  (action: Action) =>
  (state: State | null): State | null => {
    switch (action.type) {
      case "start": {
        return {
          tags: action.tags.map(parseTag).filter(isNotNil),
        };
      }
      case "end": {
        return null;
      }
      case "upsert": {
        if (state == null) return null;
        const newTag = parseTag(action.tag);
        if (newTag == null) return state;
        const index = state.tags.findIndex(tag => tag.symbol === newTag.symbol);
        return {
          tags:
            index === -1 ?
              [...state.tags, newTag]
            : state.tags.with(index, newTag),
        };
      }
      case "remove": {
        if (state == null) return null;
        return {
          tags: state.tags.filter(tag => tag.symbol !== action.tag),
        };
      }
      // No Default: Returned in all cases.
    }
  };

interface EditableTagsOps {
  start: (tags: readonly Tag[]) => void;
  end: (noteId: NoteId, tags: readonly Tag[]) => void;
  upsertTag: (tag: Tag) => void;
  removeTag: (tag: TagSymbol) => void;
}

export const useEditableTags = (): readonly [
  () => State | null,
  EditableTagsOps,
] => {
  const [state, dispatch] = createSignal<State | null>(null);

  return [
    state,
    {
      start(tags) {
        dispatch(reducer({ type: "start", tags }));
      },
      end(noteId, tags) {
        const modifiedTagsState = state();
        dispatch(reducer({ type: "end" }));
        if (modifiedTagsState != null) {
          const modifiedTags = modifiedTagsState.tags.map(tagToString);
          void updateNoteTagsMutation(noteId, tagsDiff(tags, modifiedTags));
        }
      },
      upsertTag(tag) {
        dispatch(reducer({ type: "upsert", tag }));
      },
      removeTag(tag) {
        dispatch(reducer({ type: "remove", tag }));
      },
    },
  ] as const;
};
