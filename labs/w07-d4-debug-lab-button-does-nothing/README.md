# Debugging Lab: "The Button Does Nothing!"
**Phase 2 · Week 7 · Day 4 · 2 hours** · Prereqs: P2.10–P2.13

The new Quick Order page shows an **empty menu**, and nothing works. The owner wants:

1. The menu shows 4 dishes, each with an **Add** button.
2. **Add** increases the cart count and total.
3. The cart **survives a reload**.
4. Typing "buff" + **Filter** shows only Buff Momo, and its Add button still works.
5. **Checkout** shows the thanks message *after* clicking, without reloading the page.

There are **7 bugs** in `app.js` and `index.html`. Fixing one often reveals the next.

## Your tools
- **Console:** red errors with a file and line, and `console.log` checks
- **Elements:** does the element exist? Did JS change it?
- **Application → Local storage:** what is *actually* saved?
- **Sources → breakpoints** *(new today)*: click a line number in `app.js`, then reload or click. Execution pauses, and you can hover variables to see their values.

## Run sheet
| Time | Activity |
|---|---|
| 0:00–0:15 | Instructor demo: a breakpoint in Sources, step over, hover a variable |
| 0:15–1:25 | Pairs fix bugs. Write evidence before fixing. |
| 1:25–1:45 | Pairs present: which tool found which bug |
| 1:45–2:00 | Recap: "The 7 reasons a button does nothing" (make the class poster) |

## Log
```
Requirement # | Symptom | Tool + evidence | Cause | Fix
```

## Hint ladder
1. Console error on load → what is `null`? When does the script run compared to the HTML?
2. `querySelector("menu-list")`: what kind of selector is that?
3. The thanks message appears on load, not on click. What does `showThanks()` with brackets do?
4. Checkout makes the page flash and reload. What's missing in the submit handler?
5. Reload: the cart breaks or resets. Look at Application → Local storage. What text is saved?
6. Filter always shows everything. Log `term`. How do you read what's typed in an input?
7. After filtering, Add does nothing. Which buttons got the listeners? Do they still exist?
