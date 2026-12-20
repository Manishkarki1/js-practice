/* PRACTICE — P2.31 Search, filtering & pagination · Run: node api-server/server.js → http://localhost:3000/practice/31-search-filter-pagination.html */

const students = ["Sita Sharma", "Ram Thapa", "Gita Gurung", "Hari Karki", "Anita Rai",
  "Bikash Tamang", "Sarita Magar", "Suman Shrestha", "Rita Limbu", "Kiran Joshi"];

// ★   On #student-search submit: show students whose name includes the search (case-insensitive, trimmed)
//     in #student-list. Show "No students found" as a single <li> when nothing matches.

// ★★  Load /api/menu?page=<page>&limit=<limit> into #menu. In #pages, render one <button> per page
//     (1, 2, 3 …); clicking one loads that page. Mark the current page with aria-current="page".

// ★★★ #limit changes the page size. Keep the user near the same item:
//     new page = Math.floor((old page - 1) * old limit / new limit) + 1
