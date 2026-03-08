import React from "react";
import "@fontsource/poppins";
import { AuthProvider } from "../contexts/AuthContext";
import { Router, useRouter } from "../contexts/RouterContext";
import { useAuth } from "../hooks/useAuth";
import LoginPage from "./LoginPage";
import Layout from "./Layout";
import ProtectedRoute from "../components/ProtectedRoute";

// Main App Component
const SimbahApp = () => {
  const { currentPath } = useRouter();
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      {currentPath === "#/login" || !user ? <LoginPage /> : <Layout />}
    </ProtectedRoute>
  );
};

// App with Providers
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <SimbahApp />
      </Router>
    </AuthProvider>
  );
}
