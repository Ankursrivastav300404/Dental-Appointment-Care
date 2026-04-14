import React, { useState } from "react";
import "../styles/ContactUs.css";

const ContactUs = () => {

  const [formData,setFormData] = useState({
    name:"",
    email:"",
    phone:"",
    message:""
  });

  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = (e)=>{
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (

    <div className="contact-page">

      {/* HERO */}
      <section className="contact-hero">
        <h1>Contact Our Dental Clinic</h1>
        <p>We are here to help you with your dental care needs.</p>
      </section>


      {/* CONTACT SECTION */}

      <section className="contact-container">

        {/* LEFT SIDE */}

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <div className="contact-cards">

            <div className="contact-card">
              <span>📞</span>
              <div>
                <h4>Phone</h4>
                <p>+91 8287485461</p>
              </div>
            </div>

            <div className="contact-card">
              <span>📧</span>
              <div>
                <h4>Email</h4>
                <p>Omsrivastav1710@gmail.com</p>
              </div>
            </div>

            <div className="contact-card">
              <span>📍</span>
              <div>
                <h4>Location</h4>
                <p>Noida, Uttar Pradesh</p>
              </div>
            </div>

          </div>

        </div>


        {/* RIGHT SIDE FORM */}

        <div className="contact-form">

          <h2>Send a Message</h2>

          <form onSubmit={handleSubmit}>

            <div className="input-field">
              <input
                type="text"
                name="name"
                required
                onChange={handleChange}
              />
              <label>Your Name</label>
            </div>

            <div className="input-field">
              <input
                type="email"
                name="email"
                required
                onChange={handleChange}
              />
              <label>Your Email</label>
            </div>

            <div className="input-field">
              <input
                type="tel"
                name="phone"
                required
                onChange={handleChange}
              />
              <label>Your Phone</label>
            </div>

            <div className="input-field">
              <textarea
                name="message"
                rows="4"
                required
                onChange={handleChange}
              ></textarea>
              <label>Your Message</label>
            </div>

            <button type="submit">Send Message</button>

          </form>

        </div>

      </section>


      {/* GOOGLE MAP */}

      <section className="map-card">

        <iframe
          title="map"
          src="https://maps.google.com/maps?q=noida&t=&z=13&ie=UTF8&iwloc=&output=embed"
        ></iframe>

      </section>


      {/* WHATSAPP BUTTON */}

      <a
        href="https://wa.me/918287485461"
        className="whatsapp-btn"
        target="_blank"
        rel="noreferrer"
      >
        💬
      </a>

    </div>
  );
};

export default ContactUs;