import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  return (
    <div>
      <h1>Expense Tracker Dashboard</h1>

      <button onClick={() => navigate("/expenses")}>
        Manage Expenses
      </button>

    </div>
  );
}

export default Dashboard;