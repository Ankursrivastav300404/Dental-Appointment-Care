import React, { useState } from "react";
import "../styles/AppointmentForm.css";

function AppointmentForm() {

  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment request submitted!");
  };

  return (
    <div className="appointment-container">

      {/* CLINIC DETAILS */}

      <div className="clinic-info">

        <h1>Visit Our Dental Clinic</h1>

        <p className="subtitle">
          We provide professional dental care with modern equipment
          and experienced dentists.
        </p>

        <div className="clinic-details">

          <p>📍 SmilyDay Dental Clinic, Noida ( U.P )</p>
          <p>📞 +91 8287485461</p>
          <p>📧 Omsrivastav1710@gmail.com</p>
          <p>🕒 Mon – Sat : 9AM – 7PM</p>

        </div>

        <button
          className="open-form-btn"
          onClick={() => setShowForm(true)}
        >
          Book Appointment
        </button>

      </div>



      {/* POPUP FORM */}

      {showForm && (

        <div className="popup-overlay">

          <div className="appointment-popup">

            <button
              className="close-btn"
              onClick={() => setShowForm(false)}
            >
              ✕
            </button>

            <h2>Book Your Appointment</h2>

            <form onSubmit={handleSubmit} className="appointment-form">

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />

              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="">Choose Service</option>
                <option>Teeth Cleaning</option>
                <option>Teeth Whitening</option>
                <option>Braces</option>
                <option>Root Canal</option>
                <option>Dental Implants</option>
              </select>

              <textarea
                name="message"
                placeholder="Additional message"
                value={form.message}
                onChange={handleChange}
              ></textarea>

              <button type="submit" className="submit-btn">
                Confirm Appointment
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default AppointmentForm;