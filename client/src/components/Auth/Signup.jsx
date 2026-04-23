import React, { useState } from "react";
import "../../styles/Signup.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        form
      );

      alert(res.data.message || "Signup Successful ✅");

      navigate("/login");

    } catch (err) {
      console.log(err);
      alert("Signup Failed ❌");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box slide-up">

        <h2>Create Account</h2>
        <p className="subtitle">Join SmilyDay today</p>

        <form onSubmit={handleSubmit}>

          <div className="input-box">
            <input 
              type="text" 
              name="name"
              required 
              onChange={handleChange}
            />
            <label>Full Name</label>
          </div>

          <div className="input-box">
            <input 
              type="email" 
              name="email"
              required 
              onChange={handleChange}
            />
            <label>Email Address</label>
          </div>

          <div className="input-box">
            <input 
              type="password" 
              name="password"
              required 
              onChange={handleChange}
            />
            <label>Password</label>
          </div>

          <button className="auth-btn">Signup</button>

        </form>

        <p className="redirect-text">
          Already have an account? <Link to="/login">Login here</Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;