import type { SkyGymMode } from "@/data/skyGymTiers";
import { useI18n, type TKey } from "@/lib/i18n";
import { SKY_GYM_CATALOGS } from "@/lib/skyGymCatalog";

type ModeKey =
  | "kind"
  | "desc"
  | "cta"
  | "art"
  | "setup"
  | "question"
  | "input"
  | "placeholder"
  | "noMatch"
  | "one"
  | "many"
  | "help.note"
  | "help.1"
  | "help.2"
  | "help.3"
  | "help.4"
  | "help.5"
  | "help.lists"
  | "mixed.help"
  | "mixed.list"
  | "mixed.search"
  | "mixed.noMatch"
  | "mixed.flat"
  | "mixed.empty";

/** A Sky Gym mode's strings (`gym.con.*` / `gym.mes.*`) and object names in the page's language. */
export function useGymText(mode: SkyGymMode) {
  const { t, lang } = useI18n();
  const catalog = SKY_GYM_CATALOGS[mode];
  const tm = (key: ModeKey) =>
    t(`gym.${mode === "constellations" ? "con" : "mes"}.${key}` satisfies TKey);

  /** The noun for `n` items; Romanian adds "de" from 20 up (33 de constelații). */
  const unit = (n: number) => {
    if (n === 1) return tm("one");
    const rest = n % 100;
    const de = lang === "ro" && n > 0 && (rest === 0 || rest >= 20);
    return `${de ? "de " : ""}${tm("many")}`;
  };

  const typeName = (id: string) => {
    const type = catalog.messierType(id);
    return type ? t(`gym.type.${type}`) : "";
  };
  /** One short description for lists: the common name, else the type. */
  const shortName = (id: string) => catalog.commonName(id, lang) ?? typeName(id);

  /** What an object is, after its label: common name, type, host constellation. */
  const details = (id: string) =>
    [catalog.commonName(id, lang), typeName(id), catalog.host(id)].filter((x): x is string =>
      Boolean(x),
    );

  const degrees = (d: number) => {
    const text = d.toFixed(1);
    return lang === "ro" ? text.replace(".", ",") : text;
  };

  return { t, lang, tm, unit, details, typeName, shortName, degrees, catalog };
}
