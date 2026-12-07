import { Button, Select, Spacer } from "@acalyle/ui";
import { type Component, For, createSignal } from "solid-js";
import { useWebStorage } from "#/shared/web-storage";
import { Link } from "#/shared/ui";
import { THEME_TOKEN_KEYS, createThemeDefinitionStyle } from "#/entities/theme";
import { confirm } from "#/features/dialog";
import { PREVIEW_PAGES, type PreviewPage } from "../model/preview";
import { themeStorage } from "../model/storage";
import { Preview } from "./preview";
import { ThemeTokenRow } from "./theme-token-row";

export const ThemeBuilderPage: Component = () => {
  const [currentTheme, setTheme, resetTheme] = useWebStorage(themeStorage);
  const [previewPage, setPreviewPage] = createSignal<PreviewPage>("note");

  return (
    <div class=":uno: mx-auto max-w-screen-xl px-8 py-4">
      <div class=":uno: flex gap-2">
        <Link to="/tools" class=":uno: text-lg">
          tools
        </Link>
        <span class=":uno: text-lg">/</span>
        <h1 class=":uno: text-xl">Theme Builder</h1>
        <Button
          class=":uno: ml-auto"
          onClick={() => {
            const json = JSON.stringify(currentTheme(), null, "  ");
            void navigator.clipboard.writeText(json);
          }}
        >
          Copy as JSON
        </Button>
      </div>
      <Spacer size="1.25rem" />
      <div class=":uno: flex gap-4">
        <div class=":uno: flex flex-col gap-2 min-w-48">
          <div class=":uno: flex gap-4 items-center">
            <h2 class=":uno: flex-1 text-lg">Tokens</h2>
            <Button
              onClick={() => {
                const message =
                  "編集中のテーマをリセットします。よろしいですか？";
                void confirm(message).then(ok => {
                  if (ok) {
                    resetTheme();
                  }
                });
              }}
            >
              Reset
            </Button>
          </div>
          <For each={THEME_TOKEN_KEYS}>
            {key => (
              <ThemeTokenRow
                tokenKey={key}
                theme={currentTheme()}
                onChange={color => {
                  setTheme(theme => ({ ...theme, [key]: color }));
                }}
              />
            )}
          </For>
        </div>
        <div class=":uno: min-w-md flex-1 flex flex-col gap-2">
          <div class=":uno: flex gap-4 items-center">
            <h2 class=":uno: flex-1 text-lg">Preview</h2>
            <Select
              value={previewPage()}
              onValueChange={page => {
                setPreviewPage(page as PreviewPage);
              }}
            >
              <For each={PREVIEW_PAGES}>
                {page => <Select.Option value={page}>{page}</Select.Option>}
              </For>
            </Select>
          </div>
          <div
            class=":uno: flex-1"
            style={createThemeDefinitionStyle(currentTheme())}
          >
            <Preview page={previewPage()} />
          </div>
        </div>
      </div>
    </div>
  );
};
