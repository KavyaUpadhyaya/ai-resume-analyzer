
# AI-Powered Resume & Job Description Match Analyzer

## Project Description
A MERN stack application that uses AI
to analyze resumes against job descriptions.

## Technologies
- JavaScript
- React.js
- Node.js
- Express.js
- MongoDB
- AI Integration

## Development Progress

### Day 1
- JavaScript fundamentals
- Variables and data types
- Functions and arrays
- Objects and loops
- Profile Manager practice application


DAY 2:-

# AI Resume Analyzer

I'm building this project to make resume screening easier by comparing a resume with a given job description.

The application will analyze the skills mentioned in the resume, compare them with the job requirements, and show which skills match and which ones are missing.

## What I'm Working On

- Extracting skills from a resume
- Comparing resume skills with job requirements
- Identifying missing skills
- Showing suggestions to improve a resume
- Building a simple user interface

## Technologies

- JavaScript
- React.js
- Node.js
- Express.js
- MongoDB
- HTML and CSS

## Project Structure

```text
AI-Resume-Analyzer/
├── frontend/
├── backend/
├── practice/
├── README.md
└── package.json
```

## Progress

- [x] Project setup
- [x] JavaScript practice
- [x] Arrays and objects
- [x] Modules
- [x] Basic resume skill matching
- [ ] Frontend development
- [ ] Backend development
- [ ] Resume PDF upload
- [ ] AI integration
- [ ] Testing

## About day 2:-

This is my learning project, and I'm developing it step by step while improving my full-stack development skills.




## Day 3 - Frontend Development

Today I started working on the frontend part of the AI Resume Analyzer.

I created a simple interface where users can upload their resume and enter a job description.

### What I worked on

- Created the basic HTML structure.
- Added CSS to style the page.
- Used JavaScript to handle form submissions.
- Added an option to upload PDF resumes.
- Displayed the selected file name.
- Added validation for file type.
- Added validation for empty job descriptions.
- Set a minimum character limit for the job description.
- Tested the form with different inputs.

### Technologies used
- HTML
- CSS
- JavaScript

### Current progress

The basic frontend is working, and the input validations are in place.

Next, I'll work on the backend and PDF text extraction so the application can start analysing resumes.



## Day 6 - PDF Text Extraction

Today I worked on the PDF resume upload and text extraction part of the project.

### Work Done
- Installed Multer and pdf-parse packages.
- Created an API to upload resume PDFs.
- Added file type validation.
- Set the maximum file size to 5 MB.
- Extracted text from the uploaded PDF.
- Added basic error handling for file uploads.

### API Details

**Method:** POST

**URL:** `/api/resume/extract`

**Request Type:** form-data

| Key | Type |
|---|---|
| resume | File |

### Expected Output

The API should return the extracted resume text along with the upload status and total number of pages.

### Technologies Used
- Node.js
- Express.js
- Multer
- pdf-parse

### Next Task
Work on matching resume skills with the skills mentioned in a job description.

