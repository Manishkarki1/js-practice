/* ============================================================
   Momo Express practice API + static file server for Phase 2 (weeks 7–10)
   No packages needed. You don't need to understand this file yet (Node & Express: Phase 6).

   Run (from the phase-02-javascript folder):   node api-server/server.js
   Then open:  http://localhost:3000/30-fetch-and-api-integration.html   (any lesson page works)
   Stop:       Ctrl + C

   API
     GET  /api/menu                       → { items, page, limit, total, totalPages }
            ?q=jhol                        search by name (case-insensitive)
            &veg=true                      only veg
            &style=kothey                  steam | jhol | kothey | c-momo | fried | sadeko | dessert
            &sort=price | -price | name    sort (- = descending)
            &page=1&limit=6                pagination (limit max 50)
     GET  /api/menu/:id                   → one dish, or 404
     POST /api/orders                     → body { name, phone, items: [{ id, plates }] } → 201 { id, total, … }
     GET  /api/orders                     → all orders (saved in data/orders.json)

   Classroom switches (add to ANY /api URL):
     ?delay=2000   wait 2 s before answering   (show loading states)
     ?fail=1       answer 500                  (show error states)
   ============================================================ */

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = path.resolve(__dirname, ".."); // serve the whole phase-02-javascript folder
const DATA = path.join(__dirname, "data");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
};

const readJson = (file) => JSON.parse(fs.readFileSync(path.join(DATA, file), "utf8"));
const writeJson = (file, value) => fs.writeFileSync(path.join(DATA, file), JSON.stringify(value, null, 2) + "\n");

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1e5) req.destroy(); // refuse huge bodies
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function listMenu(params) {
  let items = readJson("menu.json");
  const q = (params.get("q") ?? "").trim().toLowerCase();
  if (q) items = items.filter((d) => d.name.toLowerCase().includes(q));
  if (params.get("veg") === "true") items = items.filter((d) => d.veg);
  if (params.get("style")) items = items.filter((d) => d.style === params.get("style"));

  const sort = params.get("sort");
  if (sort === "price") items.sort((a, b) => a.price - b.price);
  if (sort === "-price") items.sort((a, b) => b.price - a.price);
  if (sort === "name") items.sort((a, b) => a.name.localeCompare(b.name));

  const limit = Math.min(Math.max(Number(params.get("limit")) || 6, 1), 50);
  const total = items.length;
  const totalPages = Math.max(Math.ceil(total / limit), 1);
  const page = Math.min(Math.max(Number(params.get("page")) || 1, 1), totalPages);
  return { items: items.slice((page - 1) * limit, page * limit), page, limit, total, totalPages };
}

function validateOrder(order) {
  const errors = {};
  if (typeof order?.name !== "string" || order.name.trim().length < 2) errors.name = "Name must be at least 2 characters";
  if (!/^9[78]\d{8}$/.test(order?.phone ?? "")) errors.phone = "Phone must be 10 digits starting with 97 or 98";
  if (!Array.isArray(order?.items) || order.items.length === 0) errors.items = "Order at least one dish";
  return errors;
}

async function handleApi(req, res, url) {
  const params = url.searchParams;
  const delay = Math.min(Number(params.get("delay")) || 0, 10000);
  if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
  if (params.get("fail") === "1") return send(res, 500, { error: "Simulated server error (fail=1)" });

  if (req.method === "GET" && url.pathname === "/api/menu") return send(res, 200, listMenu(params));

  const dishMatch = url.pathname.match(/^\/api\/menu\/(\d+)$/);
  if (req.method === "GET" && dishMatch) {
    const dish = readJson("menu.json").find((d) => d.id === Number(dishMatch[1]));
    return dish ? send(res, 200, dish) : send(res, 404, { error: `No dish with id ${dishMatch[1]}` });
  }

  if (url.pathname === "/api/orders" && req.method === "GET") return send(res, 200, readJson("orders.json"));

  if (url.pathname === "/api/orders" && req.method === "POST") {
    let order;
    try {
      order = JSON.parse(await readBody(req));
    } catch {
      return send(res, 400, { error: "Body must be valid JSON" });
    }
    const errors = validateOrder(order);
    if (Object.keys(errors).length) return send(res, 400, { error: "Validation failed", errors });

    const menu = readJson("menu.json");
    const lines = [];
    for (const line of order.items) {
      const dish = menu.find((d) => d.id === Number(line.id));
      const plates = Number(line.plates);
      if (!dish || !Number.isInteger(plates) || plates < 1) {
        return send(res, 400, { error: "Validation failed", errors: { items: `Invalid item ${JSON.stringify(line)}` } });
      }
      lines.push({ id: dish.id, name: dish.name, plates, price: dish.price }); // the SERVER decides prices
    }
    const orders = readJson("orders.json");
    const saved = {
      id: orders.length + 1,
      name: order.name.trim(),
      phone: order.phone,
      items: lines,
      total: lines.reduce((sum, l) => sum + l.plates * l.price, 0),
      createdAt: new Date().toISOString(),
    };
    orders.push(saved);
    writeJson("orders.json", orders);
    return send(res, 201, saved);
  }

  return send(res, 404, { error: `No API route for ${req.method} ${url.pathname}` });
}

function serveStatic(req, res, url) {
  const relative = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const filePath = path.resolve(ROOT, "." + relative);
  if (!filePath.startsWith(ROOT + path.sep)) return send(res, 403, { error: "Forbidden" }); // no ../ tricks
  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end(`404: ${relative} not found`);
    }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(filePath)] ?? "application/octet-stream" });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  console.log(new Date().toLocaleTimeString(), req.method, url.pathname + url.search);
  try {
    if (url.pathname.startsWith("/api/")) return await handleApi(req, res, url);
    serveStatic(req, res, url);
  } catch (error) {
    console.error(error);
    send(res, 500, { error: "Unexpected server error" });
  }
});

server.listen(PORT, () => {
  console.log(`Momo Express practice server → http://localhost:${PORT}`);
  console.log(`Try: http://localhost:${PORT}/api/menu?q=jhol&limit=3   ·   Ctrl + C to stop`);
});
