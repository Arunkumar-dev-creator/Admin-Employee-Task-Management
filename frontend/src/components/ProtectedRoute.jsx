import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const token =
    role === "admin"
      ? localStorage.getItem("adminToken")
      : localStorage.getItem("employeeToken");

  if (!token) {
    return (
      <Navigate
        to={
          role === "admin"
            ? "/admin/login"
            : "/employee/login"
        }
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;