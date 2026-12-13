import { useState } from "react";

function JobDescription() {

    const [description, setDescription] = useState("");

    return (
        <div>
            <h2>Job Description</h2>

            <textarea
                placeholder="Paste job description here..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <p>Characters: {description.length}</p>
        </div>
    );
}

export default JobDescription;