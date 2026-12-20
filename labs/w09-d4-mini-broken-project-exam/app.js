// Momo Express — Order online (exam version). Read EXAM-BRIEF.md.

const CART_KEY = "momoExpress.examCart";
const state = { q: "", page: 1, limit: 6 };
let cart = loadCart();

// ---------- menu ----------
async function loadMenu() {
  const status = document.querySelector("#menu-status");
  status.textContent = "Loading menu…";
  try {
    const params = new URLSearchParams({ q: state.q, page: state.page, limit: state.limit });
    const response = await fetch(`/api/menu?${params}`);
    if (!response.ok) throw new Error(`Server answered ${response.status}`);
    const data = await response.json();
    renderMenu(data.items);
    status.textContent = data.total ? `${data.total} dishes` : "No dishes match your search.";
    document.querySelector("#page-info").textContent = `Page ${data.page} of ${data.totalPages}`;
    document.querySelector("#prev").disabled = state.page <= 1;
    document.querySelector("#next").disabled = state.page > data.totalPages;
  } catch (error) {
    status.textContent = `Couldn't load the menu (${error.message}).`;
  }
}

function renderMenu(items) {
  const menu = document.querySelector("#menu");
  menu.replaceChildren();
  for (const dish of items) {
    const li = document.createElement("li");
    li.className = "card";
    const title = document.createElement("h3");
    title.textContent = dish.name;
    const price = document.createElement("p");
    price.textContent = `Rs ${dish.price}`;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Add";
    button.dataset.id = dish.id;
    button.dataset.name = dish.name;
    button.dataset.price = dish.price;
    li.append(title, price, button);
    menu.append(li);
  }
}

document.querySelector("#menu").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  addToCart({ id: Number(button.dataset.id), name: button.dataset.name, price: button.dataset.price });
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  state.q = new FormData(event.target).get("q").trim();
  state.page = 1;
  loadMenu();
});
document.querySelector("#prev").addEventListener("click", () => {
  state.page--;
  loadMenu();
});
document.querySelector("#next").addEventListener("click", () => {
  state.page++;
  loadMenu();
});

// ---------- cart ----------
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("momoExpress.cart")) ?? [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(dish) {
  const existing = cart.find((item) => item.id === dish.id);
  if (existing) existing.plates++;
  else cart.push({ ...dish, plates: 1 });
  saveCart();
  renderCart();
}

function renderCart() {
  const list = document.querySelector("#cart");
  list.replaceChildren();
  let total = 0;
  for (const item of cart) {
    const li = document.createElement("li");
    li.textContent = `${item.plates} × ${item.name}`;
    list.append(li);
    total += item.price * item.plates;
  }
  document.querySelector("#cart-total").textContent = cart.length ? cart.reduce((sum, item) => sum + item.price, 0) : total;
}

// ---------- checkout ----------
document.querySelector("#checkout").addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = document.querySelector("#checkout-status");
  if (cart.length === 0) {
    status.textContent = "Your cart is empty.";
    return;
  }
  const form = new FormData(event.target);
  status.textContent = "Placing order…";
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: form.get("name"),
      phone: form.get("phone"),
      items: cart.map((item) => ({ id: item.id, plates: item.plates })),
    }),
  });
  const body = await response.json();
  status.textContent = `Order placed! We'll call ${form.get("phone")}. Ref: #${body.id}`;
  cart = [];
  saveCart();
  renderCart();
  event.target.reset();
});

loadMenu();
renderCart();
