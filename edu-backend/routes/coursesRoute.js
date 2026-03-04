import express from "express";
import multer from "multer";
import path from "path";
import Course from "../models/CourseModel.js";
import Enrollment from "../models/Enrollment.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

const getFileUrl = (req, filename) =>
  `${req.protocol}://${req.get("host")}/uploads/${filename}`;

router.get("/", async (req, res) => {
  try {
    let courses = await Course.find();
    courses = courses.map((c) => {
      if (c.image && !c.image.startsWith("http"))
        c.image = `${req.protocol}://${req.get("host")}${c.image}`;
      if (c.video && !c.video.startsWith("http"))
        c.video = `${req.protocol}://${req.get("host")}${c.video}`;
      return c;
    });
    res.json(courses);
  } catch (error) {
    console.error("Error fetching courses:", error.message);
    res.status(500).json({ message: "Error fetching courses" });
  }
});

// GET single course, video only if enrolled
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const { userId } = req.query; // ✅ may or may not exist

  try {
    const course = await Course.findOne({ id });
    if (!course) return res.status(404).json({ message: "Course not found" });

    // ✅ Always build full video URL correctly
    if (course.video && !course.video.startsWith("http")) {
      course.video = `${req.protocol}://${req.get("host")}${course.video}`;
    }

    // ✅ Only hide video for unpaid users if enrollment exists
    if (userId) {
      const enrolled = await Enrollment.findOne({
        userId,
        courseId: course._id,
        paymentStatus: { $in: ["success", "paid"] },
      });
      if (!enrolled) course.video = null;
    }

    res.json(course);
  } catch (error) {
    console.error("Error fetching course:", error);
    res.status(500).json({ message: "Error fetching course" });
  }
});

router.post("/", upload.fields([{ name: "image" }, { name: "video" }]), async (req, res) => {
  try {
    const {
      id, title, rating, reviews, students,
      description, detailedDescription, price,
      oldPrice, discount, keyFeatures, whatYouLearn,
      includes, requirements,
    } = req.body;

    const existing = await Course.findOne({ id });
    if (existing) return res.status(400).json({ message: "Course with this ID already exists" });

    const newCourse = new Course({
      id,
      title,
      image: req.files?.image?.[0] ? getFileUrl(req, req.files.image[0].filename) : "",
      video: req.files?.video?.[0] ? getFileUrl(req, req.files.video[0].filename) : "",
      rating: rating ? Number(rating) : 0,
      reviews: reviews || "0",
      students: students || "0",
      description,
      detailedDescription,
      price,
      oldPrice,
      discount,
      keyFeatures: keyFeatures ? JSON.parse(keyFeatures) : [],
      whatYouLearn: whatYouLearn ? JSON.parse(whatYouLearn) : [],
      includes: includes ? JSON.parse(includes) : [],
      requirements: requirements ? JSON.parse(requirements) : [],
    });

    await newCourse.save();
    res.status(201).json({ message: "✅ Course added successfully", course: newCourse });
  } catch (error) {
    console.error("Error adding course:", error.message);
    res.status(500).json({ message: "❌ Error adding course", error: error.message });
  }
});

router.put("/:id", upload.fields([{ name: "image" }, { name: "video" }]), async (req, res) => {
  try {
    let updateData = { ...req.body };

    if (req.files?.image?.[0]) updateData.image = getFileUrl(req, req.files.image[0].filename);
    if (req.files?.video?.[0]) updateData.video = getFileUrl(req, req.files.video[0].filename);

    if (updateData.keyFeatures) updateData.keyFeatures = JSON.parse(updateData.keyFeatures);
    if (updateData.whatYouLearn) updateData.whatYouLearn = JSON.parse(updateData.whatYouLearn);
    if (updateData.includes) updateData.includes = JSON.parse(updateData.includes);
    if (updateData.requirements) updateData.requirements = JSON.parse(updateData.requirements);

    let course;
    if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      course = await Course.findByIdAndUpdate(req.params.id, updateData, { new: true });
    } else {
      course = await Course.findOneAndUpdate({ id: req.params.id }, updateData, { new: true });
    }

    if (!course) return res.status(404).json({ message: "Course not found" });

    if (course.image && !course.image.startsWith("http")) course.image = `${req.protocol}://${req.get("host")}${course.image}`;
    if (course.video && !course.video.startsWith("http")) course.video = `${req.protocol}://${req.get("host")}${course.video}`;

    res.json({ message: "✅ Course updated successfully", course });
  } catch (error) {
    console.error("Error updating course:", error.message);
    res.status(500).json({ message: "❌ Error updating course", error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    let course;
    if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      course = await Course.findByIdAndDelete(req.params.id);
    } else {
      course = await Course.findOneAndDelete({ id: req.params.id });
    }

    if (!course) return res.status(404).json({ message: "Course not found" });

    res.json({ message: "✅ Course deleted successfully" });
  } catch (error) {
    console.error("Error deleting course:", error.message);
    res.status(500).json({ message: "Error deleting course" });
  }
});

export default router;
