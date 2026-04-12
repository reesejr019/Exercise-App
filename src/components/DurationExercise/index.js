import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const DurationExercise = ({ exercise, suggested }) => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);
  const navigate = useNavigate();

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
      <h2>{exercise.name}</h2>
      <p className="counter">
        {pad(minutes)}:{pad(displaySeconds)}
      </p>
      <div className="button-group">
        <button onClick={() => setRunning(!running)}>
          {running ? "Stop" : "Start"}
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
      <div className="nav-buttons">
        {suggested && (
          <button
            className="nav-btn suggested-btn"
            onClick={() => navigate(`/exercise/${suggested.id}`, { replace: true })}
          >
            Try: {suggested.name}
          </button>
        )}
        <button className="nav-btn home-btn" onClick={() => navigate("/")}>
          Home
        </button>
      </div>
    </div>
  );
};

export default DurationExercise;
