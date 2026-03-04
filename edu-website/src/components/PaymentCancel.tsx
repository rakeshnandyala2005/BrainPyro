import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PaymentCancel: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const purchaseData = sessionStorage.getItem("pendingPurchase");
    if (purchaseData) {
      const { courseTitle, price, method } = JSON.parse(purchaseData);

      const userName = localStorage.getItem("userName") || "Unknown User";
      const userEmail = localStorage.getItem("userEmail") || "N/A";
      const userPhone = localStorage.getItem("userPhone") || "N/A";

      // ✅ Log to backend (if needed)
      fetch("http://localhost:5000/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: userName,
          email: userEmail,
          phone: userPhone,
          courseTitle,
          price,
          paymentStatus: "Failed/Cancelled",
          paymentMethod: method,
        }),
      }).finally(() => {
        sessionStorage.removeItem("pendingPurchase");
      });

      // ✅ Log to Google Sheet
      fetch(
        "https://script.google.com/macros/s/AKfycbyOzlNVsE1Zas_v4ZOmtTDOb509WVlTj_n8bTevQv-iWoTgHxqkSB8ggG1LYU-Qd74eGw/exec",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: userName,
            phone: userPhone,
            email: userEmail,
            courseTitle,
            price,
            paymentStatus: "Failed/Cancelled", // 👈 This goes into the Payment Status column
          }),
        }
      )
        .then(() => console.log("❌ Logged failed payment to Google Sheet"))
        .catch((err) => console.error("⚠️ Google Sheet log failed:", err));
    }

    setTimeout(() => navigate("/"), 3000);
  }, [navigate]);

  return <h2 className="text-center mt-10">Payment Cancelled ❌</h2>;
};

export default PaymentCancel;
