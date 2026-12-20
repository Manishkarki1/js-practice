/* DEBUGGING LAB (Week 8, Day 4): Momo Express kitchen token system.
   Run: node token-system.js
   No crashes this time (well, one). The bugs are in how values, references, scope, closures and `this` behave.
   Read README.md for the expected output. */
"use strict"; // like ES modules and classes: plain function calls get this = undefined

const DEFAULT_ORDER = { status: "new", items: [] };

// 1. Every customer gets their own fresh order
function createOrder(customer) {
  const order = { ...DEFAULT_ORDER };
  order.customer = customer;
  return order;
}

const sita = createOrder("Sita");
const ram = createOrder("Ram");
sita.items.push("Buff Momo");
console.log("1. Ram's items:", ram.items);

// 2. Token machine: each call gives the next number
function makeTokenMachine() {
  let next = 1;
  return function () {
    let next = 1;
    return next++;
  };
}
const takeToken = makeTokenMachine();
console.log("2. Tokens:", takeToken(), takeToken(), takeToken());

// 3. Announce each token after a short delay
const tokens = [101, 102, 103];
for (var i = 0; i < tokens.length; i++) {
  setTimeout(() => console.log("3. Now serving token", tokens[i]), 10);
}

// 4. The kitchen announces when an order is ready
const kitchen = {
  name: "Kitchen 1",
  ready(order) {
    return `${this.name}: order for ${order.customer} is ready`;
  },
};
const announce = kitchen.ready;
try {
  console.log("4.", announce(sita));
} catch (error) {
  console.log("4. CRASH:", error.message);
}

// 5. Mark all orders done — without changing the originals (we keep them for the daily report)
function markAllDone(orders) {
  return orders.map((order) => {
    order.status = "done";
    return order;
  });
}
const done = markAllDone([sita, ram]);
console.log("5. Original Sita status:", sita.status, "| done list:", done.map((o) => o.status));
