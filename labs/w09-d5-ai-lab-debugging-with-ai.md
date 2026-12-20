<!-- ============================================================
     AI LAB: Debugging with AI, After the Exam
     Phase 2 — Week 9, Day 5 (first ~75 min) · Then: w09-d5-weekly-check.md
     By the end, students can:
       - give AI a structured bug report with evidence
       - compare AI's diagnosis with their OWN (from the Day 4 exam)
       - spot fixes that hide the symptom instead of fixing the cause
       - verify any AI fix by reproducing the bug first
     Prerequisites: Week 9 Mini Broken Project Exam (completed AI-free yesterday)
     ============================================================ -->

# AI Lab: Debugging with AI, Then Checking Its Work

## ===== 1. THE IDEA =====
**Notes:** Yesterday you debugged without AI. Today you give AI the **same** broken app and compare. You know the real answers now, so you can judge AI's answers properly.

## ===== 2. THE DEBUGGING PROMPT (from Week 7, upgraded) =====
```
Context: Plain HTML + JS, served by a small Node API (GET /api/menu, POST /api/orders returns 400 with { errors } on bad input).
Symptom: [ONE complaint from the exam]
Steps to reproduce: [numbered]
Expected vs actual: […]
Evidence: [Console / Network status + response / Local storage values]
Code: [only the relevant functions]
Ask: (1) Most likely root cause, with the exact line. (2) Smallest fix. (3) How to test it.
    (4) Is your fix fixing the cause or hiding the symptom? Explain.
```

## ===== 3. COMPARE (pairs, 40 min) =====
For each exam complaint (A–D):

| Complaint | My root cause (yesterday) | AI's root cause | Same? | Did AI's fix hide the symptom? | Verified by reproducing? |
|---|---|---|---|---|---|

**Watch for "symptom hiders"**, for example:
- A: `Number(total)` or `toFixed` on the display, while the formula still ignores plates
- B: hiding the Next button with CSS instead of fixing the state
- D: `try/catch` around fetch (fetch doesn't throw on 400!) without checking `response.ok`

✏️ **LIVE CODE:** run complaint D through AI on the projector. Did it mention keeping the cart?

## ===== 4. ONE-PROMPT CHALLENGE (15 min) =====
Paste the **whole** broken `app.js` with only: *"Find all the bugs."* How many of the 4 (6 root causes) did it find? Did it invent bugs that aren't there? Log both.

⚠️ Debugging with AI is fast **only if you can verify**. Without yesterday's AI-free work, you couldn't tell which of its answers were right.

## 🧪 TRY IT
1. ★ Fill in the comparison table for all 4 complaints.
2. ★★ Write down one "symptom hider" AI suggested, and why it's wrong.
3. ★★★ Use the prompt on a real bug in your Project 1. Log the result and how you verified it.

## RECAP: ask the class
1. What does a good debugging prompt include?
2. How do you know if a fix hides the symptom?
3. How many bugs did "find all the bugs" catch?
4. Why did doing the exam AI-free first make today more useful?
5. One habit you'll keep from today?
