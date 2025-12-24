import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import AdminRegister from "./pages/AdminRegister";
import AdminLogin from "./pages/AdminLogin";
import EmployeeLogin from "./pages/EmployeeLogin";

const App = () => (
  <Router>
    <Routes>
      {/* Home page */}
      <Route path="/" element={<Home />} />

      {/* Admin routes */}
      <Route path="/admin-register" element={<AdminRegister />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />

      {/* Employee routes */}
      <Route path="/employee-login" element={<EmployeeLogin />} />
      <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
    </Routes>
  </Router>
);

export default App;
