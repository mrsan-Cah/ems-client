import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const adminLogin = (data) => axios.post(`${API_URL}/auth/admin/login`, data);
export const sendOtp = (data) => axios.post(`${API_URL}/auth/employee/login`, data);
export const verifyOtp = (data) => axios.post(`${API_URL}/auth/employee/verify`, data);

export const getEmployees = (token) =>
  axios.get(`${API_URL}/admin/employees`, { headers: { Authorization: `Bearer ${token}` } });
export const addEmployee = (data, token) =>
  axios.post(`${API_URL}/admin/employees`, data, { headers: { Authorization: `Bearer ${token}` } });
export const updateEmployee = (id, data, token) =>
  axios.put(`${API_URL}/admin/employees/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });
export const deleteEmployee = (id, token) =>
  axios.delete(`${API_URL}/admin/employees/${id}`, { headers: { Authorization: `Bearer ${token}` } });

export const getEmployeeDashboard = (token) =>
  axios.get(`${API_URL}/employee/dashboard`, { headers: { Authorization: `Bearer ${token}` } });
