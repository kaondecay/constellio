import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/problem-bank")({
  component: () => <Outlet />,
});
