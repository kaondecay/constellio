import {
  field,
  mapLocalized,
  parseFrontMatter,
  splitBody,
  type Localized,
} from "./localizedMarkdown";

/**
 * A contest, parsed from its Markdown file in `content/contests/`. Every text
 * field has a Romanian version (`<field>_ro` in the front matter, or the body
 * after a `<!-- ro -->` line) that falls back to the English one.
 */
export type ContestInfo = {
  /** File name without .md, used as the sort key. */
  id: string;
  name: Localized;
  /** One-line summary shown under the name. */
  short: Localized;
  /** Web path of the logo, e.g. /contests/ojaa-sim.png — empty when not set. */
  logo: string;
  /** Dates split on `;`, each shown on its own line. */
  dates: Localized<string[]>;
  /** Categories split on `,`, each shown as a tag. */
  categories: Localized<string[]>;
  /** Body text of the markdown file (the longer description). */
  description: Localized;
};

const files = import.meta.glob("../../content/contests/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function idOf(filePath: string) {
  return (filePath.split("/").pop() ?? filePath).replace(/\.md$/i, "");
}

const splitOn = (separator: string) => (value: string) =>
  value
    .split(separator)
    .map((part) => part.trim())
    .filter(Boolean);

export const CONTESTS_INFO: ContestInfo[] = Object.entries(files)
  .filter(([filePath]) => idOf(filePath).toLowerCase() !== "readme")
  .map(([filePath, raw]) => {
    const { meta, body } = parseFrontMatter(raw);
    const id = idOf(filePath);
    const name = field(meta, "name");
    return {
      id,
      name: { en: name.en || id, ro: name.ro || id },
      short: field(meta, "short"),
      logo: meta.logo || "",
      dates: mapLocalized(field(meta, "dates"), splitOn(";")),
      categories: mapLocalized(field(meta, "categories"), splitOn(",")),
      description: splitBody(body),
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));
