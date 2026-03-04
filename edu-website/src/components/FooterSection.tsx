import React from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";

const FooterSection: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: false, // ✅ animate every time footer is in view
    threshold: 0.2, // triggers when 20% of footer is visible
  });

  // ✅ More dramatic motion: Start completely off-screen
  const textVariants: Variants = {
    hidden: { opacity: 0, x: "-100vw" }, // Fully off-screen left
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1, // Smooth animation
        ease: "easeOut",
      },
    },
  };

  return (
    <footer className="bg-black text-white py-10" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Company Info */}
        <motion.div
          variants={textVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <h2 className="text-2xl font-bold mb-4">EduPlatform</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Building your future through quality education and expert guidance.
          </p>
        </motion.div>

        {/* Contact Details */}
        <motion.div
          variants={textVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-3">
            {/* Phone */}
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-yellow-400" />
              <a
                href="tel:+911234567890"
                className="hover:text-yellow-300 transition"
              >
                +91 12345 67890
              </a>
            </li>

            {/* WhatsApp */}
            <li className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5 text-green-400" />
              <a
                href="https://wa.me/911234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-300 transition"
              >
                Chat on WhatsApp
              </a>
            </li>

            {/* Email */}
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-red-400" />
              <a
                href="mailto:info@eduplatform.com"
                className="hover:text-yellow-300 transition"
              >
                info@eduplatform.com
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Location */}
        <motion.div
          variants={textVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-xl font-semibold mb-4">Our Location</h3>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-purple-400 mt-1" />
            <p className="text-gray-400 text-sm">
              123 Edu Street, Knowledge City,<br />
              Bangalore, India
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Note */}
      <motion.div
        className="text-center text-gray-500 text-sm mt-8 border-t border-gray-700 pt-4"
        variants={textVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        transition={{ delay: 0.9 }}
      >
        © {new Date().getFullYear()} EduPlatform. All Rights Reserved.
      </motion.div>
    </footer>
  );
};

export default FooterSection;
