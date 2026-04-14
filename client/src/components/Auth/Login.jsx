import React, { useState } from "react";
import "../../styles/Login.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.type]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      // 🔐 Save token
      localStorage.setItem("token", res.data.token);

      // 🧑 Save user
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful ✅");

      // 🔄 Redirect
      navigate("/");

    } catch (err) {
      alert("Login Failed ❌");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box slide-down">

        <h2>Welcome Back</h2>
        <p className="subtitle">Login to continue your journey</p>

        <form onSubmit={handleSubmit}>

          <div className="input-box">
            <input type="email" required onChange={handleChange}/>
            <label>Email Address</label>
          </div>

          <div className="input-box">
            <input type="password" required onChange={handleChange}/>
            <label>Password</label>
          </div>

          <button className="auth-btn">Login</button>

        </form>

        <p className="redirect-text">
          Don't have an account? <Link to="/signup">Create Account</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;