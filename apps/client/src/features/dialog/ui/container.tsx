import { center } from "@acalyle/ui";
import { style } from "asarina";
import { type Component, Match, Show, Switch } from "solid-js";
import { tth } from "#/entities/theme";
import { state } from "../model/store";
import { ConfirmForm } from "./confirm";

export const DialogContainer: Component = () => {
  return (
    <div>
      <Show when={state()}>
        {state => (
          <div
            class={[
              ":uno: rounded shadow-lg",
              style({ ...center(), ...tth.style("app-bg") }),
            ]}
          >
            <Switch>
              <Match when={state().type === "confirm"}>
                <ConfirmForm message={state().input} close={state().close} />
              </Match>
            </Switch>
          </div>
        )}
      </Show>
    </div>
  );
};
