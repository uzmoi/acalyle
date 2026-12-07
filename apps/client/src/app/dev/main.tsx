import { render } from "@solidjs/web";
import { globalStyle } from "asarina";
import { App } from "..";

globalStyle(":root, body, #app", {
  height: "100%",
});

const appEl = document.getElementById("app");
if (appEl != null) {
  // oxlint-disable-next-line no-console
  render(() => <App />, appEl, undefined, { onError: console.log });
}
