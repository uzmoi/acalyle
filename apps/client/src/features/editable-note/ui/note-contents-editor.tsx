import { type Component, For, createSignal, untrack } from "solid-js";
import { useEditatePlainEditor } from "#/shared/utils";

export const NoteContentsEditor: Component<{
  initialValue: string;
  onChange?: (contents: string) => void;
  readonly?: boolean;
}> = props => {
  const initialValue = untrack(() => props.initialValue);

  const [contents, setContents] = createSignal(initialValue);

  const [editorEl] = useEditatePlainEditor<HTMLDivElement>({
    text: initialValue,
    readonly: () => !!props.readonly,
    onChange: contents => {
      setContents(contents);
      props.onChange?.(contents);
    },
  });

  return (
    <div ref={editorEl} class=":uno: p-2 outline-none font-mono">
      <For each={contents().split("\n")} keyed={false}>
        {line => <div>{line() || <br />}</div>}
      </For>
    </div>
  );
};
