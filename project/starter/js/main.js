// main.js — wiring: reads the page, connects events, calls the other modules.
// Keep calculations OUT of this file (put them in cart.js / filters.js as pure functions).
import { loadMenu } from "./api.js";
import { renderMenu, renderCart } from "./render.js";
import { loadCart, saveCart, addItem, cartTotal } from "./cart.js";

const state = {
  menu: [], // everything from data/menu.json
  q: "",
  page: 1,
  limit: 6,
  cart: loadCart(),
};

async function start() {
  const status = document.querySelector("#menu-status");
  status.textContent = "Loading menu…";
  try {
    state.menu = await loadMenu();
    status.textContent = "";
    update();
  } catch (error) {
    status.textContent = `Couldn't load the menu (${error.message}).`;
  }
}

function update() {
  // TODO (features 3–4): filter + sort + paginate state.menu → visible items, page info, button states
  const visible = state.menu.slice(0, state.limit);
  renderMenu(visible);
  renderCart(state.cart, cartTotal(state.cart));
}

// Event delegation for the whole menu (feature 6)
document.querySelector("#menu").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  const dish = state.menu.find((item) => item.id === Number(button.dataset.id));
  state.cart = addItem(state.cart, dish); // returns a NEW cart (no mutation)
  saveCart(state.cart);
  update();
});

// TODO (feature 5): debounced search on #q
// TODO (feature 4): #prev / #next
// TODO (feature 6): quantity +/− and remove in #cart (delegation)
// TODO (features 8–9): checkout validation + save order history + clear cart

start();
