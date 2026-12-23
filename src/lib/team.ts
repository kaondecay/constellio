import { field, parseFrontMatter, splitBody, type Localized } from "./localizedMarkdown";

export type TeamMember = {
  /** File name without .md, used as the sort key and fallback name. */
  id: string;
  name: string;
  /** Optional line under the name (e.g. "Puzzle designer"); `role_ro` for Romanian. */
  role?: Localized;
  /** Web path of the photo, e.g. /team/ana.jpg — empty when not set. */
  photo: string;
  /** Optional CSS object-position for the photo crop, e.g. "50% 10%". */
  photoPosition?: string;
  /** Body text; a `<!-- ro -->` line starts the Romanian version. */
  bio: Localized;
};

const files = import.meta.glob("../../content/team/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function idOf(filePath: string) {
  return (filePath.split("/").pop() ?? filePath).replace(/\.md$/i, "");
}

export const TEAM_MEMBERS: TeamMember[] = Object.entries(files)
  .filter(([filePath]) => idOf(filePath).toLowerCase() !== "readme")
  .map(([filePath, raw]) => {
    const { meta, body } = parseFrontMatter(raw);
    const id = idOf(filePath);
    return {
      id,
      name: meta.name || id,
      role: meta.role ? field(meta, "role") : undefined,
      photo: meta.photo || "",
      photoPosition: meta.photo_position || undefined,
      bio: splitBody(body),
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));
