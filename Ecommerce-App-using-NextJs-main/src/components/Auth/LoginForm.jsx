// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { FaArrowLeft } from "react-icons/fa";

// import AuthInput from "./AuthInput";
// import PasswordInput from "./PasswordInput";

// import { validateLogin } from "@/utils/validators";
// // import { loginUser } from "@/utils/authStorage";
// import { login } from "@/services/authApi";

// export default function LoginForm() {
//   const router = useRouter();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     remember: false,
//   });

//   const [errors, setErrors] = useState({});
//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     const { name, value, checked, type } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));

//     // Clear field error
//     setErrors((prev) => ({
//       ...prev,
//       [name]: "",
//     }));

//     // Clear global message
//     setMessage("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const validationErrors = validateLogin(formData);

//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     try {
//       await login(formData.email, formData.password);

//       setMessage("Login Successful!");

//       setTimeout(() => {
//         router.push("/");
//         router.refresh();
//       }, 800);
//     } catch (error) {
//       setMessage(error.response?.data?.message || "Invalid email or password.");
//     }
//   };
//   return (
//     <>
//       {/* Back Button */}
//       <Link href="/" className="back-home">
//         <FaArrowLeft />
//         <span>Back to Home</span>
//       </Link>

//       <form className="login-form" onSubmit={handleSubmit}>
//         <AuthInput
//           label="Email Address"
//           type="email"
//           name="email"
//           placeholder="Enter your email"
//           value={formData.email}
//           onChange={handleChange}
//           error={errors.email}
//         />

//         <PasswordInput
//           label="Password"
//           name="password"
//           placeholder="Enter your password"
//           value={formData.password}
//           onChange={handleChange}
//           error={errors.password}
//         />

//         <div className="login-options">
//           <label className="remember-me">
//             <input
//               type="checkbox"
//               name="remember"
//               checked={formData.remember}
//               onChange={handleChange}
//             />

//             <span>Remember Me</span>
//           </label>

//           <Link href="/forgot-password" className="forgot-password">
//             Forgot Password?
//           </Link>
//         </div>

//         <button type="submit" className="auth-btn">
//           Login
//         </button>

//         {message && (
//           <p
//             className={
//               message === "Login Successful!"
//                 ? "success-message"
//                 : "error-message"
//             }
//           >
//             {message}
//           </p>
//         )}

//         <div className="auth-divider">
//           <span>OR</span>
//         </div>

//         <button type="button" className="google-btn">
//           Continue with Google
//         </button>

//         <p className="signup-link">
//           Don't have an account? <Link href="/signup">Sign Up</Link>
//         </p>
//       </form>
//     </>
//   );
// }

"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { googleLogin } from "@/services/authApi";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { FaArrowLeft } from "react-icons/fa";

import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";

import { validateLogin } from "@/utils/validators";
import { login } from "@/services/authApi";
import { setUser } from "@/redux/slices/authSlice";

export default function LoginForm() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:4000/api/v1/auth/google";
  };

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateLogin(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);

      const data = await login(formData.email, formData.password);

      // Save logged-in user in Redux
      dispatch(setUser(data.user));

      setMessage("Login Successful!");

      router.push("/");
      router.refresh();
    } catch (error) {
      setMessage(
        error?.response?.data?.message || "Invalid email or password.",
      );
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

      <form className="login-form" onSubmit={handleSubmit}>
        <AuthInput
          label="Email Address"
          type="email"
          name="email"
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

        <div className="login-options">
          <label className="remember-me">
            <input
              type="checkbox"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
            />
            <span>Remember Me</span>
          </label>

          <Link href="/forgot-password" className="forgot-password">
            Forgot Password?
          </Link>
        </div>

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && (
          <p
            className={
              message === "Login Successful!"
                ? "success-message"
                : "error-message"
            }
          >
            {message}
          </p>
        )}

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <button
          type="button"
          className="google-btn"
          onClick={handleGoogleLogin}
        >
          Continue with Google
        </button>

        <p className="signup-link">
          Don't have an account? <Link href="/signup">Sign Up</Link>
        </p>
      </form>
    </>
  );
}
