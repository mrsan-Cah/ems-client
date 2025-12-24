import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEmployees, addEmployee, updateEmployee, deleteEmployee } from "../services/api";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: "", username: "", password: "", salary: "" });
  const [editId, setEditId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateEmployee(editId, form);
        setEditId(null);
      } else {
        await addEmployee(form);
      }
      setForm({ name: "", username: "", password: "", salary: "" });
      fetchEmployees();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error saving employee");
    }
  };

  const handleEdit = (emp) => {
    setEditId(emp._id);
    setForm({ name: emp.name, username: emp.username, password: "", salary: emp.salary });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await deleteEmployee(id);
      fetchEmployees();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          background: #f4f7f6;
        }
        .dashboard-wrapper { display: flex; min-height: 100vh; }
        .sidebar {
          width: 220px; background: #0d6efd; color: #fff;
          display: flex; flex-direction: column; padding: 20px;
          transition: all 0.3s ease;
        }
        .sidebar.closed { width: 60px; }
        .sidebar h2 { font-size: 22px; font-weight: bold; margin-bottom: 30px; text-align: center; }
        .sidebar button {
          background: transparent; border: none; color: #fff; padding: 12px 10px;
          text-align: left; cursor: pointer; font-size: 16px; margin-bottom: 10px;
          border-radius: 8px; transition: background 0.3s ease;
        }
        .sidebar button:hover { background: rgba(255,255,255,0.2); }
        .content { flex: 1; padding: 30px; }
        .form-box { background: #fff; padding: 20px; border-radius: 12px; margin-bottom: 30px; box-shadow: 0 10px 25px rgba(0,0,0,0.08); }
        .form-box input { width: 100%; padding: 10px 12px; margin-bottom: 12px; border-radius: 8px; border: 1px solid #ccc; font-size: 14px; }
        .form-box button { padding: 10px 15px; border-radius: 25px; border: none; background: #0d6efd; color: #fff; font-weight: 600; cursor: pointer; transition: all 0.3s ease; }
        .form-box button:hover { opacity: 0.9; }
        table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 10px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.08); }
        th, td { padding: 12px 10px; border-bottom: 1px solid #e0e0e0; text-align: left; }
        th { background: #f5f5f5; }
        td button { padding: 6px 10px; border-radius: 6px; border: none; cursor: pointer; font-size: 13px; }
        .btn-edit { background: #ffc107; color: #fff; }
        .btn-delete { background: #dc3545; color: #fff; margin-left: 5px; }
      `}</style>

      <div className="dashboard-wrapper">
        <div className={`sidebar ${sidebarOpen ? "" : "closed"}`}>
          <h2>EMS Admin</h2>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? "Collapse" : "Expand"}
          </button>
          <button>Dashboard</button>
          <button>Add Employee</button>
          <button onClick={handleLogout}>Logout</button>
        </div>

        <div className="content">
          <h2 className="text-2xl font-semibold mb-4">Employee Management</h2>

          <div className="form-box">
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Employee Name" value={form.name} onChange={handleChange} required />
              <input type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
              <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required={!editId} />
              <input type="number" name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} required />
              <button type="submit">{editId ? "Update Employee" : "Add Employee"}</button>
            </form>
          </div>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Username</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp._id}>
                  <td>{emp.name}</td>
                  <td>{emp.username}</td>
                  <td>{emp.salary}</td>
                  <td>
                    <button className="btn-edit" onClick={() => handleEdit(emp)}>Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(emp._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
