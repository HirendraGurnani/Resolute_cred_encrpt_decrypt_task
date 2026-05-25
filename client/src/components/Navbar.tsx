import { useDispatch } from "react-redux";

import { useNavigate, NavLink } from "react-router-dom";

import type { AppDispatch } from "../app/store";

import { logout } from "../features/auth/authSlice";

const Navbar = () => {
  const dispatch = useDispatch<AppDispatch>();

  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());

    navigate("/");
  };
  return (
    <nav className="bg-blue-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        <h1 className="text-white text-2xl font-bold">
          Student Encryption System
        </h1>

        <div className="flex gap-5 text-white font-medium">
          <NavLink
            to="/students"
            className="hover:text-gray-200 transition-all"
          >
            Students
          </NavLink>

          <button
            onClick={handleLogout}
            className="hover:text-gray-200 transition-all cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
