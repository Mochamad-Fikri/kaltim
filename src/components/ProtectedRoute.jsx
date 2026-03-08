import React from "react";
import { useAuth } from "../hooks/useAuth";
import { useRouter } from "../contexts/RouterContext";
import LoginPage from "../pages/LoginPage";
import Layout from "../pages/Layout";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  const { currentPath } = useRouter();

  if (!user && currentPath !== "#/login") {
    return <LoginPage />;
  }

  if (user && currentPath === "#/login") {
    return <Layout />;
  }

  return children;
};

export default ProtectedRoute;
