const express = require("express");
const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");
const mysql = require("mysql2");

const router = express.Router();

// DB Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "meanapp"
});


// ================= REGISTER ==================
router.post("/register", (req, res) => {
  const { username, password } = req.body;

  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ message: err });

    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";
    db.query(sql, [username, hash], (err, result) => {
      if (err) return res.status(500).json({ message: err });

      res.status(201).json({ message: "User Registered" });
    });
  });
});

// ================= LOGIN ==================
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ?";
  db.query(sql, [username], (err, result) => {
    if (err || result.length === 0)
      return res.status(401).json({ message: "Invalid User" });

    bcrypt.compare(password, result[0].password, (err, match) => {
      if (!match) return res.status(401).json({ message: "Wrong Password" });

      const token = jwt.sign(
        { id: result[0].id },
        "SECRET_KEY",
        { expiresIn: "1h" }
      );

      res.json({ token });
    });
  });
});

module.exports = router;
