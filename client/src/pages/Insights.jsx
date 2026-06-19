import { useEffect, useState } from "react";
import api from "../services/api";

function Insights() {

  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {

    try {

      const token =
        localStorage.getItem("token");

      const expenseRes = await api.get(
        "/expenses",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const budgetRes = await api.get(
        "/budget",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setExpenses(expenseRes.data);
      setBudget(
        Number(
          budgetRes.data.budget_amount || 0
        )
      );

    } catch (error) {

      console.log(error);

    }
  };

  const totalExpenses = expenses.reduce(
    (sum, expense) =>
      sum + Number(expense.amount),
    0
  );

  const categoryTotals = {};

  expenses.forEach((expense) => {

    categoryTotals[
      expense.category
    ] =
      (categoryTotals[
        expense.category
      ] || 0)
      + Number(expense.amount);

  });

  const highestCategory =
    Object.keys(categoryTotals)
      .reduce(
        (a, b) =>
          categoryTotals[a] >
          categoryTotals[b]
            ? a
            : b,
        Object.keys(categoryTotals)[0]
      );

  const insights = [];

  if (
    budget > 0 &&
    totalExpenses > budget * 0.8
  ) {
    insights.push(
      "You have used more than 80% of your monthly budget."
    );
  }

  if (
    budget > 0 &&
    totalExpenses > budget
  ) {
    insights.push(
      "You have exceeded your monthly budget."
    );
  }

  if (highestCategory) {
    insights.push(
      `${highestCategory} is your highest spending category.`
    );
  }

  if (expenses.length > 0) {
    insights.push(
      `You have recorded ${expenses.length} expenses.`
    );
  }

  return (
    <div>

      <h1>AI Financial Insights</h1>

      {insights.length > 0 ? (

        <ul>

          {insights.map(
            (insight, index) => (

              <li key={index}>
                {insight}
              </li>

            )
          )}

        </ul>

      ) : (

        <p>
          No insights available.
        </p>

      )}

    </div>
  );
}

export default Insights;