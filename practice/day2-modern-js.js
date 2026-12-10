
const name = "Kavya";
const role = "MERN Stack Developer";

const introduction = `My name is ${name}.
I am learning ${role}.`;

console.log(introduction);

const numbers = [10, 20, 30, 40, 50];

const doubled = numbers.map(num => num * 2);
const filtered = numbers.filter(num => num > 25);
const total = numbers.reduce((sum, num) => sum + num, 0);

console.log("Doubled:", doubled);
console.log("Filtered:", filtered);
console.log("Total:", total);

const student = {
    name: "Ananya",
    age: 22,
    course: "MCA"
};

const { name: studentName, age, course } = student;

console.log(studentName, age, course);

const first = [1, 2, 3];
const second = [4, 5, 6];

const combined = [...first, ...second];

console.log("Combined Array:", combined);

const calculateTotal = (...values) => {
    return values.reduce((sum, value) => sum + value, 0);
};

console.log("Sum:", calculateTotal(10, 20, 30, 40));

const greet = (user = "Guest") => {
    return `Welcome ${user}`;
};

console.log(greet("Kavya"));
console.log(greet());
