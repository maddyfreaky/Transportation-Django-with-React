import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // If user reaches here, Dashboard will verify auth
  return children;
};

export default ProtectedRoute;
