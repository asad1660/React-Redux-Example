/*
Using reduxjs/toolkit
*/

import { createSlice, configureStore } from "@reduxjs/toolkit";
import authSlice from "./slices/AuthSlice";
import counterSlice from "./slices/counterSlice";

/* 
so now we can pass each reducer below to make it more easy
or {counterReducer:counterSlice.reducer}
*/

// const store = configureStore({
//   reducer: counterSlice.reducer,
// }); this is for one slice but now we have multiple

const store = configureStore({
  reducer: { counter: counterSlice.reducer, auth: authSlice.reducer },
});
// for multiple slices

/* 
so now we don't need to mention action 
it would be created uniquely by library 
we need to export it 
*/

export default store;
