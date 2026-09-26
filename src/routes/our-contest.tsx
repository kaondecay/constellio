import { createFileRoute, redirect } from "@tanstack/react-router";

// Old published URL — kept working with a permanent redirect.
export const Route = createFileRoute("/our-contest")({
  beforeLoad: () => {
    throw redirect({ to: "/our-contests", replace: true });
  },
});
