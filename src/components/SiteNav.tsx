import { Link } from "@tanstack/react-router";
import starMarkAsset from "@/assets/constellio-stars.png.asset.json";
import { useI18n, type TKey } from "@/lib/i18n";

const LINKS: { to: string; key: TKey }[] = [
  { to: "/", key: "nav.home" },
  { to: "/daily-puzzle", key: "nav.daily" },
  { to: "/resources", key: "nav.resources" },
  { to: "/problem-bank", key: "nav.problems" },
  { to: "/our-contest", key: "nav.contest" },
  { to: "/astronews", key: "nav.news" },
  { to: "/meet-the-team", key: "nav.team" },
  { to: "/contact", key: "nav.contact" },
];

export function StarMark() {
  return (
    <img
      src={starMarkAsset.url}
      alt=""
      aria-hidden="true"
      className="h-10 w-10 shrink-0 object-contain drop-shadow-[0_0_7px_var(--star-warm)]"
    />
  );
}

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      className="flex items-center overflow-hidden rounded-full border border-primary/40 text-xs font-semibold uppercase tracking-widest"
      title={t("lang.label")}
      aria-label={t("lang.label")}
    >
      {(["en", "ro"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1 transition ${
            lang === l
              ? "bg-primary/20 text-primary"
              : "text-primary/50 hover:text-primary/80"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function SiteNav() {
  const { t } = useI18n();

  return (
    <nav className="relative z-20 flex flex-col items-center gap-2 px-4 py-3 md:flex-row md:gap-x-1 md:gap-y-2 md:px-8">
      <Link to="/" className="flex shrink-0 items-center gap-2 md:mr-4">
        <StarMark />
        <span
          className="font-[family-name:var(--font-script)] text-4xl leading-none text-[oklch(0.9_0.07_235)] translate-y-1.5"
          style={{
            textShadow:
              "0 0 12px oklch(0.85 0.09 235 / 0.55), 0 0 34px oklch(0.72 0.12 240 / 0.35)",
          }}
        >
          Constellio
        </span>
      </Link>
      <div className="flex flex-col flex-wrap items-center justify-center gap-1 md:flex-1 md:flex-row md:gap-x-1 md:gap-y-2">
        {LINKS.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            activeOptions={{ exact: l.to === "/" }}
            activeProps={{ className: "text-primary/80 border-primary/50" }}
            inactiveProps={{
              className: "text-primary/55 border-transparent",
            }}
            className="rounded-full border border-transparent px-3 py-1 text-center font-alice text-base font-semibold transition hover:text-primary/80"
          >
            {t(l.key)}
          </Link>
        ))}
        <div className="mt-2 md:hidden">
          <LanguageToggle />
        </div>
      </div>
      <div className="hidden shrink-0 items-center gap-2 md:invisible md:ml-4 md:flex" aria-hidden="true">
        <StarMark />
        <span
          className="font-[family-name:var(--font-script)] text-4xl leading-none text-[oklch(0.9_0.07_235)] translate-y-1.5"
          style={{
            textShadow:
              "0 0 12px oklch(0.85 0.09 235 / 0.55), 0 0 34px oklch(0.72 0.12 240 / 0.35)",
          }}
        >
          Constellio
        </span>
      </div>
      <div className="absolute right-4 top-4 hidden md:block">
        <LanguageToggle />
      </div>
    </nav>
  );
}
