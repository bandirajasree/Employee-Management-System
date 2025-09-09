import { createSlice } from "@reduxjs/toolkit";

const initial = JSON.parse(localStorage.getItem("ems_auth")) || {
  isAuthenticated: false,
  userId: null
};

const authSlice = createSlice({
  name: "auth",
  initialState: initial,
  reducers: {
    loginSuccess(state, action) {
      state.isAuthenticated = true;
      state.userId = action.payload.userId;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.userId = null;
    }
  }
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
