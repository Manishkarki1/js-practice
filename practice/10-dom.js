/* PRACTICE — P2.10 DOM manipulation · open practice/10-dom.html with Live Server */
const routes = [
  { from: "Ratnapark", to: "Koteshwor", fare: 25 },
  { from: "Kalanki", to: "Chabahil", fare: 30 },
  { from: "Lagankhel", to: "Ratnapark", fare: 25 },
  { from: "Balaju", to: "Gongabu", fare: 20 },
  { from: "Koteshwor", to: "Bhaktapur", fare: 45 },
];
const menu = [
  { name: "Chicken Momo", price: 180, veg: false },
  { name: "Paneer C-Momo", price: 220, veg: true },
  { name: "Veg Kothey", price: 160, veg: true },
  { name: "Buff Jhol", price: 200, veg: false },
  { name: "Mushroom Momo", price: 170, veg: true },
];

// ★   Change #status to "Closed" and add the class "is-closed".

// ★★  Render each route into #routes as "<from> → <to> (Rs <fare>)" (createElement + textContent).

// ★★★ Render only veg dishes into #veg-menu, cheapest first, each as a .card with name, "Rs <price>"
//     and a <span class="badge">🌱 veg</span>.
