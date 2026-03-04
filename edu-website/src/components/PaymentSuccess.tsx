import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PaymentSuccess: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const purchaseData = sessionStorage.getItem("pendingPurchase");
    if (purchaseData) {
      const { courseTitle, price, method } = JSON.parse(purchaseData);

      const userName = localStorage.getItem("userName") || "Unknown User";
      const userEmail = localStorage.getItem("userEmail") || "N/A";
      const userPhone = localStorage.getItem("userPhone") || "N/A";
      const userId = localStorage.getItem("userId");
      const courseId = localStorage.getItem("currentCourseId");

      // ✅ Send all details to backend (which will log to Google Sheet)
      fetch("http://localhost:5000/api/payment/payment-success", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          courseId,
          name: userName,
          phone: userPhone,
          email: userEmail,
          courseTitle,
          price,
          paymentStatus: "Success",
          paymentMethod: method,
        }),
      })
        .then((res) => res.json())
        .then((data) => console.log("✅ Payment logged:", data))
        .catch((err) => console.error("❌ Payment logging error:", err));
    }

    setTimeout(() => navigate("/"), 3000);
  }, [navigate]);

  return <h2 className="text-center mt-10">Payment Successful! 🎉</h2>;
};

export default PaymentSuccess;
