import { renderHook } from "@solidjs/testing-library";
import { flush } from "solid-js";
import { describe, expect, test, vi } from "vitest";
import { type Tag, type TagSymbol, parseTag } from "#/entities/tag";
import { useEditableTags } from "./hook";

describe("useEditableTags", () => {
  test("start / end", () => {
    const [state, { start }] = renderHook(useEditableTags).result;

    const tags = ["#hoge"] as Tag[];

    expect(state()).toBeNull();

    flush(() => {
      start(tags);
    });

    expect(state()).toStrictEqual({ tags: [parseTag("#hoge")] });

    // TODO[+msw]: end("<note-id>" as NoteId, tags);

    // TODO[+msw]: expect(network).not.haveRequest();
  });

  test("upsert / remove", () => {
    const [state, { start, upsertTag, removeTag }] =
      renderHook(useEditableTags).result;

    flush(() => {
      start(["#hoge" as Tag, "@piyo:1" as Tag]);
      removeTag("#hoge" as TagSymbol);
      upsertTag("#fuga" as Tag);
      upsertTag("@piyo:2" as Tag);
    });

    expect(state()).toStrictEqual({
      tags: ["@piyo:2", "#fuga"].map(parseTag),
    });

    // TODO[+msw]: end("<note-id>" as NoteId, tags);
    // TODO[+msw]: expect(network).haveRequest({
    //   removeTags: ["#hoge", "@piyo:1"],
    //   addTags: ["#fuga", "@piyo:2"],
    // });
  });

  // TODO[+msw]: test
  test.todo("編集後に一定時間経過すると自動保存", async () => {
    const [, { start, upsertTag }] = renderHook(useEditableTags).result;

    start([]);
    upsertTag("#hoge" as Tag);

    await vi.advanceTimersToNextTimerAsync();

    // TODO[+msw]: expect(network).haveRequest({ removeTags: [], addTags: ["#hoge"] });
  });
});
