# Debugging Lab: Reading Error Messages
**Phase 2 · Week 5 · Day 4 · 2 hours** · Prereqs: P2.01–P2.05

Six tiny programs, six bugs. Five of them crash with an error message. One gives the **wrong answer silently**, which is the most dangerous kind.

> **Rule for today:** before changing ANY code, read the error out loud to your partner and answer the 4 questions below.

## Anatomy of an error (put this on the board)
```
/path/bug1-bill.js:4                ← ① WHERE: file and line number
const total = plates * pricePerplate;
                       ^            ← ② the exact spot
ReferenceError: pricePerplate is not defined     ← ③ TYPE: ④ MESSAGE
    at Object.<anonymous> (/path/bug1-bill.js:4:24)   ← stack trace (line 4, column 24)
```
**The 4 questions:** ① Which file and line? ② Which exact spot? ③ What **type** of error? ④ What does the message say, in plain words?

## The error types you'll see most
| Type | Plain words | Usual cause |
|---|---|---|
| `SyntaxError` | "I can't even read this" | Missing `)` `}` `"`, typo in a keyword. Nothing runs at all. |
| `ReferenceError` | "I don't know that name" | Typo in a variable name, wrong case, used before declared |
| `TypeError` | "That kind of value can't do that" | Calling something that isn't a function, reading a property of `undefined`/`null`, reassigning a `const` |
| *(no error)* | Wrong output | Logic bug: wrong operator, string vs number, wrong order |

## Run sheet
| Time | Activity |
|---|---|
| 0:00–0:15 | Instructor runs bug 1 live and answers the 4 questions on the board |
| 0:15–1:15 | Pairs: bugs 2–6. Fill in the log **before** fixing. |
| 1:15–1:40 | Pairs swap: each writes a NEW one-line bug for the other pair to diagnose |
| 1:40–2:00 | Recap: "Which error type was easiest to fix? Which bug had no error at all?" |

## Log
```
Bug # | Line | Type | Message in plain words | Cause | Fix | Output after fix
```

## Rules
- **No AI today.** This is an AI-free exercise (AI Independence Rule 3).
- Fix only the bug. Don't rewrite the program.
