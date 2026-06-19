const pool = require("../config/db");

const setBudget = async (req, res) => {
  try {

    console.log("Budget route hit");
    console.log("Body:", req.body);
    console.log("User:", req.user);

    const { monthly_budget } = req.body;

const result = await pool.query(
  `INSERT INTO budgets
   (user_id, budget_amount, month)
   VALUES ($1, $2, $3)
   RETURNING *`,
  [
    req.user.id,
    monthly_budget,
    new Date().toISOString().slice(0, 7) // Store month as YYYY-MM
  ]
);

    res.status(201).json(result.rows[0]);

  } catch (error) {

    console.log("BUDGET ERROR:");
    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  setBudget
};