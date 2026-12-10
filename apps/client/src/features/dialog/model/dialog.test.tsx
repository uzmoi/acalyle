import { render, screen } from "@solidjs/testing-library";
import { expect, test } from "vitest";
import { DialogContainer } from "../ui/container";
import { confirm } from "./fns";
import userEvent from "@testing-library/user-event";
import { flush } from "solid-js";

test("confirm", async () => {
  render(() => <DialogContainer />);

  const confirming = flush(() => confirm("hoge"));

  const button = screen.getByRole("button", { name: "Confirm" });

  expect(button).toBeVisible();

  await userEvent.click(button);

  await expect(confirming).resolves.toBe(true);

  expect(screen.getByTestId("backdrop")).toBeEmptyDOMElement();
});

test("cancel", async () => {
  render(() => <DialogContainer />);

  const confirming = flush(() => confirm("hoge"));

  await userEvent.click(screen.getByRole("button", { name: "Cancel" }));

  await expect(confirming).resolves.toBe(false);
});

test("click backdrop", async () => {
  render(() => <DialogContainer />);

  const confirming = flush(() => confirm("hoge"));

  await userEvent.click(screen.getByTestId("backdrop"));

  await expect(confirming).resolves.toBe(false);
});

test("press escape", async () => {
  render(() => <DialogContainer />);

  const confirming = flush(() => confirm("hoge"));

  await userEvent.keyboard("{Escape}");

  await expect(confirming).resolves.toBe(false);
});
