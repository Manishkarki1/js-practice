// DEBUGGING LAB (Week 7, Day 4): app.js with hidden bugs. Use the Console, Elements and Application tabs.

const menu = [
  { id: 1, name: "Chicken Momo", price: 180 },
  { id: 2, name: "Buff Momo", price: 200 },
  { id: 3, name: "Veg Momo", price: 150 },
  { id: 4, name: "Paneer Momo", price: 220 },
];

let cart = JSON.parse(localStorage.getItem("lab.cart")) || [];

const list = document.querySelector("menu-list");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");

function renderMenu(items) {
  list.replaceChildren();
  for (const item of items) {
    const li = document.createElement("li");
    li.className = "card";
    li.innerHTML = `<h3>${item.name}</h3><p>Rs ${item.price}</p><button type="button" data-id="${item.id}">Add</button>`;
    list.append(li);
  }
}

function renderCart() {
  cartCount.textContent = cart.length;
  cartTotal.textContent = cart.reduce((sum, item) => sum + item.price, 0);
}

function addToCart(event) {
  const id = Number(event.target.dataset.id);
  cart.push(menu.find((item) => item.id === id));
  localStorage.setItem("lab.cart", cart);
  renderCart();
}

renderMenu(menu);
for (const button of document.querySelectorAll("#menu-list button")) {
  button.addEventListener("click", addToCart);
}

document.querySelector("#search-btn").addEventListener("click", () => {
  const term = document.querySelector("#search").textContent.toLowerCase();
  renderMenu(menu.filter((item) => item.name.toLowerCase().includes(term)));
});

document.querySelector("#checkout").addEventListener("submit", showThanks());

function showThanks() {
  document.querySelector("#message").textContent = `Thanks! We'll call you to confirm (Rs ${cartTotal.textContent}).`;
}

renderCart();
