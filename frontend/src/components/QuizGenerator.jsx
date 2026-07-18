import { useState } from "react";
import api from "../api/api";

function QuizGenerator({ pdfId }) {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateQuiz = async () => {
    try {
      setLoading(true);

      const res = await api.post(`/quiz/generate/${pdfId}`);

      setQuiz(res.data);
    } catch (err) {
      console.error(err);
      alert("Unable to generate quiz.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8">

      <button
        onClick={generateQuiz}
        className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
      >
        {loading ? "Generating..." : "❓ Generate Quiz"}
      </button>

      {quiz && (
        <div className="mt-8">

          <h2 className="text-3xl font-bold mb-6">
            Generated Quiz
          </h2>

          {quiz.questions.map((q, index) => (

            <div
              key={index}
              className="bg-gray-100 rounded-xl p-5 mb-6"
            >

              <h3 className="font-bold text-xl mb-4">
                Question {index + 1}
              </h3>

              <p className="mb-5">
                {q.question}
              </p>

              <div className="space-y-2">

                {q.options.map((option, i) => (

                  <div
                    key={i}
                    className="border rounded-lg p-3 bg-white"
                  >
                    {option}
                  </div>

                ))}

              </div>

              <div className="mt-5 text-green-700 font-bold">
                ✅ Correct Answer: {q.answer}
              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default QuizGenerator;