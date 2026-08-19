import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function EmployeeLogin() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const response = await api.post(
        "/auth/employee/login",
        form
      );

      if (response.data.success) {
        // Save employee token
        localStorage.setItem(
          "employeeToken",
          response.data.token
        );

        // Save employee details
        localStorage.setItem(
          "employeeData",
          JSON.stringify(response.data.employee)
        );

        // Save role
        localStorage.setItem(
          "userRole",
          "employee"
        );

        setMessage("Employee login successful!");

        // Go to Employee Dashboard
        navigate("/employee/dashboard");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Employee login failed"
      );
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              Employee Login
            </h2>

            <form onSubmit={handleSubmit}>

              <input
                type="email"
                name="email"
                className="form-control mb-3"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="password"
                name="password"
                className="form-control mb-3"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="btn btn-success w-100"
              >
                Login
              </button>

            </form>

            {message && (
              <div className="alert alert-success mt-3">
                {message}
              </div>
            )}

            {error && (
              <div className="alert alert-danger mt-3">
                {error}
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}

export default EmployeeLogin;