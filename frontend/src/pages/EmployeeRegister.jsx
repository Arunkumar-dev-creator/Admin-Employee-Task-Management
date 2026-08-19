import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function EmployeeRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    role: "",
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
      await api.post("/employees", form);

      setMessage(
        "Registration successful. Wait for admin approval."
      );

      setTimeout(() => {
        navigate("/employee/login");
      }, 1500);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Registration failed"
      );
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">
              Employee Registration
            </h2>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                className="form-control mb-3"
                placeholder="Full Name"
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                className="form-control mb-3"
                placeholder="Email"
                onChange={handleChange}
                required
              />

              <input
                name="phone"
                className="form-control mb-3"
                placeholder="Phone"
                onChange={handleChange}
                required
              />

              <input
                name="department"
                className="form-control mb-3"
                placeholder="Department"
                onChange={handleChange}
                required
              />

              <input
                name="role"
                className="form-control mb-3"
                placeholder="Role"
                onChange={handleChange}
                required
              />

              <input
                type="password"
                name="password"
                className="form-control mb-3"
                placeholder="Password"
                onChange={handleChange}
                required
              />

              <button className="btn btn-dark w-100">
                Register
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

export default EmployeeRegister;