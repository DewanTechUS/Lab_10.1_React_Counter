import { useState } from "react";

const KEY = "React Counter";

export function ReactCounter() {
  const [count, setCount] = useState<number>(0);

return (
  <div>
    <h2>React Counter</h2>
    <p>Count: {count}</p>

    <button onClick={() => setCount(count + 1)}>+</button>
    <button onClick={() => setCount(count - 1)}>-</button>
  </div>
);
