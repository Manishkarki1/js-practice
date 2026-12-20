// api.js — the ONLY file that knows where data comes from.
// Today: a static JSON file (works on GitHub Pages). Phase 6: swap this for your real API, nothing else changes.

export async function loadMenu() {
  const response = await fetch("data/menu.json");
  if (!response.ok) throw new Error(`Server answered ${response.status}`);
  return response.json();
}
