import { useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { useReturnTo } from "@/hooks/use-return-to";
import { useI18n } from "@/lib/i18n";
import { useProblemCompletions } from "@/lib/problemCompletions";

/**
 * The completion circle next to a problem title. Empty: a plain grey circle
 * with a dashed ring. Done: a light green disc with a dark green tick. Clicking
 * toggles it for the signed-in user; signed out, it opens the sign-in page
 * and comes back here afterwards.
 */
export function CompletionToggle({
  problemId,
  size = "sm",
  className = "",
}: {
  problemId: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const returnTo = useReturnTo();
  const { ready, signedIn, isCompleted, toggle } = useProblemCompletions();
  const done = isCompleted(problemId);

  const label = !ready
    ? t("pb.done.mark")
    : !signedIn
      ? t("pb.done.signIn")
      : done
        ? t("pb.done.unmark")
        : t("pb.done.mark");

  function onClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!ready) return;
    if (!signedIn) {
      void navigate({ to: "/quiz", search: { returnTo } });
      return;
    }
    void toggle(problemId);
  }

  const box = size === "md" ? "size-6" : "size-[1.125rem]";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={signedIn ? done : undefined}
      aria-label={label}
      title={label}
      className={`group/done relative inline-flex shrink-0 items-center justify-center rounded-full align-middle transition duration-200 focus-visible:ring-2 focus-visible:ring-baby-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${box} ${
        done
          ? "bg-[#a7f3c4] text-[#14532d] shadow-[0_0_12px_rgba(134,239,172,0.28)] hover:bg-[#bbf7d0]"
          : "border-[1.5px] border-dashed border-white/30 bg-white/[0.04] hover:border-white/55 hover:bg-white/[0.07]"
      } ${className}`}
    >
      {/* The circle is small: pad its hit area invisibly. */}
      <span aria-hidden="true" className="absolute -inset-2 rounded-full" />
      {done ? (
        <Check
          aria-hidden="true"
          strokeWidth={3.25}
          className={size === "md" ? "size-3.5" : "size-[11px]"}
        />
      ) : null}
    </button>
  );
}
