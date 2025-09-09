import { createSlice } from "@reduxjs/toolkit";

const initial = JSON.parse(localStorage.getItem("ems_users")) || [];

const usersSlice = createSlice({
  name: "users",
  initialState: initial,
  reducers: {
    registerUser(state, action) {
      state.push(action.payload); 
    }
  }
});

export const { registerUser } = usersSlice.actions;
export default usersSlice.reducer;