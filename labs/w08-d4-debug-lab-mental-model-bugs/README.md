# Debugging Lab: Mental-Model Bugs
**Phase 2 · Week 8 · Day 4 · 2 hours** · Prereqs: P2.18–P2.22 ★

These are the bugs that confuse even working developers, because the code *looks* right. Each one tests a mental model from this week.

## Expected output (in some order: section 3 prints last)
```
1. Ram's items: []
2. Tokens: 1 2 3
4. Kitchen 1: order for Sita is ready
5. Original Sita status: new | done list: [ 'done', 'done' ]
3. Now serving token 101
3. Now serving token 102
3. Now serving token 103
```

## Method: draw it before you fix it
For every section, **draw the memory picture** on paper (or the whiteboard) *before* touching the code:
- Boxes for variables, arrows to objects in the heap (P2.18)
- Nested boxes for scopes (P2.19)
- "Who's left of the dot?" for `this` (P2.22)

Then explain to your partner, in one sentence, **why** the output is wrong. Only then fix it.

## Run sheet
| Time | Activity |
|---|---|
| 0:00–0:10 | Run it, compare with the expected output, list the 5 symptoms |
| 0:10–1:20 | Pairs: draw → explain → fix, one section at a time |
| 1:20–1:45 | 5 pairs each present one section **with their drawing** |
| 1:45–2:00 | Recap: which mental model was hardest? |

## Hint ladder
1. Section 1: `{ ...DEFAULT_ORDER }` copies how deep? Who owns `items`?
2. Section 2: how many variables called `next` exist? Which one does the inner function use?
3. Section 3: how many `i` variables does a `var` loop have? What is `i` when the timers finally run?
4. Section 4: what is to the left of the dot when `announce(sita)` is called?
5. Section 5: does `map` copy the objects inside the array?

**AI rule today:** after you've fixed a section yourself, you may ask AI to explain it. Compare its explanation with your drawing. Is it the same story?
