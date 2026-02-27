import { useState, useEffect, useRef } from "react";

const DurationExercise = ({ name }) => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const pad = (num) => String(num).padStart(2, "0");

  const minutes = Math.floor(seconds / 60);
  const displaySeconds = seconds % 60;

  const handleReset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div className="exercise-screen">
      <h2>{name}</h2>
      <p className="counter">
        {pad(minutes)}:{pad(displaySeconds)}
      </p>
      <div className="button-group">
        <button onClick={() => setRunning(!running)}>
          {running ? "Stop" : "Start"}
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};

export default DurationExercise;
