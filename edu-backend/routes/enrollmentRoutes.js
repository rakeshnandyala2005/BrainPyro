import express from "express";
import {
  createEnrollment,
  checkEnrollmentStatus,
} from "../controllers/enrollmentController.js";

const router = express.Router();

router.post("/", createEnrollment);
router.get("/check", checkEnrollmentStatus); // For enrollment validation by userId and courseId

export default router;




// import express from "express";
// import Enrollment from "../models/Enrollment.js";
// import {
//   createEnrollment,
//   checkEnrollmentStatus,
// } from "../controllers/enrollmentController.js";

// const router = express.Router();

// // ✅ Create enrollment
// router.post("/", async (req, res) => {
//   try {
//     const { userId, courseId, courseTitle, price, paymentStatus, paymentMethod } = req.body;

//     if (!userId || !courseId) {
//       return res.status(400).json({ message: "Missing userId or courseId" });
//     }

//     const existing = await Enrollment.findOne({ userId, courseId });
//     if (existing) return res.json({ message: "Already enrolled" });

//     const enrollment = new Enrollment({
//       userId,
//       courseId,
//       courseTitle,
//       price,
//       paymentStatus,
//       paymentMethod,
//     });

//     await enrollment.save();
//     res.status(201).json({ message: "Enrollment recorded", enrollment });
//   } catch (error) {
//     console.error("Enrollment Error:", error);
//     res.status(500).json({ message: error.message || "Error saving enrollment" });
//   }
// });

// // ✅ Check enrollment (used in CourseDetails)
// router.get("/check", async (req, res) => {
//   try {
//     const { userId, courseId } = req.query;
//     const enrolled = await Enrollment.findOne({ userId, courseId });
//     res.json({ enrolled: !!enrolled });
//   } catch (error) {
//     console.error("Check Enrollment Error:", error);
//     res.status(500).json({ message: "Error checking enrollment" });
//   }
// });

// export default router;
