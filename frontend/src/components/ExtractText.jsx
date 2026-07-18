import { useState } from "react";
import api from "../api/api";

function ExtractText({ pdfId }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const extractText = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/pdf/extract/${pdfId}`);

      setText(res.data.text);
    } catch (err) {
      console.error(err);
      alert("Unable to extract PDF text.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
      <button
        onClick={extractText}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        {loading ? "Extracting..." : "📖 Extract Text"}
      </button>

      {text && (
        <div className="mt-6">
          <h2 className="text-2xl font-bold mb-3">
            Extracted Text
          </h2>

          <div className="bg-gray-100 rounded-lg p-4 max-h-[500px] overflow-y-auto whitespace-pre-wrap">
            {text}
          </div>
        </div>
      )}
    </div>
  );
}

export default ExtractText;