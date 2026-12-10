
const students = [
    { name: "Arun", marks: 85, age: 22 },
    { name: "Priya", marks: 92, age: 21 },
    { name: "Rahul", marks: 65, age: 23 },
    { name: "Sneha", marks: 78, age: 22 },
    { name: "Kiran", marks: 95, age: 24 }
];

console.log("All Students:");

students.forEach(student => {
    console.log(student.name, student.marks);
});

const passedStudents = students.filter(student => student.marks >= 70);

console.log("\nPassed Students:");
console.log(passedStudents);

const studentNames = students.map(student => student.name);

console.log("\nStudent Names:");
console.log(studentNames);

const totalMarks = students.reduce((total, student) => {
    return total + student.marks;
}, 0);

const averageMarks = totalMarks / students.length;

console.log("\nTotal Marks:", totalMarks);
console.log("Average Marks:", averageMarks);

const highestScorer = students.reduce((highest, student) => {
    return student.marks > highest.marks ? student : highest;
});

console.log("\nHighest Scorer:", highestScorer.name);
