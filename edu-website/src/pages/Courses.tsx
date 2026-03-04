import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface Course {
  id: string;
  title: string;
  image: string;
  rating: number;
  reviews: string;
  description: string;
  whatYouLearn: string[];
}

const Courses: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  const cardVariants: Variants = {
    hidden: { opacity: 0, x: -50, position: "relative" },
    visible: (custom) => ({
      opacity: 1,
      x: 0,
      position: "relative",
      transition: {
        duration: 0.5,
        delay: (custom as number) * 0.15,
        ease: "easeOut" as const,
      },
    }),
  };

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/courses");
        const data = await response.json();
        setCourses(data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  if (loading)
    return (
      <p className="text-center py-10 text-black font-semibold">
        Loading courses...
      </p>
    );

  // ✅ Split courses into rows of 3
  const rows: Course[][] = [];
  for (let i = 0; i < courses.length; i += 3) {
    rows.push(courses.slice(i, i + 3));
  }

  return (
    <section className="w-full bg-yellow-400 px-6 py-16">
      <motion.h1
        className="text-4xl font-bold text-center mb-12 text-black"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        Our Courses
      </motion.h1>

      {rows.map((row, rowIndex) => (
        <CourseRow key={rowIndex} row={row} cardVariants={cardVariants} />
      ))}
    </section>
  );
};

const CourseRow: React.FC<{
  row: Course[];
  cardVariants: Variants;
}> = ({ row, cardVariants }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8"
    >
      {row.map((course, index) => (
        <motion.div
          key={course.id}
          variants={cardVariants}
          custom={index}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="group [perspective:1000px]"
        >
          {/* ✅ Flip Card Container */}
          <div className="relative w-full h-[380px] transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] rounded-lg shadow-lg">
            
            {/* ✅ Front Side */}
            <div className="absolute inset-0 bg-white rounded-lg shadow-lg overflow-hidden [backface-visibility:hidden]">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-contain"
              />

              <div className="p-4">
                <h3 className="text-xl font-bold mb-2 text-black">
                  {course.title}
                </h3>

                {/* ⭐ Rating */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-yellow-500 text-lg">
                    ⭐ {course.rating}
                  </span>
                  <span className="text-gray-700 text-sm">
                    ({course.reviews} reviews)
                  </span>
                </div>

                {/* 📝 Description */}
                <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>

                <Link
                  to={`/courses/${course.id}`}
                  className="block bg-black hover:bg-gray-800 text-white font-semibold px-4 py-2 rounded text-center transition duration-300"
                >
                  Enroll Now
                </Link>
              </div>
            </div>

            {/* ✅ Back Side */}
            <div className="absolute inset-0 bg-black text-yellow-400 rounded-lg p-4 flex flex-col justify-center items-center text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <h3 className="text-xl font-bold mb-3">What You'll Learn</h3>

              {/* ✅ FIXED LIST ALIGNMENT */}
              <ul className="list-disc list-inside text-left text-sm text-yellow-200 space-y-2 max-h-[200px] overflow-y-auto scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-gray-800 w-full px-6">
                {course.whatYouLearn && course.whatYouLearn.length > 0 ? (
                  course.whatYouLearn.slice(0, 5).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))
                ) : (
                  <li>No topics available</li>
                )}
              </ul>

              <Link
                to={`/courses/${course.id}`}
                className="mt-4 bg-yellow-400 text-black font-semibold px-4 py-2 rounded hover:bg-yellow-300 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Courses;
