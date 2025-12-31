const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/checkout", (req, res) => {
  const { firstName, lastName, phone, address, postalCode, payment } = req.body;

  const sql = `
    INSERT INTO orders
    (first_name, last_name, phone, address, postal_code, payment_method)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [firstName, lastName, phone, address, postalCode, payment],
    (err) => {
      if (err) return res.status(500).json({ message: "Database error" });
      res.json({ message: "Order saved successfully" });
    }
  );
});

app.listen(5000, () => console.log("Backend running on port 5000"));