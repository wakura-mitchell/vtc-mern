import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import authRouter, { authenticateToken } from "./auth.js";
import newsRouter from "./routes/news.js";
import eventsRouter from "./routes/events.js";
import galleryRouter from "./routes/gallery.js";
import staffRouter from "./routes/staff.js";
import pagesRouter from "./routes/pages.js";
import contactRouter from "./routes/contact.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
	fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use("/uploads", express.static(uploadsDir));

// MySQL connection pool
const pool = mysql.createPool({
	host: process.env.DB_HOST || "localhost",
	user: process.env.DB_USER || "root",
	password: process.env.DB_PASSWORD || "",
	database: process.env.DB_NAME || "school_website",
	waitForConnections: true,
	connectionLimit: 10,
	queueLimit: 0,
});

// Test DB connection
pool.getConnection()
	.then((conn) => {
		console.log("Connected to MySQL database");
		conn.release();
	})
	.catch((err) => {
		console.error("Unable to connect to MySQL:", err);
	});

// Basic route
app.get("/", (req, res) => {
	res.send("School Website Backend API");
});

// Auth routes
app.use("/api/auth", authRouter);

// News routes
app.use("/api/news", newsRouter);

// Events routes
app.use("/api/events", eventsRouter);

// Gallery routes
app.use("/api/gallery", galleryRouter);

// Staff routes
app.use("/api/staff", staffRouter);

// Pages routes
app.use("/api/pages", pagesRouter);

// Contact routes
app.use("/api/contact", contactRouter);

// Example protected route
app.get("/api/protected", authenticateToken, (req, res) => {
	res.json({ message: "This is a protected route", user: req.user });
});

app.listen(port, () => {
	console.log(`Server running on port ${port}`);
});

export { pool };
