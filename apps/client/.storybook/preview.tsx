import "@acalyle/ui/dist/style.css";
import "virtual:uno.css";

import "vanilla-colorful/hex-alpha-color-picker.js";

import { definePreview } from "storybook-solidjs-vite";
import { render } from "@solidjs/web";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { faker } from "@faker-js/faker";
import { sb } from "storybook/test";
import { xxHash32 } from "js-xxhash";
import {
  darkBg,
  lightBg,
  withLucideProvider,
  withTanstackRouter,
  withThemeProvider,
} from "#/app/dev";

sb.mock("../src/entities/note/model/hook.ts", { spy: true });

const preview = definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    backgrounds: {
      options: {
        light: { name: "Light", value: lightBg },
        dark: { name: "Dark", value: darkBg },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: "dark" },
  },
  decorators: [withTanstackRouter, withThemeProvider, withLucideProvider],
  // XXX: 初回レンダリングが正しくされない？ので
  // storybook-solidjs-vite のバグ？
  // なぜこれを追加したら直ったのかは不明
  renderToCanvas(context, element) {
    context.showMain();
    return render(context.storyFn, element);
  },
  render(args, { component, loaded }) {
    const Component = component!;
    return <Component {...args} {...loaded.args} />;
  },
  loaders({ id }) {
    faker.seed(xxHash32(id));
  },
  beforeEach({ id }) {
    faker.seed(xxHash32(id));
  },
});

/** @public */
export default preview;
