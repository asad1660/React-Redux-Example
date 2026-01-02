/*this is one example how to use redux 
but for complex application it will hard to manage this manual checks 
so in store folder i have another solution store js using react redux/toolkit
*/

import { createStore } from "redux";

const initialCounter = {
  counter: 0,
  showCounter: true,
};
const counterReducer = (state = initialCounter, action) => {
  if (action.type === "increment") {
    return {
      counter: state.counter + 1,
      showCounter: state.showCounter,
    };
  }
  if (action.type === "increase") {
    return {
      counter: state.counter + action.payload,
      showCounter: state.showCounter,
    };
  }
  if (action.type === "decrement") {
    return {
      counter: state.counter - 1,
      showCounter: state.showCounter,
    };
  }
  if (action.type === "toggle") {
    return {
      counter: state.counter,
      showCounter: !state.showCounter,
    };
  }
  return state;
};

const store = createStore(counterReducer);

export default store;
