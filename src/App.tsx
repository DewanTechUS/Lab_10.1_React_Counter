import { ReactCounter } from "./components/ReactCounter";
import "./App.css";
import "./index.css";

function App() {
  return (
    <div>
      <h1>
        Dewan Mahmud - Student at Per Scholas
        <br />
        Lab 1: React Counter with useEffect
      </h1>

      <h2>
        The counter value is limited between -10 and 10. I tested the
        application and discovered several useful features.
      </h2>
      <ReactCounter />
    </div>
  );
}

export default App;
