    import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../api/axios";

const PublicRoute = ({ children }) => {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    api.get("/me/")
      .then(() => setAuth(true))
      .catch(() => setAuth(false));
  }, []);

  if (auth === null) return null;

  // If logged in → redirect to dashboard
  if (auth) {
    return <Navigate to="/dashboard" replace />;
  }

  // Not logged in → allow login page
  return children;
};

export default PublicRoute;
