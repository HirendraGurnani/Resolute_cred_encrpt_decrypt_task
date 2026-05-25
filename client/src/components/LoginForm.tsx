import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import api from "../services/api";
import { encryptField } from "../utils/crypto";
import type { LoginPayload } from "../types/student";
import { useDispatch } from "react-redux";

import { useNavigate } from "react-router-dom";

import type { AppDispatch } from "../app/store";

import { loginSuccess } from "../features/auth/authSlice";

const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const dispatch = useDispatch<AppDispatch>();

  const navigate = useNavigate();

  const initialValues: LoginPayload = {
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

  const handleSubmit = async (values: LoginPayload) => {
    try {
      setError("");
      setSuccessMessage("");
      setLoading(true);

      const encryptedPayload = {
        email: encryptField(values.email),

        password: encryptField(values.password),
      };

      const response = await api.post("/login", encryptedPayload);

      dispatch(
        loginSuccess({
          token: response.data.token,

          studentId: response.data.studentId,
        }),
      );

      navigate("/students");

      setSuccessMessage(response.data.message);
    } catch (error: any) {
      setError(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-5 bg-gray-100">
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
          {({ errors, submitCount }) => {
            const hasErrors = Object.keys(errors).length > 0;

            return (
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
                  className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 transition-all text-white font-semibold py-3 rounded-lg"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
                {submitCount > 0 && hasErrors && (
                  <div
                    className="mt-3 text-red-500 text-sm text-center animate-shake"
                  >
                    Please fill all required fields correctly.
                  </div>
                )}
              </Form>
            );
          }}
        </Formik>
      </div>
      <div className="flex items-center justify-center w-full my-6">
        <span className="flex items-center gap-2 mx-4 text-sm font-medium text-gray-600">
          Don't have an account?{" "}
<button
  type="button"
  onClick={() => {
    document
      .getElementById("register")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }}
  className="
    font-bold
    cursor-pointer
    text-blue-500
    hover:text-blue-700
  "
>
  Register below
</button>
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            className="w-4 h-4 animate-[bounce_1s_infinite]"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
            />
          </svg>
        </span>
      </div>
    </div>
  );
};

export default LoginForm;
