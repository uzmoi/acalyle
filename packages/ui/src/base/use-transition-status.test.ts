import { renderHook } from "@solidjs/testing-library";
import { timeout } from "emnorst";
import { type Setter, createSignal, flush } from "solid-js";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import {
  type TransitionStatus,
  type UseTransitionStatusOptions,
  useTransitionStatus,
} from "./use-transition-status";

const transition = (): Promise<void> => timeout(1000);

describe("useTransitionStatus", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("初期値", () => {
    test("show: false, appear: true", () => {
      const { result } = renderHook(useTransitionStatus, [
        { show: () => false, appear: true, transition },
      ]);

      expect(result()).toBe("exited");
    });

    test("show: false, appear: false", () => {
      const { result } = renderHook(useTransitionStatus, [
        { show: () => false, appear: false, transition },
      ]);

      expect(result()).toBe("exited");
    });

    test("show: true, appear: true", async () => {
      const { result } = renderHook(useTransitionStatus, [
        { show: () => true, appear: true, transition },
      ]);

      expect(result()).toBe("entering");

      await flush(() => vi.runAllTimersAsync());

      expect(result()).toBe("entered");
    });

    test("show: true, appear: false", () => {
      const { result } = renderHook(useTransitionStatus, [
        { show: () => true, appear: false, transition },
      ]);

      expect(result()).toBe("entered");
    });
  });

  describe("enter", () => {
    const useTransitionStatusWrapped = (
      options?: Partial<UseTransitionStatusOptions>,
    ): readonly [Setter<boolean>, () => TransitionStatus] => {
      const [show, setShow] = createSignal(false);
      const status = useTransitionStatus({ show, transition, ...options });
      return [setShow, status] as const;
    };

    test('`enter: false`なら"entering"を挟まずに"entered"に移行', () => {
      const {
        result: [setShow, status],
      } = renderHook(useTransitionStatusWrapped, [{ enter: false }]);

      flush(() => setShow(true));

      expect(status()).toBe("entered");
    });

    test("-> entering -> entered", async () => {
      const {
        result: [setShow, status],
      } = renderHook(useTransitionStatusWrapped, []);

      flush(() => setShow(true));

      expect(status()).toBe("entering");

      await flush(() => vi.runAllTimersAsync());

      expect(status()).toBe("entered");
    });

    test("中断", () => {
      const {
        result: [setShow, status],
      } = renderHook(useTransitionStatusWrapped, []);

      flush(() => setShow(true));
      flush(() => setShow(false));

      expect(status()).toBe("exited");
    });
  });

  describe("exit", () => {
    const useTransitionStatusWrapped = (
      options?: Partial<UseTransitionStatusOptions>,
    ): readonly [Setter<boolean>, () => TransitionStatus] => {
      const [show, setShow] = createSignal(true);
      const status = useTransitionStatus({
        appear: false,
        show,
        transition,
        ...options,
      });
      return [setShow, status] as const;
    };

    test('`exit: false`なら"exiting"を挟まずに"exited"に移行', () => {
      const {
        result: [setShow, status],
      } = renderHook(useTransitionStatusWrapped, [{ exit: false }]);

      flush(() => setShow(false));

      expect(status()).toBe("exited");
    });

    test("-> exiting -> exited", async () => {
      const {
        result: [setShow, status],
      } = renderHook(useTransitionStatusWrapped, []);

      flush(() => setShow(false));

      expect(status()).toBe("exiting");

      await flush(() => vi.runAllTimersAsync());

      expect(status()).toBe("exited");
    });

    test("中断", () => {
      const {
        result: [setShow, status],
      } = renderHook(useTransitionStatusWrapped, []);

      flush(() => setShow(false));
      flush(() => setShow(true));

      expect(status()).toBe("entered");
    });
  });
});
