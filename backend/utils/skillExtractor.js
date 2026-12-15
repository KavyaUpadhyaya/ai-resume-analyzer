
import skillsList from "./skillsList.js";

// Extract technical skills from text
export const extractSkills = (text) => {
    const extractedSkills = [];

    const content = text.toLowerCase();

    skillsList.forEach((skill) => {
        const found = skill.aliases.some((alias) => {
            const escapedAlias = alias.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            const pattern = new RegExp(
                `(^|[^a-z0-9])${escapedAlias}(?=$|[^a-z0-9])`,
                "i"
            );

            return pattern.test(content);
        });

        if (found) {
            extractedSkills.push(skill.name);
        }
    });

    return extractedSkills;
};

// Compare resume skills with job requirements
export const matchSkills = (resumeText, jobDescription) => {
    const resumeSkills = extractSkills(resumeText);

    const requiredSkills = extractSkills(jobDescription);

    const matchedSkills = requiredSkills.filter((skill) =>
        resumeSkills.includes(skill)
    );

    const missingSkills = requiredSkills.filter(
        (skill) => !resumeSkills.includes(skill)
    );

    return {
        resumeSkills,
        requiredSkills,
        matchedSkills,
        missingSkills
    };
};
