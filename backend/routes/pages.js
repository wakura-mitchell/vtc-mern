import express from "express";
import { pool } from "../server.js";
import { authenticateToken } from "../auth.js";

const router = express.Router();

// Get all pages
router.get("/", async (req, res) => {
	try {
		const [rows] = await pool.query(
			"SELECT * FROM pages ORDER BY title ASC"
		);
		res.json(rows);
	} catch (error) {
		console.error("Error fetching pages:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Get page by slug
router.get("/:slug", async (req, res) => {
	const { slug } = req.params;
	try {
		const [rows] = await pool.query("SELECT * FROM pages WHERE slug = ?", [
			slug,
		]);
		if (rows.length === 0) {
			return res.status(404).json({ message: "Page not found" });
		}
		res.json(rows[0]);
	} catch (error) {
		console.error("Error fetching page:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Create page (protected)
router.post("/", authenticateToken, async (req, res) => {
	const { slug, title, content, last_updated_by } = req.body;
	if (!slug || !title || !content) {
		return res.status(400).json({ message: "Missing required fields" });
	}
	try {
		const [result] = await pool.query(
			"INSERT INTO pages (slug, title, content, last_updated_by) VALUES (?, ?, ?, ?)",
			[slug, title, content, last_updated_by || null]
		);
		res.status(201).json({ message: "Page created", id: result.insertId });
	} catch (error) {
		console.error("Error creating page:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Update page by slug (protected)
router.put("/:slug", authenticateToken, async (req, res) => {
	const { slug } = req.params;
	const { title, content, last_updated_by } = req.body;
	try {
		const [result] = await pool.query(
			"UPDATE pages SET title = ?, content = ?, last_updated_by = ?, last_updated_date = CURRENT_TIMESTAMP WHERE slug = ?",
			[title, content, last_updated_by || null, slug]
		);
		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "Page not found" });
		}
		res.json({ message: "Page updated" });
	} catch (error) {
		console.error("Error updating page:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Delete page by slug (protected)
router.delete("/:slug", authenticateToken, async (req, res) => {
	const { slug } = req.params;
	try {
		const [result] = await pool.query("DELETE FROM pages WHERE slug = ?", [
			slug,
		]);
		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "Page not found" });
		}
		res.json({ message: "Page deleted" });
	} catch (error) {
		console.error("Error deleting page:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

export default router;
