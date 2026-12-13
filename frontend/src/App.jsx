
import { useState } from "react";
import Header from "./components/Header";
import ResumeUpload from "./components/ResumeUpload";
import JobDescription from "./components/JobDescription";
import AnalyzeButton from "./components/AnalyzeButton";
import "./App.css";

function App() {
    const [resume, setResume] = useState(null);

    return (
        <div className="container">
            <Header />

            <ResumeUpload
                resume={resume}
                setResume={setResume}
            />

            <JobDescription />

            <AnalyzeButton />
        </div>
    );
}

export default App;
