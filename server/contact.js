// const express = require("express");
// const mysql = require("mysql2/promise");
// require("dotenv").config();

// const router = express.Router();

// const pool = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASS,
//   database: process.env.DB_NAME,
// });

// router.post("/contact", async (req, res) => {
//   const { name, email, subject, message } = req.body;
//   if (!name || !email || !subject || !message) {
//     return res.status(400).json({ error: "All fields are required." });
//   }
//   try {
//     await pool.query(
//       "INSERT INTO contact_submissions (name, email, subject, message) VALUES (?, ?, ?, ?)",
//       [name, email, subject, message]
//     );
//     res.json({ success: true });
//   } catch (err) {
//     res.status(500).json({ error: "Database error." });
//   }
// });

// module.exports = router;

// const express = require("express");
// const mysql = require("mysql2/promise");
// require("dotenv").config();

// const router = express.Router();

// const pool = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASS,
//   database: process.env.DB_NAME,
// });

// // Ensure table exists (run once at startup)
// (async () => {
//   try {
//     const createTableSQL = `
//       CREATE TABLE IF NOT EXISTS contact_submissions (
//         id INT AUTO_INCREMENT PRIMARY KEY,
//         name VARCHAR(255),
//         email VARCHAR(255),
//         subject VARCHAR(255),
//         message TEXT,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//       )
//     `;
//     await pool.query(createTableSQL);
//     console.log("contact_submissions table ensured.");
//   } catch (err) {
//     console.error("Error ensuring table:", err);
//   }
// })();

// router.post("/contact", async (req, res) => {
//   const { name, email, subject, message } = req.body;
//   console.log("Received:", req.body); // <-- Debug log
//   if (!name || !email || !subject || !message) {
//     return res.status(400).json({ error: "All fields are required." });
//   }
//   try {
//     await pool.query(
//       "INSERT INTO contact_submissions (name, email, subject, message) VALUES (?, ?, ?, ?)",
//       [name, email, subject, message]
//     );
//     res.json({ success: true });
//   } catch (err) {
//     console.error("Database error:", err);
//     res.status(500).json({ error: "Database error." });
//   }
// });