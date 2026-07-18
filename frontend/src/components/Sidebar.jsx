import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-slate-900 text-white flex flex-col shadow-xl">

      <div className="p-6 text-2xl font-bold border-b border-slate-700">
        📚 PDF Learn
      </div>

      <nav className="flex-1 mt-4">

        <Link
          to="/dashboard"
          className="block px-6 py-3 hover:bg-slate-700"
        >
          🏠 Dashboard
        </Link>

        <Link
          to="/upload"
          className="block px-6 py-3 hover:bg-slate-700"
        >
          📄 Upload PDF
        </Link>

        <Link
          to="/course/1"
          className="block px-6 py-3 hover:bg-slate-700"
        >
          📚 Courses
        </Link>

        <Link
          to="/quiz/1"
          className="block px-6 py-3 hover:bg-slate-700"
        >
          ❓ Quiz
        </Link>

      </nav>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
        className="m-4 bg-red-600 rounded-lg py-2 hover:bg-red-700"
      >
        Logout
      </button>

    </div>
  );
}

export default Sidebar;