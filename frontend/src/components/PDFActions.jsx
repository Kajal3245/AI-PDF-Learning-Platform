import api from "../api/api";
import { useNavigate } from "react-router-dom";

function PDFActions({ pdfId }) {
  const navigate = useNavigate();

  const downloadPDF = async () => {
    try {
      const response = await api.get(`/pdf/download/${pdfId}`, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `pdf_${pdfId}.pdf`);

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Unable to download PDF.");
    }
  };

  const deletePDF = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this PDF?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/pdf/delete/${pdfId}`);

      alert("PDF deleted successfully.");

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Unable to delete PDF.");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

      <h2 className="text-2xl font-bold mb-5">
        PDF Actions
      </h2>

      <div className="flex gap-4 flex-wrap">

        <button
          onClick={downloadPDF}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          📥 Download PDF
        </button>

        <button
          onClick={deletePDF}
          className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
        >
          🗑 Delete PDF
        </button>

      </div>

    </div>
  );
}

export default PDFActions;