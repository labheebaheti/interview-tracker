import "./ProblemCard.css";

function ProblemCard({
    problem,
    deleteProblem,
    updateStatus
}) {
    return (
        <div className="problem-card">
            <h3 className="problem-title">{problem.title}</h3>

            <p className={`difficulty-badge ${problem.difficulty}`}>
  {problem.difficulty}
</p>

            <p className="problem-status">
                Status: {problem.status}
            </p>

            <p className="problem-topic">
                Topic: {problem.topic}
            </p>

            <button onClick={() => deleteProblem(problem.id)}>
                Delete Problem
            </button>

            <button onClick={() => updateStatus(problem.id, problem.status)}>
                Update Status
            </button>
        </div>
    );
}

export default ProblemCard;