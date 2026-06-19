const { GoogleGenerativeAI } =
require("@google/generative-ai");

const pool = require("../config/db");


const genAI =
new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const getInsights = async (req, res) => {

  try {

    const expenses = await pool.query(
      `SELECT title,
              amount,
              category
       FROM expenses
       WHERE user_id = $1`,
      [req.user.id]
    );

    const model =
    genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest"
    });

    const prompt = `
    Analyze these expenses and give
    3 short financial insights.

    ${JSON.stringify(expenses.rows)}
    `;

    const result =
    await model.generateContent(prompt);

    res.json({
      insights:
      result.response.text()
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }
};

module.exports = {
  getInsights
};