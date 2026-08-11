"use client";

import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function PasswordInput({
  label,
  name,
  placeholder,
  value,
  onChange,
  error,
  required = true,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="auth-input-group">
      <label htmlFor={name} className="auth-label">
        {label}
      </label>

      <div className="password-input-wrapper">
        <input
          id={name}
          className={`auth-input ${error ? "input-error" : ""}`}
          type={showPassword ? "text" : "password"}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete="current-password"
          required={required}
        />

        <button
          type="button"
          className="password-toggle"
          onClick={togglePassword}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>

      {error && <p className="input-error-text">{error}</p>}
    </div>
  );
}
