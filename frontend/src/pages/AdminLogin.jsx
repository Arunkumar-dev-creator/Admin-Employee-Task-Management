import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminLogin() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/admin/login", form);

      localStorage.setItem("adminToken", response.data.token);

      setMessage("Admin login successful!");

      navigate("/admin/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Admin login failed"
      );
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Admin Login</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                className="form-control mb-3"
                placeholder="Admin Email"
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

              <button className="btn btn-primary w-100">
                Login
              </button>
            </form>

            {message && (
              <p className="text-center mt-3">{message}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;