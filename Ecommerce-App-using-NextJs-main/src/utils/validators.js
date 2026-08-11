// =========================================
// EMAIL VALIDATION
// =========================================

export const validateEmail = (email = "") => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email.trim());
};

// =========================================
// PASSWORD VALIDATION
// =========================================

export const validatePassword = (password = "") => {
  return password.trim().length >= 6;
};

// =========================================
// PHONE VALIDATION (OPTIONAL)
// =========================================

export const validatePhone = (phone = "") => {
  if (!phone.trim()) return true;

  const phoneRegex = /^[0-9+\-\s()]{7,15}$/;

  return phoneRegex.test(phone.trim());
};

// =========================================
// LOGIN VALIDATION
// =========================================

export const validateLogin = (formData) => {
  const errors = {};

  const email = formData.email?.trim() || "";
  const password = formData.password?.trim() || "";

  // Email
  if (!email) {
    errors.email = "Email is required.";
  } else if (!validateEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }

  // Password
  if (!password) {
    errors.password = "Password is required.";
  } else if (!validatePassword(password)) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
};

// =========================================
// SIGNUP VALIDATION
// =========================================

export const validateSignup = (formData) => {
  const errors = {};

  const firstName = formData.firstName?.trim() || "";
  const lastName = formData.lastName?.trim() || "";
  const email = formData.email?.trim() || "";
  const phone = formData.phone?.trim() || "";
  const password = formData.password?.trim() || "";
  const confirmPassword = formData.confirmPassword?.trim() || "";

  // First Name
  if (!firstName) {
    errors.firstName = "First name is required.";
  } else if (firstName.length < 2) {
    errors.firstName = "First name must be at least 2 characters.";
  }

  // Last Name
  if (!lastName) {
    errors.lastName = "Last name is required.";
  } else if (lastName.length < 2) {
    errors.lastName = "Last name must be at least 2 characters.";
  }

  // Email
  if (!email) {
    errors.email = "Email is required.";
  } else if (!validateEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }

  // Phone (Optional)
  if (phone && !validatePhone(phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  // Password
  if (!password) {
    errors.password = "Password is required.";
  } else if (!validatePassword(password)) {
    errors.password = "Password must be at least 6 characters.";
  }

  // Confirm Password
  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
};

// =========================================
// FORGOT PASSWORD VALIDATION
// =========================================

export const validateForgotPassword = (email = "") => {
  const errors = {};

  const value = email.trim();

  if (!value) {
    errors.email = "Email is required.";
  } else if (!validateEmail(value)) {
    errors.email = "Please enter a valid email address.";
  }

  return errors;
};
