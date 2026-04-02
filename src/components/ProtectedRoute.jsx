import { Navigate } from "react-router-dom";
import { auth } from "../firebase";

function ProtectedRoute({ children, role }) {
  const user = auth.currentUser;
  const storedRole = localStorage.getItem("role");

  if (!user || !storedRole) {
    return <Navigate to="/login" replace />;
  }

  if (role && storedRole !== role) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
