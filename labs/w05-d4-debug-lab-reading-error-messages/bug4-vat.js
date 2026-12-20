// BUG 4 — Run: node bug4-vat.js   (expected output: VAT rate: 0.13, then Price with VAT: 203.4)
const vatRate = 0.13;
console.log("VAT rate:", vatRate);
vatRate = vatRate * 100;
const price = 180;
console.log("Price with VAT:", price + price * 0.13);
