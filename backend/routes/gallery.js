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

// Gallery Albums CRUD

// Get all albums
router.get("/albums", async (req, res) => {
	try {
		const [rows] = await pool.query(
			"SELECT * FROM gallery_albums ORDER BY created_date DESC"
		);
		res.json(rows);
	} catch (error) {
		console.error("Error fetching gallery albums:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Get album by id
router.get("/albums/:id", async (req, res) => {
	const { id } = req.params;
	try {
		const [rows] = await pool.query(
			"SELECT * FROM gallery_albums WHERE id = ?",
			[id]
		);
		if (rows.length === 0) {
			return res.status(404).json({ message: "Album not found" });
		}
		res.json(rows[0]);
	} catch (error) {
		console.error("Error fetching album:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Create album (protected)
router.post(
	"/albums",
	authenticateToken,
	upload.single("cover_image"),
	async (req, res) => {
		const { name, description } = req.body;

		if (!name) {
			return res.status(400).json({ message: "Name is required" });
		}

		try {
			const cover_image_url = req.file
				? `/uploads/${req.file.filename}`
				: null;

			const [result] = await pool.query(
				"INSERT INTO gallery_albums (name, description, cover_image_url) VALUES (?, ?, ?)",
				[name, description || null, cover_image_url]
			);
			res.status(201).json({
				message: "Album created",
				id: result.insertId,
			});
		} catch (error) {
			console.error("Error creating album:", error);
			res.status(500).json({ message: "Internal server error" });
		}
	}
);

// Update album (protected)
router.put(
	"/albums/:id",
	authenticateToken,
	upload.single("cover_image"),
	async (req, res) => {
		const { id } = req.params;
		const { name, description } = req.body;

		try {
			// First, get the current album to check if there's an existing cover image
			const [currentAlbum] = await pool.query(
				"SELECT cover_image_url FROM gallery_albums WHERE id = ?",
				[id]
			);

			if (currentAlbum.length === 0) {
				return res.status(404).json({ message: "Album not found" });
			}

			// Determine the cover image URL
			let cover_image_url;
			if (req.file) {
				// New file uploaded
				cover_image_url = `/uploads/${req.file.filename}`;
			} else {
				// Keep existing or use provided URL
				cover_image_url =
					req.body.cover_image_url || currentAlbum[0].cover_image_url;
			}

			const [result] = await pool.query(
				"UPDATE gallery_albums SET name = ?, description = ?, cover_image_url = ? WHERE id = ?",
				[name, description || null, cover_image_url, id]
			);
			if (result.affectedRows === 0) {
				return res.status(404).json({ message: "Album not found" });
			}
			res.json({ message: "Album updated" });
		} catch (error) {
			console.error("Error updating album:", error);
			res.status(500).json({ message: "Internal server error" });
		}
	}
);

// Delete album (protected)
router.delete("/albums/:id", authenticateToken, async (req, res) => {
	const { id } = req.params;
	try {
		const [result] = await pool.query(
			"DELETE FROM gallery_albums WHERE id = ?",
			[id]
		);
		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "Album not found" });
		}
		res.json({ message: "Album deleted" });
	} catch (error) {
		console.error("Error deleting album:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Gallery Media CRUD

// Get all media for an album
router.get("/media/:albumId", async (req, res) => {
	const { albumId } = req.params;
	try {
		const [rows] = await pool.query(
			"SELECT * FROM gallery_media WHERE album_id = ? ORDER BY order_index ASC",
			[albumId]
		);
		res.json(rows);
	} catch (error) {
		console.error("Error fetching gallery media:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Get media by id
router.get("/media/item/:id", async (req, res) => {
	const { id } = req.params;
	try {
		const [rows] = await pool.query(
			"SELECT * FROM gallery_media WHERE id = ?",
			[id]
		);
		if (rows.length === 0) {
			return res.status(404).json({ message: "Media item not found" });
		}
		res.json(rows[0]);
	} catch (error) {
		console.error("Error fetching media item:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

const uploadMedia = multer({
	storage: multer.diskStorage({
		destination: (req, file, cb) => {
			cb(null, "uploads/");
		},
		filename: (req, file, cb) => {
			const uniqueSuffix =
				Date.now() + "-" + Math.round(Math.random() * 1e9);
			cb(
				null,
				file.fieldname +
					"-" +
					uniqueSuffix +
					path.extname(file.originalname)
			);
		},
	}),
	fileFilter: (req, file, cb) => {
		const allowedTypes = [
			"image/jpeg",
			"image/png",
			"image/gif",
			"video/mp4",
			"video/mpeg",
		];
		if (allowedTypes.includes(file.mimetype)) {
			cb(null, true);
		} else {
			cb(new Error("Invalid file type"));
		}
	},
	limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
}).array("media", 10); // Accept up to 10 files

// Create media item (protected)
router.post("/media", authenticateToken, (req, res) => {
	uploadMedia(req, res, async (err) => {
		if (err) {
			console.error("Error uploading media files:", err);
			return res.status(400).json({ message: err.message });
		}

		const { album_id } = req.body;
		if (!album_id) {
			return res.status(400).json({ message: "album_id is required" });
		}

		if (!req.files || req.files.length === 0) {
			return res.status(400).json({ message: "No media files uploaded" });
		}

		try {
			const insertPromises = req.files.map((file, index) => {
				const media_url = `/uploads/${file.filename}`;
				const media_type = file.mimetype.startsWith("image")
					? "image"
					: "video";
				const caption = req.body.captions
					? req.body.captions[index]
					: null;
				const order_index = index;

				return pool.query(
					`INSERT INTO gallery_media (album_id, media_url, media_type, caption, order_index)
					VALUES (?, ?, ?, ?, ?)`,
					[
						album_id,
						media_url,
						media_type,
						caption || null,
						order_index,
					]
				);
			});

			await Promise.all(insertPromises);

			res.status(201).json({
				message: "Media items uploaded successfully",
			});
		} catch (error) {
			console.error("Error saving media items:", error);
			res.status(500).json({ message: "Internal server error" });
		}
	});
});

// Update media item (protected)
router.put("/media/item/:id", authenticateToken, async (req, res) => {
	const { id } = req.params;
	const { media_url, media_type, caption, order_index } = req.body;
	try {
		const [result] = await pool.query(
			`UPDATE gallery_media SET media_url = ?, media_type = ?, caption = ?, order_index = ? WHERE id = ?`,
			[media_url, media_type, caption || null, order_index || 0, id]
		);
		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "Media item not found" });
		}
		res.json({ message: "Media item updated" });
	} catch (error) {
		console.error("Error updating media item:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Delete media item (protected)
router.delete("/media/item/:id", authenticateToken, async (req, res) => {
	const { id } = req.params;
	try {
		const [result] = await pool.query(
			"DELETE FROM gallery_media WHERE id = ?",
			[id]
		);
		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "Media item not found" });
		}
		res.json({ message: "Media item deleted" });
	} catch (error) {
		console.error("Error deleting media item:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

export default router;
