const resumeForm = document.getElementById("resumeForm");

const resumeInput = document.getElementById("resume");
const jobDescription = document.getElementById("jobDescription");

const fileName = document.getElementById("fileName");
const message = document.getElementById("message");

resumeInput.addEventListener("change", function () {
  const file = resumeInput.files[0];

  if (file) {
    fileName.textContent = "Selected file: " + file.name;
    message.textContent = "";
  } else {
    fileName.textContent = "No file selected";
  }
});

resumeForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const file = resumeInput.files[0];
  const description = jobDescription.value.trim();

  if (!file) {
    message.style.color = "red";
    message.textContent = "Please upload your resume.";
    return;
  }

  if (
    file.type !== "application/pdf" ||
    !file.name.toLowerCase().endsWith(".pdf")
  ) {
    message.style.color = "red";
    message.textContent = "Only PDF files are allowed.";
    return;
  }

  if (!description) {
    message.style.color = "red";
    message.textContent = "Please enter a job description.";
    return;
  }
if (description.length < 20) {
    message.style.color = "red";
    message.textContent =
        "Job description must contain at least 20 characters.";
    return;
}
  message.style.color = "green";

  message.textContent =
    "Your resume and job description are ready for analysis!";
});
