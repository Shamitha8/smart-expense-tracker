import api from "../services/api";

function ExpenseForm({
  fetchExpenses,
  title,
  setTitle,
  amount,
  setAmount,
  category,
  setCategory,
  expenseDate,
  setExpenseDate,
  editId,
  updateExpense
}) {

  const handleSubmit = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("token");

    await api.post(
      "/expenses",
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

    setTitle("");
    setAmount("");
    setCategory("");
    setExpenseDate("");

    fetchExpenses();
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

    <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="">
    Select Category
  </option>

  <option value="Food">
    Food
  </option>

  <option value="Travel">
    Travel
  </option>

  <option value="Shopping">
    Shopping
  </option>

  <option value="Bills">
    Bills
  </option>

  <option value="Entertainment">
    Entertainment
  </option>

  <option value="Health">
    Health
  </option>

  <option value="Education">
    Education
  </option>
</select>

      <input
        type="date"
        value={expenseDate}
        onChange={(e) => setExpenseDate(e.target.value)}
      />

      {editId ? (
        <button
          type="button"
          onClick={updateExpense}
        >
          Update Expense
        </button>
      ) : (
        <button type="submit">
          Add Expense
        </button>
      )}

    </form>
  );
}

export default ExpenseForm;