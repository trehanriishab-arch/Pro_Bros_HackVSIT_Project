// src/context/AuthContext.jsx

import { createContext, useContext, useEffect, useState } from "react";
import { currentUser, login as authLogin, logout as authLogout } from "../utils/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user when app starts
  useEffect(() => {
    const existingUser = currentUser();

    if (existingUser) {
      setUser(existingUser);
    }
  }, []);

  // Login / Create Account
  const login = (email, password) => {
    const result = authLogin(email, password);

    if (result.success) {
      setUser(currentUser());
    }

    return result;
  };

  // Logout
  const logout = () => {
    authLogout();
    setUser(null);
  };

  // Refresh current user after profile/task updates
  const refreshUser = () => {
    setUser(currentUser());
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        refreshUser,
        isLoggedIn: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);