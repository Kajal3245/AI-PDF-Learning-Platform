function Navbar() {
  return (
    <div className="bg-white shadow px-8 py-5 flex justify-between items-center">

      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500">
          Welcome back 👋
        </p>
      </div>

      <div className="flex items-center gap-3">

        <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          K
        </div>

        <div>

          <h2 className="font-semibold">
            Kajal
          </h2>

          <p className="text-gray-500 text-sm">
            Student
          </p>

        </div>

      </div>

    </div>
  );
}

export default Navbar;