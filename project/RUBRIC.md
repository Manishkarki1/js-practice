# Rubric: Project 1 (50 points)

| Criterion | 0 — Not yet | 3 — Partly | 5 — Yes |
|---|---|---|---|
| **Data loading** (fetch, async/await, response.ok) | Hard-coded data | Fetches, but no error/empty state | Loading, error and empty states all handled |
| **Rendering & DOM** | innerHTML with user data / hard-coded cards | Renders from data with minor issues | Renders from data, `textContent`/`createElement`, re-renders cleanly |
| **Search, filter, sort, pagination** | Missing | Works but with edge-case bugs (case, page reset, last page) | All correct, including edge cases |
| **Debounce** | Missing | One request per keystroke reduced but buggy | Correct debounce, created once |
| **Cart** (delegation, immutability, totals) | Broken totals / mutation bugs | Works with small issues | Add/qty/remove correct, totals as numbers, delegated events |
| **Persistence** | Lost on reload | Saved but crashes on bad data | Survives reload, handles corrupted data |
| **Checkout & validation** | None | Validation without field messages | Field-level messages, focus on first error, saves the order, clears the cart |
| **Code quality & modules** | One huge file, `var`, `==` | Some modules/pure functions | Clear modules, pure calculations, good names, no duplication |
| **Debugging & AI evidence** | Logs missing | Logs thin or vague | 3+ real bugs with evidence; 5+ AI entries incl. one where AI was wrong |
| **Explain + live change (demo)** | Can't explain own code | Explains with help | Explains the data flow and makes the live change confidently |

**Responsive/accessibility gate:** if the app is unusable at 320px or fails the keyboard test, cap the total at 35 until it's fixed.

**43–50** excellent · **33–42** solid · **< 33** resubmit after a catch-up session
