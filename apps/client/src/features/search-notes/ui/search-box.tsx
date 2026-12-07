import { Popover } from "@acalyle/ui";
import type { Component } from "solid-js";
import type { BookId } from "#/entities/book";
import { TagSelectForm } from "#/features/editable-tags";
import { appendTag, parseQuery, removeTag } from "../model/query";
import { QueryInput } from "./query-input";

export const SearchBox: Component<{
  bookId: BookId;
  query: string;
  setQuery: (query: string | ((query: string) => string)) => void;
}> = props => {
  return (
    <div>
      <QueryInput query={props.query} setQuery={props.setQuery} />
      <div class=":uno: mt-2 flex gap-2">
        <Popover>
          <Popover.Button>タグ</Popover.Button>
          <Popover.Content class=":uno: z-1">
            <TagSelectForm
              bookId={props.bookId}
              selection={
                new Set(
                  parseQuery(props.query)
                    .filter(q => q.type === "tag")
                    .map(q => q.symbol),
                )
              }
              addTag={tag => {
                props.setQuery(query => appendTag(query, tag));
              }}
              removeTag={tag => {
                props.setQuery(query => removeTag(query, tag));
              }}
            />
          </Popover.Content>
        </Popover>
      </div>
    </div>
  );
};
