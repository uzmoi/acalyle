import { render, screen } from "@solidjs/testing-library";
import { type UserEvent, userEvent } from "@testing-library/user-event";
import { type Element, flush } from "solid-js";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { ModalContainer } from "./container";
import { type Modal, createModal } from "./modal";

const renderModalContent = (data: () => string | undefined): Element => (
  <div data-testid="content">{data() ?? null}</div>
);

// oxlint-disable-next-line typescript/no-invalid-void-type typescript/explicit-function-return-type
const renderModal = (modal: Modal<string | void, unknown>) =>
  render(() => (
    <ModalContainer
      modal={modal}
      render={data => renderModalContent(data as () => string | undefined)}
    />
  ));

const getModalStatus = (): string | undefined => {
  const backdropEl = screen.getByTestId("modal_backdrop");
  return backdropEl.dataset.modalStatus;
};

describe("modal.open, modal.close", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(async () => {
    await vi.runAllTimersAsync();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  test("開く", () => {
    // Arrange
    const modal = createModal();
    renderModal(modal);

    // Act
    flush(() => {
      void modal.open();
    });

    // Assert
    expect(screen.getByTestId("content")).toBeVisible();
    expect(getModalStatus()).toBe("open");
  });

  test("modal.close を呼ぶと閉じる", async () => {
    // Arrange
    const modal = createModal("default");
    renderModal(modal);
    const open = vi.spyOn(modal, "open");
    flush(() => {
      void modal.open();
    });

    // Act
    let closing!: Promise<void>;
    flush(() => {
      closing = modal.close();
    });

    await Promise.resolve();
    flush();

    // Assert
    expect(open).toHaveResolvedWith("default");

    expect(getModalStatus()).toBe("closing");

    await flush(() => vi.runAllTimersAsync());
    await closing;

    expect(getModalStatus()).toBe("closed");
    expect(screen.queryByTestId("content")).toBeNull();
  });
});

describe("ユーザー操作", () => {
  const setup = (): { user: UserEvent; modal: Modal } => {
    const user = userEvent.setup();

    const modal = createModal();
    renderModal(modal);
    flush(() => {
      void modal.open();
    });

    return { user, modal };
  };

  test("Escape を押すと閉じる", async () => {
    // Arrange
    const { user } = setup();

    // Act
    await user.keyboard("[Escape]");

    // Assert
    expect(getModalStatus()).toBe("closing");
  });

  test("modal_backdrop をクリックすると閉じる", async () => {
    // Arrange
    const { user } = setup();

    // Act
    await user.click(screen.getByTestId("modal_backdrop"));

    // Assert
    expect(getModalStatus()).toBe("closing");
  });

  test("modal_backdrop の子をクリックしても閉じない", async () => {
    // Arrange
    const { user } = setup();

    // Act
    await user.click(screen.getByTestId("content"));

    // Assert
    expect(getModalStatus()).toBe("open");
  });
});

describe("連続", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(async () => {
    await vi.runAllTimersAsync();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  test("連続して modal.open を呼ぶと順番に連続的に開く", async () => {
    // Arrange
    const modal = createModal<string, string>("default");
    renderModal(modal);

    // Act
    flush(() => {
      void modal.open("first");
      void modal.open("second");
    });

    // Assert
    expect(getModalStatus()).toBe("open");
    expect(screen.getByTestId("content")).toHaveTextContent("first");

    flush(() => {
      void modal.close();
    });

    expect(getModalStatus()).toBe("open");
    expect(screen.getByTestId("content")).toHaveTextContent("second");

    await flush(() => vi.runAllTimersAsync());

    expect(getModalStatus()).toBe("open");
  });

  test("閉じている途中に modal.close を呼んでも作用しない", async () => {
    // Arrange
    const modal = createModal<string>();
    renderModal(modal);
    flush(() => {
      void modal.open("first");
    });

    // Act
    await flush(async () => {
      void modal.close();
      void modal.open("second");
      void modal.close();
      await vi.runAllTimersAsync();
    });

    // Assert
    expect(screen.getByTestId("content")).toHaveTextContent("second");
  });

  test("modal.open を呼んだ直後に modal.close を呼ぶと即時解決して閉じる", async () => {
    // Arrange
    const modal = createModal("default");
    const open = vi.spyOn(modal, "open");
    renderModal(modal);

    // Act
    flush(() => {
      void modal.open();
      void modal.close();
    });

    await Promise.resolve();
    flush();

    // Assert
    expect(open).toHaveResolvedWith("default");
    expect(getModalStatus()).toBe("closing");

    await flush(() => vi.runAllTimersAsync());

    expect(getModalStatus()).toBe("closed");
  });

  test("modal.close を呼んだ直後に modal.open を呼ぶと完全に閉じてから開き直す", async () => {
    // Arrange
    const modal = createModal("default");
    renderModal(modal);
    void modal.open();
    await flush(() => vi.runAllTimersAsync());

    // Act
    flush(() => {
      void modal.close();
      void modal.open();
    });

    await Promise.resolve();
    flush();

    // Assert
    expect(getModalStatus()).toBe("closing");

    await flush(() => vi.advanceTimersToNextTimerAsync());

    expect(getModalStatus()).toBe("open");
  });
});
