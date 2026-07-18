import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Upload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const navigate = useNavigate();

  const uploadPDF = async () => {
    if (!file) {
      alert("Please choose a PDF first.");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("file", file);

      await api.post("/pdf/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("PDF Uploaded Successfully!");

      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Upload Failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-10">

          <h1 className="text-4xl font-bold mb-8">
            Upload PDF
          </h1>

          <div className="bg-white rounded-2xl shadow-xl p-10 max-w-2xl">

            <div className="border-2 border-dashed border-blue-400 rounded-xl p-12 text-center">

              <h2 className="text-2xl font-bold">
                📄 Drag & Drop PDF
              </h2>

              <p className="text-gray-500 mt-3">
                or choose a PDF from your computer
              </p>

              <input
                type="file"
                accept=".pdf"
                className="mt-6"
                onChange={(e) => setFile(e.target.files[0])}
              />

            </div>

            {file && (
              <div className="mt-6 bg-gray-100 rounded-lg p-4">
                <h3 className="font-bold">
                  Selected File
                </h3>

                <p>{file.name}</p>

                <p className="text-gray-500">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>
            )}

            <button
              onClick={uploadPDF}
              disabled={uploading}
              className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg font-semibold"
            >
              {uploading ? "Uploading..." : "Upload PDF"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Upload;