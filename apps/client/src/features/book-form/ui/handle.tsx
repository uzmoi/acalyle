import { TextInput } from "@acalyle/ui";
import { style } from "asarina";
import type { Component } from "solid-js";
import { tth } from "#/entities/theme";
import type { BookHandleStatus } from "../model/use-book-handle-status";
import { normalizeBookHandle } from "../model/validation";

export const HandleField: Component<{
  value: string;
  status: BookHandleStatus | null;
  onChange: (handle: string) => void;
}> = props => {
  const id = "book_handle_field";

  const ok = (): boolean | null =>
    props.status === "no-change" ?
      null
    : props.status == null || props.status === "available";

  const statusMessage = (): string =>
    props.status == null ? "ハンドルを無効化します。"
    : props.status === "available" ?
      `${normalizeBookHandle(props.value)} は使用できます。`
    : props.status === "unavailable" ?
      `${normalizeBookHandle(props.value)} は既に使用されています。`
    : props.status === "invalid" ?
      // TODO: ハンドルに使用可能な文字をちゃんと決めたら書き直す。
      "ハンドルに使用できるのは英数字とアンダースコア(_)のみです。"
    : props.status;

  return (
    // FIXME: ここに flex-grow あるのよくない。
    <div class=":uno: flex-grow line-height-none">
      <label for={id} class=":uno: mb-1 inline-block text-sm font-bold">
        Handle
      </label>
      <p class={[":uno: mb-1 text-xs", style(tth.style("ui-muted-text"))]}>
        status:{" "}
        <span
          class=":uno: data-[ok=false]:text-red data-[ok=true]:text-green"
          data-ok={ok()}
        >
          {statusMessage()}
        </span>
      </p>
      <TextInput
        id={id}
        class=":uno: w-full"
        value={props.value}
        onValueChange={props.onChange}
        minlength={1}
        aria-invalid={`${props.status === "invalid" || props.status === "unavailable"}`}
      />
    </div>
  );
};
