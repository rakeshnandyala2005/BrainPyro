import express from "express";
import bcrypt from "bcrypt";
import fetch from "node-fetch";
import User from "../models/User.js";
import { login, forgotPassword, resetPassword } from "../controllers/authController.js";

const router = express.Router();

// ✅ Signup route
router.post("/signup", async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    let phoneSanitized = (phone || "").toString().trim().replace(/[^\d+]/g, "");
    if (phoneSanitized && !phoneSanitized.startsWith("+")) {
      phoneSanitized = "+" + phoneSanitized.replace(/^0+/, "");
    }

    const match = phoneSanitized.match(/^(\+\d{1,4})(\d+)$/);
    if (match) phoneSanitized = `${match[1]} ${match[2]}`;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      phone: phoneSanitized,
      email,
      password: hashedPassword,
    });
    await user.save();

    const googleScriptURL = process.env.GOOGLE_SHEET_WEBHOOK;
    if (googleScriptURL) {
      await fetch(googleScriptURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name,
          phone: phoneSanitized,
          email,
        }),
      });
    }

    res.json({ message: "Signup successful!" });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Signup failed" });
  }
});

router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

export default router;
