import { useEffect, useState } from "react";

function CounterPage() {
  const [counter, setcounter] = useState(0);

  const increament = () => {
    setcounter(counter + 1);
  };
  const decreament = () => {
    setcounter(counter - 1);
  };

  useEffect(() => {
    console.log("Use Effect Callback Called..." + counter);
  }, [counter]);

  return (
    <>
      <style>
        {`
          .counter-container {
            text-align: center;
            margin-top: 80px;
            font-family: Arial, sans-serif;
          }
          h1 {
            font-size: 32px;
            margin-bottom: 20px;
            color: #333;
          }
          button {
            margin: 5px;
            padding: 10px 20px;
            font-size: 16px;
            font-weight: bold;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            transition: 0.3s;
          }
          .inc-btn {
            background-color: #4CAF50;
            color: white;
          }
          .inc-btn:hover {
            background-color: #45a049;
          }
          .dec-btn {
            background-color: #f44336;
            color: white;
          }
          .dec-btn:hover {
            background-color: #d7382e;
          }
        `}
      </style>

      <div className="counter-container">
        <h1>Counter: {counter}</h1>
        <button className="inc-btn" onClick={increament}>
          Increment
        </button>
        <button className="dec-btn" onClick={decreament}>
          Decrement
        </button>
      </div>
    </>
  );
}

export default CounterPage;
