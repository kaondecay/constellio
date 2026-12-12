# Team files

Each file in this folder is one person's card on the **Meet the team** page
(`/meet-the-team`). One file = one card. The files are sorted by name
(`member-1.md`, `member-2.md`, …), which is the order they appear on the page.

## How to edit a card on GitHub

Open a file (for example `member-1.md`) and edit it like this:

```text
---
name: Ana Popescu
role: Puzzle designer
photo: /team/ana.jpg
---

Ana writes the daily puzzles and loves optical illusions.
Add as many lines as you want — blank lines start a new paragraph.
```

Rules:

- `name` — shown at the top of the card. Required (falls back to the file name).
- `role` — optional, shown under the name in smaller text.
- `photo` — optional. Put the image in `public/team/` and write the path as
  `/team/your-file.jpg` (with the leading slash, without `public/`). Until a
  photo is set, the card shows an empty image slot.
- Everything below the second `---` is the person's description, shown in
  the card. Plain text is fine; math like `$E = mc^2$` also renders.

## Romanian version

The language toggle (en / ro) switches the card text. Add Romanian like this:

```text
---
name: Ana Popescu
role: Puzzle designer
role_ro: Concepția puzzle-urilor
photo: /team/ana.jpg
---

Ana writes the daily puzzles.

<!-- ro -->

Ana scrie puzzle-urile zilnice.
```

- `role_ro` — the role in Romanian. Without it, Romanian readers see `role`.
- A line with only `<!-- ro -->` splits the description: English above,
  Romanian below. Without it, both languages show the same text.

To add a fourth person, add a new file (for example `member-4.md`) following
the same shape. To remove someone, delete their file.
