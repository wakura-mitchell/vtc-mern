import express from "express";
import multer from "multer";
import path from "path";
import { pool } from "../server.js";
import { authenticateToken } from "../auth.js";

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, "uploads/");
	},
	filename: (req, file, cb) => {
		const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
		cb(
			null,
			file.fieldname +
				"-" +
				uniqueSuffix +
				path.extname(file.originalname)
		);
	},
});

const upload = multer({ storage: storage });

// Get all news articles with optional category filter and featured filter
router.get("/", async (req, res) => {
	const { category, is_featured } = req.query;
	try {
		let query = "SELECT * FROM news_articles";
		const params = [];
		const conditions = [];
		if (category) {
			conditions.push("category = ?");
			params.push(category);
		}
		if (is_featured !== undefined) {
			conditions.push("is_featured = ?");
			params.push(is_featured === "true" ? 1 : 0);
		}
		if (conditions.length > 0) {
			query += " WHERE " + conditions.join(" AND ");
		}
		query += " ORDER BY publish_date DESC";
		const [rows] = await pool.query(query, params);
		res.json(rows);
	} catch (error) {
		console.error("Error fetching news articles:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Get a single news article by id
router.get("/:id", async (req, res) => {
	const { id } = req.params;
	try {
		const [rows] = await pool.query(
			"SELECT * FROM news_articles WHERE id = ?",
			[id]
		);
		if (rows.length === 0) {
			return res.status(404).json({ message: "News article not found" });
		}
		res.json(rows[0]);
	} catch (error) {
		console.error("Error fetching news article:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Create a new news article (protected)
router.post(
	"/",
	authenticateToken,
	upload.single("featured_image"),
	async (req, res) => {
		const {
			title,
			content,
			author_id,
			publish_date,
			category,
			is_featured,
		} = req.body;

		if (!title || !content || !author_id || !publish_date) {
			return res.status(400).json({ message: "Missing required fields" });
		}

		try {
			const featured_image_url = req.file
				? `/uploads/${req.file.filename}`
				: null;

			const [result] = await pool.query(
				`INSERT INTO news_articles (title, content, author_id, publish_date, featured_image_url, category, is_featured)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
				[
					title,
					content,
					author_id,
					publish_date,
					featured_image_url,
					category || null,
					is_featured ? 1 : 0,
				]
			);
			res.status(201).json({
				message: "News article created",
				id: result.insertId,
			});
		} catch (error) {
			console.error("Error creating news article:", error);
			res.status(500).json({ message: "Internal server error" });
		}
	}
);

// Update a news article by id (protected)
router.put(
	"/:id",
	authenticateToken,
	upload.single("featured_image"),
	async (req, res) => {
		const { id } = req.params;
		const { title, content, publish_date, category, is_featured } =
			req.body;

		try {
			const [currentArticle] = await pool.query(
				"SELECT featured_image_url FROM news_articles WHERE id = ?",
				[id]
			);

			if (currentArticle.length === 0) {
				return res
					.status(404)
					.json({ message: "News article not found" });
			}

			const featured_image_url = req.file
				? `/uploads/${req.file.filename}`
				: req.body.featured_image_url ||
				  currentArticle[0].featured_image_url;

			const [result] = await pool.query(
				`UPDATE news_articles SET title = ?, content = ?, publish_date = ?, featured_image_url = ?, category = ?, is_featured = ?
       WHERE id = ?`,
				[
					title,
					content,
					publish_date,
					featured_image_url,
					category || null,
					is_featured ? 1 : 0,
					id,
				]
			);
			if (result.affectedRows === 0) {
				return res
					.status(404)
					.json({ message: "News article not found" });
			}
			res.json({ message: "News article updated" });
		} catch (error) {
			console.error("Error updating news article:", error);
			res.status(500).json({ message: "Internal server error" });
		}
	}
);

// Delete a news article by id (protected)
router.delete("/:id", authenticateToken, async (req, res) => {
	const { id } = req.params;
	try {
		const [result] = await pool.query(
			"DELETE FROM news_articles WHERE id = ?",
			[id]
		);
		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "News article not found" });
		}
		res.json({ message: "News article deleted" });
	} catch (error) {
		console.error("Error deleting news article:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

export default router;
