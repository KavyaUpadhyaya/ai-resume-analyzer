
import express from "express";
import cors from "cors";
import multer from "multer";
import pdfParse from "pdf-parse/lib/pdf-parse.js";
import { matchSkills } from "./utils/skillExtractor.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf") {
            cb(null, true);
        } else {
            cb(new Error("Please upload a PDF file"));
        }
    }
});

app.get("/", (req, res) => {
    res.json({
        message: "AI Resume Analyzer Backend is running"
    });
});

app.post("/api/resume/extract", upload.single("resume"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a resume"
            });
        }

        const isPDF = req.file.buffer
            .subarray(0, 5)
            .toString() === "%PDF-";

        if (!isPDF) {
            return res.status(400).json({
                success: false,
                message: "Invalid PDF file"
            });
        }

        const result = await pdfParse(req.file.buffer);
        const resumeText = result.text.trim();

        if (!resumeText) {
            return res.status(422).json({
                success: false,
                message: "No text found in this resume"
            });
        }

        res.status(200).json({
            success: true,
            message: "Resume uploaded successfully",
            totalPages: result.numpages,
            extractedText: resumeText
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Unable to process resume"
        });
    }
});


// Skill matching API
app.post("/api/skills/match", (req, res) => {
    try {
        const { resumeText, jobDescription } = req.body;

        // Validate input
        if (!resumeText || !jobDescription) {
            return res.status(400).json({
                success: false,
                message: "Resume text and job description are required."
            });
        }

        if (
            typeof resumeText !== "string" ||
            typeof jobDescription !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Both inputs must be text."
            });
        }

        // Compare skills
        const result = matchSkills(resumeText, jobDescription);

        res.status(200).json({
            success: true,
            message: "Skill matching completed successfully!",
            data: result
        });

    } catch (error) {
        console.error("Skill matching error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to match skills."
        });
    }
});


app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            success: false,
            message: "File size must be below 5 MB"
        });
    }

    if (err) {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    next();
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
