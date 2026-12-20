/* DEBUGGING LAB (Week 6, Day 4): Momo Express end-of-day report.
   Run: node daily-report.js
   It RUNS, but the numbers are wrong. Read README.md for what the owner expects. */

const orders = [
  { id: 1, customer: "Sita", items: [{ dish: "Chicken Momo", plates: 2, price: 180 }], paid: true },
  { id: 2, customer: "Ram", items: [{ dish: "Buff Jhol Momo", plates: 1, price: 200 }], paid: false },
  { id: 3, customer: "Gita", items: [{ dish: "Veg Momo", plates: 3, price: 150 }, { dish: "Chicken Momo", plates: 1, price: 180 }], paid: true },
  { id: 4, customer: "Hari", items: [{ dish: "Paneer C-Momo", plates: 2, price: 220 }], paid: true },
];

// 1. Order total = plates × price for every item
function orderTotal(order) {
  let total = 0;
  for (let i = 1; i < order.items.length; i++) {
    total += order.items[i].plates * order.items[i].price;
  }
  return total;
}

// 2. Revenue = sum of PAID orders only
function revenue(allOrders) {
  return allOrders.filter((order) => order.paid).reduce((sum, order) => sum + orderTotal(order));
}

// 3. Plates sold per dish
function platesPerDish(allOrders) {
  const counts = {};
  allOrders.forEach((order) => {
    order.items.forEach((item) => {
      counts[item.dish] = counts[item.dish] + item.plates;
    });
  });
  return counts;
}

// 4. Biggest order (by total)
function biggestOrder(allOrders) {
  const sorted = allOrders.sort((a, b) => orderTotal(a) - orderTotal(b));
  return sorted[sorted.length];
}

// 5. Customer names, unpaid first
function unpaidCustomers(allOrders) {
  return allOrders.filter((order) => !order.paid).map((order) => {
    order.customer;
  });
}

console.log("Order totals:", orders.map(orderTotal));
console.log("Revenue (paid):", revenue(orders));
console.log("Plates per dish:", platesPerDish(orders));
console.log("Biggest order:", biggestOrder(orders));
console.log("Unpaid customers:", unpaidCustomers(orders));
console.log("First order is still id 1?", orders[0].id === 1);
