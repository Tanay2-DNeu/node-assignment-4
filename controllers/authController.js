import bcrypt from "bcryptjs";
import users from "../data/users.js";
import jwt from "jsonwebtoken";

const secret = "mysecret";

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ message: "All credentials are required" });
  }

  const user = users.find((u) => u.email === email);

  if (!user) res.status(404).json({ message: "User not found" });
  const hash = await bcrypt.hash(user.password, 10);

  const isMatch = await bcrypt.compare(password, hash);

  if (!isMatch) res.status(401).json({ message: "Wrong password" });
  else {
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      secret,
      { expiresIn: "2h" },
    );
    res.status(201).json({
      message: "Login successful",
      token,
    });
  }
};
