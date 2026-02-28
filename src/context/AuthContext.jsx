"use client";
import { createContext, useContext, useState } from "react";
import { setAccessToken as setApiAccessToken } from "@/services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);

  const login = (token) => {
    setAccessToken(token);       // React state
    setApiAccessToken(token);    // Axios interceptor
    console.log("Logged in token:", token);
  };

  const logout = () => {
    setAccessToken(null);
    setApiAccessToken(null);
  };

  return (
    <AuthContext.Provider value={{ accessToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);