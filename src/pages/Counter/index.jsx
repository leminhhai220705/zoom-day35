import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Counter App</h1>
      <p className="count-num" style={{ fontSize: "30px", color: count > 0 ? "green" : count < 0 ? "red" : "gray" }}>
        {count}
      </p>
      <p>{count > 0 ? "More than zero" : count < 0 ? "Less than zero" : "equal to zero"}</p>
      <div className="flex gap-8">
        <button
          onClick={() => {
            setCount((prevCount) => prevCount + 1);
          }}
          style={{ color: "green", cursor: "pointer" }}
        >
          Increase
        </button>
        <button
          onClick={() => {
            setCount((prevCount) => prevCount - 1);
          }}
          style={{ color: "red", cursor: "pointer" }}
        >
          Decrease
        </button>
        <button
          onClick={() => {
            setCount(0);
          }}
          style={{ color: "#333", cursor: "pointer" }}
        >
          Reset
        </button>
      </div>
    </>
  );
};

export default Counter;
