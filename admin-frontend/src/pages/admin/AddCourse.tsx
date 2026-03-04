import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:5000";

const AddCourse: React.FC = () => {
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null); // image
  const [videoFile, setVideoFile] = useState<File | null>(null); // video
  const [imagePreview, setImagePreview] = useState<string>(""); // ✅ separate preview
  const [videoPreview, setVideoPreview] = useState<string>(""); // ✅ separate preview

  const [rating, setRating] = useState("");
  const [reviews, setReviews] = useState("");
  const [students, setStudents] = useState("");
  const [description, setDescription] = useState("");
  const [detailedDescription, setDetailedDescription] = useState("");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [keyFeatures, setKeyFeatures] = useState<string[]>([]);
  const [whatYouLearn, setWhatYouLearn] = useState<string[]>([]);
  const [includes, setIncludes] = useState<string[]>([]);
  const [requirements, setRequirements] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const addToArray = (setter: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
    if (value.trim() !== "") setter((prev) => [...prev, value]);
  };

  const removeFromArray = (setter: React.Dispatch<React.SetStateAction<string[]>>, index: number) => {
    setter((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!id || !title || !price || !file) {
      alert("Please fill in required fields: ID, Title, Price, Image File");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("id", id);
      formData.append("title", title);
      formData.append("image", file); // ✅ image
      if (videoFile) formData.append("video", videoFile); // ✅ video
      formData.append("rating", rating);
      formData.append("reviews", reviews);
      formData.append("students", students);
      formData.append("description", description);
      formData.append("detailedDescription", detailedDescription);
      formData.append("price", price);
      formData.append("oldPrice", oldPrice);
      formData.append("discount", discount);
      formData.append("keyFeatures", JSON.stringify(keyFeatures));
      formData.append("whatYouLearn", JSON.stringify(whatYouLearn));
      formData.append("includes", JSON.stringify(includes));
      formData.append("requirements", JSON.stringify(requirements));

      const response = await fetch(`${API_BASE}/api/courses`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        alert("✅ Course added successfully!");
        console.log("Saved course:", data.course);
        navigate("/manage-courses");
      } else {
        alert(data.message || "❌ Failed to add course");
      }
    } catch (error) {
      setLoading(false);
      alert("❌ Something went wrong");
    }
  };

  return (
    <section className="p-6 bg-black text-yellow-400 min-h-screen">
      <h1 className="text-4xl font-bold mb-6">Add New Course</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
        <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Course ID" className="w-full p-2 rounded text-black" />
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Course Title" className="w-full p-2 rounded text-black" />

        {/* Upload Image */}
        <label className="block text-lg font-semibold text-yellow-300 mt-4">Upload Image File</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const selectedFile = e.target.files?.[0];
            if (selectedFile) {
              setFile(selectedFile);
              setImagePreview(URL.createObjectURL(selectedFile));
            }
          }}
          className="w-full p-2 rounded text-black"
        />
        {imagePreview && (
          <div className="mt-2">
            <p className="text-sm">Selected Image: {file?.name}</p>
            <img src={imagePreview} alt="Preview" className="w-64 h-36 object-cover rounded border mt-1" />
          </div>
        )}

        {/* Upload Video */}
        <label className="block text-lg font-semibold text-yellow-300 mt-4">Upload Video File</label>
        <input
          type="file"
          accept="video/*"
          onChange={(e) => {
            const selectedFile = e.target.files?.[0];
            if (selectedFile) {
              setVideoFile(selectedFile);
              setVideoPreview(URL.createObjectURL(selectedFile));
            }
          }}
          className="w-full p-2 rounded text-black"
        />
        {videoPreview && (
          <div className="mt-2">
            <p className="text-sm">Selected Video: {videoFile?.name}</p>
            <video src={videoPreview} controls className="w-64 mt-1 rounded" />
          </div>
        )}

        <input value={rating} onChange={(e) => setRating(e.target.value)} placeholder="Rating (e.g., 4.8)" className="w-full p-2 rounded text-black" />
        <input value={reviews} onChange={(e) => setReviews(e.target.value)} placeholder="Number of Reviews" className="w-full p-2 rounded text-black" />
        <input value={students} onChange={(e) => setStudents(e.target.value)} placeholder="Number of Students" className="w-full p-2 rounded text-black" />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short Description" className="w-full p-2 rounded text-black" />
        <textarea value={detailedDescription} onChange={(e) => setDetailedDescription(e.target.value)} placeholder="Detailed Description" className="w-full p-2 rounded text-black" />
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Current Price" className="w-full p-2 rounded text-black" />
        <input type="number" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} placeholder="Old Price" className="w-full p-2 rounded text-black" />
        <input value={discount} onChange={(e) => setDiscount(e.target.value)} placeholder="Discount (e.g., 83% Off)" className="w-full p-2 rounded text-black" />

        {/* Dynamic Lists */}
        {[ 
          { label: "Key Features", setter: setKeyFeatures, values: keyFeatures },
          { label: "What You'll Learn", setter: setWhatYouLearn, values: whatYouLearn },
          { label: "Course Includes", setter: setIncludes, values: includes },
          { label: "Requirements", setter: setRequirements, values: requirements },
        ].map((field) => (
          <div key={field.label}>
            <label className="block text-lg font-semibold text-yellow-300 mt-4">{field.label}</label>
            <input
              placeholder={`Add ${field.label} (Press Enter)`}
              onKeyDown={(e) =>
                e.key === "Enter" &&
                (addToArray(field.setter, e.currentTarget.value), (e.currentTarget.value = ""), e.preventDefault())
              }
              className="w-full p-2 rounded text-black"
            />
            <ul>
              {field.values.map((item, idx) => (
                <li key={idx} className="flex justify-between items-center">
                  ✔ {item}
                  <button type="button" onClick={() => removeFromArray(field.setter, idx)} className="text-red-500 ml-2">X</button>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <button type="submit" className="bg-yellow-500 text-black px-6 py-2 rounded font-semibold">
          {loading ? "Adding..." : "Add Course"}
        </button>
      </form>
    </section>
  );
};

export default AddCourse;
