import { mono, textBtn } from "@/components/quiz/styles";
import { useAuthUser } from "@/hooks/use-auth-user";
import { supabase } from "@/integrations/supabase/client";
import { clearReturnTo } from "@/lib/authRedirect";
import { useI18n } from "@/lib/i18n";

/** The account readout: a quiet "Signed in · email · Sign out" line, right-aligned. */
export function SignedInAs({ email, className = "" }: { email: string; className?: string }) {
  const { t } = useI18n();
  return (
    <div className={`flex flex-wrap items-center justify-end gap-x-3 gap-y-1 ${className}`}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-baby-blue/80" />
      <span className={`${mono} text-[10.5px] tracking-[0.2em] text-muted-foreground/80 uppercase`}>
        {t("quiz.signedIn")}
      </span>
      <span
        className={`hidden max-w-[16rem] truncate ${mono} text-[11px] text-foreground/70 sm:inline`}
      >
        {email}
      </span>
      <span aria-hidden="true" className="h-3.5 w-px bg-white/[0.12]" />
      <button
        onClick={() => {
          clearReturnTo();
          void supabase.auth.signOut();
        }}
        className={textBtn}
        title={email}
      >
        {t("auth.signOut")}
      </button>
    </div>
  );
}

/** For pages open to everyone: nothing until a session is known. */
export function SignedInReadout({ className }: { className?: string }) {
  const { user } = useAuthUser();
  return user ? <SignedInAs email={user.email ?? ""} className={className} /> : null;
}
