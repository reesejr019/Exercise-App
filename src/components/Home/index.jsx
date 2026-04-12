import { useNavigate } from "react-router-dom";

const Home = ({ exercises }) => {
  const navigate = useNavigate();

  return (
    <div className="menu-screen">
      <h1>Exercise App</h1>
      <p>Select an exercise to begin:</p>
      <div className="exercise-list">
        {exercises.map((exercise) => (
          <button
            key={exercise.id}
            className={`exercise-btn ${exercise.type}`}
            onClick={() =>
              navigate(`/exercise/${exercise.id}`, { state: { exercises } })
            }
          >
            {exercise.name}
            <span className="badge">{exercise.type}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Home;
