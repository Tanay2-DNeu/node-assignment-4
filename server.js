import express from "express";
import authRoutes from "./routes/authRoutes.js";
import { authorizeUser } from "./middleware/authMiddleware.js";

const app = express();

const PORT = 5000;
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/protected", authorizeUser, (res, req) => {
  res.json({ message: "Protected route", user: req.user });
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
