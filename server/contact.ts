import { Router, Request, Response } from "express";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const router = Router();

const pool = mysql.createPool({
  host: process.env.DB_HOST!,
  user: process.env.DB_USER!,
  password: process.env.DB_PASS!,
  database: process.env.DB_NAME!,
});

// Ensure table exists
(async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_submissions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255),
        email VARCHAR(255),
        subject VARCHAR(255),
        message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ contact_submissions table ensured.");
  } catch (err) {
    console.error("❌ Error ensuring table:", err);
  }
})();

// POST /contact
router.post("/contact", async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;
  console.log("📩 Received contact submission:", req.body);

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO contact_submissions (name, email, subject, message) VALUES (?, ?, ?, ?)",
      [name, email, subject, message]
    );

    console.log("✅ Inserted contact record:", result);
    res.json({ success: true });
  } catch (err) {
    console.error("❌ Database error:", err);
    res.status(500).json({ error: "Database error." });
  }
});

export default router;
