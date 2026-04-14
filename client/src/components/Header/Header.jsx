import React, { useState } from "react";
import "../../styles/header.css";
import Sidebar from "../Sidebar/Sidebar";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const openSidebar = () => {
    setSidebarOpen(true);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login"); // better than reload
  };

  return (
    <>
      <header className="main-header">
        <div className="header-left">
          <button className="sidebar-btn" onClick={openSidebar}>
            ☰
          </button>

          <Link to="/" className="logo-text">
            SmilyDay
          </Link>
        </div>

        {/* MIDDLE MENU */}
        <nav className="header-middle">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/appointment">Appointment Form</Link>
          <Link to="/donation">Donation</Link>
          <Link to="/ContactUs">Contact Us</Link>
        </nav>

        {/* RIGHT SIDE BUTTONS */}
        <div className="header-right">

          {user ? (
            <>
              <span className="user-name">Hi, {user.name}</span>

              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="login-btn">Login</button>
              </Link>

              <Link to="/signup">
                <button className="signup-btn">Signup</button>
              </Link>
            </>
          )}

        </div>
      </header>

      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
    </>
  );
}

export default Header;