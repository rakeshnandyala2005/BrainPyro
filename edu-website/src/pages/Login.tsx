// src/pages/Login.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useForm } from "react-hook-form";
import PhoneInput, { CountryData } from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { Eye, EyeOff } from "lucide-react";

type FormValues = {
  name?: string;
  phone?: string;
  email: string;
  password: string;
};

const Login: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [phoneValue, setPhoneValue] = useState("");
  const [dialCode, setDialCode] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>();

  const toggleForm = () => setIsSignUp(!isSignUp);

  const onSubmit = async (data: FormValues) => {
    if (isSignUp && (!data.name || !data.phone)) {
      alert("Please fill in all fields");
      return;
    }
    if (isSignUp && !dialCode) {
      setPhoneError("Please enter the correct country code");
      return;
    }

    try {
      setLoading(true);
      if (isSignUp) {
        const response = await fetch("http://localhost:5000/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const result = await response.json();
        setLoading(false);
        if (response.ok) {
          alert("Signup successful! Please login.");
          setIsSignUp(false);
        } else {
          alert(result.message || "Signup failed");
        }
      } else {
        const response = await fetch("http://localhost:5000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const result = await response.json();
        setLoading(false);
        if (response.ok) {
  // ✅ Save both token and user in localStorage
  localStorage.setItem("token", result.token);
  localStorage.setItem("user", JSON.stringify(result.user));

  // ✅ Save individual user fields for payment flow
  if (result.user) {
    localStorage.setItem("userId", result.user._id);
    localStorage.setItem("userName", result.user.name || "Unknown");
    localStorage.setItem("userEmail", result.user.email || "");
    localStorage.setItem("userPhone", result.user.phone || "");
  }

  login(result.user);
  alert("Login successful!");
  navigate("/");
}
else {
          alert(result.message || "Login failed");
        }
      }
    } catch (error) {
      setLoading(false);
      alert("Something went wrong!");
    }
  };

  return (
    <section
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12 animate-bgShift"
      style={{
        animation: "bgShift 10s ease-in-out infinite alternate",
      }}
    >
      <style>
        {`
          @keyframes bgShift {
            0% { background-color: #fffbea; }
            50% { background-color: #fef9c3; }
            100% { background-color: #fde68a; }
          }
        `}
      </style>

      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4">
          Get in Touch
        </h1>
        <p className="text-gray-700 max-w-xl mx-auto">
          Reach out and let’s make something amazing together.  
          Every great journey starts with a single step — let this be yours.  
          Collaborate, create, and connect with BrainPyro today.
        </p>
      </div>

      {/* Grid Section */}
      <div className="grid md:grid-cols-2 gap-8 w-full max-w-6xl items-stretch">
        {/* Left Column */}
        <div className="flex flex-col items-center justify-center text-center p-10 border border-yellow-300 rounded-2xl shadow-md bg-white/50 backdrop-blur-sm">
          <h2 className="text-4xl font-bold text-blue-800 mb-6">BrainPyro</h2>
          <p className="text-gray-700 max-w-md leading-relaxed text-lg mb-8">
            Spark your potential, fuel your ideas, and transform visions into reality.  
            At BrainPyro, innovation meets passion — because the brightest minds deserve to shine.  
            Together, we ignite the future of digital excellence.
          </p>

          {/* Contact Info */}
          <div className="space-y-2 text-gray-800">
            <p><span className="font-semibold">📧 Email:</span> contact@brainpyro.com</p>
            <p><span className="font-semibold">📞 Phone:</span> +1 234 567 8900</p>
            <p><span className="font-semibold">📍 Address:</span> 123 Innovation Street, Tech City</p>
          </div>
        </div>

        {/* Right Column (Login Box) */}
        <div className="bg-white p-8 rounded-2xl shadow-md border border-yellow-200 w-full flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">
            {isSignUp ? "Sign Up" : "Login"}
          </h1>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            {isSignUp && (
              <>
                <div>
                  <label className="block text-gray-700 mb-1">Name</label>
                  <input
                    {...register("name", {
                      required: "Name is required",
                      minLength: { value: 2, message: "Name must be at least 2 characters" },
                    })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 mb-1">Phone Number</label>
                  <PhoneInput
                    country={"in"}
                    value={phoneValue}
                    onChange={(value: string, country: CountryData) => {
                      setPhoneError("");
                      setDialCode(country?.dialCode || "");
                      let formattedPhone = value.replace(/\s+/g, "");
                      if (country?.dialCode) {
                        const numberPart = formattedPhone.slice(country.dialCode.length);
                        formattedPhone = `+${country.dialCode} ${numberPart}`;
                      }
                      setPhoneValue(formattedPhone);
                      setValue("phone", formattedPhone, { shouldValidate: true });
                    }}
                    inputClass="!w-full !bg-white !px-14 !py-3 !border !rounded-lg !text-gray-700 !focus:ring-2 !focus:ring-blue-500 !outline-none"
                    containerClass="relative w-full"
                    buttonClass="!bg-white !border-none !absolute !left-3 !top-1/2 !transform !-translate-y-1/2"
                    inputProps={{
                      name: "phone",
                      required: true,
                      placeholder: "Enter your phone number",
                    }}
                  />
                  {phoneError && <p className="text-red-500 text-sm mt-1">{phoneError}</p>}
                </div>
              </>
            )}

            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" },
                })}
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            <div className="relative">
              <label className="block text-gray-700 mb-1">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "Password must be at least 6 characters" },
                })}
                placeholder="Enter your password"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10"
              />
              <div
                className="absolute inset-y-0 right-3 top-6 flex items-center cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5 text-gray-500" />
                ) : (
                  <Eye className="w-5 h-5 text-gray-500" />
                )}
              </div>
              {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
            </div>

            {!isSignUp && (
              <p
                className="text-blue-600 hover:underline cursor-pointer text-sm mt-2"
                onClick={() => navigate("/forgot-password")}
              >
                Forgot Password?
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold"
              disabled={loading}
            >
              {loading ? "Please wait..." : isSignUp ? "Create Account" : "Login"}
            </button>
          </form>

          <p className="text-center text-gray-600 mt-4">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button onClick={toggleForm} className="text-blue-600 hover:underline">
              {isSignUp ? "Login" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
