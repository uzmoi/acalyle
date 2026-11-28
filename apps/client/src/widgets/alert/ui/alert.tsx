import { CircleAlertIcon } from "@lucide/solid";
import type { Component } from "solid-js";
import { getErrorMessage } from "../model";

export const Alert: Component<{
  title: string;
  detail?: string;
  error?: unknown;
}> = props => {
  return (
    <section
      role="alert"
      class=":uno: b b-rose-5 rounded b-solid bg-rose-950 px-4 py-3 text-center"
    >
      <h2 class=":uno: mb-1 line-height-none">
        <CircleAlertIcon size={24} />
        <span class=":uno: ml-2 text-base">{props.title}</span>
      </h2>
      <p class=":uno: text-xs">
        {props.detail ?? getErrorMessage(props.error)}
      </p>
      {props.error instanceof Error && (
        <details class=":uno: mt-2 open:">
          <summary class=":uno: text-sm cursor-pointer">
            Error stacktrace
          </summary>
          <pre class=":uno: text-xs p-2 text-start mx-auto w-fit max-w-full overflow-auto font-mono">
            {props.error.stack ?? props.error.toString()}
          </pre>
        </details>
      )}
    </section>
  );
};
