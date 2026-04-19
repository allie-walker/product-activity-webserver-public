import React, { createContext, useContext, useState, useEffect } from "react";
import { API_URL } from "../config/api";

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if token exists in localStorage on mount and verify it's still valid
  useEffect(() => {
    const verifyStoredToken = async () => {
      const storedToken = localStorage.getItem("authToken");
      const storedEmail = localStorage.getItem("userEmail");
      
      if (storedToken) {
        try {
          // Verify token with backend
          const response = await fetch(`${API_URL}/auth/verify`, {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${storedToken}`,
            },
          });
          
          if (response.ok) {
            // Token is valid, restore login state
            setToken(storedToken);
            setEmail(storedEmail);
            setIsLoggedIn(true);
          } else {
            // Token is invalid or expired, clear auth state
            localStorage.removeItem("authToken");
            localStorage.removeItem("userEmail");
            setToken(null);
            setEmail(null);
            setIsLoggedIn(false);
          }
        } catch (error) {
          // Network error or verification failed, clear auth state to be safe
          console.error("Token verification failed:", error);
          localStorage.removeItem("authToken");
          localStorage.removeItem("userEmail");
          setToken(null);
          setEmail(null);
          setIsLoggedIn(false);
        }
      }
      setLoading(false);
    };
    
    verifyStoredToken();
  }, []);

  async function signup(email, password) {
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      localStorage.setItem("authToken", data.token);
      localStorage.setItem("userEmail", data.email);
      setToken(data.token);
      setEmail(data.email);
      setIsLoggedIn(true);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async function login(email, password) {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      localStorage.setItem("authToken", data.token);
      localStorage.setItem("userEmail", data.email);
      setToken(data.token);
      setEmail(data.email);
      setIsLoggedIn(true);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  function logout() {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userEmail");
    setToken(null);
    setEmail(null);
    setIsLoggedIn(false);
  }

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        email,
        token,
        loading,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
