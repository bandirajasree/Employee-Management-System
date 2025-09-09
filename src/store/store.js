import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./slices/usersSlice";
import authReducer from "./slices/authSlice";
import employeesReducer from "./slices/employeesSlice";

const store = configureStore({
  reducer: {
    users: usersReducer,
    auth: authReducer,
    employees: employeesReducer,
  },
});


store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("ems_users", JSON.stringify(state.users));
  localStorage.setItem("ems_auth", JSON.stringify(state.auth));
  localStorage.setItem("ems_employees", JSON.stringify(state.employees));
});

export default store;
