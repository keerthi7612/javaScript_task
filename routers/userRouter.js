import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import { verifyToken } from "../middleware/auth.js";
import { UsertoExcel } from "../utils/exportExcel.js";
const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 8);

  await User.create({ name, email, password: hashedPassword });

  res.json({ message: "User registered" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Wrong password" });

  const token = jwt.sign({ userId: user._id }, "secretKey", {
    expiresIn: "2d",
  });

  res.json({ Message: "successfully login ", user, token });
});

router.get("/users", verifyToken, async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

router.put("/users/:id", verifyToken, async (req, res) => {
  const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

router.delete("/users/:id", verifyToken, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

router.get("/export-user", verifyToken, async (req, res) => {
  const users = await User.find().select("-password");
  const filePath = UsertoExcel(users);

  res.json({ message: "user data is converted into excel file" });
});

export default router;
