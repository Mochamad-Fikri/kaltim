import React, { createContext, useState, useContext } from "react";

// Router Context (simplified version of React Router)
const RouterContext = createContext();

export const Router = ({ children }) => {
  const [currentPath, setCurrentPath] = useState(
    window.location.hash || "#/login"
  );

  const navigate = (path) => {
    setCurrentPath(path);
    window.location.hash = path;
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error("useRouter must be used within Router");
  }
  return context;
};
