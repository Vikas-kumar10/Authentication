import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function SignIn() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Handle input
  const HandleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validation
  const validate = () => {
    if (!form.email || !form.password) {
      return "All fields are required";
    }

    if (!form.email.includes("@")) {
      return "Invalid Email";
    }

    if (form.password.length < 6) {
      return "Password must be at least 6 characters";
    }

    return "";
  };

  // Submit
  const HandleSubmit = async (e) => {
    e.preventDefault();

    const ValidationError = validate();
    if (ValidationError) {
      setError(ValidationError);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      console.log("RESPONSE:", res.data);

      // Save token
      localStorage.setItem("token", res.data.token);

      alert("Login Successful ✅");

      // Redirect
      navigate("/dashboard");

    } catch (err) {
      setError(err.response?.data?.message || "Login failed ❌");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-[url('https://images.pexels.com/photos/33017128/pexels-photo-33017128.png')] bg-cover bg-center">
      
      <form
        onSubmit={HandleSubmit}
        className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg w-80"
      >
        <h1 className="text-2xl font-bold text-center mb-6 text-red-500">
          Sign In
        </h1>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">
            {error}
          </p>
        )}

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={form.email}
          onChange={HandleChange}
          className="w-full mb-4 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={form.password}
          onChange={HandleChange}
          className="w-full mb-4 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
        >
          Sign In
        </button>

        {/* Link */}
        <p className="text-center mt-4 text-sm">
          Create account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 hover:underline font-medium"
          >
            Sign Up
          </Link>
        </p>

      </form>
    </div>
  );
}

export default SignIn;