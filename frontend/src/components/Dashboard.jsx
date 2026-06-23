import "./Dashboard.css";

function Dashboard({
  total,
  solved,
  attempted,
  notStarted,
}) {
  return (
    <div className="dashboard">
      <div className="dashboard-card total">
        <h3>Total</h3>
        <p>{total}</p>
      </div>

      <div className="dashboard-card solved">
        <h3>Solved</h3>
        <p>{solved}</p>
      </div>

      <div className="dashboard-card attempted">
        <h3>Attempted</h3>
        <p>{attempted}</p>
      </div>

      <div className="dashboard-card not-started">
        <h3>Not Started</h3>
        <p>{notStarted}</p>
      </div>
    </div>
  );
}

export default Dashboard;