import { useEffect, useState } from "react";
import api from "../services/api";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import { useNavigate }
from "react-router-dom";



function Analytics() {

  const [expenses, setExpenses] = useState([]);
  const [insights, setInsights] =
useState("");
const navigate = useNavigate();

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
  const monthlyData = Object.values(

  expenses.reduce((acc, expense) => {

    const month =
      new Date(expense.expense_date)
      .toLocaleString(
        "default",
        { month: "short" }
      );

    if (!acc[month]) {

      acc[month] = {
        month,
        amount: 0
      };

    }

    acc[month].amount +=
      Number(expense.amount);

    return acc;

  }, {})

);
  const categoryData = Object.values(

    expenses.reduce((acc, expense) => {

      if (!acc[expense.category]) {

        acc[expense.category] = {
          name: expense.category,
          value: 0
        };

      }

      acc[expense.category].value +=
        Number(expense.amount);

      return acc;

    }, {})

  );

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#AF19FF",
    "#FF4560"
  ];

  return (

    <div style={{ textAlign: "center" }}>

      <h1>Expense Analytics</h1>

      <PieChart
        width={500}
        height={400}
      >

        <Pie
          data={categoryData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={120}
          label
        >

          {categoryData.map(
            (entry, index) => (
              <Cell
                key={index}
                fill={
                  COLORS[
                    index %
                    COLORS.length
                  ]
                }
              />
            )
          )}

        </Pie>
        <h2>Monthly Spending</h2>

<BarChart
  width={600}
  height={300}
  data={monthlyData}
>

  <CartesianGrid strokeDasharray="3 3" />

  <XAxis dataKey="month" />

  <YAxis />

  <Tooltip />

  <Bar
    dataKey="amount"
  />

</BarChart>

        <Tooltip />

        <Legend />

      </PieChart>
      <button
  onClick={() =>
    navigate("/insights")
  }
>
  View AI Insights
</button>

    </div>

  );
}

export default Analytics;