import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RepetitionExercise = ({ exercise, suggested }) => {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  return (
    <div className="exercise-screen">
      <h2>{exercise.name}</h2>
      <p className="counter">{count}</p>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>+ Rep</button>
        <button onClick={() => setCount(0)}>Reset</button>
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

export default RepetitionExercise;
