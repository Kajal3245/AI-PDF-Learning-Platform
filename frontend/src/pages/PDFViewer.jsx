import { useParams } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import PDFPreview from "../components/PDFPreview";
import PDFActions from "../components/PDFActions";
import ExtractText from "../components/ExtractText";
import AIChat from "../components/AIChat";
import CourseGenerator from "../components/CourseGenerator";
import QuizGenerator from "../components/QuizGenerator";

function PDFViewer() {
  const { pdfId } = useParams();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1">
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <div className="p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            PDF Learning Workspace
          </h1>

          <p className="text-gray-500 mb-8">
            Learn, Chat, Generate Courses & Quizzes from your PDF
          </p>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

            {/* LEFT SIDE - PDF Preview */}
            <div>
              <PDFPreview pdfId={pdfId} />
            </div>

            {/* RIGHT SIDE - AI Features */}
            <div className="space-y-8">
              <PDFActions pdfId={pdfId} />

              <ExtractText pdfId={pdfId} />

              <AIChat pdfId={pdfId} />

              <CourseGenerator pdfId={pdfId} />

              <QuizGenerator pdfId={pdfId} />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default PDFViewer;