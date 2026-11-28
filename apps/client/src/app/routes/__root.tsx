import { Outlet, createRootRoute } from "@tanstack/solid-router";
import { lazy, Loading, type Component } from "solid-js";

const Devtools =
  import.meta.env.DEV ?
    lazy(async () => {
      const tanstackRouter = await import("@tanstack/react-router-devtools");
      const devtools = (
        <>
          <tanstackRouter.TanStackRouterDevtools />
        </>
      );
      return { default: () => devtools };
    })
  : () => null;

const Root: Component = () => {
  return (
    <div>
      <Outlet />
      <Loading>
        <Devtools />
      </Loading>
    </div>
  );
};

export const Route = createRootRoute({
  component: Root,
});
