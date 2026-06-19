const pool = require("../config/db");

const addExpense = async (req, res) => {
  try {

    const {
      title,
      amount,
      category,
      expense_date
    } = req.body;

    const userId = req.user.id;

    const result = await pool.query(
      `INSERT INTO expenses
      (user_id, title, amount, category, expense_date)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *`,
      [
        userId,
        title,
        amount,
        category,
        expense_date
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

const getExpenses = async (req, res) => {
  try {

    const result = await pool.query(
      `SELECT *
       FROM expenses
       WHERE user_id = $1
       ORDER BY expense_date DESC`,
      [req.user.id]
    );

    res.status(200).json(result.rows);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};
const deleteExpense = async (req, res) => {
  try {

    console.log("Delete route hit");
    console.log("Expense ID:", req.params.id);
    console.log("User ID:", req.user.id);

    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM expenses
       WHERE id = $1
       AND user_id = $2
       RETURNING *`,
      [id, req.user.id]
    );

    console.log(result.rows);

    res.status(200).json({
      message: "Expense Deleted"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }
};
const updateExpense = async (req, res) => {
  try {

    const { id } = req.params;

    const {
      title,
      amount,
      category,
      expense_date
    } = req.body;

    const result = await pool.query(
      `UPDATE expenses
       SET title = $1,
           amount = $2,
           category = $3,
           expense_date = $4
       WHERE id = $5
       AND user_id = $6
       RETURNING *`,
      [
        title,
        amount,
        category,
        expense_date,
        id,
        req.user.id
      ]
    );

    res.status(200).json(result.rows[0]);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};
module.exports = {
  addExpense,
  getExpenses,
  deleteExpense,
  updateExpense
};