import { createFileRoute, redirect } from "@tanstack/react-router";

// Old address — the ONAA Archive was replaced by the Quiz.
export const Route = createFileRoute("/onaa-archive")({
  beforeLoad: () => {
    throw redirect({ to: "/quiz", replace: true });
  },
});
