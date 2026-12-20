# Marking Guide + Answer Key: Mini Broken Project Exam (instructor only)

> Keep this file and `solutions/` off the projector and out of the student copy. For the exam, hand out only `index.html`, `app.js` and `EXAM-BRIEF.md`.

| # | Complaint | Reproduce | Evidence students should find | Root cause | Minimal fix |
|---|---|---|---|---|---|
| A | Strange total | Add any 2 dishes → total shows e.g. `0180200` | Hover `item.price` at a breakpoint: `"180"` (a string). The `#cart-total` line uses `reduce(… sum + item.price …)` | **Two causes:** (A1) `data-price` is a string, so it's stored as a string; (A2) the displayed total is a second `reduce` that ignores `plates` and joins strings, while the correct `total` is computed and then thrown away | A1 `Number(button.dataset.price)` · A2 display `total`. Accept either a full fix of both, or A2 + an explanation of A1. |
| B | Next enabled on the last page; then Previous "needs two clicks" | Go to the last page (4 of 4) → Next is still enabled → click it: page stays "4 of 4" → Previous: still "4 of 4" | `state.page` (breakpoint/log) becomes 5 while the server returns page 4 (it clamps). The `disabled` check uses `>` | (B1) off-by-one `state.page > totalPages`; (B2) `state` isn't synced with `data.page`, so it drifts | B1 `>=` · B2 `state.page = data.page`. Either alone stops the visible symptom; full marks need B1 + an explanation of the drift. |
| C | Cart empty after reload | Add items → reload → cart empty | Application → Local storage: the data IS saved under `momoExpress.examCart`, but `loadCart` reads `momoExpress.cart` | Key mismatch between save and load | Use `CART_KEY` in both |
| D | "Order placed!" for an invalid phone; cart lost | Add an item, name "Sita", phone "123" → "Order placed! … Ref: #undefined", cart emptied | Network: POST `/api/orders` → **400** with `errors.phone`. Code never checks `response.ok` | fetch doesn't reject on 4xx; success is assumed | Check `response.ok`; show `body.errors`; don't clear the cart on failure (+ try/catch for network errors) |

## Points per complaint (10 each)
- **Reproduce (2):** clear, numbered steps that someone else could follow.
- **Evidence + root cause (4):** names the tool AND what it showed, and points to the line(s) with the *why*. "I changed things until it worked" = 0–1.
- **Fix (2):** minimal and correct. Rewriting the whole file = max 1.
- **Test + explanation (2):** shows the complaint gone *and* re-checks a neighbouring feature (e.g. after fix C, the total still updates).

## Common partial answers
- A: wrapping the display in `Number(...)` → `NaN` or still wrong. Missed that the formula ignores plates.
- B: disabling Next on the last page only (B1), without noticing the drift. Give 3/4 for root cause if B2 is unexplained.
- D: adding `response.ok` but still clearing the cart on failure → 1/2 for the fix.

## After the exam (20 min debrief)
Walk through D live. It's the most important lesson: **"no error in the Console" does not mean "it worked"**.
