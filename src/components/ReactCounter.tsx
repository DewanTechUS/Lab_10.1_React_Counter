import { useEffect, useState } from "react";

const KEY = "React Counter";

export function ReactCounter() {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem(KEY);
    return saved ? Number(saved) : 0;
  });

  const [history, setHistory] = useState<number[]>([count]);
  useEffect(() => {
    setHistory((prev) => [...prev, count]);
  }, [count]);

  useEffect(() => {
    localStorage.setItem(KEY, String(count));
  }, [count]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") setCount((prev) => prev + 1);
      if (e.key === "ArrowDown") setCount((prev) => prev - 1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div>
      <h2>React Counter</h2>
      <p>Count: {count}</p>
      <p>Previous counts: {history.join(", ")}</p>

      <button onClick={() => setCount((p) => p + 1)}>+</button>
      <button onClick={() => setCount((p) => p - 1)}>-</button>
      <button
        onClick={() => {
          setCount(0);
          setHistory([0]);
        }}
      >
        Reset
      </button>
    </div>
  );
}
