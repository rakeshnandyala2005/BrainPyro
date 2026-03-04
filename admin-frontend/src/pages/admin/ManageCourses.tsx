import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Course {
  id: string;
  _id: string;
  title: string;
  price: string; // ✅ String because of ₹ symbol
  oldPrice: string;
  discount: string;
  image: string;
  rating: number;
  reviews: string;
  students: string;
}

const ManageCourses: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 5; // ✅ Show 5 courses per page
  const navigate = useNavigate();

  // ✅ Fetch courses from backend
  const fetchCourses = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/courses");
      const data = await response.json();
      setCourses(data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
    setLoading(false);
  };

  // ✅ Delete course
  const deleteCourse = async (id: string) => {
  if (!window.confirm("Are you sure you want to delete this course?")) return;

  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`http://localhost:5000/api/courses/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    if (response.ok) {
      setCourses((prev) => prev.filter((course) => course.id !== id));
      alert("✅ Course deleted successfully!");
    } else {
      alert(data.message || "❌ Failed to delete course");
    }
  } catch (error) {
    console.error("Error deleting course:", error);
    alert("❌ Something went wrong!");
  }
};

  useEffect(() => {
    fetchCourses();
  }, []);

  // ✅ Filter by search term
  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination logic
  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = filteredCourses.slice(indexOfFirstCourse, indexOfLastCourse);
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);

  return (
    <section className="p-6 bg-black text-yellow-400 min-h-screen">
      <h1 className="text-4xl font-bold mb-6">Manage Courses</h1>

      {/* ✅ Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-80 p-2 rounded text-black"
        />
      </div>

      {loading ? (
        <p>Loading courses...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-yellow-400 text-left text-white">
            <thead>
              <tr className="bg-yellow-400 text-black">
                <th className="p-2">Image</th>
                <th className="p-2">Title</th>
                <th className="p-2">Price</th>
                <th className="p-2">Old Price</th>
                <th className="p-2">Discount</th>
                <th className="p-2">Rating</th>
                <th className="p-2">Reviews</th>
                <th className="p-2">Students</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentCourses.length > 0 ? (
                currentCourses.map((course) => (
                  <tr key={course._id} className="border-t border-yellow-400">
                    <td className="p-2">
                      <img
  src={course.image.startsWith("http") ? course.image : `http://localhost:5000${course.image}`}
  alt={course.title}
  className="w-16 h-16 object-cover rounded"
/>
                    </td>
                    <td className="p-2">{course.title}</td>
                    <td className="p-2">{course.price}</td>
                    <td className="p-2 line-through">{course.oldPrice}</td>
                    <td className="p-2 text-red-400">{course.discount}</td>
                    <td className="p-2">⭐ {course.rating}</td>
                    <td className="p-2">{course.reviews}</td>
                    <td className="p-2">{course.students}</td>
                    <td className="p-2 flex gap-2">
                      <button
                        onClick={() => navigate(`/edit-course/${course.id}`)}
                        className="bg-yellow-500 text-black px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteCourse(course.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="text-center p-4">
                    No courses found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* ✅ Pagination */}
      <div className="flex justify-center items-center mt-4 gap-4">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="bg-gray-700 px-4 py-2 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="bg-gray-700 px-4 py-2 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </section>
  );
};

export default ManageCourses;
