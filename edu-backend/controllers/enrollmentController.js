import mongoose from "mongoose";
import Enrollment from "../models/Enrollment.js";

export const createEnrollment = async (req, res) => {
  try {
    let { userId, courseId, courseTitle, price, paymentStatus, paymentMethod } = req.body;

    if (!userId || !courseId) {
      console.log("⚠️ Missing userId or courseId", req.body);
      return res.status(400).json({ message: "Missing userId or courseId" });
    }

    // ✅ Convert to ObjectId if needed
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      try { userId = new mongoose.Types.ObjectId(userId); } catch {}
    }
    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      try { courseId = new mongoose.Types.ObjectId(courseId); } catch {}
    }

    // ✅ Prevent duplicate
    const existing = await Enrollment.findOne({ userId, courseId });
    if (existing) {
      return res.json({ message: "Already enrolled" });
    }

    const enrollment = new Enrollment({
      userId,
      courseId,
      courseTitle,
      price,
      paymentStatus: paymentStatus || "success",
      paymentMethod: paymentMethod || "razorpay",
    });

    await enrollment.save();
    console.log("✅ Enrollment saved:", enrollment);
    res.status(201).json({ message: "Enrollment recorded successfully", enrollment });
  } catch (error) {
    console.error("❌ Enrollment Error:", error);
    res.status(500).json({ message: error.message || "Error saving enrollment" });
  }
};

export const checkEnrollmentStatus = async (req, res) => {
  try {
    let { userId, courseId } = req.query;

    if (!userId || !courseId) {
      return res.status(400).json({ message: "Missing userId or courseId" });
    }

    // ✅ Ensure ObjectIds
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      try { userId = new mongoose.Types.ObjectId(userId); } catch {}
    }
    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      try { courseId = new mongoose.Types.ObjectId(courseId); } catch {}
    }

    const enrolled = await Enrollment.findOne({
      userId,
      courseId,
      paymentStatus: { $in: ["success", "paid"] },
    });

    res.json({ enrolled: !!enrolled });
  } catch (error) {
    console.error("❌ Check Enrollment Error:", error);
    res.status(500).json({ message: "Error checking enrollment" });
  }
};
