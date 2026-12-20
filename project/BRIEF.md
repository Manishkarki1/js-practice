# Project 1: Individual Web Application

**Weeks 5–10 · Individual · Demo + deploy: Week 10**
**Syllabus:** *HTML, CSS, JavaScript, browser APIs · independent fundamentals and debugging*

## What you build
A working **Momo Express online menu & order app**, or your **own idea with the same features** (approve it with the instructor by Week 6). Examples: a StudyPort course catalogue + enquiry, a Kathmandu bus-route finder + favourites, a college canteen pre-order.

It must run as a **static site** (HTML + CSS + JS + a JSON data file), so it can be deployed to GitHub Pages in Week 10. The real backend comes in Phase 6.

## Required features
| # | Feature | Lessons |
|---|---|---|
| 1 | Load the catalogue from `data/menu.json` with `fetch` + `async/await`, with **loading, error and empty** states | P2.27, P2.30 |
| 2 | Render the items as cards from data (no hard-coded cards in HTML) | P2.10 |
| 3 | **Search** (case-insensitive, trimmed) + at least **one filter** (e.g. veg / style) + **sort** | P2.07, P2.31 |
| 4 | **Pagination** (Prev/Next with correct disabled states, "Page X of Y") | P2.31 |
| 5 | **Debounced** search-as-you-type | P2.32 |
| 6 | **Cart**: add, change quantity, remove (event delegation), total in Rs | P2.11, P2.15 |
| 7 | Cart **persists** in localStorage and survives a reload (and corrupted data doesn't crash the app) | P2.13, P2.17 |
| 8 | **Checkout form** with validation messages at each field (name, phone 97/98 + 8 digits, delivery area) | P2.12 |
| 9 | On a valid checkout: save the order to an "order history" in localStorage, show a confirmation, clear the cart | P2.13 |
| 10 | Code split into **ES modules** (e.g. `api.js`, `cart.js`, `render.js`, `main.js`) | P2.16 |
| 11 | Responsive + accessible: works at 320px, keyboard-only test passes, visible focus | Phase 1 |

**Stretch (pick any):** order history page · dark mode (sessionStorage) · filters in the URL (shareable links) · "recently viewed" · running against `api-server` and POSTing real orders.

## Code quality rules
`const`/`let` only (no `var`) · `===` only · no `innerHTML` with user input · pure functions for calculations (totals, filtering) separate from DOM code · no copy-pasted blocks · meaningful names.

## Deliverables
1. GitHub repo (Git workflow in Week 10) with **≥ 15 meaningful commits** spread across the weeks
2. `README.md`: what it does, screenshots (375px + 1280px), how to run it locally, and the feature list ticked off
3. `DEBUG-LOG.md`: **at least 3 real bugs** you hit (symptom → evidence → root cause → fix), in the Week 9 exam format
4. `AI-LOG.md`: **at least 5 entries** (asked / answer / how verified / right?), including at least one where AI was wrong
5. Live link on GitHub Pages (Week 10)

## AI use
Allowed for explaining, reviewing and debugging help. **Not allowed:** generating whole features you can't explain. In the demo you'll be asked to explain any function, and to change something live.

## Demo (Week 10, 5 minutes)
1. Show every required feature (cart survives a reload, validation errors, empty search)
2. Walk through one module and explain the data flow
3. Present one bug from your DEBUG-LOG
4. Live change requested by the instructor (e.g. "add a 'veg only' filter" or "change the page size to 4")
