import { useState } from "react";

const RepetitionExercise = ({ name }) => {
  const [count, setCount] = useState(0);

  return (
    <div className="exercise-screen">
      <h2>{name}</h2>
      <p className="counter">{count}</p>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>+ Rep</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
};

export default RepetitionExercise;
