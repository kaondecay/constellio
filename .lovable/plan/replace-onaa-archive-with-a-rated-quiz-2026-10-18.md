# Replace "ONAA Archive" with a rated Quiz

## What you will get

- The menu item and home-page orbit chip "ONAA Archive" become **Quiz**, at `/quiz`. The old `/onaa-archive` address sends people to `/quiz`.
- Players sign in with email or Google. Everyone starts at **1000** rating, shown at the top of the quiz.
- Choose **General knowledge**, **Short problems**, or **Both**.
- Each question shows its text (math and images work like in the problem bank), its current rating, a running timer and the choices. You get one try. After answering, the correct choice is shown along with how much your rating and the question's rating changed.
- Questions come in a random order that is different for each player. You won't see a question again until you've answered every question in that category, then a new random round starts.

## Writing questions on GitHub

One file per question:
- `content/quiz/general-knowledge/<name>.md`
- `content/quiz/short-problems/<name>.md`

```text
---
rating: 1800
choices: [Sirius, Canopus, Arcturus, Vega]
answer: 1
---
Which is the brightest star in the night sky after the Sun?
```

- `rating`: the starting rating, from 0 to 5000. After that, players' results change it automatically. Editing it later won't overwrite the live rating.
- `answer`: the number of the correct choice (1 = first). It is never sent to the player's browser before they answer.
- A README and TEMPLATE in `content/quiz/` explain all this.

## Rating rules

Expected chance of a correct answer: `E = 1 / (1 + 10^((questionRating − playerRating) / 400))`.

Speed `s` goes from 1 to 0:
- General knowledge: 1 if answered within 10 s, falling to 0 at 1 min.
- Short problems: 1 if answered within 1 min, falling to 0 at 10 min.

Player:
- Correct: `+ round(3 + 17 × (0.6·(1 − E) + 0.4·s))`. That is +3 at least and +20 at most. A harder question and a faster answer give more.
- Wrong: `− round(3 + 17 × E)`. That is −3 at least and −20 at most. Missing an easy question costs more.

Question:
- Solved: `− round(5 × (1 − E))`. That is between 0 and −5. It is close to 0 when the solver is much stronger than the question.
- Missed: `+ round(5 × E)`. That is between 0 and +5. It is close to 0 when the player is much weaker than the question.
- Ratings stay between 0 and 5000.

The 0.6 / 0.4 split between difficulty and speed is my choice, and it's easy to change.

## Technical details

- Turn on Lovable Cloud with email and Google sign-in, using the managed `/auth` page. Add a `profiles` table (`rating` default 1000), created automatically on signup.
- Tables:
  - `quiz_question_ratings` (question_id text PK, category, rating)
  - `quiz_attempts` (user_id, question_id, category, round, correct, seconds, deltas, created_at)
  - `quiz_sessions` (user_id, question_id, served_at), used for timing on the server
- All tables have RLS: users read only their own rows. Rating writes happen only inside server functions.
- Question Markdown is read only on the server (`*.server.ts` glob), so answers never reach the browser bundle.
- Server functions (`requireSupabaseAuth`):
  - `getNextQuestion(category)`: picks a random unseen question for this user in the current round and starts a new round when all are done. Seeds the rating from the file the first time a question is seen. Records `served_at` and returns the question without its answer.
  - `submitAnswer(questionId, choice)`: computes the time on the server from `served_at` and applies the formulas above in one database function (with row locks). Returns the correct choice and both rating changes.
- The rating maths lives in `src/lib/quizRating.ts`, with unit tests for the ±3/±20 and 0/±5 limits and the speed windows.
- Route `src/routes/_authenticated/quiz.tsx`. Signed-out visitors go to sign-in. `src/routes/onaa-archive.tsx` becomes a redirect. Nav and i18n labels are updated (Romanian: "Quiz").
- Add a sign-in / sign-out control to the nav that reflects session state.
