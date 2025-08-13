import express from "express";
import { pool } from "../server.js";
import { authenticateToken } from "../auth.js";

const router = express.Router();

// Get all staff members
router.get("/", async (req, res) => {
	try {
		const [rows] = await pool.query(
			"SELECT * FROM staff ORDER BY name ASC"
		);
		res.json(rows);
	} catch (error) {
		console.error("Error fetching staff:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Get staff member by id
router.get("/:id", async (req, res) => {
	const { id } = req.params;
	try {
		const [rows] = await pool.query("SELECT * FROM staff WHERE id = ?", [
			id,
		]);
		if (rows.length === 0) {
			return res.status(404).json({ message: "Staff member not found" });
		}
		res.json(rows[0]);
	} catch (error) {
		console.error("Error fetching staff member:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Create staff member (protected)
router.post("/", authenticateToken, async (req, res) => {
	const { name, title, department, bio, photo_url } = req.body;
	if (!name) {
		return res.status(400).json({ message: "Name is required" });
	}
	try {
		const [result] = await pool.query(
			"INSERT INTO staff (name, title, department, bio, photo_url) VALUES (?, ?, ?, ?, ?)",
			[
				name,
				title || null,
				department || null,
				bio || null,
				photo_url || null,
			]
		);
		res.status(201).json({
			message: "Staff member created",
			id: result.insertId,
		});
	} catch (error) {
		console.error("Error creating staff member:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Update staff member (protected)
router.put("/:id", authenticateToken, async (req, res) => {
	const { id } = req.params;
	const { name, title, department, bio, photo_url } = req.body;
	try {
		const [result] = await pool.query(
			"UPDATE staff SET name = ?, title = ?, department = ?, bio = ?, photo_url = ? WHERE id = ?",
			[
				name,
				title || null,
				department || null,
				bio || null,
				photo_url || null,
				id,
			]
		);
		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "Staff member not found" });
		}
		res.json({ message: "Staff member updated" });
	} catch (error) {
		console.error("Error updating staff member:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Delete staff member (protected)
router.delete("/:id", authenticateToken, async (req, res) => {
	const { id } = req.params;
	try {
		const [result] = await pool.query("DELETE FROM staff WHERE id = ?", [
			id,
		]);
		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "Staff member not found" });
		}
		res.json({ message: "Staff member deleted" });
	} catch (error) {
		console.error("Error deleting staff member:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

export default router;
