import React from "react";
import "../../styles/contactModal.css";

function ContactModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        
        <button className="close-btn" onClick={onClose}>×</button>

        <h2 className="modal-title">Contact Us</h2>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="tel" placeholder="Contact Number" required />
          <input type="email" placeholder="Email Address" required />
          <textarea placeholder="Message / Comments" rows="4" required></textarea>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>

      </div>
    </div>
  );
}

export default ContactModal;
