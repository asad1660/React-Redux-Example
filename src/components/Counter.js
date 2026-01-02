import { useSelector, useDispatch } from "react-redux";
import { counterActions } from "../store/slices/counterSlice";
import classes from "./Counter.module.css";

const Counter = () => {
  const counter = useSelector((state) => state.counter.counter);
  const showCounter = useSelector((state) => state.counter.showCounter);
  const dispatch = useDispatch();
  const toggleCounterHandler = () => {
    //  dispatch({ type: "toggle", showCounter: showCounter });USING REDUX
    dispatch(counterActions.toggle());
  };

  function handleIncrement() {
    // dispatch({ type: "increment" }); USING REDUX
    dispatch(counterActions.increment());
  }
  function handleIncrease() {
    // dispatch({ type: "increase", payload: 10 });USING REDUX
    dispatch(counterActions.increase(10)); //now we can pass this value and get by defualt in actions.payload
  }

  function handleDecrement() {
    // dispatch({ type: "decrement" }); USING REDUX
    dispatch(counterActions.decrement());
  }
  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      {showCounter && <div className={classes.value}>{counter}</div>}
      <div>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleIncrease}>Increase by 10</button>

        <button onClick={handleDecrement}>Decrement</button>
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;
