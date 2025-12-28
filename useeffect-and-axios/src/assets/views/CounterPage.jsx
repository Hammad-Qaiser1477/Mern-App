import { useEffect, useState } from "react";
import "./CounterPage.css";

function CounterPage() {
  const [counter, setCounter] = useState(0);

  const increament = () => setCounter(counter + 1);
  const decreament = () => setCounter(counter - 1);

  useEffect(() => {
    console.log("UseEffect Callback Called: " + counter);
  }, [counter]);

  return (
    <div className="counter-container">
      <h1 className="counter-title">Counter: {counter}</h1>
      <button className="counter-btn inc" onClick={increament}>
        Increment
      </button>
      <button className="counter-btn dec" onClick={decreament}>
        Decrement
      </button>
    </div>
  );
}

export default CounterPage;
