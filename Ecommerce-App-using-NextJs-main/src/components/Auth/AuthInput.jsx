"use client";

export default function AuthInput({
  label,
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  error,
  required = true,
}) {
  return (
    <div className="auth-input-group">
      <label htmlFor={name} className="auth-label">
        {label}
      </label>

      <input
        id={name}
        className={`auth-input ${error ? "input-error" : ""}`}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={name}
        required={required}
      />

      {error && <p className="input-error-text">{error}</p>}
    </div>
  );
}
