import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EmployeeLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    try {
      const res = await axios.post(
        "http://localhost:5000/api/employee/login",
        { username, password }
      );

      localStorage.setItem("employee", JSON.stringify(res.data.employee));
      navigate("/employee-dashboard");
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
          background: linear-gradient(135deg, #43e97b, #38f9d7);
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
          color: #fff;
          animation: slideIn 0.8s ease;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .title {
          text-align: center;
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .subtitle {
          text-align: center;
          font-size: 14px;
          opacity: 0.85;
          margin-bottom: 25px;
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
          background: linear-gradient(135deg, #06b6d4, #0ea5e9);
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

        .back-btn {
          margin-top: 15px;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.5);
          color: white;
          width: 100%;
        }

        .back-btn:hover {
          background: rgba(255,255,255,0.2);
        }
      `}</style>

      <div className="login-wrapper">
        <div className="glass-box">
          <h2 className="title">Employee Login</h2>
          <p className="subtitle">Enter your credentials</p>

          {error && <div className="error">{error}</div>}

          <input
            type="text"
            placeholder="Username"
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin} className="btn btn-login">
            Login
          </button>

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

export default EmployeeLogin;
