// cart.js — pure cart logic + storage. No DOM in this file.
const CART_KEY = "momoExpress.cart";

export function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return []; // corrupted data → start with an empty cart
  }
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Returns a NEW cart (never mutates the old one — P2.15 / P2.18)
export function addItem(cart, dish) {
  const existing = cart.find((item) => item.id === dish.id);
  if (existing) {
    return cart.map((item) => (item.id === dish.id ? { ...item, plates: item.plates + 1 } : item));
  }
  return [...cart, { id: dish.id, name: dish.name, price: dish.price, plates: 1 }];
}

export function cartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.plates, 0);
}

// TODO (feature 6): changePlates(cart, id, delta) and removeItem(cart, id) — both return a NEW cart
