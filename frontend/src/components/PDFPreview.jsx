import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import api from "../api/api";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

// Always use the same worker version as react-pdf
pdfjs.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function PDFPreview({ pdfId }) {
  const [pdfUrl, setPdfUrl] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let objectUrl = null;

    const fetchPDF = async () => {
      try {
        setLoading(true);

        const response = await api.get(`/pdf/download/${pdfId}`, {
          responseType: "blob",
        });

        console.log("Response Type:", response.headers["content-type"]);
        console.log("Blob Size:", response.data.size);

        const blob = new Blob([response.data], {
          type: "application/pdf",
        });

        objectUrl = URL.createObjectURL(blob);
        setPdfUrl(objectUrl);
      } catch (error) {
        console.error("Download Error:", error);

        if (error.response) {
          console.log("Status:", error.response.status);
          console.log("Data:", error.response.data);
        }

        alert("Unable to load PDF");
      } finally {
        setLoading(false);
      }
    };

    if (pdfId) {
      fetchPDF();
    }

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [pdfId]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4">📄 PDF Preview</h2>
        <p>Loading PDF...</p>
      </div>
    );
  }

  if (!pdfUrl) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4">📄 PDF Preview</h2>
        <p className="text-red-500">Failed to load PDF file.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-5">📄 PDF Preview</h2>

      <div className="border rounded-lg p-4 overflow-auto max-h-[800px]">
        <Document
          file={pdfUrl}
          loading="Loading PDF..."
          onLoadSuccess={({ numPages }) => {
            console.log("PDF Loaded Successfully");
            setNumPages(numPages);
          }}
          onLoadError={(error) => {
            console.error("Document Load Error:", error);
            alert(error.message);
          }}
          onSourceError={(error) => {
            console.error("Source Error:", error);
            alert(error.message);
          }}
        >
          {Array.from({ length: numPages }, (_, index) => (
            <div key={index} className="mb-6">
              <Page
                pageNumber={index + 1}
                width={500}
                renderAnnotationLayer={true}
                renderTextLayer={true}
              />
            </div>
          ))}
        </Document>
      </div>
    </div>
  );
}

export default PDFPreview;