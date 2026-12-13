
function ResumeUpload({ resume, setResume }) {

    function handleFileChange(event) {
        const selectedFile = event.target.files[0];

        if (!selectedFile) {
            return;
        }

        if (selectedFile.type !== "application/pdf") {
            alert("Please select a PDF file.");
            setResume(null);
            event.target.value = "";
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            alert("File size should be less than 5 MB.");
            setResume(null);
            event.target.value = "";
            return;
        }

        setResume(selectedFile);
    }

    return (
        <div>
            <h2>Upload Your Resume</h2>

            <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
            />

            {resume && (
                <p>Selected file: {resume.name}</p>
            )}
        </div>
    );
}

export default ResumeUpload;
