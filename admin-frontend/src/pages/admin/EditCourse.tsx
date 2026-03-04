import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

interface Course {
  _id?: string;
  id: string;
  title: string;
  image: string;
  video?: string;
  rating: string;
  reviews: string;
  students: string;
  description: string;
  detailedDescription: string;
  price: string;
  oldPrice: string;
  discount: string;
  keyFeatures: string[];
  whatYouLearn: string[];
  includes: string[];
  requirements: string[];
}

const API_BASE = "http://localhost:5000";

const EditCourse: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const [imagePreview, setImagePreview] = useState<string>("");
  const [videoPreview, setVideoPreview] = useState<string>("");

  // ✅ Fetch course
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/courses/${id}`);
        const data = await response.json();
        if (response.ok) {
          setCourse(data);
        } else {
          alert(data.message || "Course not found");
        }
      } catch (error) {
        console.error("Error fetching course:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const updateField = (field: keyof Course, value: string) => {
    setCourse((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!course) return;

    try {
      setUpdating(true);
      const token = localStorage.getItem("token");
      const formData = new FormData();

      // Append text fields
      Object.keys(course).forEach((key) => {
        const value = (course as any)[key];
        if (Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      });

      if (imageFile) formData.append("image", imageFile);
      if (videoFile) formData.append("video", videoFile);

      const response = await fetch(`${API_BASE}/api/courses/${id}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await response.json();
      if (response.ok) {
        alert("✅ Course updated successfully!");
        navigate("/manage-courses");
      } else {
        alert(data.message || "❌ Failed to update course");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Something went wrong");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <p className="text-yellow-400 p-6">Loading course...</p>;
  if (!course) return <p className="text-red-500 p-6">Course not found!</p>;

  return (
    <section className="p-6 bg-black text-yellow-400 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Edit Course</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
        <input
          value={course.title}
          onChange={(e) => updateField("title", e.target.value)}
          className="w-full p-2 rounded text-black"
        />

        {/* Upload Image */}
        <label className="block text-lg font-semibold text-yellow-300 mt-4">Upload Image File</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              setImageFile(f);
              setImagePreview(URL.createObjectURL(f));
            }
          }}
          className="w-full p-2 rounded text-black"
        />
        {imagePreview ? (
          <img src={imagePreview} alt="Preview" className="w-48 rounded" />
        ) : (
          <img src={`${API_BASE}/${course.image}`} alt="Course" className="w-48 rounded" />
        )}

        {/* Upload Video */}
        <label className="block text-lg font-semibold text-yellow-300 mt-4">Upload Video File</label>
        <input
          type="file"
          accept="video/*"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              setVideoFile(f);
              setVideoPreview(URL.createObjectURL(f));
            }
          }}
          className="w-full p-2 rounded text-black"
        />
        {videoPreview ? (
          <video src={videoPreview} controls className="w-64 mt-2 rounded" />
        ) : (
          course.video && (
            <video src={`${API_BASE}/${course.video}`} controls className="w-64 mt-2 rounded" />
          )
        )}

        {/* Other Fields */}
        <textarea
          value={course.description}
          onChange={(e) => updateField("description", e.target.value)}
          className="w-full p-2 rounded text-black"
        />
        <textarea
          value={course.detailedDescription}
          onChange={(e) => updateField("detailedDescription", e.target.value)}
          className="w-full p-2 rounded text-black"
        />
        <input
          value={course.price}
          onChange={(e) => updateField("price", e.target.value)}
          className="w-full p-2 rounded text-black"
        />
        <input
          value={course.oldPrice}
          onChange={(e) => updateField("oldPrice", e.target.value)}
          className="w-full p-2 rounded text-black"
        />
        <input
          value={course.discount}
          onChange={(e) => updateField("discount", e.target.value)}
          className="w-full p-2 rounded text-black"
        />

        <button
          type="submit"
          className="bg-yellow-500 text-black px-6 py-2 rounded font-semibold"
        >
          {updating ? "Updating..." : "Update Course"}
        </button>
      </form>
    </section>
  );
};

export default EditCourse;
