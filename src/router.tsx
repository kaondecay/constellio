import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Hovering or focusing a link loads its route (code and loader data) in
    // the background, so the click itself rarely waits on the network.
    defaultPreload: "intent",
    // A short pause first, so sweeping the pointer across a list of problems
    // does not start a request for every row it crosses.
    defaultPreloadDelay: 100,
    // Preloaded data stays usable for 30 s (the router default). It was 0,
    // which threw every preload away and refetched on click.
    defaultPreloadStaleTime: 30_000,
  });

  return router;
};
