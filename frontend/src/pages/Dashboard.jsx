import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/dashboard");
      setDashboard(res.data);
    } catch (err) {
      console.error(err);
      alert("Unable to load dashboard");
    }
  };

  if (!dashboard) {
    return (
      <div className="flex items-center justify-center h-screen text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">
          {/* Statistics */}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-gray-500">Total PDFs</h3>

              <h1 className="text-5xl font-bold mt-2">
                {dashboard.total_pdfs}
              </h1>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-gray-500">Total Courses</h3>

              <h1 className="text-5xl font-bold mt-2">
                {dashboard.total_courses}
              </h1>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-gray-500">Average Progress</h3>

              <h1 className="text-5xl font-bold mt-2">
                {dashboard.average_progress}%
              </h1>
            </div>
          </div>

          {/* Recent PDFs */}

          <div className="mt-10">
            <h2 className="text-3xl font-bold mb-6">
              Recent PDFs
            </h2>

            <div className="space-y-5">
              {dashboard.recent_pdfs.map((pdf) => (
                <div
                  key={pdf.id}
                  className="bg-white rounded-xl shadow p-6"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-xl">
                        📄 {pdf.filename}
                      </h3>

                      <p className="text-gray-500 mt-2">
                        Progress: {pdf.progress}%
                      </p>
                    </div>

                    <button
                      onClick={() => navigate(`/pdf/${pdf.id}`)}
                      className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                    >
                      Open
                    </button>
                  </div>

                  <div className="w-full bg-gray-200 h-3 rounded-full mt-5">
                    <div
                      className="bg-green-500 h-3 rounded-full"
                      style={{
                        width: `${pdf.progress}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;