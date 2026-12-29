import { useRouterState } from "@tanstack/react-router";

import { sanitizeReturnTo } from "@/lib/authRedirect";

/** This page, as the `returnTo` of a link to the sign-in form on /quiz. */
export function useReturnTo(): string | undefined {
  return useRouterState({
    select: (s) => sanitizeReturnTo(s.location.href) ?? undefined,
  });
}
