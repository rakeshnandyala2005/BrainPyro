import React from "react";
import { motion, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Particles from "react-tsparticles";

const easeBezier = [0.42, 0, 0.58, 1] as const;

// 🔥 Animations
const fadeInVariants: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: { opacity: 1, y: "0%", transition: { duration: 0.8, ease: easeBezier } },
};

const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: "-100vw" },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: easeBezier } },
};

const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: "100vw" },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: easeBezier } },
};

const About: React.FC = () => {
  const { ref: whoRef, inView: whoInView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const { ref: whyRef, inView: whyInView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const { ref: missionRef, inView: missionInView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="relative w-full bg-gradient-to-b from-yellow-200 via-yellow-300 to-yellow-400 text-black overflow-hidden">
      {/* 🌟 Glowing Sparkle Particles */}
      <Particles
        className="absolute inset-0 z-0"
        options={{
          background: { color: "transparent" },
          fpsLimit: 60,
          detectRetina: true,
          particles: {
            number: { value: 60, density: { enable: true, area: 800 } },
            color: { value: ["#ffffff", "#fff6cf", "#ffe9a9"] },
            shape: { type: "circle" },
            opacity: {
              value: 1,
              random: true,
              anim: { enable: true, speed: 0.5, opacity_min: 0.3, sync: false },
            },
            size: {
              value: { min: 1.5, max: 3.5 },
              random: true,
              anim: { enable: true, speed: 1.5, size_min: 0.5, sync: false },
            },
            move: {
              enable: true,
              speed: 0.6,
              direction: "none",
              outModes: "out",
              random: true,
              straight: false,
            },
            glow: {
              enable: true,
              color: "#fff",
              blur: 5,
              intensity: 1.5,
            },
          },
          interactivity: {
            detectsOn: "canvas",
            events: {
              onHover: { enable: true, mode: "repulse" },
              onClick: { enable: true, mode: "push" },
            },
            modes: {
              repulse: { distance: 80, duration: 0.4 },
              push: { quantity: 3 },
            },
          },
        }}
      />

      {/* ✨ Content Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 space-y-16">
        {/* Who We Are */}
        <div ref={whoRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.img
            src="/about-page.jpg"
            alt="Who We Are"
            className="rounded-lg shadow-lg w-full h-[350px] object-cover"
            variants={slideLeftVariants}
            initial="hidden"
            animate={whoInView ? "visible" : "hidden"}
          />
          <motion.div
            className="p-6 rounded-lg transition duration-500 hover:bg-yellow-500 hover:text-black group"
            variants={fadeInVariants}
            initial="hidden"
            animate={whoInView ? "visible" : "hidden"}
          >
            <h2 className="relative text-3xl md:text-4xl font-bold mb-6 inline-block overflow-hidden">
              <span className="relative z-10 px-2 transition-colors duration-500 group-hover:text-white">
                Who We Are
              </span>
              <span className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-0"></span>
            </h2>
            <p className="leading-relaxed mb-4">
              We are a leading educational consultancy dedicated to helping students achieve
              their dreams of studying abroad. With years of experience, we provide expert
              guidance, personalized solutions, and the best opportunities for higher education.
            </p>
            <p className="leading-relaxed">
              Our goal is to empower students through knowledge and open doors to global opportunities.
            </p>
          </motion.div>
        </div>

        {/* Why Choose Us */}
        <div ref={whyRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center md:flex-row-reverse">
          <motion.div
            className="p-6 rounded-lg transition duration-500 hover:bg-yellow-500 hover:text-black group"
            variants={fadeInVariants}
            initial="hidden"
            animate={whyInView ? "visible" : "hidden"}
          >
            <h2 className="relative text-3xl md:text-4xl font-bold mb-6 inline-block overflow-hidden">
              <span className="relative z-10 px-2 transition-colors duration-500 group-hover:text-white">
                Why Choose Us?
              </span>
              <span className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-0"></span>
            </h2>
            <p className="leading-relaxed mb-4">
              We stand out because of our personalized support, strong partnerships with
              leading universities, and a proven track record of successful student placements.
            </p>
            <p className="leading-relaxed">
              Our expert counselors ensure a hassle-free experience, from application to admission.
            </p>
          </motion.div>
          <motion.img
            src="/about-page.jpg"
            alt="Why Choose Us"
            className="rounded-lg shadow-lg w-full h-[350px] object-cover"
            variants={slideRightVariants}
            initial="hidden"
            animate={whyInView ? "visible" : "hidden"}
          />
        </div>

        {/* Mission & Vision */}
        <div ref={missionRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.img
            src="/about-page.jpg"
            alt="Mission and Vision"
            className="rounded-lg shadow-lg w-full h-[350px] object-cover"
            variants={slideLeftVariants}
            initial="hidden"
            animate={missionInView ? "visible" : "hidden"}
          />
          <motion.div
            className="p-6 rounded-lg transition duration-500 hover:bg-yellow-500 hover:text-black group"
            variants={fadeInVariants}
            initial="hidden"
            animate={missionInView ? "visible" : "hidden"}
          >
            <h2 className="relative text-3xl md:text-4xl font-bold mb-6 inline-block overflow-hidden">
              <span className="relative z-10 px-2 transition-colors duration-500 group-hover:text-white">
                Our Mission & Vision
              </span>
              <span className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-0"></span>
            </h2>
            <p className="leading-relaxed mb-4">
              <strong>Mission:</strong> To provide students with world-class educational guidance
              and enable them to achieve their career goals through global learning opportunities.
            </p>
            <p className="leading-relaxed">
              <strong>Vision:</strong> To become a trusted global education partner that
              transforms lives through knowledge and opportunities.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
