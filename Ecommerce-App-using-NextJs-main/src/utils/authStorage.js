// =========================================
// DEFAULT DUMMY USER
// =========================================

const DEFAULT_USER = {
  id: 1,
  firstName: "Muhammad",
  lastName: "Nofal",
  email: "nofal@example.com",
  phone: "",
  password: "123456",
};

// =========================================
// STORAGE KEYS
// =========================================

const CURRENT_USER_KEY = "currentUser";
const REGISTERED_USERS_KEY = "registeredUsers";

// =========================================
// GET ALL USERS
// =========================================

const getUsers = () => {
  if (typeof window === "undefined") return [];

  const users = localStorage.getItem(REGISTERED_USERS_KEY);

  if (users) {
    return JSON.parse(users);
  }

  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify([DEFAULT_USER]));

  return [DEFAULT_USER];
};

// =========================================
// SAVE USERS
// =========================================

const saveUsers = (users) => {
  if (typeof window === "undefined") return;

  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
};

// =========================================
// REGISTER USER
// =========================================

export const registerUser = (userData) => {
  const users = getUsers();

  const email = userData.email.trim().toLowerCase();

  const emailExists = users.some((user) => user.email.toLowerCase() === email);

  if (emailExists) {
    return {
      success: false,
      message: "Email already exists.",
    };
  }

  const newUser = {
    id: Date.now(),

    firstName: userData.firstName.trim(),

    lastName: userData.lastName.trim(),

    email,

    phone: userData.phone?.trim() || "",

    password: userData.password,
  };

  users.push(newUser);

  saveUsers(users);

  return {
    success: true,
    message: "Registration successful.",
  };
};

// =========================================
// LOGIN USER
// =========================================

export const loginUser = ({ email, password }) => {
  const users = getUsers();

  const foundUser = users.find(
    (user) =>
      user.email.toLowerCase() === email.trim().toLowerCase() &&
      user.password === password,
  );

  if (!foundUser) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  const currentUser = {
    id: foundUser.id,

    firstName: foundUser.firstName,

    lastName: foundUser.lastName,

    name: `${foundUser.firstName} ${foundUser.lastName}`,

    email: foundUser.email,

    phone: foundUser.phone || "",
  };

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));

  return {
    success: true,
    user: currentUser,
  };
};

// =========================================
// LOGOUT USER
// =========================================

export const logoutUser = () => {
  if (typeof window === "undefined") return;

  localStorage.removeItem(CURRENT_USER_KEY);
};

// =========================================
// GET CURRENT USER
// =========================================

export const getCurrentUser = () => {
  if (typeof window === "undefined") return null;

  const user = localStorage.getItem(CURRENT_USER_KEY);

  return user ? JSON.parse(user) : null;
};

// =========================================
// CHECK LOGIN STATUS
// =========================================

export const isLoggedIn = () => {
  if (typeof window === "undefined") return false;

  return !!localStorage.getItem(CURRENT_USER_KEY);
};

// =========================================
// FIND USER BY EMAIL
// =========================================

export const findUserByEmail = (email) => {
  const users = getUsers();

  return (
    users.find(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase(),
    ) || null
  );
};

// =========================================
// UPDATE USER PROFILE
// =========================================

export const updateUser = (updatedData) => {
  const users = getUsers();

  const index = users.findIndex((user) => user.id === updatedData.id);

  if (index === -1) {
    return {
      success: false,
      message: "User not found.",
    };
  }

  users[index] = {
    ...users[index],
    ...updatedData,
  };

  saveUsers(users);

  const currentUser = {
    id: users[index].id,

    firstName: users[index].firstName,

    lastName: users[index].lastName,

    name: `${users[index].firstName} ${users[index].lastName}`,

    email: users[index].email,

    phone: users[index].phone,
  };

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));

  return {
    success: true,
    user: currentUser,
  };
};

// =========================================
// CHANGE PASSWORD
// =========================================

export const changePassword = (email, currentPassword, newPassword) => {
  const users = getUsers();

  const index = users.findIndex(
    (user) => user.email.toLowerCase() === email.trim().toLowerCase(),
  );

  if (index === -1) {
    return {
      success: false,
      message: "User not found.",
    };
  }

  if (users[index].password !== currentPassword) {
    return {
      success: false,
      message: "Current password is incorrect.",
    };
  }

  users[index].password = newPassword;

  saveUsers(users);

  return {
    success: true,
    message: "Password updated successfully.",
  };
};

// =========================================
// RESET PASSWORD
// =========================================

export const resetPassword = (email, newPassword) => {
  const users = getUsers();

  const index = users.findIndex(
    (user) => user.email.toLowerCase() === email.trim().toLowerCase(),
  );

  if (index === -1) {
    return {
      success: false,
      message: "No account found with this email.",
    };
  }

  users[index].password = newPassword;

  saveUsers(users);

  return {
    success: true,
    message: "Password reset successfully.",
  };
};

// =========================================
// GET REGISTERED USERS
// =========================================

export const getRegisteredUsers = () => {
  return getUsers();
};
