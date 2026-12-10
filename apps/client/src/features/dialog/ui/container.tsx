import { center } from "@acalyle/ui";
import type { JSX } from "@solidjs/web";
import { delay } from "@uzmoi/ut/ils";
import { style } from "asarina";
import {
  type Component,
  Match,
  Show,
  Switch,
  createDeferred,
  onSettled,
} from "solid-js";
import { tth } from "#/entities/theme";
import { state } from "../model/store";
import { ConfirmForm } from "./confirm";

const TRANSITION_DURATION = 100;

const contains = (value: number, low: number, hi: number): boolean =>
  low < value && value < hi;

export const DialogContainer: Component = () => {
  const delayed = createDeferred(
    async () => {
      const lazyState = state();
      await delay(TRANSITION_DURATION);
      return lazyState;
    },
    { loadingValue: undefined },
  );

  // SAFETY
  // content のdiv要素自体は<Show>の中に在るものの、非表示の間は backdrop に
  // `visibility: hidden;` が付くので、onClickBackdrop 内であれば contentEl が空の状態で参照されることはないはず。
  // 駄目でも最悪イベントハンドラ内でエラー出るだけなのでヨシ！
  let contentEl!: HTMLDivElement;

  const onClickBackdrop: JSX.EventHandler<HTMLDivElement, MouseEvent> = (
    event,
  ): void => {
    if (event.defaultPrevented) return;

    // currentTarget は backdrop
    // つまり、content 内をクリックしても閉じない。
    if (event.target !== event.currentTarget) return;

    const rect = contentEl.getBoundingClientRect();

    // クリック終了時（マウスのボタンを離したとき）のカーソル位置が contentEl 内なら閉じない。
    // backdrop でクリックを開始して content 内で離したときに発生する。
    if (
      contains(event.clientX, rect.left, rect.right) &&
      contains(event.clientY, rect.top, rect.bottom)
    )
      return;

    state()?.close();
  };

  onSettled(() => {
    // oxlint-disable-next-line unicorn/consistent-function-scoping
    const onKeyDown = (event: KeyboardEvent): void => {
      if (!event.defaultPrevented && event.key === "Escape" && state()) {
        event.preventDefault();
        event.stopImmediatePropagation();
        state()?.close();
      }
    };

    // oxlint-disable-next-line unicorn/prefer-global-this
    window.addEventListener("keydown", onKeyDown);
    return () => {
      // oxlint-disable-next-line unicorn/prefer-global-this
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  return (
    <div
      data-dialog={state()?.type}
      class={[
        ":uno: fixed inset-0 bg-[#0008]",
        style({
          backdropFilter: "blur(1px)",
          transition: `opacity ${TRANSITION_DURATION}ms`,
          opacity: 0,
          "&[data-dialog]": { opacity: 1 },
          "&:empty": { visibility: "hidden" },
        }),
      ]}
      onClick={onClickBackdrop}
      data-testid="backdrop"
    >
      <Show when={state() ?? delayed()}>
        {state => (
          <div
            ref={contentEl}
            class={[
              ":uno: rounded w-96 h-48 p-4",
              style({
                ...center(),
                ...tth.style("app-bg"),
                border: tth("1px solid $ui-border"),
              }),
            ]}
            data-testid="content"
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
