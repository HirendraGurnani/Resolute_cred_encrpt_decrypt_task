import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import api from "../services/api";
import { encryptData, decryptData } from "../utils/crypto";

const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loggedInStudent, setLoggedInStudent] = useState<any>(null);
  
  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const handleSubmit = async (values: typeof initialValues) => {
    try {
      setError("");
      setSuccessMessage("");
      setLoading(true);

      // Encrypting login values
      const encryptedPayload = encryptData(values);

      const response = await api.post("/login", {
        encryptedData: encryptedPayload,
      });

      // Decrypt response values
      const decryptedStudent = decryptData(response.data.encryptedData);

      setLoggedInStudent(decryptedStudent);

      setSuccessMessage(response.data.message);
    } catch (error: any) {
      setError(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-gray-100">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Student Login
        </h2>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="bg-green-100 text-green-600 p-3 rounded-lg mb-4">
            {successMessage}
          </div>
        )}

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="space-y-5">
            <div>
              <Field
                type="email"
                name="email"
                placeholder="Enter Email"
                autoComplete="off"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            <div>
              <Field
                type="password"
                name="password"
                placeholder="Enter Password"
                autoComplete="off"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white font-semibold py-3 rounded-lg"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </Form>
        </Formik>

        {loggedInStudent && (
          <div className="mt-8 border-t pt-5">
            <h3 className="text-xl font-bold text-green-600 mb-3">
              Logged In Student
            </h3>

            <div className="space-y-2 text-gray-700">
              <p>
                <strong>Name:</strong> {loggedInStudent.fullName}
              </p>

              <p>
                <strong>Email:</strong> {loggedInStudent.email}
              </p>

              <p>
                <strong>Course:</strong> {loggedInStudent.courseEnrolled}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginForm;
