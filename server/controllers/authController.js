const bcrypt = require("bcryptjs");
const pool = require("../config/db");
const jwt = require("jsonwebtoken");

// Register User
const registerUser = async (req, res) => {
  try {

    console.log("Register route hit");
    console.log(req.body);

    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users(name, email, password)
       VALUES($1, $2, $3)
       RETURNING id, name, email`,
      [name, email, hashedPassword]
    );

    res.status(201).json({
      message: "User Registered Successfully",
      user: result.rows[0]
    });

  } catch (error) {

  console.error("REGISTER ERROR:");
  console.error(error);

  res.status(500).json({
    message: error.message
  });



  }
};

// Login User
const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {

      return res.status(400).json({
        message: "User not found"
      });

    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {

      return res.status(400).json({
        message: "Invalid Credentials"
      });

    }

    const token = jwt.sign(
      {
        id: user.id
      },
      "secretkey",
      {
        expiresIn: "1d"
      }
    );

    res.status(200).json({
      token
    });

  } catch (error) {

  console.error("REGISTER ERROR:");
  console.error(error);

  res.status(500).json({
    message: error.message
  });

}

  }



module.exports = {
  registerUser,
  loginUser
};