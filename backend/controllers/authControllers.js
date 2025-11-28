import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import db from "../db/db.js";

dotenv.config();

export async function registerUser(req, res) {
	const { email, firstName, lastName, password, passwordConfirm } = req.body;

	if (!email || !password || !firstName || !lastName || !passwordConfirm) {
		return res.status(400).send({ error: "All fields are required" });
	}

	if (!email.includes("@") || !email.includes(".")) {
		return res.status(400).send({ error: "Invalid email format" });
	}

	if (!password || password.length < 6) {
		return res
			.status(400)
			.send({ error: "Password must be at least 6 characters long" });
	}

	if (!/\d/.test(password)) {
		return res
			.status(400)
			.send({ error: "Password must contain at least one number" });
	}

	if (!/[A-Z]/.test(password)) {
		return res
			.status(400)
			.send({ error: "Password must contain at least one uppercase letter" });
	}

	if (password !== passwordConfirm) {
		return res.status(400).send({ error: "Passwords do not match" });
	}

	const hashedPassword = await bcrypt.hash(password, 10);

	try {
		const stmt = db.prepare(
			"INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)"
		);
		stmt.run(firstName, lastName, email, hashedPassword);
	} catch (error) {
		console.error(error);
		return res.status(500).send({ error: "Failed to register user" });
	}

	res.status(201).send({ message: "User registered successfully" });
}

export async function loginUser(req, res) {
	const { email, password } = req.body;
	if (!email || !password) {
		return res.status(400).send({ error: "Email and password are required" });
	}

	const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
	if (!user) {
		return res.status(401).send({ error: "Invalid email or password" });
	}

	const isMatch = await bcrypt.compare(password, user.password);
	if (!isMatch) {
		return res.status(401).send({ error: "Invalid email or password" });
	}
	console.log("User logged in:", user);
	const token = await generateAuthToken(user.id);
	res.send({ message: "Login successful", token });
}

async function generateAuthToken(userId) {
	const secret = process.env.JWT_SECRET;
	console.log("Generating token with secret:", secret);
	return jwt.sign({ userId }, secret, { expiresIn: "7d" });
}

export async function getUserData(req, res) {
	const authHeader = req.headers.authorization;
	console.log("Authorization header:", authHeader);
	if (!authHeader) {
		return res.status(401).send({ error: "Authorization header is missing" });
	}

	const token = authHeader.split(" ")[1];
	if (!token) {
		return res.status(401).send({ error: "Token is missing" });
	}

	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		const user = db
			.prepare("SELECT * FROM users WHERE id = ?")
			.get(decoded.userId);
		if (!user) {
			return res.status(404).send({ error: "User not found" });
		}
		res.send({
			user: {
				id: user.id,
				email: user.email,
				firstname: user.first_name,
				lastname: user.last_name,
			},
		});
	} catch (error) {
		console.error("Error verifying token:", error);
		res.status(401).send({ error: "Invalid token" });
	}
}
