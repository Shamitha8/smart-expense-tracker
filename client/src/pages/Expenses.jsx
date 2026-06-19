import { useEffect, useState } from "react";
import api from "../services/api";
import ExpenseForm from "../components/ExpenseForm";
import { useNavigate } from "react-router-dom";

function Expenses() {

  const [expenses, setExpenses] = useState([]);
  const navigate = useNavigate();

  const [editId, setEditId] = useState(null);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenseDate, setExpenseDate] = useState("");
  const [budget, setBudget] = useState("");
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
 useEffect(() => {
  fetchExpenses();
  fetchBudget();
}, []);
  const fetchExpenses = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await api.get(
        "/expenses",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setExpenses(res.data);

    } catch (error) {
      console.log(error);
    }
  };
  const fetchBudget = async () => {

  try {

    const token = localStorage.getItem("token");

    const res = await api.get(
      "/budget",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (res.data) {

      setBudget(
        res.data.budget_amount || ""
      );

    }

  } catch (error) {

    console.log(error);

  }
};
  const deleteExpense = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await api.delete(
        `/expenses/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchExpenses();

    } catch (error) {
      console.log(error);
    }
  };

  const editExpense = (expense) => {

    setEditId(expense.id);

    setTitle(expense.title);
    setAmount(expense.amount);
    setCategory(expense.category);

    setExpenseDate(
      expense.expense_date
        ? expense.expense_date.split("T")[0]
        : ""
    );
  };

  const updateExpense = async () => {

    try {

      const token = localStorage.getItem("token");

      await api.put(
        `/expenses/${editId}`,
        {
          title,
          amount,
          category,
          expense_date: expenseDate
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchExpenses();

      setEditId(null);
      setTitle("");
      setAmount("");
      setCategory("");
      setExpenseDate("");

      alert("Expense Updated");

    } catch (error) {

      console.log(error);

    }
  };
  const saveBudget = async () => {

  try {

    const token = localStorage.getItem("token");

    await api.post(
      "/budget",
      {
        monthly_budget: budget
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Budget Saved");

  } catch (error) {

    console.log(error);

  }
};
const totalExpenses = expenses.reduce(
  (sum, expense) =>
    sum + Number(expense.amount),
  0
);

const remainingBudget =
  Number(budget) - totalExpenses;
  return (
    <div>

      <h1>Expenses</h1>
      <input
  type="text"
  placeholder="Search Expenses"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
<select
  value={filterCategory}
  onChange={(e) => setFilterCategory(e.target.value)}
>
  <option value="All">All Categories</option>
  <option value="Food">Food</option>
  <option value="Travel">Travel</option>
  <option value="Shopping">Shopping</option>
  <option value="Bills">Bills</option>
  <option value="Entertainment">Entertainment</option>
  <option value="Health">Health</option>
  <option value="Education">Education</option>
</select>
      <h2>Set Monthly Budget</h2>

<input
  type="number"
  placeholder="Enter Budget"
  value={budget}
  onChange={(e) => setBudget(e.target.value)}
/>

<button onClick={saveBudget}>
  Save Budget
</button>


<hr />

      <ExpenseForm
        fetchExpenses={fetchExpenses}
        title={title}
        setTitle={setTitle}
        amount={amount}
        setAmount={setAmount}
        category={category}
        setCategory={setCategory}
        expenseDate={expenseDate}
        setExpenseDate={setExpenseDate}
        editId={editId}
        updateExpense={updateExpense}
      />

      <hr />

      {expenses
  .filter((expense) =>
    expense.title
      .toLowerCase()
      .includes(search.toLowerCase())
  )
  .filter((expense) =>
    filterCategory === "All"
      ? true
      : expense.category === filterCategory
  )
  .map((expense) => (

        <div key={expense.id}>

          <h3>{expense.title}</h3>

          <p>₹ {expense.amount}</p>

          <p>{expense.category}</p>

          <p>
  {new Date(
    expense.expense_date
  ).toLocaleDateString()}
</p>

          <button
            onClick={() => editExpense(expense)}
          >
            Edit
          </button>

          <button
            onClick={() => deleteExpense(expense.id)}
          >
            Delete
          </button>

        </div>

      ))}
      <div className="dashboard-cards">

  <div className="card">
    <h3>Budget</h3>
    <p>₹ {budget}</p>
  </div>

  <div className="card">
    <h3>Expenses</h3>
    <p>₹ {totalExpenses}</p>
  </div>

  <div className="card">
    <h3>Remaining</h3>
    <p>₹ {remainingBudget}</p>
  </div>
  <button
  onClick={() =>
    navigate("/analytics")
  }
>
  View Analytics
</button>

</div>
    </div>
  );
}

export default Expenses;