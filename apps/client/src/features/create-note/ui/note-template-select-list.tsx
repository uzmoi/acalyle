import { Button } from "@acalyle/ui";
import type { JSX } from "@solidjs/web";
import { style } from "asarina";
import { type Component, For } from "solid-js";
import type { BookId } from "#/entities/book";
import { tth } from "#/entities/theme";
import { useTemplates } from "../model/use-templates";

export const NoteTemplateSelectList: Component<{
  bookId: BookId;
  onSelectTemplate?: (templateName: string) => Promise<void>;
}> = props => {
  const templates = useTemplates(() => props.bookId);

  const onSelectTemplate: JSX.EventHandler<
    HTMLButtonElement,
    MouseEvent
  > = event => {
    const { templateName } = event.currentTarget.dataset;
    // SAFETY: onClick と一緒に data-template-name を指定している。
    void props.onSelectTemplate?.(templateName!);
  };

  return (
    <div>
      <p class=":uno: cursor-default p-2 text-3">
        {templates().length === 0 ?
          "No note template."
        : "Create note from template."}
      </p>
      <For each={templates()}>
        {templateName => (
          <Button
            unstyled
            class={[
              ":uno: block w-full px-3 py-1 text-align-start text-3",
              style({
                borderTop: tth("1px solid $ui-muted-text"),
                "&:enabled:is(:hover, :focus)": {
                  backgroundColor: "#fff2",
                },
              }),
            ]}
            onClick={onSelectTemplate}
            data-template-name={templateName}
          >
            {templateName}
          </Button>
        )}
      </For>
    </div>
  );
};
