import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import LoginForm from "./components/LoginForm";

import StudentForm from "./components/StudentForm";

import StudentList from "./components/StudentList";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Public Route */}
      <Route
        path="/"
        element={
          <div className="bg-gray-100 min-h-screen">
            <section id="login">
              <LoginForm />
            </section>

            <section id="register">
              <StudentForm />
            </section>
          </div>
        }
      />

      {/* Protected Route */}
      <Route
        path="/students"
        element={
          <ProtectedRoute>
            <div className="bg-gray-100 min-h-screen">
              <Navbar />

              <div className="space-y-10 py-10">
                <section>
                  <StudentList />
                </section>
              </div>
            </div>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
