/*
Using reduxjs/toolkit
*/

import { createSlice, configureStore } from "@reduxjs/toolkit";
const initialState = {
  counter: 0,
  showCounter: true,
};
/*
why slice ?
Easy to manage by creating multiple slices across the app
and no need to manage by our self in previous case
*/
const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment(state) {
      state.counter++;
    },
    decrement(state) {
      state.counter--;
    },
    increase(state, action) {
      state.counter = state.counter + action.payload; //this value "payload" is created uniquely to identify values
    },
    toggle(state) {
      state.showCounter = !state.showCounter;
    },
  },
});

/* 
so now we can pass each reducer below to make it more easy
or {counterReducer:counterSlice.reducer}
*/

const store = configureStore({
  reducer: counterSlice.reducer,
});

/* 
so now we don't need to mention action 
it would be created uniquely by library 
we need to export it 
*/

export const counterActions = counterSlice.actions;
export default store;
