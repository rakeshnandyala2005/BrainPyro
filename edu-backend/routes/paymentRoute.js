import express from "express";
import Razorpay from "razorpay";
import dotenv from "dotenv";
import fetch from "node-fetch"; // ✅ Added this
import Enrollment from "../models/Enrollment.js";
import Course from "../models/CourseModel.js";

dotenv.config();
const router = express.Router();

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID;
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

let razorpay;
if (RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET) {
  razorpay = new Razorpay({
    key_id: RAZORPAY_KEY_ID,
    key_secret: RAZORPAY_KEY_SECRET,
  });
} else {
  console.warn(
    "⚠️ Razorpay keys are not set (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET). Razorpay endpoints will return an error."
  );
}

// ✅ Create Razorpay order
router.post("/create-razorpay-order", async (req, res) => {
  if (!razorpay) {
    return res
      .status(500)
      .json({ message: "Razorpay is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET." });
  }

  try {
    const { courseTitle, price } = req.body;

    if (!courseTitle || !price) {
      return res.status(400).json({ message: "Missing courseTitle or price" });
    }

    const amount = parseFloat(price.replace(/[^0-9.]/g, "")) * 100;
    const options = {
      amount,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: { course: courseTitle },
    };

    const order = await razorpay.orders.create(options);
    res.json({ orderId: order.id, amount: order.amount });
  } catch (err) {
    console.error("❌ Razorpay Error:", err);
    res.status(500).json({ message: "Failed to create Razorpay order" });
  }
});

// ✅ Payment success → Save to DB + Google Sheet
router.post("/payment-success", async (req, res) => {
  try {
    const { userId, courseId, paymentId, paymentMethod, name, phone, email } = req.body;

    if (!userId || !courseId) {
      return res.status(400).json({ message: "Missing userId or courseId" });
    }

    const course = await Course.findOne({ _id: courseId });
    if (!course) return res.status(404).json({ message: "Course not found" });

    const existing = await Enrollment.findOne({ userId, courseId });
    if (existing)
      return res.status(200).json({ message: "Already enrolled", enrollment: existing });

    const enrollment = await Enrollment.create({
      userId,
      courseId,
      courseTitle: course.title,
      price: course.price,
      paymentStatus: "Success",
      paymentMethod: paymentMethod || "Razorpay",
    });

    // ✅ Send payment data to Google Sheet
const sheetData = {
  name: name || "Unknown",
  phone: phone || "",
  email: email || "",
  courseTitle: course.title,
  price: course.price,
  paymentStatus: "Success",
};

const sheetUrl = "https://script.google.com/macros/s/AKfycbyOzlNVsE1Zas_v4ZOmtTDOb509WVlTj_n8bTevQv-iWoTgHxqkSB8ggG1LYU-Qd74eGw/exec"; // <- replace with /exec URL

try {
  const sheetRes = await fetch(sheetUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sheetData),
  });

  const text = await sheetRes.text();
  console.log("🧾 Sheet Response:", text);

  if (!sheetRes.ok) {
    console.error("⚠️ Google Sheet API error:", sheetRes.statusText);
  } else {
    console.log("✅ Logged to Google Sheet successfully");
  }
} catch (sheetErr) {
  console.error("⚠️ Google Sheet log failed:", sheetErr.message);
}

    res.json({ message: "Payment success and enrollment created", enrollment });
  } catch (error) {
    console.error("Payment success error:", error);
    res.status(500).json({ message: "Error recording payment", error });
  }
});

export default router;
