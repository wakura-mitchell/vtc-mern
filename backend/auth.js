import { pool } from "./server.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import express from "express";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_key";

// Register new user
router.post("/register", async (req, res) => {
	const { username, password, email, role } = req.body;
	if (!username || !password || !email) {
		return res.status(400).json({ message: "Missing required fields" });
	}
	try {
		const [existingUser] = await pool.query(
			"SELECT id FROM users WHERE username = ? OR email = ?",
			[username, email]
		);
		if (existingUser.length > 0) {
			return res
				.status(409)
				.json({ message: "Username or email already exists" });
		}
		const password_hash = await bcrypt.hash(password, 10);
		const [result] = await pool.query(
			"INSERT INTO users (username, password_hash, email, role) VALUES (?, ?, ?, ?)",
			[username, password_hash, email, role || "editor"]
		);
		res.status(201).json({
			message: "User registered successfully",
			userId: result.insertId,
		});
	} catch (error) {
		console.error("Register error:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Login user
router.post("/login", async (req, res) => {
	const { username, password } = req.body;
	if (!username || !password) {
		return res
			.status(400)
			.json({ message: "Missing username or password" });
	}
	try {
		const [rows] = await pool.query(
			"SELECT * FROM users WHERE username = ?",
			[username]
		);
		if (rows.length === 0) {
			return res.status(401).json({ message: "Invalid credentials" });
		}
		const user = rows[0];
		const match = await bcrypt.compare(password, user.password_hash);
		if (!match) {
			return res.status(401).json({ message: "Invalid credentials" });
		}
		const token = jwt.sign(
			{ id: user.id, username: user.username, role: user.role },
			JWT_SECRET,
			{ expiresIn: "8h" }
		);
		res.json({ message: "Login successful", token });
	} catch (error) {
		console.error("Login error:", error);
		res.status(500).json({ message: "Internal server error" });
	}
});

// Middleware to verify JWT token and protect routes
export function authenticateToken(req, res, next) {
	const authHeader = req.headers["authorization"];
	const token = authHeader && authHeader.split(" ")[1];
	if (!token)
		return res.status(401).json({ message: "Access token missing" });

	jwt.verify(token, JWT_SECRET, (err, user) => {
		if (err) return res.status(403).json({ message: "Invalid token" });
		req.user = user;
		next();
	});
}

export default router;
