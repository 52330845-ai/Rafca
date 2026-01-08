const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 MySQL (XAMPP) – CLOTHES STORE
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "clothing_store",
});

db.connect((err) => {
  if (err) {
    console.log("❌ Database connection failed");
  } else {
    console.log("✅ Connected to clothing_store database");
  }
});


// 🔹 POST: Checkout API (SAVE ORDER)
app.post("/api/checkout", (req, res) => {
  const {
    firstName,
    lastName,
    phone,
    address,
    postalCode,
    paymentMethod,
  } = req.body;

  const sql = `
    INSERT INTO orders
    (first_name, last_name, phone, address, postal_code, payment_method)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [firstName, lastName, phone, address, postalCode, paymentMethod],
    (err) => {
      if (err) {
        console.log(err);
        res.status(500).json({ message: "Database error" });
      } else {
        res.json({ message: "Clothing order saved successfully" });
      }
    }
  );
});


// 🔹 GET: Fetch ALL orders
app.get("/api/orders", (req, res) => {
  const sql = "SELECT * FROM orders ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.log(err);
      res.status(500).json({ message: "Database error" });
    } else {
      res.json(results);
    }
  });
});


// 🔹 Start server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});