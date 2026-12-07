import { Button, ControlGroup } from "@acalyle/ui";
import { CircleExclamationPointIcon } from "@lucide/solid";
import type { Component } from "solid-js";

export const ConfirmForm: Component<{
  message: string;
  close: (ok: boolean) => void;
}> = props => {
  const ok = (): void => {
    props.close(true);
  };

  const cancel = (): void => {
    props.close(false);
  };

  return (
    <form onSubmit={ok} class=":uno: p-5">
      <p>
        <CircleExclamationPointIcon class=":uno: align-top text-red mr-1 text-3xl" />
        <span class=":uno: text-size-xl">{props.message}</span>
      </p>
      <div class=":uno: mx-auto mt-3 w-fit">
        <ControlGroup>
          <Button onClick={cancel}>cancel</Button>
          <Button type="submit">ok</Button>
        </ControlGroup>
      </div>
    </form>
  );
};
