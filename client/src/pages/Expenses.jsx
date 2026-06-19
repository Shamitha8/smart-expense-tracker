import { useEffect, useState } from "react";
import api from "../services/api";
import ExpenseForm from "../components/ExpenseForm";

function Expenses() {

  const [expenses, setExpenses] = useState([]);

  const [editId, setEditId] = useState(null);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenseDate, setExpenseDate] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    fetchExpenses();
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

      {expenses.map((expense) => (

        <div key={expense.id}>

          <h3>{expense.title}</h3>

          <p>₹ {expense.amount}</p>

          <p>{expense.category}</p>

          <p>{expense.expense_date}</p>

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
      <h2>Budget Summary</h2>

<p>
  Budget: ₹ {budget}
</p>

<p>
  Total Expenses: ₹ {totalExpenses}
</p>

<p>
  Remaining Budget: ₹ {remainingBudget}
</p>
    </div>
  );
}

export default Expenses;