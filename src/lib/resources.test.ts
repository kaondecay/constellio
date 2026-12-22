import { describe, expect, it } from "vitest";

import { LEGACY_SECTION, RESOURCE_SECTION_SLUGS, SECTIONS } from "@/lib/resources";

describe("resources catalogue", () => {
  it("has exactly two sections, online first and books last", () => {
    expect(SECTIONS.map((s) => s.slug)).toEqual(["online-tools", "books"]);
    expect(RESOURCE_SECTION_SLUGS).toEqual(SECTIONS.map((s) => s.slug));
  });

  it("lists books without any link or PDF", () => {
    const books = SECTIONS.find((s) => s.slug === "books")!;
    expect(books.items.length).toBeGreaterThan(0);
    for (const item of books.items) {
      expect(item.href).toBeUndefined();
      expect(item.title.toLowerCase()).not.toContain(".pdf");
    }
  });

  it("links every online resource, and none to a PDF", () => {
    for (const section of SECTIONS.filter((s) => s.slug !== "books")) {
      for (const item of section.items) {
        expect(item.href).toMatch(/^https:\/\//);
        expect(item.href!.toLowerCase()).not.toMatch(/\.pdf($|[?#])/);
      }
    }
  });

  it("keeps titles unique (they are React keys and search keys)", () => {
    const titles = SECTIONS.flatMap((s) => s.items.map((i) => i.title));
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("keeps every item that was listed before the merge", () => {
    expect(SECTIONS.flatMap((s) => s.items).length).toBe(15);
  });

  it("maps every old section slug to a current one", () => {
    expect(LEGACY_SECTION["online-materials"]).toBe("online-tools");
    for (const slug of Object.values(LEGACY_SECTION)) {
      expect(RESOURCE_SECTION_SLUGS).toContain(slug);
    }
  });
});
