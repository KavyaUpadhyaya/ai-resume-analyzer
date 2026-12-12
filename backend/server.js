import express from "express";

const app = express();

const PORT = 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI Resume Analyzer backend is running");
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is working",
  });
});

app.post("/analyze", (req, res) => {
  const data = req.body;

  res.json({
    message: "Data received successfully",
    data: data,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
