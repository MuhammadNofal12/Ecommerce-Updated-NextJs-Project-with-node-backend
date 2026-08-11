"use client";

import { useState } from "react";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

import AuthInput from "./AuthInput";

import { validateForgotPassword } from "@/utils/validators";
import { forgotPassword } from "@/services/authApi";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState({});

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setEmail(e.target.value);

    setErrors({});

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setMessage("");

    const validationErrors = validateForgotPassword(email);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);

      const data = await forgotPassword(email);

      setMessage(data.message || "Password reset email sent successfully.");

      setEmail("");
    } catch (error) {
      if (error.response?.data?.message) {
        setErrors({
          email: error.response.data.message,
        });

        setMessage(error.response.data.message);
      } else {
        setMessage("Unable to send password reset email.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Back Button */}

      <Link href="/" className="back-home">
        <FaArrowLeft />
        <span>Back to Home</span>
      </Link>

      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={handleChange}
          error={errors.email}
        />

        <button className="auth-btn" type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        {message && (
          <p
            className={
              message.toLowerCase().includes("sent")
                ? "success-message"
                : "error-message"
            }
          >
            {message}
          </p>
        )}

        <div className="auth-footer">
          <span>Remember your password? </span>

          <Link href="/login">Login</Link>
        </div>
      </form>
    </>
  );
}
