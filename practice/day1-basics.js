const studentName = "Kavya";
let age = 23;
let course = "MCA";

console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Course:", course);

let marks = 85;
let isGraduate = true;

console.log(typeof studentName);
console.log(typeof marks);
console.log(typeof isGraduate);

let a = 20;
let b = 10;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);

if (marks >= 35) {
  console.log("Result: Pass");
} else {
  console.log("Result: Fail");
}

for (let i = 1; i <= 5; i++) {
  console.log("Number:", i);
}

function greet(name) {
  return "Welcome " + name;
}

console.log(greet(studentName));
