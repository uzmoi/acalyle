import { Button } from "@acalyle/ui";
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
    <div class=":uno: flex flex-col h-full">
      <div class=":uno: flex-1">
        <CircleExclamationPointIcon class=":uno: align-bottom mr-4" size="24" />
        <p class=":uno: mt-4 align-bottom text-xl">{props.message}</p>
      </div>
      <div class=":uno: ml-auto">
        <Button onClick={cancel} class=":uno: bg-red-600">
          Cancel
        </Button>
        <Button onClick={ok} class=":uno: ml-2">
          Confirm
        </Button>
      </div>
    </div>
  );
};
