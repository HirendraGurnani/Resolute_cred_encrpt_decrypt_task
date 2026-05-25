import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import api from "../services/api";
import { encryptField } from "../utils/crypto";
import type { AppDispatch, RootState } from "../app/store";
import { setLoading } from "../features/student/studentSlice";
import type { RegisterStudentPayload } from "../types/student";

const StudentForm = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading } = useSelector(
    (state: RootState) => state.student,
  );
  const [error, setError] = useState("");

  const [successMessage, setSuccessMessage] = useState("");

  const initialValues: RegisterStudentPayload = {
    fullName: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    courseEnrolled: "",
    password: "",
  };

  const validationSchema = Yup.object({
    fullName: Yup.string().required("Full name is required"),

    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    phoneNumber: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
      .required("Phone number is required"),

    dateOfBirth: Yup.string().required("Date of birth is required"),

    gender: Yup.string().required("Gender is required"),

    address: Yup.string().required("Address is required"),

    courseEnrolled: Yup.string().required("Course enrolled is required"),

    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const handleSubmit = async (
    values: RegisterStudentPayload,
    { resetForm }: any,
  ) => {
    try {
      setError("");

      setSuccessMessage("");
      dispatch(setLoading(true));

      const encryptedPayload = {
        fullName: encryptField(values.fullName),

        email: encryptField(values.email),

        phoneNumber: encryptField(values.phoneNumber),

        dateOfBirth: encryptField(values.dateOfBirth),

        gender: encryptField(values.gender),

        address: encryptField(values.address),

        courseEnrolled: encryptField(values.courseEnrolled),

        password: encryptField(values.password),
      };

      const response = await api.post("/register", encryptedPayload);

      setSuccessMessage(response.data.message);

      resetForm();
    } catch (error: any) {
      setError(error?.response?.data?.message || "Registration failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-2xl p-8">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Student Registration
        </h2>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="bg-green-100 text-green-600 p-3 rounded-lg mb-4">
            {successMessage}!{" "}
            <button
              type="button"
              onClick={() => {
                document.getElementById("login")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="underline font-bold cursor-pointer"
            >
              Sign in
            </button>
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
              <Form className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <Field
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    autoComplete="off"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <ErrorMessage
                    name="fullName"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <Field
                    type="email"
                    name="email"
                    placeholder="Email"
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
                    type="text"
                    name="phoneNumber"
                    placeholder="Phone Number"
                    autoComplete="off"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <ErrorMessage
                    name="phoneNumber"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <Field
                    type="date"
                    name="dateOfBirth"
                    autoComplete="off"
                    placeholder="Date of Birth"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <ErrorMessage
                    name="dateOfBirth"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <Field
                    as="select"
                    name="gender"
                    autoComplete="off"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Gender</option>

                    <option value="Male">Male</option>

                    <option value="Female">Female</option>

                    <option value="Other">Other</option>
                  </Field>

                  <ErrorMessage
                    name="gender"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <Field
                    type="text"
                    name="courseEnrolled"
                    placeholder="Course Enrolled"
                    autoComplete="off"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <ErrorMessage
                    name="courseEnrolled"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div className="md:col-span-2">
                  <Field
                    as="textarea"
                    name="address"
                    placeholder="Address"
                    autoComplete="off"
                    rows={4}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <ErrorMessage
                    name="address"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div className="md:col-span-2">
                  <Field
                    type="password"
                    name="password"
                    placeholder="Password"
                    autoComplete="off"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white font-semibold py-3 rounded-lg cursor-pointer"
                  >
                    {loading ? "Registering..." : "Register Student"}
                  </button>
                  {submitCount > 0 && hasErrors && (
                    <div className="mt-3 text-red-500 text-sm text-center animate-shake">
                      Please fill all required fields correctly.
                    </div>
                  )}
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
};

export default StudentForm;
