import React, { useState } from "react";

function App() {
  // Step 1: Declare a state variable "count"
  const [count, setCount] = useState(0);

  // Step 2: Create increment and decrement functions
  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      {/* Step 3: Buttons to change state */}
      <button onClick={increment} style={{ margin: "10px", padding: "10px" }}>
        Increment
      </button>

      <button onClick={decrement} style={{ margin: "10px", padding: "10px" }}>
        Decrement
      </button>
    </div>
  );
}

export default App;