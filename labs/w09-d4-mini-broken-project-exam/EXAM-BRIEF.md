# Mini Broken Project Exam: Momo Express Order Page
**Phase 2 · Week 9 · Day 4 · 2 hours · Individual** · Scope: JavaScript, browser programming, debugging fundamentals

## Setup (5 min)
```bash
cd phase-02-javascript
node api-server/server.js
```
Open <http://localhost:3000/labs/w09-d4-mini-broken-project-exam/> and DevTools.

## The situation
Momo Express launched this order page last week. It looks fine at first glance, but customers have complained:

> 1. "My cart total shows a strange number, not a price."
> 2. "On the last page of the menu, Next still works, and after I click it, Previous seems to need two clicks."
> 3. "I added momos, closed the browser, came back, and my cart was empty."
> 4. "I typed my phone number wrong. It said 'Order placed!' but nobody called, and my cart was gone."

There may be more than one cause per complaint.

## Your tasks (for each complaint)
1. **Reproduce** it: exact steps.
2. **Investigate**: collect evidence (Console, Network, Application, Sources breakpoints, `console.log`).
3. Find the **root cause**: which line(s), and *why* they're wrong.
4. **Fix** it with the smallest correct change. Don't rewrite the app.
5. **Test** the fix: show the complaint no longer happens, and that nothing else broke.
6. **Explain** it in the report below.

## Report (one per complaint, in `REPORT.md`)
```
Complaint #:
Steps to reproduce:
Evidence (tool + what you saw):
Root cause (file:line + why):
Fix (what you changed):
How I tested it:
How to prevent it next time:
```

## Rules
- **AI-free** (closed AI, open MDN). This mirrors the final exam's AI-free section.
- Use your own notes and the course lesson files.
- Submit `app.js` (fixed) + `REPORT.md`.

## Marking (40 points)
| | Points |
|---|---|
| Reproduction steps (4 × 2) | 8 |
| Evidence & root cause (4 × 4) | 16 |
| Correct, minimal fix (4 × 2) | 8 |
| Testing & explanation quality | 8 |
