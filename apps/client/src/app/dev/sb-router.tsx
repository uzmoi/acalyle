import { createJSXDecorator } from "storybook-solidjs-vite";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/solid-router";

// https://github.com/TanStack/router/discussions/952#discussioncomment-8714622
const router = /* #__PURE__ */ (() => {
  const rootRoute = createRootRoute();
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
  });
  const memoryHistory = createMemoryHistory({ initialEntries: ["/"] });
  const routeTree = rootRoute.addChildren([indexRoute]);
  return createRouter({ routeTree, history: memoryHistory });
})();

export const withTanstackRouter = createJSXDecorator(Story => (
  <RouterProvider router={router} defaultComponent={Story} />
));
