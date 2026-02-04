import { Navigate } from "react-router-dom";

function ProtectedRole({ children, allowedRoles }) {
  const roles = JSON.parse(localStorage.getItem("roles") || "[]");

  const hasAccess = roles.some((role) => allowedRoles.includes(role.name));

  if (!hasAccess) {
    return <Navigate to="/404" replace />;
  }

  return children;
}

export default ProtectedRole;
