import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../services/api";
import { decryptData, encryptData } from "../utils/crypto";
import type { Student } from "../types/student";
import type { AppDispatch, RootState } from "../app/store";

import {
  setStudents,
  setLoading,
  setError,
  setSuccessMessage,
  clearMessages,
} from "../features/student/studentSlice";

const StudentList = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { students, loading, error, successMessage } = useSelector(
    (state: RootState) => state.student,
  );

  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const [studentToDelete, setStudentToDelete] = useState<string | null>(null);

  const [editFormData, setEditFormData] = useState<Student>({
    fullName: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    courseEnrolled: "",
  });

  // Getting all students
  const fetchStudents = async () => {
    try {
      dispatch(setLoading(true));

      const response = await api.get("/students");

      console.log("Raw API Response:", response.data);

      const decryptedStudents = response.data.students.map((student: any) => {
        const decryptedData = decryptData<Student>(student.encryptedData);
        return {
          _id: student._id,
          ...decryptedData,
        };
      });

      dispatch(setStudents(decryptedStudents));
    } catch (error: any) {
      dispatch(
        setError(error?.response?.data?.message || "Failed to fetch students"),
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
  if (successMessage) {
    const timer = setTimeout(() => {
      dispatch(clearMessages());
    }, 10000);

    return () => clearTimeout(timer);
  }
}, [successMessage, dispatch]);

  // Delete a student
  const handleDelete = async (id: string) => {
    try {
      dispatch(clearMessages());

      dispatch(setLoading(true));

      const response = await api.delete(`/student/${id}`);

      dispatch(setSuccessMessage(response.data.message));

      fetchStudents();
    } catch (error: any) {
      dispatch(setError(error?.response?.data?.message || "Delete failed"));
    } finally {
      dispatch(setLoading(false));
    }
  };

  // Editing a student detail
  const handleEditClick = (student: Student) => {
    setEditingStudentId(student._id || "");

    setEditFormData(student);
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
      dispatch(clearMessages());

      dispatch(setLoading(true));

      const encryptedPayload = encryptData(editFormData);

      const response = await api.put(`/student/${editingStudentId}`, {
        encryptedData: encryptedPayload,
      });

      dispatch(setSuccessMessage(response.data.message));

      setEditingStudentId(null);

      fetchStudents();
    } catch (error: any) {
      dispatch(setError(error?.response?.data?.message || "Update failed"));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const confirmDelete = async () => {
    if (!studentToDelete) {
      return;
    }

    await handleDelete(studentToDelete);

    setDeleteModalOpen(false);

    setStudentToDelete(null);
  };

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
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                    >
                      Save
                    </button>

                    <button
                      onClick={() => setEditingStudentId(null)}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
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

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => handleEditClick(student)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => {
                        setStudentToDelete(student._id || "");
                        setDeleteModalOpen(true);
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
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
                className="bg-gray-300 hover:bg-gray-400 px-5 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentList;
