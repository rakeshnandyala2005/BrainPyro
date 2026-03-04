const Course = require("../models/CourseModel");

// ✅ Add Course
exports.addCourse = async (req, res) => {
  try {
    const { title, description, price, category, thumbnail } = req.body;

    if (!title || !description || !price || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const course = new Course({
      title,
      description,
      price,
      category,
      thumbnail,
      createdBy: req.user.userId, // From JWT
    });

    await course.save();
    res.status(201).json({ message: "Course added successfully", course });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
