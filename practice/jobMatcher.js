
const resume = `
MCA graduate with knowledge of JavaScript,
React, Node.js, Express.js, MongoDB, HTML, CSS and Git.
`;

const jobDescription = `
We are looking for a Junior MERN Stack Developer.
Required skills include JavaScript, React, Node.js,
Express.js, MongoDB, HTML, CSS, Git and Python.
`;

const skills = [
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "HTML",
    "CSS",
    "Git",
    "Python"
];

const resumeSkills = skills.filter(skill =>
    resume.toLowerCase().includes(skill.toLowerCase())
);

const jobSkills = skills.filter(skill =>
    jobDescription.toLowerCase().includes(skill.toLowerCase())
);

const matchedSkills = jobSkills.filter(skill =>
    resumeSkills.includes(skill)
);

const missingSkills = jobSkills.filter(skill =>
    !resumeSkills.includes(skill)
);

const matchPercentage =
    (matchedSkills.length / jobSkills.length) * 100;

console.log("Resume Skills:", resumeSkills);
console.log("Job Required Skills:", jobSkills);
console.log("Matched Skills:", matchedSkills);
console.log("Missing Skills:", missingSkills);
console.log("Match Percentage:", matchPercentage.toFixed(2) + "%");
