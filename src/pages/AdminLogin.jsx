import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        form
      );
      console.log(res.data);
      navigate("/admin-dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      {/* INTERNAL CSS */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(135deg, #667eea, #764ba2);
        }

        .login-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .glass-box {
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(14px);
          border-radius: 18px;
          padding: 40px;
          width: 100%;
          max-width: 380px;
          box-shadow: 0 25px 60px rgba(0,0,0,0.3);
          animation: slideIn 0.8s ease;
          color: #fff;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .title {
          text-align: center;
          font-size: 30px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .subtitle {
          text-align: center;
          font-size: 14px;
          opacity: 0.85;
          margin-bottom: 30px;
        }

        .input {
          width: 100%;
          padding: 12px 14px;
          margin-bottom: 15px;
          border-radius: 10px;
          border: none;
          outline: none;
          font-size: 14px;
        }

        .btn {
          width: 100%;
          padding: 12px;
          border-radius: 30px;
          border: none;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-login {
          background: linear-gradient(135deg, #3b82f6, #1e3a8a);
          color: white;
        }

        .btn-login:hover {
          transform: scale(1.04);
          opacity: 0.95;
        }

        .error {
          background: rgba(255,0,0,0.15);
          padding: 8px;
          border-radius: 8px;
          margin-bottom: 15px;
          font-size: 13px;
          text-align: center;
        }

        .link {
          margin-top: 18px;
          font-size: 14px;
          text-align: center;
          opacity: 0.9;
        }

        .link span {
          color: #bfdbfe;
          cursor: pointer;
          text-decoration: underline;
        }

        .back-btn {
          margin-top: 15px;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.5);
          color: white;
        }

        .back-btn:hover {
          background: rgba(255,255,255,0.2);
        }
      `}</style>

      <div className="login-wrapper">
        <div className="glass-box">
          <h2 className="title">Admin Login</h2>
          <p className="subtitle">Secure access for administrators</p>

          {error && <div className="error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Admin Email"
              className="input"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="input"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn btn-login">
              Login
            </button>
          </form>

          <div className="link">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/admin-register")}>
              Register here
            </span>
          </div>

          <button
            className="btn back-btn"
            onClick={() => navigate("/")}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
