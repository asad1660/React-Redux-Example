import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  isAuthentic: false,
};
/*
why slice ?
Easy to manage by creating multiple slices across the app
and no need to manage by our self in previous case
*/
const authSlice = createSlice({
  name: "Authentication",
  initialState,
  reducers: {
    login(state) {
      state.isAuthentic = true;
    },
    logout(state) {
      state.isAuthentic = false;
    },
  },
});
export const authActions = authSlice.actions;
export default authSlice;
//Authentication
