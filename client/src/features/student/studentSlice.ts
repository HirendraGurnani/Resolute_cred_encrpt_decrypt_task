import { createSlice } from "@reduxjs/toolkit";

import type { PayloadAction } from "@reduxjs/toolkit";

import type { Student } from "../../types/student";

interface StudentState {
  students: Student[];

  loading: boolean;

  error: string | null;

  successMessage: string | null;
}

const initialState: StudentState = {
  students: [],

  loading: false,

  error: null,

  successMessage: null,
};

const studentSlice = createSlice({
  name: "student",

  initialState,

  reducers: {
    setLoading: (
      state,
      action: PayloadAction<boolean>
    ) => {
      state.loading = action.payload;
    },

    setStudents: (
      state,
      action: PayloadAction<Student[]>
    ) => {
      state.students = action.payload;
    },

    addStudent: (
      state,
      action: PayloadAction<Student>
    ) => {
      state.students.push(action.payload);
    },

    setError: (
      state,
      action: PayloadAction<string | null>
    ) => {
      state.error = action.payload;
    },

    setSuccessMessage: (
      state,
      action: PayloadAction<string | null>
    ) => {
      state.successMessage = action.payload;
    },

    clearMessages: (state) => {
      state.error = null;

      state.successMessage = null;
    },
  },
});

export const {
  setLoading,
  setStudents,
  addStudent,
  setError,
  setSuccessMessage,
  clearMessages,
} = studentSlice.actions;

export default studentSlice.reducer;