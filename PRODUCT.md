# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences, treated as equals:

- **Romanian olympiad students.** High-school students preparing for OJAA (county/regional stage) → ONAA (national) → IOAA / IOAA Jr. selection. They read the site in Romanian or English and train with past papers, grile (multiple-choice questions) and blind-map (hartă mută) exercises.
- **International IOAA students.** Students in any country preparing for IOAA and their own national selections. They read in English and mainly use the IOAA / IOAA Jr. part of the archive.

Secondary, designed for on purpose: **beginners and curious newcomers.** Middle schoolers and hobbyists with no olympiad experience, often arriving through the daily puzzles. They need a way in that doesn't assume contest jargon.

The core job: find past problems by chapter and difficulty, attempt them, check the answer, read a worked solution, and keep a daily training rhythm.

## Product Purpose

Past astronomy olympiad problems are spread across dozens of sites as rigid PDFs. Constellio gathers them into one dynamic, searchable archive with worked solutions, then adds the practice habits around it: timed and rated quizzes, daily observing puzzles, and practice contests.

**Success (next year): a daily habit.** Students return every day for the daily puzzles, the quiz rating and their saved problem-bank progress. Retention is the primary measure.

## Positioning

The first dynamic archive of the biggest astronomy olympiads (IOAA, IOAA Jr., OJAA, ONAA): problems are individual pages sorted by chapter and difficulty, not PDFs. It is paired with daily, Wordle-like observational training (Constellio star-hopping, Messier of the Day). It is bilingual and built by olympians.

## Operating Context

- Used for self-study at home and on phones between classes. Daily puzzles reset at midnight UTC.
- Practice contests (OJAA-Sim., ONAA-Sim.) run online about 1–2 weeks before the official rounds, under exam conditions.
- Content is Markdown in the repo (`content/`), edited by the team. The site syncs with Lovable (see AGENTS.md / CLAUDE.md).

## Capabilities and Constraints

- **Problem bank** (`/problem-bank`): about 1,100 problems from IOAA 2007–2026, IOAA Jr. 2022–2025, OJAA 2010–2026 and ONAA 2010–2026. It has a filter by chapter (fixed topic list), contest, year and difficulty (1–5), hints, worked solutions, a numeric "check your answer" box (10% tolerance), and completion tracking for signed-in users.
- **Quiz** (`/quiz`): practice tests built from OJAA/ONAA grile, plus a rated quiz with live ratings. Answers never reach the client, and rating writes are server-only.
- **Daily puzzles** (`/daily-puzzles`): Constellio (connect two constellations through bordering ones on a star globe with no borders drawn) and Messier of the Day, with leaderboards.
- **Our contests**: OJAA-Sim. and ONAA-Sim.
- Also: Resources (recommended books and materials), ONAA archive, Meet the team, Contact.
- Accounts are optional. They save progress, custom practice tests and leaderboard entries.
- Bilingual en / ro throughout, with a toggle. Romanian contest terms (grilă, problemă, Juniori, Seniori, hartă mută) are product vocabulary.
- **Free and non-commercial:** no ads, no paid tiers.
- Stack (existing): TanStack Start + React, Tailwind, Supabase, built on Lovable.

## Brand Commitments

- Name: **Constellio** (also the name of the flagship daily puzzle).
- **Independent and unofficial.** Constellio is a student-run project with no affiliation with the OJAA/ONAA organisers or IOAA. Never imply endorsement or present Sim. contests as official.
- Voice: **peer-to-peer.** Olympians writing for olympians: direct, a bit playful, and precise about the physics.

## Evidence on Hand

- The problem archive itself (`content/problems/`, about 1,100 files) and quiz questions (`content/quiz/`).
- Team: Alexandru Kelemen (founder, lead developer, daily puzzles), Tiana Lițcanu (ONAA archive & quiz bank), Robert Amariei (OJAA-Sim. & ONAA-Sim.). Bios and photos are still placeholders.
- There are no testimonials, user counts, results statistics or press yet. Don't invent them.

## Product Principles

1. **Problems first.** The archive is the core. Everything else exists to bring students back to solving.
2. **Built for return visits.** Favour daily rhythm, saved progress and visible improvement over one-off visits.
3. **Rigour without gatekeeping.** Be exact about the physics, but give newcomers a way in.
4. **Two languages, both first-class.** Romanian and international students get the same product.
5. **Honest and independent.** No fake numbers, no implied official status, no paywalls.
