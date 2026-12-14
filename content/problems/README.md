# Problem bank content

Every file in this folder is one problem. To add a problem, create a new
`.md` file here (copy `TEMPLATE.md`), commit it, and it shows up on the site
at `/problem-bank/<file-name-without-.md>`.

## File name

The file name is the problem's address, so keep it lowercase with dashes:

```
ioaa-2019-t05.md   ->  /problem-bank/ioaa-2019-t05
```

## Header fields

| Field       | Required | Notes                                        |
| ----------- | -------- | -------------------------------------------- |
| `title`     | yes      | Shown in the list and as the page title       |
| `contest`   | yes      | IOAA, IOAA jr., IAO, USAAAO, ONAA, OJAA, ...  |
| `year`      | yes      | e.g. `2019`                                   |
| `topics`    | yes      | Comma separated inside `[ ]`                  |
| `difficulty`| yes      | 1 to 5                                        |
| `round`     | no       | Theory, Data analysis, Observation, ...       |
| `answer`    | no       | Short final answer (can contain math)         |
| `numericAnswer` | no   | Value for the answer checker, e.g. `1.234e9`; `none` hides it |
| `numericUnit` | no     | Unit shown next to the answer checker         |
| `sourceUrl` | no       | Link to the original paper or page            |

Use the contest and topic names already listed in `src/lib/problems.ts` so
the filters keep working.

## Body sections

- `## Problem` — the statement (required)
- `## Hint` — one block per hint, repeat as many times as you like
- `## Answer` — alternative to the `answer` header field, for longer answers
- `## Solution` — the full worked solution

## Math

Inline math goes between single dollars: `$L = 4\pi R^2 \sigma T^4$`.
Display math goes between double dollars on its own lines.

## Images

Put image files in `public/problems/` and reference them from the statement:

```
![Light curve](/problems/ioaa-2019-t05-curve.png)
```
