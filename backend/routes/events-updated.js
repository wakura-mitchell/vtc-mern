import express from "express";
import { pool } from "../server.js";
import { authenticateToken } from "../auth.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = express.Router();

// Multer configuration for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'));
        }
    }
});

// Get all events
router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM events ORDER BY event_date DESC, event_time DESC"
        );
        res.json(rows);
    } catch (error) {
        console.error("Error fetching events:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Get a single event by id
router.get("/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await pool.query("SELECT * FROM events WHERE id = ?", [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "Event not found" });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error("Error fetching event:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Create a new event (protected)
router.post("/", authenticateToken, upload.single('featured_image'), async (req, res) => {
    try {
        const {
            title,
            description,
            event_date,
            event_time,
            location,
            featured_image_url
        } = req.body;

        if (!title || !description || !event_date || !event_time) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        let imageUrl = featured_image_url || null;
        if (req.file) {
            imageUrl = `/uploads/${req.file.filename}`;
        }

        const [result] = await pool.query(
            `INSERT INTO events (title, description, event_date, event_time, location, featured_image_url)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [
                title,
                description,
                event_date,
                event_time,
                location || null,
                imageUrl
            ]
        );

        res.status(201).json({ 
            message: "Event created successfully", 
            id: result.insertId,
            featured_image_url: imageUrl
        });
    } catch (error) {
        console.error("Error creating event:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Update an event by id (protected)
router.put("/:id", authenticateToken, upload.single('featured_image'), async (req, res) => {
    const { id } = req.params;
    try {
        const {
            title,
            description,
            event_date,
            event_time,
            location,
            featured_image_url
        } = req.body;

        let imageUrl = featured_image_url || null;
        if (req.file) {
            imageUrl = `/uploads/${req.file.filename}`;
        }

        const [result] = await pool.query(
            `UPDATE events SET title = ?, description = ?, event_date = ?, event_time = ?, location = ?, featured_image_url = ?
             WHERE id = ?`,
            [
                title,
                description,
                event_date,
                event_time,
                location || null,
                imageUrl,
                id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Event not found" });
        }

        res.json({ 
            message: "Event updated successfully",
            featured_image_url: imageUrl
        });
    } catch (error) {
        console.error("Error updating event:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Delete an event by id (protected)
router.delete("/:id", authenticateToken, async (req, res) => {
    const { id } = req.params;
    try {
        // First, get the event to delete the associated image
        const [eventRows] = await pool.query("SELECT featured_image_url FROM events WHERE id = ?", [id]);
        
        if (eventRows.length > 0 && eventRows[0].featured_image_url) {
            const imagePath = path.join(process.cwd(), eventRows[0].featured_image_url);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        const [result] = await pool.query("DELETE FROM events WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Event not found" });
        }
        
        res.json({ message: "Event deleted successfully" });
    } catch (error) {
        console.error("Error deleting event:", error);
        res.status(500).json({ message: "Internal server error" });
        res.status(500).json({ message: "Internal server error" });
    }
});

			[id];

		if (eventRows.length > 0 && eventRows[0].featured_image_url) {
			const imagePath = path.join(
				process.cwd(),
				eventRows[0].featured_image_url
			);
			if (fs.existsSync(imagePath)) {
				fs.unlinkSync(imagePath);
			}
		}

		const [result] = await pool.query("DELETE FROM events WHERE id = ?", [
			id,
		]);
		if (result.affectedRows === 0) {
			return res.status(404).json({ message: "Event not found" });
		}

		res.json({ message: "Event deleted successfully" });
	} catch (error) {
		console.error("Error deleting event:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

export default router;
