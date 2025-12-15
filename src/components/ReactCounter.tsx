import { useEffect, useState } from "react";

const KEY = "React Counter";
const MAX = 10;
const MIN = -10;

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
      if (e.key === "ArrowUp") setCount((prev) => Math.min(prev + 1, MAX));
      if (e.key === "ArrowDown") setCount((prev) => Math.max(prev - 1, MIN));
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="page">
      <div className="card">
        <h2 className="title">React Counter</h2>
        <p className="count">{count}</p>

        <div className="btnRow">
          <button className="btn increment" onClick={() => setCount(c => Math.min(c + 1, MAX))}>
            Increment
          </button>
          <button className="btn decrement" onClick={() => setCount(c => Math.max(c - 1, MIN))}>
            Decrement
          </button>
          <button
            className="btn btnDanger"
            onClick={() => {
              setCount(0);
              setHistory([0]);
            }}
          >
            Reset
          </button>
        </div>

        <div className="historyBox">
          {history.map((n, i) => (
            <div key={i} className="historyItem">{n}</div>
          ))}
        </div>

        <p className="hint">Use the Up and Down arrow keys to change the value.</p>
      </div>
    </div>
  );
}