const pool = require("../config/db");

const setBudget = async (req, res) => {
  try {

    const { monthly_budget } = req.body;

    const existingBudget = await pool.query(
      `SELECT *
       FROM budgets
       WHERE user_id = $1`,
      [req.user.id]
    );

    let result;

    if (existingBudget.rows.length > 0) {

      result = await pool.query(
        `UPDATE budgets
         SET budget_amount = $1,
             month = $2
         WHERE user_id = $3
         RETURNING *`,
        [
          monthly_budget,
          new Date().toISOString().slice(0, 7),
          req.user.id
        ]
      );

    } else {

      result = await pool.query(
        `INSERT INTO budgets
         (user_id, budget_amount, month)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [
          req.user.id,
          monthly_budget,
          new Date().toISOString().slice(0, 7)
        ]
      );

    }

    res.status(200).json(result.rows[0]);

  } catch (error) {

    console.log("BUDGET ERROR:");
    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }
};

const getBudget = async (req, res) => {
  try {

    const result = await pool.query(
      `SELECT *
       FROM budgets
       WHERE user_id = $1
       LIMIT 1`,
      [req.user.id]
    );

    res.status(200).json(
      result.rows[0] || {}
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  setBudget,
  getBudget
};