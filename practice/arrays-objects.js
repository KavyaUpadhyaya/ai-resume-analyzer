
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js"
];

console.log("My skills:");

skills.forEach((skill) => {
    console.log(skill);
});

const student = {
    name: "Kavya",
    qualification: "MCA",
    city: "Bengaluru",
    skills: ["JavaScript", "React", "MongoDB"]
};

console.log("Student Name:", student.name);
console.log("Qualification:", student.qualification);

student.email = "kavya@example.com";


student.city = "Mysuru";

console.log(student);


const result = skills.find(
    (skill) => skill === "React"
);

console.log("Found skill:", result);
