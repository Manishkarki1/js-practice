// BUG 6 — Run: node bug6-pass.js   (expected output: Ram: Pass)
const student = { name: "Ram", marks: { final: 45 } };
const finalMarks = student.mark.final;
console.log(student.name + ":", finalMarks >= 40 ? "Pass" : "Fail");
