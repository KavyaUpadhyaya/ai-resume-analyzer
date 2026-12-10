
const resume = `
I am an MCA graduate.
I have knowledge of JavaScript, React, Node.js,
Express.js, MongoDB, HTML, CSS and Git.
`;

const requiredSkills = [
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Python",
    "SQL",
    "Git"
];

const extractedSkills = requiredSkills.filter(skill =>
    resume.toLowerCase().includes(skill.toLowerCase())
);

const missingSkills = requiredSkills.filter(skill =>
    !resume.toLowerCase().includes(skill.toLowerCase())
);

const matchPercentage =
    (extractedSkills.length / requiredSkills.length) * 100;

console.log("Extracted Skills:", extractedSkills);
console.log("Missing Skills:", missingSkills);
console.log("Matched Skills:", extractedSkills.length);
console.log("Required Skills:", requiredSkills.length);
console.log("Match Percentage:", matchPercentage + "%");
