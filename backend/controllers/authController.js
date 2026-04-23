const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// SIGNUP
exports.signup = async (req, res) => {

  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

  
  db.query(sql, [name, email, hashedPassword], (err, result) => {

    if (err) {
      console.log(err);
      return res.status(400).json({ msg: "Signup error",error:err });
    }

    res.json({ msg: "Signup successful" });

  });
};


// LOGIN
exports.login = (req, res) => {

  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, result) => {

    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(400).json({ msg: "User not found" });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: "Wrong password" });
    }

    const token = jwt.sign({ id: user.id }, "secret", {
      expiresIn: "7d"
    });

    res.json({
      token,
      user: {
        name: user.name,
        email: user.email
      }
    });

  });
};