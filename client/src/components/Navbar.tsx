const Navbar = () => {
  return (
    <nav className="bg-blue-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        <h1 className="text-white text-2xl font-bold">
          Student Encryption System
        </h1>

        <div className="flex gap-5 text-white font-medium">
          <a
            href="#login"
            className="hover:text-gray-200 transition-all"
          >
            Login
          </a>

          <a
            href="#register"
            className="hover:text-gray-200 transition-all"
          >
            Register
          </a>

          <a
            href="#students"
            className="hover:text-gray-200 transition-all"
          >
            Students
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;