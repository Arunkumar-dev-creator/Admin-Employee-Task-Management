import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import AdminLogin from "./pages/AdminLogin";
import EmployeeLogin from "./pages/EmployeeLogin";
import EmployeeRegister from "./pages/EmployeeRegister";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ==============================
            Default
        ============================== */}
        <Route
          path="/"
          element={
            <Navigate
              to="/admin/login"
              replace
            />
          }
        />

        {/* ==============================
            Admin Login
        ============================== */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* ==============================
            Admin Dashboard - Protected
        ============================== */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ==============================
            Employee Register
        ============================== */}
        <Route
          path="/employee/register"
          element={<EmployeeRegister />}
        />

        {/* ==============================
            Employee Login
        ============================== */}
        <Route
          path="/employee/login"
          element={<EmployeeLogin />}
        />

        {/* ==============================
            Employee Dashboard - Protected
        ============================== */}
        <Route
          path="/employee/dashboard"
          element={
            <ProtectedRoute role="employee">
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

        {/* ==============================
            Unknown URL
        ============================== */}
        <Route
          path="*"
          element={
            <Navigate
              to="/admin/login"
              replace
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
