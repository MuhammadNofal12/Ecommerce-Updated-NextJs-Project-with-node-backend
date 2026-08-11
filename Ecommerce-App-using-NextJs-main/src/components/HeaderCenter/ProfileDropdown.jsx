// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { FaUser, FaChevronDown } from "react-icons/fa";

// import { getCurrentUser, logoutUser } from "@/utils/authStorage";

// import "./ProfileDropdown.css";

// export default function ProfileDropdown() {
//   const [user, setUser] = useState(null);
//   const [open, setOpen] = useState(false);

//   const dropdownRef = useRef(null);

//   // Load logged in user
//   useEffect(() => {
//     setUser(getCurrentUser());
//   }, []);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);

//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleLogout = () => {
//     logoutUser();

//     setUser(null);

//     setOpen(false);

//     window.location.reload();
//   };

//   return (
//     <div className="profile-dropdown" ref={dropdownRef}>
//       <button
//         type="button"
//         className="profile-btn"
//         onClick={() => setOpen(!open)}
//       >
//         <FaUser />

//         <FaChevronDown className="profile-arrow" />
//       </button>

//       {open && (
//         <div className="profile-menu">
//           {user ? (
//             <>
//               <div className="profile-header">
//                 <p>Hello,</p>

//                 <h4>{user.firstName}</h4>
//               </div>

//               <Link href="/profile">My Profile</Link>

//               <Link href="/orders">My Orders</Link>

//               <Link href="/wishlist">Wishlist</Link>

//               <button
//                 type="button"
//                 onClick={handleLogout}
//                 className="logout-btn"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link href="/login">Login</Link>

//               <Link href="/signup">Create Account</Link>

//               <Link href="/forgot-password">Forgot Password</Link>
//             </>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useSelector, useDispatch } from "react-redux";

import { logout } from "@/services/authApi";
import { clearUser } from "@/redux/slices/authSlice";

import {
  FaUser,
  FaChevronDown,
  FaUserCircle,
  FaShoppingBag,
  FaHeart,
  FaSignOutAlt,
  FaSignInAlt,
  FaUserPlus,
  FaKey,
} from "react-icons/fa";

import "./ProfileDropdown.css";

export default function ProfileDropdown() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Logout
  const handleLogout = async () => {
    try {
      await logout();

      dispatch(clearUser());

      setOpen(false);

      router.push("/");

      router.refresh();
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <div className="profile-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className="profile-btn"
        onClick={() => setOpen((prev) => !prev)}
      >
        <FaUser />
        <FaChevronDown className="profile-arrow" />
      </button>

      {open && (
        <div className="profile-menu">
          {isAuthenticated ? (
            <>
              <div className="profile-header">
                <p>Hello,</p>

                <h4>{user?.name}</h4>
              </div>

              <Link href="/profile" onClick={() => setOpen(false)}>
                <FaUserCircle />
                <span>My Profile</span>
              </Link>

              <Link href="/orders" onClick={() => setOpen(false)}>
                <FaShoppingBag />
                <span>My Orders</span>
              </Link>

              <Link href="/wishlist" onClick={() => setOpen(false)}>
                <FaHeart />
                <span>Wishlist</span>
              </Link>

              <div className="profile-divider" />

              <button
                type="button"
                className="logout-btn"
                onClick={handleLogout}
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <div className="auth-links">
                <Link
                  href="/login"
                  className="login-link"
                  onClick={() => setOpen(false)}
                >
                  <FaSignInAlt />
                  <span>Login</span>
                </Link>

                <Link
                  href="/signup"
                  className="signup-link"
                  onClick={() => setOpen(false)}
                >
                  <FaUserPlus />
                  <span>Create Account</span>
                </Link>

                <Link href="/forgot-password" onClick={() => setOpen(false)}>
                  <FaKey />
                  <span>Forgot Password</span>
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
