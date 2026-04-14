import React from "react";
import { Link } from "react-router-dom";
import "../../styles/sidebar.css";

function Sidebar({ isOpen, onClose }) {
  return (
    <div className={`sidebar-overlay ${isOpen ? "show" : ""}`}>
      <div className="sidebar">

        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <Link to="/" onClick={onClose}>Home</Link>
        <Link to="/services" onClick={onClose}>Services</Link>
        <Link to="/appointment" onClick={onClose}>Appointment</Link>
        <Link to="/donation" onClick={onClose}>Donation</Link>
        <Link to="/ContactUs" onClick={onClose}>Contact Us</Link>

        <hr />

        <Link to="/login" onClick={onClose}>Login</Link>
        <Link to="/signup" onClick={onClose}>Signup</Link>

      </div>
    </div>
  );
}

export default Sidebar;