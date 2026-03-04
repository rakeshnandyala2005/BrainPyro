import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

const API_BASE = "http://localhost:5000";

const HeroSearch: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [courses, setCourses] = useState<{ id: string; title: string }[]>([]);
  const [tutorials, setTutorials] = useState<{ language: string }[]>([]);

  // ✅ rotating placeholders
  const placeholders = [
    "What do you want to learn?",
    "Which tutorials do you need?",
    "Browse our list of courses",
    "All tutorials available",
  ];
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setPlaceholderIndex((i) => (i + 1) % placeholders.length),
      3000
    );
    return () => clearInterval(interval);
  }, []);

  // ✅ fetch courses & tutorials
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resCourses = await fetch(`${API_BASE}/api/courses`);
        const dataCourses = await resCourses.json();
        setCourses(dataCourses);

        const resTutorials = await fetch(`${API_BASE}/api/tutorials`);
        const dataTutorials = await resTutorials.json();
        setTutorials(dataTutorials);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  // ✅ handle search
  const handleSearch = () => {
    if (!searchTerm.trim()) return;

    const course = courses.find((c) =>
      c.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (course) {
      navigate(`/courses/${course.id}`);
      return;
    }

    const tutorial = tutorials.find((t) =>
      t.language.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (tutorial) {
      navigate(`/tutorials/${tutorial.language}`);
      return;
    }

    navigate("/courses");
  };

  return (
    <div>
      {/* search bar */}
      <div className="relative flex items-center w-full md:w-3/4 mx-auto">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder={placeholders[placeholderIndex]}
          className="w-full px-6 py-4 rounded-full border border-gray-300 focus:ring-2 focus:ring-yellow-500 outline-none text-lg shadow-md"
        />
        <button
          onClick={handleSearch}
          className="absolute right-4 text-yellow-500 hover:text-yellow-600"
        >
          <Search size={28} />
        </button>
      </div>

      {/* suggestion tags */}
      {/* <div className="flex flex-wrap justify-center gap-3 mt-6">
        {["Nation SkillUp", "Full Stack Live Classes", "Master DS & ML"].map(
          (tag, idx) => (
            <button
              key={idx}
              onClick={() => setSearchTerm(tag)}
              className={`px-4 py-2 rounded-md text-sm font-semibold shadow ${
                idx === 0
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {tag}
            </button>
          )
        )}
      </div> */}
    </div>
  );
};

export default HeroSearch;
