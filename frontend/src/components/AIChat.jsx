import { useState } from "react";
import api from "../api/api";

function AIChat({ pdfId }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!question.trim()) {
      alert("Please enter a question.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(`/pdf/ask/${pdfId}`, {
        question: question,
      });

      setAnswer(response.data.answer);
    } catch (error) {
      console.error(error);
      alert("Failed to get AI response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-4">
        🤖 Ask AI About This PDF
      </h2>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask anything about this PDF..."
        className="w-full border rounded-lg p-4 h-40"
      />

      <button
        onClick={askAI}
        disabled={loading}
        className="mt-5 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
      >
        {loading ? "Thinking..." : "Send"}
      </button>

      {answer && (
        <div className="mt-6 bg-gray-100 rounded-lg p-4">
          <h3 className="font-bold mb-2">AI Answer</h3>
          <p className="whitespace-pre-wrap">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default AIChat;