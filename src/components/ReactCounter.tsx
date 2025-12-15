import { useEffect, useState } from "react";

const KEY = "React Counter";

export function ReactCounter() {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem(KEY);
    return saved ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem(KEY, String(count));
  }, [count]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUpKey") setCount((prev) => prev + 1);
      if (e.key === "ArrowDownKey") setCount((prev) => prev - 1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div>
      <h2>React Counter</h2>
      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>

      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
