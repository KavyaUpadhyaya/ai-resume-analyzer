
const basicSalary = 25000;
const hra = 5000;
const bonus = 3000;
const deductions = 2000;

const grossSalary = basicSalary + hra + bonus;
const netSalary = grossSalary - deductions;

console.log("Basic Salary:", basicSalary);
console.log("Gross Salary:", grossSalary);
console.log("Deductions:", deductions);
console.log("Net Salary:", netSalary);
