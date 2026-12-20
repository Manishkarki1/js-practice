/* PRACTICE — P2.30 Fetch · Run: node api-server/server.js → http://localhost:3000/practice/30-fetch.html

   ★   #load-veg: GET /api/menu?veg=true&limit=50 → render names into #veg-list.
       Show "Loading…" then "<n> veg dishes" (or an error message) in #veg-status. Check response.ok!
   ★★  #dish-form: GET /api/menu/<id> → "<name> — Rs <price>" in #dish-result, or "Not found" for a 404.
   ★★★ #order-form: POST /api/orders with { name, phone, items: [{ id, plates: 1 }] } as JSON.
       On 400, show each message from body.errors in the matching #name-error / #phone-error / #items-error.
       On 201, clear the errors and show "Order #<id> saved" in #order-result. */
