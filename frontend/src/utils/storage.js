// src/utils/storage.js

const USERS_KEY = "sustainedu_users";
const CURRENT_USER_KEY = "sustainedu_current_user";

// ---------- Internal Helpers ----------

const loadUsers = () => {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : {};
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// ---------- User Functions ----------

// Check if user already exists
export const userExists = (email) => {
  const users = loadUsers();
  return !!users[email];
};

// Create a brand new user
export const createUser = (email, password) => {
  const users = loadUsers();

  users[email] = {
    email,
    password,

    profile: {
      name: "",
      age: "",
      college: "",
      bio: "",
      goal: "",
      skills: [],
      avatar: ""
    },

    finance: {
      income: 0,
      expenses: [],
      savings: 0
    },

    investments: [],

    learning: [],

    tasks: [],

    createdAt: new Date().toISOString()
  };

  saveUsers(users);
};

// Get complete user object
export const getUser = (email) => {
  const users = loadUsers();
  return users[email] || null;
};

// Update user
export const updateUser = (email, updatedData) => {
  const users = loadUsers();

  if (!users[email]) return;

  users[email] = updatedData;

  saveUsers(users);
};

// ---------- Current Logged In User ----------

export const setCurrentUser = (email) => {
  localStorage.setItem(CURRENT_USER_KEY, email);
};

export const getCurrentUserEmail = () => {
  return localStorage.getItem(CURRENT_USER_KEY);
};

export const getCurrentUser = () => {
  const email = getCurrentUserEmail();

  if (!email) return null;

  return getUser(email);
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};
export const getCurrentUserEmail = () => {
  return localStorage.getItem("sustainedu_current_user");
};