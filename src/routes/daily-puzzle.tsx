import { createFileRoute, redirect } from "@tanstack/react-router";

// Old published URL — kept working with a redirect.
export const Route = createFileRoute("/daily-puzzle")({
  beforeLoad: () => {
    throw redirect({ to: "/daily-puzzles", replace: true });
  },
});
