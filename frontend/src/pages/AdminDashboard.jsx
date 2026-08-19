import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api";

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("adminToken");

  // ========================================
  // Fetch Employees
  // ========================================
  const fetchEmployees = async () => {
    try {
      const response = await fetch(`${API_URL}/employees`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        setEmployees(data.data);
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Failed to fetch employees");
    }
  };

  // ========================================
  // Fetch Tasks
  // ========================================
  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        setTasks(data.data);
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Failed to fetch tasks");
    }
  };

  useEffect(() => {
    if (!token) {
      window.location.href = "/admin/login";
      return;
    }

    fetchEmployees();
    fetchTasks();
  }, []);

  // ========================================
  // Approve Employee
  // ========================================
  const approveEmployee = async (id) => {
    try {
      const response = await fetch(
        `${API_URL}/employees/${id}/approve`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setMessage("Employee approved successfully");
        fetchEmployees();
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Failed to approve employee");
    }
  };

  // ========================================
  // Reject Employee
  // ========================================
  const rejectEmployee = async (id) => {
    try {
      const response = await fetch(
        `${API_URL}/employees/${id}/reject`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setMessage("Employee rejected successfully");
        fetchEmployees();
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Failed to reject employee");
    }
  };

  // ========================================
  // Assign Task
  // ========================================
  const assignTask = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!title || !description || !assignedTo) {
      setError("Please fill all task fields");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          assignedTo,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setMessage("Task assigned successfully");

        setTitle("");
        setDescription("");
        setAssignedTo("");

        fetchTasks();
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Failed to assign task");
    }
  };

  // ========================================
  // Logout
  // ========================================
  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("userRole");

    window.location.href = "/admin/login";
  };

  return (
    <div className="container py-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Admin Dashboard</h2>
          <p className="text-muted mb-0">
            Employee & Task Management
          </p>
        </div>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {/* Messages */}
      {message && (
        <div className="alert alert-success">
          {message}
        </div>
      )}

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* Employees */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">

          <h4 className="mb-3">
            Employee Registrations
          </h4>

          <div className="table-responsive">
            <table className="table table-bordered align-middle">

              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Approval</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
                  <tr key={employee._id}>

                    <td>{employee.name}</td>

                    <td>{employee.email}</td>

                    <td>{employee.department}</td>

                    <td>{employee.role}</td>

                    <td>
                      <span className="badge bg-success">
                        {employee.status}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          employee.approvalStatus === "Approved"
                            ? "bg-success"
                            : employee.approvalStatus === "Rejected"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {employee.approvalStatus}
                      </span>
                    </td>

                    <td>
                      {employee.approvalStatus === "Pending" && (
                        <>
                          <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() =>
                              approveEmployee(employee._id)
                            }
                          >
                            Approve
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              rejectEmployee(employee._id)
                            }
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {employee.approvalStatus === "Approved" && (
                        <span className="text-success">
                          Approved
                        </span>
                      )}

                      {employee.approvalStatus === "Rejected" && (
                        <span className="text-danger">
                          Rejected
                        </span>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>
      </div>

      {/* Assign Task */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">

          <h4 className="mb-3">
            Assign Task
          </h4>

          <form onSubmit={assignTask}>

            <div className="mb-3">
              <label className="form-label">
                Task Title
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Description
              </label>

              <textarea
                className="form-control"
                rows="3"
                placeholder="Enter task description"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Assign Employee
              </label>

              <select
                className="form-select"
                value={assignedTo}
                onChange={(e) =>
                  setAssignedTo(e.target.value)
                }
              >
                <option value="">
                  Select Approved Employee
                </option>

                {employees
                  .filter(
                    (employee) =>
                      employee.approvalStatus === "Approved" &&
                      employee.status === "Active"
                  )
                  .map((employee) => (
                    <option
                      key={employee._id}
                      value={employee._id}
                    >
                      {employee.name} - {employee.role}
                    </option>
                  ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
            >
              Assign Task
            </button>

          </form>

        </div>
      </div>

      {/* All Tasks */}
      <div className="card shadow-sm">

        <div className="card-body">

          <h4 className="mb-3">
            All Tasks
          </h4>

          <div className="table-responsive">

            <table className="table table-bordered align-middle">

              <thead className="table-dark">
                <tr>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Employee</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {tasks.map((task) => (
                  <tr key={task._id}>

                    <td>{task.title}</td>

                    <td>{task.description}</td>

                    <td>
                      {task.assignedTo?.name || "Unknown"}
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          task.status === "Completed"
                            ? "bg-success"
                            : task.status === "In Progress"
                            ? "bg-primary"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {task.status}
                      </span>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;