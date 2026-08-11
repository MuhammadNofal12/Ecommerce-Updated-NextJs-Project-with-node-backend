import API from "./api";

export const login = async (email, password) => {
  const { data } = await API.post("/login", {
    email,
    password,
  });

  return data;
};

export const register = async (userData) => {
  const { data } = await API.post("/register", userData);

  return data;
};

export const getMe = async () => {
  const { data } = await API.get("/me");
  return data;
};

export const logout = async () => {
  const { data } = await API.post("/logout");
  return data;
};

export const forgotPassword = async (email) => {
  const { data } = await API.post("/password/forgot", {
    email,
  });

  return data;
};

export const resetPassword = async (token, password, confirmPassword) => {
  const { data } = await API.put(`/password/reset/${token}`, {
    password,
    confirmPassword,
  });

  return data;
};
