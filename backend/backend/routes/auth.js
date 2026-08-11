// import express from "express";
// import {
//   allUsers,
//   deleteUser,
//   forgotPassword,
//   getUserDetails,
//   getUserProfile,
//   loginUser,
//   logout,
//   registerUser,
//   resetPassword,
//   updatePassword,
//   updateProfile,
//   updateUser,
//   uploadAvatar,
// } from "../controllers/authControllers.js";
// import { authorizeRoles, isAuthenticatedUser } from "../middlewares/auth.js";
// const router = express.Router();

// router.route("/register").post(registerUser);
// router.route("/login").post(loginUser);
// //router.route("/logout").get(logout);
// router.route("/logout").post(logout);

// router.route("/password/forgot").post(forgotPassword);
// router.route("/password/reset/:token").put(resetPassword);

// //get user profile
// router.route("/me").get(isAuthenticatedUser, getUserProfile);
// router.route("/password/update").put(isAuthenticatedUser, updatePassword);

// //upload avatar
// router.route("/me/upload_avatar").put(isAuthenticatedUser, uploadAvatar);

// //update user profile
// router.route("/me/update").put(isAuthenticatedUser, updateProfile);

// //admin to access all users
// router
//   .route("/admin/users")
//   .get(isAuthenticatedUser, authorizeRoles("admin"), allUsers);

// //admin route to get specific user details
// router
//   .route("/admin/users/:id")
//   .get(isAuthenticatedUser, authorizeRoles("admin"), getUserDetails)
//   .put(isAuthenticatedUser, authorizeRoles("admin"), updateUser)
//   .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteUser);

// export default router;

//---------------------------------------------------------------------------
import express from "express";
import passport from "../config/passport.js";
import {
  googleLoginSuccess,
  allUsers,
  deleteUser,
  forgotPassword,
  getUserDetails,
  getUserProfile,
  loginUser,
  logout,
  registerUser,
  resetPassword,
  updatePassword,
  updateProfile,
  updateUser,
  uploadAvatar,
} from "../controllers/authControllers.js";
import { authorizeRoles, isAuthenticatedUser } from "../middlewares/auth.js";
const router = express.Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);

// Redirect to Google
router.get(
  "/auth/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);

// Google Callback
router.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/login`,
  }),
  googleLoginSuccess,
);
//router.route("/logout").get(logout);
router.route("/logout").post(logout);

router.route("/password/forgot").post(forgotPassword);
router.route("/password/reset/:token").put(resetPassword);

//get user profile
router.route("/me").get(isAuthenticatedUser, getUserProfile);
router.route("/password/update").put(isAuthenticatedUser, updatePassword);

//upload avatar
router.route("/me/upload_avatar").put(isAuthenticatedUser, uploadAvatar);

//update user profile
router.route("/me/update").put(isAuthenticatedUser, updateProfile);

//admin to access all users
router
  .route("/admin/users")
  .get(isAuthenticatedUser, authorizeRoles("admin"), allUsers);

//admin route to get specific user details
router
  .route("/admin/users/:id")
  .get(isAuthenticatedUser, authorizeRoles("admin"), getUserDetails)
  .put(isAuthenticatedUser, authorizeRoles("admin"), updateUser)
  .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteUser);

export default router;
