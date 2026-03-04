import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Award, Briefcase, Users, Search } from "lucide-react";
import FooterSection from "../components/FooterSection";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const stories = [
  {
    name: "John Doe",
    tech: "Full-Stack Development",
    review:
      "The Full Stack Development course completely changed my life. The structured curriculum, hands-on projects, and expert guidance helped me transition into a high-paying role in tech.",
  },
  {
    name: "Sarah Lee",
    tech: "UI/UX Development",
    review:
      "The UI/UX Development program exceeded my expectations. From wireframing to creating intuitive user flows, every module was practical and industry-relevant.",
  },
  {
    name: "Michael Smith",
    tech: "Cybersecurity",
    review:
      "Cybersecurity was always a passion of mine, but I didn’t know how to enter the industry. This program broke down complex concepts into simple, practical lessons.",
  },
];

const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [courses, setCourses] = useState<any[]>([]);
  const [tutorials, setTutorials] = useState<any[]>([]);
  const [filteredResults, setFilteredResults] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const placeholders = [
    "What do you want to learn?",
    "Which courses do you want to learn",
    "BRAIN PYRO free tutorials?",
    "BRAIN PYRO courses",
    "Which tutorials do you want to learn",
  ];
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resCourses = await fetch("http://localhost:5000/api/courses");
        const dataCourses = await resCourses.json();
        setCourses(dataCourses);

        const resTutorials = await fetch("http://localhost:5000/api/tutorials");
        const dataTutorials = await resTutorials.json();
        setTutorials(dataTutorials);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    const course = courses.find((c) =>
      c.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (course) {
      navigate(`/courses/${course._id}`);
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

  useEffect(() => {
    if (searchTerm.trim()) {
      const lower = searchTerm.toLowerCase();
      const matchedCourses = courses.filter((c) =>
        c.title.toLowerCase().includes(lower)
      );
      const matchedTutorials = tutorials.filter((t) =>
        t.language.toLowerCase().includes(lower)
      );
      setFilteredResults([...matchedCourses, ...matchedTutorials]);
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
      setFilteredResults([]);
    }
  }, [searchTerm, courses, tutorials]);

  const selectResult = (item: any) => {
    setSearchTerm("");
    setShowDropdown(false);
    if (item.language) navigate(`/tutorials/${item.language}`);
    else navigate(`/courses/${item._id}`);
  };

  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: "-100px 0px",
  });

  const particlesInit = async (engine: any) => {
    await loadSlim(engine);
  };

  const gradients = [
    "linear-gradient(to right, #facc15, #eab308)",
    "linear-gradient(to right, #fde047, #facc15)",
    "linear-gradient(to right, #fbbf24, #f59e0b)",
    "linear-gradient(to right, #fef9c3, #fde047)",
  ];
  const [currentGradient, setCurrentGradient] = useState(0);
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGradient((prev) => (prev + 1) % gradients.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowParticles(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* ✅ Hero Section with Smooth Gradient & Dropdown Confined */}
      <section className="relative h-[80vh] flex flex-col items-center justify-center overflow-hidden">
        {gradients.map((g, idx) => (
          <motion.div
            key={idx}
            className="absolute inset-0"
            style={{ background: g }}
            initial={{ opacity: idx === currentGradient ? 1 : 0 }}
            animate={{ opacity: idx === currentGradient ? 1 : 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        ))}

        {showParticles && (
          <Particles
            id="tsparticles-hero"
            init={particlesInit}
            options={{
              background: { color: "transparent" },
              fullScreen: { enable: false },
              fpsLimit: 60,
              particles: {
                number: { value: 70, density: { enable: true, area: 800 } },
                color: { value: ["#000", "#fff", "#facc15"] },
                links: {
                  enable: true,
                  color: "#000",
                  distance: 150,
                  opacity: 0.3,
                  width: 1,
                },
                move: {
                  enable: true,
                  speed: 1,
                  random: true,
                  straight: false,
                  outModes: { default: "bounce" },
                },
                opacity: {
                  value: 0.5,
                  animation: { enable: true, speed: 0.5, minimumValue: 0.3 },
                },
                size: {
                  value: { min: 2, max: 5 },
                  animation: { enable: true, speed: 2, minimumValue: 1 },
                },
                shape: { type: ["circle", "triangle", "square"] },
              },
              detectRetina: true,
            }}
            className="absolute inset-0 w-full h-full"
          />
        )}

        <motion.div
          className="relative z-10 text-center max-w-3xl px-4 w-full"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-4 text-black"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.3 }}
          >
            Hello, What Do You Want To Learn?
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl font-medium text-gray-800 mb-6"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Explore thousands of free & premium tutorials
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2.6 }}
            className="relative w-full max-w-xl mx-auto overflow-visible"
          >
            <input
              type="text"
              placeholder={placeholders[placeholderIndex]}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="w-full border border-gray-400 rounded-lg pl-4 pr-10 py-3 text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              onClick={handleSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-black"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* ✅ Confined Dropdown */}
            {showDropdown && filteredResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-20 max-h-[18vh] overflow-y-auto">
                {filteredResults.map((item, idx) => {
                  const text = item.title || item.language;
                  const lower = text.toLowerCase();
                  const start = lower.indexOf(searchTerm.toLowerCase());
                  const before = text.slice(0, start);
                  const match = text.slice(start, start + searchTerm.length);
                  const after = text.slice(start + searchTerm.length);

                  return (
                    <div
                      key={idx}
                      onClick={() => selectResult(item)}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {before}
                      <span className="bg-yellow-200 font-semibold">{match}</span>
                      {after}
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* ✅ About Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        id="about"
        className="relative max-w-9xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
      >
        <motion.div whileHover={{ scale: 1.05 }}>
          <img
            src="/background-img.jpg"
            alt="About Brain Pyro"
            className="rounded-lg shadow-lg w-7xl object-cover h-[350px] ml-24"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative group overflow-hidden"
        >
          <span className="absolute inset-0 bg-yellow-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-in-out"></span>
          <div className="relative z-10 p-6 md:p-8">
            <span className="inline-block mb-3 px-3 py-1 text-sm font-semibold text-black border border-black rounded">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 group-hover:bg-black group-hover:text-yellow-400 transition-colors duration-500 p-2 rounded">
              Welcome to BRAIN PYRO
            </h2>
            <p className="text-gray-800 mb-4 leading-relaxed">
      Brain Pyro is an innovative online learning platform dedicated to empowering learners through
      high-quality courses in technology, business, and creative skills. We connect passionate
      instructors with motivated students, providing accessible education that helps individuals
      upgrade their skills and advance their careers in the digital world.
    </p>

    <p className="text-gray-800 mb-6 leading-relaxed">
      Our mission is to make quality tech education affordable and flexible for everyone. Through
      interactive online classes, real-world projects, and personalized mentorship, Brain Pyro ensures
      that every learner gains the practical knowledge needed to thrive in today’s fast-changing
      technological landscape.
    </p>
            <Link
              to="/about"
              className="border border-black text-black px-6 py-3 rounded font-semibold transition hover:bg-black hover:text-yellow-400"
            >
              Learn More About Us
            </Link>
          </div>
        </motion.div>
      </motion.section>

      {/* ✅ Popular Courses Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="bg-yellow-400 text-black w-full py-16 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Popular Courses</h2>
          <p className="text-lg text-gray-800 mb-6 text-center max-w-2xl mx-auto">
            Discover our top-rated courses designed to help you gain in-demand skills and achieve your career goals.
          </p>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            loop={true}
            className="pb-12"
          >
            {courses.slice(0, 6).map((course, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white text-black shadow-lg rounded-lg overflow-hidden flex flex-col h-[480px]"
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                      <p className="text-sm text-gray-700 mb-4 line-clamp-3">
                        {course.description}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-lg font-bold">{course.price}</span>
                        {course.oldPrice && (
                          <span className="text-gray-500 line-through">{course.oldPrice}</span>
                        )}
                      </div>
                      <Link
                        to={`/courses/${course._id}`}
                        className="block bg-black text-white text-center px-4 py-2 rounded font-semibold transition hover:bg-yellow-400 hover:text-black"
                      >
                        Know More
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </motion.section>

      {/* ✅ Success Stories Section */}
      <motion.section
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="bg-white text-black w-full py-10 px-6 mt-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Students Say</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Hear from our students who successfully transformed their careers with our programs.
            </p>
          </div>
          <div>
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              autoplay={{ delay: 10000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              navigation
              loop={true}
            >
              {stories.map((story, index) => (
                <SwiperSlide key={index}>
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="bg-yellow-400 text-black shadow-lg rounded-lg p-8 h-[280px] flex flex-col justify-center"
                  >
                    <p className="text-sm md:text-base leading-relaxed text-center mb-4 line-clamp-4">
                      “{story.review}”
                    </p>
                    <hr className="border-black my-3 w-2/3 mx-auto" />
                    <div className="text-center">
                      <h3 className="font-semibold text-lg">— {story.name}</h3>
                      <p className="text-sm italic text-gray-800">{story.tech}</p>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </motion.section>

      {/* ✅ Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="py-8"
        ref={ref}
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-black shadow-xl rounded-lg p-10 flex flex-col md:flex-row justify-around items-center gap-8 text-center text-white"
          >
            <div>
              <Users className="w-12 h-12 mx-auto mb-2 text-yellow-400" />
              <h3 className="text-4xl font-bold">
                {inView ? <CountUp end={1000} duration={3} /> : 0}+
              </h3>
              <p>Students Admitted</p>
            </div>
            <div>
              <Briefcase className="w-12 h-12 mx-auto mb-2 text-yellow-400" />
              <h3 className="text-4xl font-bold">
                {inView ? <CountUp end={95} duration={1} /> : 0}%
              </h3>
              <p>Placement Rate</p>
            </div>
            <div>
              <Award className="w-12 h-12 mx-auto mb-2 text-yellow-400" />
              <h3 className="text-4xl font-bold">
                {inView ? <CountUp end={98} duration={3} /> : 0}%
              </h3>
              <p>Success Rate</p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ✅ CTA Section */}
<motion.section
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1 }}
  className="bg-yellow-400 py-16 px-12 mb-16 mt-8"
>
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
    
    {/* 🔥 Animated BRAIN PYRO Text Instead of Image */}
    <motion.h1
      className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-black via-gray-800 to-black bg-clip-text text-transparent tracking-wide"
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      whileHover={{ scale: 1.05 }}
    >
      BRAIN<span className="text-white">PYRO</span>
    </motion.h1>

    <div className="text-center md:text-left flex-1">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">
        Start Your Journey to Transformative Learning Today!
      </h2>
      <p className="text-lg text-gray-900 mb-6">
        At BRAIN PYRO, we equip you with the tools to guide your journey, grow your knowledge, and achieve your goals.
      </p>
      <Link
        to="/login"
        className="inline-block bg-white text-black px-6 py-3 font-semibold rounded shadow hover:bg-black hover:text-yellow-400 transition"
      >
        Get Started →
      </Link>
    </div>
  </div>
</motion.section>
    </>
  );
};

export default Home;
