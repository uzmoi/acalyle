import type { Element } from "solid-js";

export const submit =
  (action: () => Promise<void>) =>
  (
    event: SubmitEvent & {
      currentTarget: HTMLFormElement;
      target: Element;
    },
  ): void => {
    event.preventDefault();
    void action();
  };
