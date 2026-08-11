"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDispatch } from "react-redux";

import { FaArrowLeft } from "react-icons/fa";

import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";

import { validateSignup } from "@/utils/validators";
import { register } from "@/services/authApi";
import { setUser } from "@/redux/slices/authSlice";

export default function SignupForm() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateSignup(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);

      const data = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      // Save logged-in user in Redux
      dispatch(setUser(data.user));

      setMessage("Account created successfully!");

      setTimeout(() => {
        router.push("/");
        router.refresh();
      }, 800);
    } catch (error) {
      if (error.response?.data?.message) {
        setMessage(error.response.data.message);

        setErrors({
          email: error.response.data.message,
        });
      } else {
        setMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Link href="/" className="back-home">
        <FaArrowLeft />
        <span>Back to Home</span>
      </Link>

      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthInput
          label="Full Name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />

        <AuthInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />

        <PasswordInput
          label="Password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />

        <PasswordInput
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        {message && (
          <p
            className={
              message === "Account created successfully!"
                ? "success-message"
                : "error-message"
            }
          >
            {message}
          </p>
        )}

        <div className="auth-footer">
          <span>Already have an account? </span>

          <Link href="/login">Login</Link>
        </div>
      </form>
    </>
  );
}
