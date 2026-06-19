import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import AITeacher from "./pages/AITeacher";
import LearningPath from "./pages/LearningPath";
import GapAnalysis from "./pages/GapAnalysis";
import Quiz from "./pages/Quiz";
import Notes from "./pages/Notes";
import Analytics from "./pages/Analytics";
import Placement from "./pages/Placement";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />

        <main className="main">
          <Navbar />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/teacher" element={<AITeacher />} />
            <Route path="/path" element={<LearningPath />} />
            <Route path="/gap" element={<GapAnalysis />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/placement" element={<Placement />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;