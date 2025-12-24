import React, { useEffect, useState } from "react";
import { getEmployees } from "../services/api";

const EmployeeDashboard = () => {
  const [employee, setEmployee] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const emp = JSON.parse(localStorage.getItem("employee"));
    setEmployee(emp);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("employee");
    window.location.href = "/";
  };

  if (!employee) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          background: #f4f7f6;
        }
        .dashboard-wrapper {
          display: flex;
          min-height: 100vh;
        }
        .sidebar {
          width: 220px;
          background: #198754;
          color: #fff;
          display: flex;
          flex-direction: column;
          padding: 20px;
          transition: all 0.3s ease;
        }
        .sidebar.closed {
          width: 60px;
        }
        .sidebar h2 {
          font-size: 22px;
          font-weight: bold;
          margin-bottom: 30px;
          text-align: center;
        }
        .sidebar button {
          background: transparent;
          border: none;
          color: #fff;
          padding: 12px 10px;
          text-align: left;
          cursor: pointer;
          font-size: 16px;
          margin-bottom: 10px;
          border-radius: 8px;
          transition: background 0.3s ease;
        }
        .sidebar button:hover {
          background: rgba(255,255,255,0.2);
        }
        .content {
          flex: 1;
          padding: 30px;
        }
        .card {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          max-width: 500px;
        }
        .card h3 {
          margin-bottom: 12px;
        }
        .card p {
          margin-bottom: 8px;
        }
        .btn-logout {
          padding: 10px 15px;
          border-radius: 25px;
          border: none;
          background: #dc3545;
          color: #fff;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 20px;
        }
        .btn-logout:hover {
          opacity: 0.9;
        }
      `}</style>

      <div className="dashboard-wrapper">
        {/* Sidebar */}
        <div className={`sidebar ${sidebarOpen ? "" : "closed"}`}>
          <h2>EMS Employee</h2>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? "Collapse" : "Expand"}
          </button>
          <button>Dashboard</button>
          <button onClick={handleLogout}>Logout</button>
        </div>

        {/* Main Content */}
        <div className="content">
          <h2 className="text-2xl font-semibold mb-4">Welcome, {employee.name}</h2>

          <div className="card">
            <h3>Employee Details</h3>
            <p><strong>Name:</strong> {employee.name}</p>
            <p><strong>Username:</strong> {employee.username}</p>
            <p><strong>Salary:</strong> ${employee.salary}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeDashboard;
