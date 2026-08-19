import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api";

function EmployeeDashboard() {
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("employeeToken");
  const employeeData = JSON.parse(
    localStorage.getItem("employeeData") || "{}"
  );

  const employeeId = employeeData.id;

  // ========================================
  // Fetch Employee Tasks
  // ========================================
  const fetchTasks = async () => {
    try {
      const response = await fetch(
        `${API_URL}/tasks/employee/${employeeId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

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
    if (!token || !employeeId) {
      window.location.href = "/employee/login";
      return;
    }

    fetchTasks();
  }, []);

  // ========================================
  // Update Task Status
  // ========================================
  const updateStatus = async (taskId, status) => {
    try {
      setMessage("");
      setError("");

      const response = await fetch(
        `${API_URL}/tasks/${taskId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setMessage("Task status updated successfully");
        fetchTasks();
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Failed to update task status");
    }
  };

  // ========================================
  // Logout
  // ========================================
  const logout = () => {
    localStorage.removeItem("employeeToken");
    localStorage.removeItem("employeeData");
    localStorage.removeItem("userRole");

    window.location.href = "/employee/login";
  };

  return (
    <div className="container py-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Employee Dashboard</h2>

          <p className="text-muted mb-0">
            Welcome, {employeeData.name}
          </p>
        </div>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {/* Success Message */}
      {message && (
        <div className="alert alert-success">
          {message}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* Employee Details */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">

          <h4 className="mb-3">
            My Details
          </h4>

          <div className="row">

            <div className="col-md-4 mb-2">
              <strong>Name:</strong>{" "}
              {employeeData.name}
            </div>

            <div className="col-md-4 mb-2">
              <strong>Email:</strong>{" "}
              {employeeData.email}
            </div>

            <div className="col-md-4 mb-2">
              <strong>Department:</strong>{" "}
              {employeeData.department}
            </div>

            <div className="col-md-4 mb-2">
              <strong>Role:</strong>{" "}
              {employeeData.role}
            </div>

            <div className="col-md-4 mb-2">
              <strong>Approval:</strong>{" "}
              <span className="badge bg-success">
                Approved
              </span>
            </div>

          </div>

        </div>
      </div>

      {/* Tasks */}
      <div className="card shadow-sm">

        <div className="card-body">

          <h4 className="mb-3">
            My Assigned Tasks
          </h4>

          {tasks.length === 0 ? (
            <div className="alert alert-info">
              No tasks assigned yet.
            </div>
          ) : (
            <div className="table-responsive">

              <table className="table table-bordered align-middle">

                <thead className="table-dark">
                  <tr>
                    <th>Task</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Update Status</th>
                  </tr>
                </thead>

                <tbody>

                  {tasks.map((task) => (
                    <tr key={task._id}>

                      <td>
                        <strong>
                          {task.title}
                        </strong>
                      </td>

                      <td>
                        {task.description}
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

                      <td>
                        <select
                          className="form-select"
                          value={task.status}
                          onChange={(e) =>
                            updateStatus(
                              task._id,
                              e.target.value
                            )
                          }
                        >
                          <option value="Pending">
                            Pending
                          </option>

                          <option value="In Progress">
                            In Progress
                          </option>

                          <option value="Completed">
                            Completed
                          </option>
                        </select>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default EmployeeDashboard;
