import React, { useState } from "react";
import AdminLogin from "./AdminLogin";
import EmployeeLogin from "./EmployeeLogin";

const Home = () => {
  const [userType, setUserType] = useState("");

  if (userType === "admin") return <AdminLogin />;
  if (userType === "employee") return <EmployeeLogin />;

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: 'Inter', sans-serif;
          background: #f4f6f8;
          color: #1f2937;
        }

        .container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          padding: 20px;
        }

        .hero {
          text-align: center;
          max-width: 800px;
          margin-bottom: 60px;
          animation: fadeIn 1s ease-in-out;
        }

        .hero h1 {
          font-size: 52px;
          font-weight: 700;
          margin-bottom: 12px;
          color: #0d47a1;
        }

        .hero p {
          font-size: 18px;
          color: #374151;
          margin-bottom: 30px;
        }

        .button-group {
          display: flex;
          gap: 25px;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 60px;
        }

        .btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 18px 36px;
          font-size: 18px;
          font-weight: 600;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          color: white;
        }

        .btn-admin {
          background: linear-gradient(135deg, #2563eb, #1e40af);
        }
        .btn-admin:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.25);
        }

        .btn-employee {
          background: linear-gradient(135deg, #16a34a, #15803d);
        }
        .btn-employee:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.25);
        }

        .section {
          background: #fff;
          padding: 40px 30px;
          border-radius: 16px;
          box-shadow: 0 12px 25px rgba(0,0,0,0.08);
          max-width: 900px;
          margin-bottom: 50px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .section:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }

        .section h2 {
          font-size: 28px;
          margin-bottom: 18px;
          color: #0d47a1;
        }

        .section p {
          font-size: 16px;
          line-height: 1.8;
          color: #4b5563;
        }

        .contact-info {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          font-size: 15px;
        }

        .contact-info p {
          margin: 0;
          color: #374151;
        }

        .footer {
          width: 100%;
          text-align: center;
          padding: 20px 10px;
          background: linear-gradient(90deg, #2563eb, #16a34a);
          color: white;
          border-radius: 12px;
          font-size: 14px;
          margin-top: 30px;
        }

        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 640px) {
          .btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      <div className="container">
        <div className="hero">
          <h1>Employee Management System</h1>
          <p>
            Securely manage employees, salaries, and personal information with ease. 
            Admins can manage records, and employees can view their details anytime.
          </p>
        </div>

        <div className="button-group">
          <button className="btn btn-admin" onClick={() => setUserType("admin")}>
            Admin Login
          </button>
          <button className="btn btn-employee" onClick={() => setUserType("employee")}>
            Employee Login
          </button>
        </div>

        <div className="section">
          <h2>About EMS</h2>
          <p>
            EMS provides a streamlined platform to manage employee data efficiently. 
            Keep track of employee details, salaries, and activities in a secure and organized manner.
          </p>
        </div>

        <div className="section">
          <h2>Contact Us</h2>
          <div className="contact-info">
            <p><b>Email:</b> support@ems.com</p>
            <p><b>Phone:</b> +91 90000 00000</p>
            <p><b>Location:</b> Chennai, India</p>
            <p><b>Website:</b> www.ems.com</p>
          </div>
        </div>

        <div className="footer">
          © 2025 Employee Management System. All rights reserved.
        </div>
      </div>
    </>
  );
};

export default Home;
