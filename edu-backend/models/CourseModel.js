import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  image: { type: String, default: "" },
  video: { type: String, default: "" },
  rating: { type: Number, default: 0 },
  reviews: { type: String, default: "0" },
  students: { type: String, default: "0" },
  description: { type: String, required: true },
  keyFeatures: { type: [String], default: [] },
  whatYouLearn: { type: [String], default: [] },
  includes: { type: [String], default: [] },
  price: { type: String, required: true },
  oldPrice: { type: String, default: "" },
  discount: { type: String, default: "" },
  requirements: { type: [String], default: [] },
  detailedDescription: { type: String, default: "" },
});

const Course = mongoose.model("Course", courseSchema);

export default Course;
