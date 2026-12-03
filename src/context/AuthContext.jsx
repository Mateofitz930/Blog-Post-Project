import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "lab-auth-user";

const accounts = [
  { username: "mateo", password: "blog1234", displayName: "Mateo Cancio-Fitzgerald", email: "mcancio1@charlotte.edu" },
  { username: "guest", password: "guest1234", displayName: "Guest Reader", email: "guest@example.com" }
];

function loadSavedUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadSavedUser);

  function login(username, password) {
    const match = accounts.find(
      (account) => account.username === username.trim().toLowerCase() && account.password === password
    );

    if (!match) {
      return { ok: false, error: "Incorrect username or password." };
    }

    const loggedInUser = { username: match.username, displayName: match.displayName, email: match.email };
    setUser(loggedInUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser));
    } catch {
      /* storage unavailable */
    }
    return { ok: true };
  }

  function logout() {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: user !== null, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return context;
}
