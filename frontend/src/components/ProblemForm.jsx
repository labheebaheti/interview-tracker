import "./ProblemForm.css";

function ProblemForm({ form, handleChange, addProblem }) {
  return (
    <div className="problem-form">
      <h2>Add New Problem</h2>

      <input
        name="title"
        value={form.title}
        placeholder="Problem Title"
        onChange={handleChange}
      />

      <select
        name="difficulty"
        value={form.difficulty}
        onChange={handleChange}
      >
        <option value="">Select Difficulty</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="">Select Status</option>
        <option value="Not Started">Not Started</option>
        <option value="Attempted">Attempted</option>
        <option value="Solved">Solved</option>
      </select>

      <input
        name="topic"
        value={form.topic}
        placeholder="Topic (Arrays, Graphs, DP...)"
        onChange={handleChange}
      />

      <button onClick={addProblem}>
        Add Problem
      </button>
    </div>
  );
}

export default ProblemForm;