import Navbar from "./components/Navbar";

import LoginForm from "./components/LoginForm";

import StudentForm from "./components/StudentForm";

import StudentList from "./components/StudentList";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen scroll-smooth">
      <Navbar />

      <div className="space-y-10 py-10">
        {/* Login Section */}
        <section id="login">
          <LoginForm />
        </section>

        {/* Registration Section */}
        <section id="register">
          <StudentForm />
        </section>

        {/* Students Section */}
        <section id="students">
          <StudentList />
        </section>
      </div>
    </div>
  );
}

export default App;