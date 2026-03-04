import React, { useEffect, useRef, useState } from "react"; 
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Payment from "../components/Payment";
import { motion } from "framer-motion";

const API_BASE = "http://localhost:5000";

interface AuthUser {
  _id?: string;
  id?: string;
  name?: string;
  email?: string;
}

interface Course {
  _id?: string;
  id: string;
  title: string;
  image: string;
  video?: string;
  rating: number;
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

const CourseDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth() as { user: AuthUser | null };

  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasPaid, setHasPaid] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // ✅ Redirect if not logged in
  useEffect(() => {
    if (!user) {
      alert("Please login to view course details.");
      navigate("/login");
    }
  }, [user, navigate]);

  // ✅ Get userId safely
  const getUserId = (): string => {
    try {
      if (user?._id) return user._id;
      if (user?.id) return user.id;
      const stored = localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed._id || parsed.id || "";
      }
    } catch (e) {
      console.warn("⚠️ Could not get userId:", e);
    }
    return "";
  };

  const checkEnrollment = async (userId: string, courseId: string) => {
    const res = await fetch(
      `${API_BASE}/api/enrollments/check?userId=${userId}&courseId=${courseId}`
    );
    if (!res.ok) return false;
    const data = await res.json();
    return data.enrolled;
  };

  const fetchCourse = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/courses/${id}`);
      if (!res.ok) throw new Error("Failed to fetch course");
      const data = await res.json();

      // ✅ Auto-fix video URL if it uses /uploads/
      if (data.video && data.video.includes("/uploads/")) {
        data.video = data.video.replace("/uploads/", "/video/");
      }

      setCourse(data);

      // ✅ Declare userId only ONCE
      const currentUserId = getUserId();
      const courseId = data._id || data.id || id;
      localStorage.setItem("currentCourseId", courseId);

      if (currentUserId && courseId) {
        const enrolled = await checkEnrollment(currentUserId, courseId);
        setHasPaid(enrolled);
      }
    } catch (err) {
      console.error("Error fetching course:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id && user) fetchCourse();
  }, [id, user]);

  const logEnrollment = async (status: "success" | "failure") => {
    const userId = getUserId();
    const courseId = localStorage.getItem("currentCourseId") || "";

    if (!userId || !courseId) {
      console.warn("⚠️ Missing userId or courseId", { userId, courseId });
      return;
    }

    console.log("📘 Logging enrollment:", { userId, courseId, status });

    await fetch(`${API_BASE}/api/enrollments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        courseId,
        courseTitle: course?.title,
        price: course?.price,
        paymentStatus: status,
        paymentMethod: "razorpay",
      }),
    });
  };

  const onPaymentSuccess = async () => {
    console.log("✅ Payment success");
    await logEnrollment("success");
    await fetchCourse();
    setHasPaid(true);
    setShowPayment(false);
    alert("✅ Payment successful! You can now watch the video.");
    setTimeout(() => videoRef.current?.play().catch(() => {}), 700);
  };

  const onPaymentFailure = async () => {
    await logEnrollment("failure");
    setHasPaid(false);
    alert("❌ Payment failed.");
  };

  if (loading) return <p>Loading...</p>;
  if (!course) return <h2>Course not found!</h2>;

  return (
    <motion.div className="w-full bg-yellow-400 min-h-screen py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
        <img src={course.image} alt={course.title} className="rounded-lg mb-6 w-full" />

        {/* ✅ Video */}
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-2">Course Video</h2>
          {course.video ? (
            <div className="relative w-full">
              <video
                ref={videoRef}
                src={course.video}
                controls={hasPaid}
                muted={!hasPaid}
                onPlay={(e) => {
                  if (!hasPaid) {
                    e.currentTarget.pause();
                    alert("Please complete payment to watch this video.");
                  }
                }}
                className="w-full max-h-[300px] rounded-lg"
              />
              {!hasPaid && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                  <p className="text-white font-semibold">
                    Please complete payment to unlock this video.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p>Video not available.</p>
          )}
        </div>

        {/* ✅ Payment */}
        {!hasPaid && (
          <button
            onClick={() => setShowPayment(true)}
            className="mt-6 bg-black text-white py-2 px-4 rounded"
          >
            Buy Now
          </button>
        )}

        {hasPaid && (
          <button
            onClick={() => videoRef.current?.play()}
            className="mt-6 bg-green-600 text-white py-2 px-4 rounded"
          >
            Start Learning
          </button>
        )}

        {showPayment && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full">
              <Payment
                title={course.title}
                price={course.price}
                paymentMethod="razorpay"
                onSuccess={onPaymentSuccess}
                onFailure={onPaymentFailure}
              />
              <button
                onClick={() => setShowPayment(false)}
                className="mt-4 px-4 py-2 bg-black text-white rounded w-full"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CourseDetails;
