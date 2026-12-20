// render.js — DATA → DOM. No calculations or storage in this file.

export function renderMenu(items) {
  const list = document.querySelector("#menu");
  list.replaceChildren();
  for (const dish of items) {
    const li = document.createElement("li");
    li.className = "card";
    const title = document.createElement("h3");
    title.textContent = dish.name;
    const price = document.createElement("p");
    price.textContent = `Rs ${dish.price}${dish.veg ? " · 🌱 veg" : ""}`;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.id = dish.id;
    button.textContent = "Add";
    button.setAttribute("aria-label", `Add ${dish.name} to cart`);
    li.append(title, price, button);
    list.append(li);
  }
}

export function renderCart(cart, total) {
  const list = document.querySelector("#cart");
  list.replaceChildren();
  for (const item of cart) {
    const li = document.createElement("li");
    li.textContent = `${item.plates} × ${item.name} — Rs ${item.price * item.plates}`;
    // TODO (feature 6): + / − / remove buttons with data-id and data-action
    list.append(li);
  }
  document.querySelector("#cart-count").textContent = cart.reduce((sum, item) => sum + item.plates, 0);
  document.querySelector("#cart-total").textContent = total;
}
