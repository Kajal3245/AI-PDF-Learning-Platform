import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Course from "./pages/Course";
import Quiz from "./pages/Quiz";
import PDFViewer from "./pages/PDFViewer";

function App() {
  return (
    <Routes>
      <Route
    path="/pdf/:pdfId"
    element={<PDFViewer />}
/>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/course/:id" element={<Course />} />
      <Route path="/quiz/:id" element={<Quiz />} />
    </Routes>
  );
}

export default App;