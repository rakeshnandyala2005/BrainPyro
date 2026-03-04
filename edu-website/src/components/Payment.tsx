import React, { useState, useEffect } from "react";

interface PaymentProps {
  title: string;
  price: string;
  paymentMethod: "razorpay";
  onSuccess: () => void;
  onFailure: () => void;
}

const Payment: React.FC<PaymentProps> = ({
  title,
  price,
  paymentMethod,
  onSuccess,
  onFailure,
}) => {
  const [method, setMethod] = useState<"razorpay" | null>(paymentMethod || null);

  useEffect(() => {
    if (method === "razorpay") {
      handleRazorpay();
    }
    // Cleanup when Payment unmounts (in case user closes modal)
    return cleanupRazorpay;
  }, [method]);

  const handleRazorpay = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/payment/create-razorpay-order",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ courseTitle: title, price }),
        }
      );

      const data = await res.json();

      cleanupRazorpay(); // In case any leftover modals/scripts

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;

      script.onload = () => {
        const options = {
          key: process.env.REACT_APP_RAZORPAY_KEY!,
          amount: data.amount,
          currency: "INR",
          name: "Edu Platform",
          description: title,
          order_id: data.orderId,
          handler: function () {
            cleanupRazorpay();
            resetBodyStyle();
            onSuccess();
          },
          modal: {
            ondismiss: function () {
              cleanupRazorpay();
              resetBodyStyle();
              alert("Payment cancelled or failed!");
              onFailure();
            },
          },
          theme: { color: "#000" },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      };

      document.body.appendChild(script);
    } catch (error) {
      cleanupRazorpay();
      resetBodyStyle();
      console.error("Razorpay error:", error);
      onFailure();
    }
  };

  // Remove Razorpay modal and reset body style/scroll
  const cleanupRazorpay = () => {
    // Remove iframe/modal
    const iframes = document.querySelectorAll('iframe[src*="razorpay"]');
    iframes.forEach((iframe) => iframe.parentNode?.removeChild(iframe));
    // Remove overlays
    const overlays = document.querySelectorAll('.razorpay-modal, .razorpay-backdrop, .razorpay-container');
    overlays.forEach((el) => el.parentNode?.removeChild(el));
    // Remove script
    const scriptTags = document.querySelectorAll('script[src*="checkout.razorpay.com"]');
    scriptTags.forEach((el) => el.parentNode?.removeChild(el));
    resetBodyStyle();
  };

  // Reset scroll/overflow in case Razorpay disables it
  const resetBodyStyle = () => {
    document.body.style.overflow = "auto";
  };

  return (
    <div className="bg-white shadow-lg rounded p-6 max-w-md mx-auto text-center">
      <h2 className="text-xl font-semibold mb-4">Processing Payment...</h2>
      <p>Please wait, opening payment gateway...</p>
    </div>
  );
};

export default Payment;
