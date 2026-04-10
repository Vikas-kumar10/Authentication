import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState({});
  const [serverError, setServerError] = useState("");

  const navigate = useNavigate();

  // Handle Input
  const HandleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validation
  const Validation = () => {
    let newError = {};

    if (!form.name) newError.name = "Name is required";
    if (!form.email) newError.email = "Email is required";
    // if (!form.password) newError.password = "Password is required";
    if (form.password.length < 6) {
      return "Password must be at least 6 characters";
    }


    return newError;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const ValidationError = Validation();
    setError(ValidationError);

    if (Object.keys(ValidationError).length === 0) {
      try {
        const res = await axios.post(
          "http://localhost:5000/api/auth/signup",
          form
        );

        alert(res.data.message);

        // Redirect to login
        navigate("/signin");

      } catch (err) {
        setServerError(
          err.response?.data?.message || "Signup failed ❌"
        );
      }
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-[url('https://images.pexels.com/photos/18430346/pexels-photo-18430346.jpeg')] bg-cover bg-center">
      
      <form
        onSubmit={handleSubmit}
        className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg w-80"
      >
        <h1 className="text-2xl font-bold text-center mb-6">
          Sign Up
        </h1>

        {/* Server Error */}
        {serverError && (
          <p className="text-red-500 text-sm mb-3 text-center">
            {serverError}
          </p>
        )}

        {/* Name */}
        <input
          type="text"
          placeholder="Name here"
          name="name"
          value={form.name}
          onChange={HandleInput}
          className="w-full mb-2 px-3 py-2 border rounded-lg"
        />
        {error.name && (
          <p className="text-red-500 text-sm mb-2">{error.name}</p>
        )}

        {/* Email */}
        <input
          type="email"
          placeholder="Email here"
          name="email"
          value={form.email}
          onChange={HandleInput}
          className="w-full mb-2 px-3 py-2 border rounded-lg"
        />
        {error.email && (
          <p className="text-red-500 text-sm mb-2">{error.email}</p>
        )}

        {/* Password */}
        <input
          type="password"
          placeholder="Password here"
          name="password"
          value={form.password}
          onChange={HandleInput}
          className="w-full mb-2 px-3 py-2 border rounded-lg"
        />
        {error.password && (
          <p className="text-red-500 text-sm mb-2">{error.password}</p>
        )}

        {/* Button */}
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 cursor-pointer">
          Submit
        </button>

        {/* Link */}
        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link
            to="/signin"
            className="text-blue-600 hover:underline font-medium"
          >
            Sign In
          </Link>
        </p>

      </form>
    </div>
  );
}

export default SignUp;