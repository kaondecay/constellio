import { describe, expect, it } from "vitest";

import { field, parseFrontMatter, splitBody } from "./localizedMarkdown";

describe("localizedMarkdown", () => {
  it("parses CRLF front matter with a BOM", () => {
    const { meta, body } = parseFrontMatter("﻿---\r\nname: Ana\r\nrole: Lead\r\n---\r\n\r\nHi\r\n");
    expect(meta).toEqual({ name: "Ana", role: "Lead" });
    expect(body).toBe("Hi");
  });

  it("reads <key>_ro and falls back to English", () => {
    const meta = { role: "Lead", role_ro: "Coordonare", short: "One line" };
    expect(field(meta, "role")).toEqual({ en: "Lead", ro: "Coordonare" });
    expect(field(meta, "short")).toEqual({ en: "One line", ro: "One line" });
    expect(field(meta, "missing")).toEqual({ en: "", ro: "" });
  });

  it("splits the body at the <!-- ro --> line", () => {
    expect(splitBody("Hello.\n\nMore.\n\n<!-- ro -->\n\nSalut.")).toEqual({
      en: "Hello.\n\nMore.",
      ro: "Salut.",
    });
    expect(splitBody("Only English.")).toEqual({ en: "Only English.", ro: "Only English." });
    expect(splitBody("English.\n<!--ro-->\n")).toEqual({ en: "English.", ro: "English." });
  });
});
