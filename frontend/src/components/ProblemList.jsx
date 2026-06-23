import ProblemCard from "./ProblemCard";
import "./ProblemList.css";

function ProblemList({
    problems,
    deleteProblem,
    updateStatus
}) {
    return (
        <div className="problem-list">
            {problems.map((problem) => (
                <ProblemCard
                    key={problem.id}
                    problem={problem}
                    deleteProblem={deleteProblem}
                    updateStatus={updateStatus}
                />
            ))}
        </div>
    );
}

export default ProblemList;