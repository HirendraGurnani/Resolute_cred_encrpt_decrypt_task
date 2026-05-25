import { createSlice } from "@reduxjs/toolkit";

import type { PayloadAction } from "@reduxjs/toolkit";

import type { Student } from "../../types/student";

interface StudentState {
  students: Student[];

  loading: boolean;

}

const initialState: StudentState = {
  students: [],

  loading: false,

};

const studentSlice = createSlice({
  name: "student",

  initialState,

  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setStudents: (state, action: PayloadAction<Student[]>) => {
      state.students = action.payload;
    },

    addStudent: (state, action: PayloadAction<Student>) => {
      state.students.push(action.payload);
    },

    removeStudent: (state, action: PayloadAction<string>) => {
      state.students = state.students.filter(
        (student) => student._id !== action.payload,
      );
    },
  },
});

export const {
  setLoading,
  setStudents,
  addStudent,
  removeStudent,
} = studentSlice.actions;

export default studentSlice.reducer;
