import React, { createContext, useState } from "react";

// AuthContext untuk mengelola state authentication
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Check if user is already logged in (from memory state)
    const savedUser = sessionStorage.getItem("eamal_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock authentication - in real app, this would be an API call
      if (email === "admin@eamal.com" && password === "admin123") {
        const userData = {
          id: 1,
          name: "EAMAL Admin",
          email: email,
          role: "administrator",
        };
        setUser(userData);
        sessionStorage.setItem("eamal_user", JSON.stringify(userData));
        return { success: true };
      } else {
        return { success: false, error: "Email atau password salah" };
      }
    } catch (error) {
      return { success: false, error: "Terjadi kesalahan sistem" };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("eamal_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
