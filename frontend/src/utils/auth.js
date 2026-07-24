// src/utils/auth.js

import {
  userExists,
  createUser,
  getUser,
  setCurrentUser,
  logoutUser,
  getCurrentUser,
} from "./storage";

// Login or Create Account
export const login = (email, password) => {
  email = email.trim().toLowerCase();

  // First-time user → create account
  if (!userExists(email)) {
    createUser(email, password);
    setCurrentUser(email);

    return {
      success: true,
      isNewUser: true,
      message: "Account created successfully!",
    };
  }

  // Existing user
  const user = getUser(email);

  if (user.password !== password) {
    return {
      success: false,
      message: "Incorrect password.",
    };
  }

  // Password correct
  setCurrentUser(email);

  return {
    success: true,
    isNewUser: false,
    message: "Login successful!",
  };
};

// Logout
export const logout = () => {
  logoutUser();
};

// Check if someone is already logged in
export const isLoggedIn = () => {
  return getCurrentUser() !== null;
};

// Get logged-in user's data
export const currentUser = () => {
  return getCurrentUser();
};