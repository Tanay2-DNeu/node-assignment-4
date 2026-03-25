import express from "express";
import bcrypt from "bcryptjs";
import { login } from "../controllers/authController.js";

const router = express.Router();
let users = [];

router.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All credentials are required" });
    }
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      id: Date.now(),
      email,
      password: hashedPassword,
    };
    users.push(user);
    res.status(201).json({ message: "user created", userId: user.id });
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

router.post("/login", login);

export default router;
