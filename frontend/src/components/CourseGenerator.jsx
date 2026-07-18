import { useState } from "react";
import api from "../api/api";

function CourseGenerator({ pdfId }) {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateCourse = async () => {
    try {
      setLoading(true);

      const res = await api.post(`/course/generate/${pdfId}`);

      setCourse(res.data);
    } catch (err) {
      console.error(err);
      alert("Unable to generate course.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8">

      <button
        onClick={generateCourse}
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
      >
        {loading ? "Generating..." : "📚 Generate Course"}
      </button>

      {course && (
        <div className="mt-6">

          <h2 className="text-3xl font-bold mb-4">
            {course.title}
          </h2>

          <p className="text-gray-700 mb-5">
            {course.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6">

            <div className="bg-gray-100 rounded-lg p-4">
              <h3 className="font-bold">Difficulty</h3>
              <p>{course.difficulty}</p>
            </div>

            <div className="bg-gray-100 rounded-lg p-4">
              <h3 className="font-bold">Estimated Time</h3>
              <p>{course.estimated_time}</p>
            </div>

          </div>

          <div className="mb-6">

            <h3 className="text-xl font-bold mb-3">
              Learning Objectives
            </h3>

            <ul className="list-disc pl-6">
              {course.objectives.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

          </div>

          <div className="mb-6">

            <h3 className="text-xl font-bold mb-3">
              Prerequisites
            </h3>

            <ul className="list-disc pl-6">
              {course.prerequisites.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

          </div>

          <div>

            <h3 className="text-xl font-bold mb-3">
              Table of Contents
            </h3>

            <ol className="list-decimal pl-6">
              {course.table_of_contents.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>

          </div>

        </div>
      )}

    </div>
  );
}

export default CourseGenerator;