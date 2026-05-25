import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../services/api";
import { decryptField, encryptField } from "../utils/crypto";
import type { Student } from "../types/student";
import type { AppDispatch, RootState } from "../app/store";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";

import {
  setStudents,
  setLoading,
  removeStudent,
} from "../features/student/studentSlice";

const StudentList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { students, loading } = useSelector(
    (state: RootState) => state.student,
  );

  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const [error, setError] = useState("");

  const [successMessage, setSuccessMessage] = useState("");

  const [studentToDelete, setStudentToDelete] = useState<string | null>(null);

  const [updateLoading, setUpdateLoading] = useState(false);

  const [deleteLoading, setDeleteLoading] = useState(false);

  const [editFormData, setEditFormData] = useState<Student>({
    fullName: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    courseEnrolled: "",
  });
  const token = localStorage.getItem("token");

  // Getting all students
  const fetchStudents = async () => {
    try {
      if (!token) {
        return;
      }

      dispatch(setLoading(true));

      const response = await api.get("/students");

      const decryptedStudents = response.data.students.map((student: any) => ({
        _id: student._id,

        fullName: decryptField(student.fullName),

        email: decryptField(student.email),

        phoneNumber: decryptField(student.phoneNumber),

        dateOfBirth: decryptField(student.dateOfBirth),

        gender: decryptField(student.gender),

        address: decryptField(student.address),

        courseEnrolled: decryptField(student.courseEnrolled),
      }));

      dispatch(setStudents(decryptedStudents));
    } catch (error: any) {
      console.error(error);

      if (error.response?.status === 401) {
        dispatch(logout());

        navigate("/");
      }

      setError("Failed to fetch students");
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // for message timeout

  useEffect(() => {
    if (successMessage || error) {
      const timer = setTimeout(() => {
        setSuccessMessage("");

        setError("");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [successMessage, error]);

  // Delete a student
  const handleDelete = async (studentId: string) => {
    try {
      // delete request
      setDeleteLoading(true);
      const response = await api.delete(`/student/${studentId}`);

      // update redux state

      dispatch(removeStudent(studentId));

      //success message
      setSuccessMessage(response.data.message);

      //close modal

      setDeleteModalOpen(false);

      setStudentToDelete(null);

      // logout after deleting your account

      const loggedInStudentId = localStorage.getItem("studentId");

      if (loggedInStudentId === studentId) {
        dispatch(logout());

        navigate("/");
      }
    } catch (error: any) {
      console.error(error);

      // unauthorized

      if (error.response?.status === 401) {
        dispatch(logout());

        navigate("/");
      }

      // display error message
      setError(error.response?.data?.message || "Delete failed");

      // close modal

      setDeleteModalOpen(false);

      setStudentToDelete(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  // Delete Confirmation
  const confirmDelete = async () => {
    if (!studentToDelete) {
      return;
    }

    await handleDelete(studentToDelete);
  };

  // Editing a student detail
  const handleEditClick = (student: Student) => {
    setEditingStudentId(student._id || "");

    setEditFormData({
      fullName: student.fullName,

      email: student.email,

      phoneNumber: student.phoneNumber,

      dateOfBirth: student.dateOfBirth,

      gender: student.gender,

      address: student.address,

      courseEnrolled: student.courseEnrolled,
    });
  };

  // Handle input change
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value,
    });
  };

  // updating a student detail
  const handleUpdate = async () => {
    try {
      dispatch(setLoading(true));

      const encryptedPayload = {
        fullName: encryptField(editFormData.fullName),

        email: encryptField(editFormData.email),

        phoneNumber: encryptField(editFormData.phoneNumber),

        dateOfBirth: encryptField(editFormData.dateOfBirth),

        gender: encryptField(editFormData.gender),

        address: encryptField(editFormData.address),

        courseEnrolled: encryptField(editFormData.courseEnrolled),
      };
      setUpdateLoading(true);

      const response = await api.put(
        `/student/${editingStudentId}`,
        encryptedPayload,
      );
      setSuccessMessage(response.data.message);

      setEditingStudentId(null);

      dispatch(
        setStudents(
          students.map((student) =>
            student._id === editingStudentId
              ? {
                  ...student,

                  ...editFormData,
                }
              : student,
          ),
        ),
      );
    } catch (error: any) {
      if (error.response?.status === 401) {
        dispatch(logout());

        navigate("/");
      }
      setError(error?.response?.data?.message || "Update failed");
    } finally {
      dispatch(setLoading(false));
      setUpdateLoading(false);
    }
  };

  const loggedInStudentId = localStorage.getItem("studentId");

  if (loading) {
    return <div className="text-center py-10">Loading students...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-5">
      <h2 className="text-3xl font-bold text-center mb-8 text-blue-600">
        Student List
      </h2>

      {error && (
        <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-5">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="bg-green-100 text-green-600 p-4 rounded-lg mb-5">
          {successMessage}
        </div>
      )}

      {loading ? (
        <div className="text-center text-lg">Loading...</div>
      ) : students.length === 0 ? (
        <div className="text-center text-gray-500">No students found</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <div
              key={student._id}
              className="bg-white shadow-lg rounded-2xl p-5 border border-gray-100"
            >
              {editingStudentId === student._id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    name="fullName"
                    value={editFormData.fullName}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-2"
                  />

                  <input
                    type="email"
                    name="email"
                    value={editFormData.email}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-2"
                  />

                  <input
                    type="text"
                    name="phoneNumber"
                    value={editFormData.phoneNumber}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-2"
                  />

                  <input
                    type="text"
                    name="courseEnrolled"
                    value={editFormData.courseEnrolled}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-2"
                  />

                  <textarea
                    name="address"
                    value={editFormData.address}
                    onChange={handleInputChange}
                    className="w-full border rounded-lg p-2"
                  />

                  <div className="flex gap-3">
                    <button
                      onClick={handleUpdate}
                      disabled={updateLoading}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg cursor-pointer"
                    >
                      {updateLoading ? "Updating..." : "Save Changes"}
                    </button>

                    <button
                      onClick={() => setEditingStudentId(null)}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold mb-2">{student.fullName}</h3>

                  <p className="text-gray-600">
                    <b>Email: </b>
                    {student.email}
                  </p>

                  <p className="text-gray-600">
                    <b>Phone Number: </b>
                    {student.phoneNumber}
                  </p>

                  <p className="text-gray-600">
                    <b>Course Enrolled: </b>
                    {student.courseEnrolled}
                  </p>

                  <p className="text-gray-600">
                    <b>Gender: </b>
                    {student.gender}
                  </p>

                  <p className="text-gray-600">
                    <b>DOB: </b>
                    {student.dateOfBirth}
                  </p>

                  <p className="text-gray-600 mt-2">
                    <b>Address: </b>
                    {student.address}
                  </p>
                  {loggedInStudentId === student._id && (
                    <div className="flex gap-3 mt-5">
                      <button
                        onClick={() => handleEditClick(student)}
                        className="bg-blue-600 cursor-pointer hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          setStudentToDelete(student._id || "");
                          setDeleteModalOpen(true);
                        }}
                        className="bg-red-600 cursor-pointer hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Confirm Delete
            </h2>

            <p className="text-gray-700 mb-6">
              Are you sure you want to delete this student?
            </p>

            <div className="flex justify-end gap-4">
              <button
                onClick={() => {
                  setDeleteModalOpen(false);

                  setStudentToDelete(null);
                }}
                className="bg-gray-300 hover:bg-gray-400 px-5 py-2 rounded-lg cursor-pointer"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                disabled={deleteLoading}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg cursor-pointer"
              >
                {deleteLoading ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
