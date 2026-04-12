import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const RunningExercise = ({ exercise, suggested }) => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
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

  const formatTime = (totalSeconds) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${pad(m)}:${pad(s)}`;
  };

  const handleReset = () => {
    setRunning(false);
    setSeconds(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps((prev) => [...prev, seconds]);
  };

  return (
    <div className="exercise-screen">
      <h2>{exercise.name}</h2>
      <p className="counter">{formatTime(seconds)}</p>
      <div className="button-group">
        <button onClick={() => setRunning(!running)}>
          {running ? "Stop" : "Start"}
        </button>
        <button onClick={handleLap} disabled={!running}>
          Lap
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
      {laps.length > 0 && (
        <div className="laps">
          <h3>Laps</h3>
          <ul>
            {laps.map((lapTime, index) => (
              <li key={index}>
                Lap {index + 1}: {formatTime(lapTime)}
              </li>
            ))}
          </ul>
        </div>
      )}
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

export default RunningExercise;
