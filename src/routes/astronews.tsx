import { createFileRoute, redirect } from "@tanstack/react-router";

// Old published URL — kept working with a permanent redirect.
export const Route = createFileRoute("/astronews")({
  beforeLoad: () => {
    throw redirect({ to: "/onaa-archive", replace: true });
  },
});
