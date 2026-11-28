import { createEffect, createSignal, untrack } from "solid-js";
import type {
  ConnectionSnapshot,
  GqlNode,
  GraphqlConnection,
} from "./connection";

export const useConnection = <T extends GqlNode>(
  conn: () => GraphqlConnection<T>,
): (() => ConnectionSnapshot<T["id"]>) => {
  const [snapshot, setSnapshot] = createSignal<ConnectionSnapshot<T["id"]>>(
    untrack(conn).toConnectionSnapshot(),
  );

  createEffect(conn, conn => {
    void conn.loadNextPage();
    return conn.listen(() => {
      setSnapshot(conn.toConnectionSnapshot());
    });
  });

  return snapshot;
};
