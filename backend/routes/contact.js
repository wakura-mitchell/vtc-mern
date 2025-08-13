import express from "express";
import { pool } from "../server.js";
import { authenticateToken } from "../auth.js";

const router = express.Router();

// Create a new contact submission
router.post("/", async (req, res) => {
	const { name, email, subject, message } = req.body;
	if (!name || !email || !message) {
		return res.status(400).json({ message: "Missing required fields" });
	}
	try {
		const [result] = await pool.query(
			"INSERT INTO contact_submissions (name, email, subject, message) VALUES (?, ?, ?, ?)",
			[name, email, subject || null, message]
		);
		res.status(201).json({
			message: "Contact submission created",
			id: result.insertId,
		});
	} catch (error) {
		console.error("Error creating contact submission:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Get all contact submissions (protected)
router.get("/", authenticateToken, async (req, res) => {
	try {
		const [rows] = await pool.query(
			"SELECT * FROM contact_submissions ORDER BY submission_date DESC"
		);
		res.json(rows);
	} catch (error) {
		console.error("Error fetching contact submissions:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

export default router;
