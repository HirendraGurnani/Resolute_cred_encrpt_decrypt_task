import { createSlice } from "@reduxjs/toolkit";

import type { PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  token: string | null;

  studentId: string | null;

  isAuthenticated: boolean;
}

const initialState: AuthState = {
  token: localStorage.getItem("token"),

  studentId:
    localStorage.getItem("studentId"),

  isAuthenticated:
    !!localStorage.getItem("token"),
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{
        token: string;

        studentId: string;
      }>,
    ) => {
      state.token =
        action.payload.token;

      state.studentId =
        action.payload.studentId;

      state.isAuthenticated = true;

      localStorage.setItem(
        "token",
        action.payload.token,
      );

      localStorage.setItem(
        "studentId",
        action.payload.studentId,
      );
    },

    logout: (state) => {
      state.token = null;

      state.studentId = null;

      state.isAuthenticated = false;

      localStorage.removeItem(
        "token",
      );

      localStorage.removeItem(
        "studentId",
      );
    },
  },
});

export const {
  loginSuccess,
  logout,
} = authSlice.actions;

export default authSlice.reducer;