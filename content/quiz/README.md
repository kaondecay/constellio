# Quiz questions

One file per question, in one of two folders:

- `content/quiz/general-knowledge/` (full time bonus within 10 s, none after 1 min)
- `content/quiz/short-problems/` (full time bonus within 1 min, none after 10 min)

```
---
rating: 1800
choices: [Sirius, Canopus, Arcturus, Vega]
answer: 1
---
Which is the brightest star in the night sky after the Sun?
```

- `rating`: starting rating (0–5000). After that, players' results change it
  automatically. Editing it later does not reset the live rating.
- `answer`: number of the correct choice (1 = first).
- Choices containing commas: leave out `choices:` and add a section instead:

```
## Choices
- $1.5 \times 10^{8}$ km
- 8 light-minutes, roughly
```

Math (`$...$`) and images (`![caption](/problems/file.png)`) work like in the
problem bank. Don't rename a file once people have played it: the file name
is the question's identity.
