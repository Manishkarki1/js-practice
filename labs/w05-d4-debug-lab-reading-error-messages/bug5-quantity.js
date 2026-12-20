// BUG 5 — Run: node bug5-quantity.js   (expected output: 2 plates → Rs 360)
// No error message here! The output is just wrong. Why?
const quantityFromForm = "2"; // values from forms are strings
const extraPlates = 0;
const plates = quantityFromForm + extraPlates;
console.log(plates, "plates → Rs", plates * 180);
