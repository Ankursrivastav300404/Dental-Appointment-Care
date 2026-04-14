import React from "react";
import { Link } from "react-router-dom";
import "../styles/Services.css";

function Services() {
  return (
    <div className="services-page">

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="services-hero">
        <h1>Your Smile, Our Priority</h1>
        <p>Advanced dental care with modern technology & expert doctors.</p>

        <Link to="/appointment" className="hero-btn">Book Your Appointment</Link>
      </section>

      {/* ---------------- OUR SERVICES ---------------- */}
      <section className="service-section">
        <h2 className="section-title">Our Dental Services</h2>
        <div className="service-grid">

          {[
            {
              img: "https://tse2.mm.bing.net/th/id/OIP.ptrN1MZwXbTuSaWBZZ9UTAHaE7",
              title: "Teeth Cleaning",
              desc: "Professional deep cleaning to protect your teeth from decay.",
            },
            {
              img: "https://tse2.mm.bing.net/th/id/OIP.unjWnR7ATPVwQm-C2aWLWAHaE8",
              title: "Teeth Whitening",
              desc: "Get a bright & shiny smile with advanced whitening treatments.",
            },
            {
              img: "https://tse4.mm.bing.net/th/id/OIP.bxQRqo4r-qu7InQjSHiGzgHaE8",
              title: "Braces & Alignment",
              desc: "Perfect alignment solutions for all age groups.",
            },
            {
              img: "https://chestnutdental.com/wp-content/uploads/2024/04/shutterstock_1082441396-min-1024x683.jpg",
              title: "Root Canal Treatment",
              desc: "Painless RCT to save damaged or infected teeth.",
            },
            {
              img: "https://tse2.mm.bing.net/th/id/OIP.Y4G6QM3U-jXNdsAnP8q3tQHaE8",
              title: "Dentures",
              desc: "Natural-looking dentures designed for comfort & durability.",
            },
            {
              img: "https://tse3.mm.bing.net/th/id/OIP.T2lfhzvVZmSUtzQ4C0yNHQHaE8",
              title: "Dental Implants",
              desc: "A permanent tooth replacement solution with strong implants.",
            }
          ].map((srv, index) => (
            <div className="service-card" key={index}>
              <img src={srv.img} alt="" />
              <h3>{srv.title}</h3>
              <p>{srv.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* ---------------- WHY CHOOSE US ---------------- */}
      <section className="why-section">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="why-grid">

          <div className="why-card">
            <h3>✔ Experienced Doctors</h3>
            <p>Our dentists are trained experts with years of experience.</p>
          </div>

          <div className="why-card">
            <h3>✔ Advanced Equipment</h3>
            <p>We use modern & safe technology for high-precision treatment.</p>
          </div>

          <div className="why-card">
            <h3>✔ Affordable Pricing</h3>
            <p>Quality dental care at prices that fit your budget.</p>
          </div>

          <div className="why-card">
            <h3>✔ Zero Pain Treatments</h3>
            <p>Comfortable & painless dental procedure experience.</p>
          </div>

        </div>
      </section>

      {/* ---------------- TREATMENT PROCESS ---------------- */}
      <section className="process-section">
        <h2 className="section-title">Our Treatment Process</h2>

        <div className="process-steps">
          <div className="step">
            <span>1</span>
            <p>Book an appointment</p>
          </div>
          <div className="step">
            <span>2</span>
            <p>Consultation with dentist</p>
          </div>
          <div className="step">
            <span>3</span>
            <p>Treatment planning</p>
          </div>
          <div className="step">
            <span>4</span>
            <p>Easy & painless treatment</p>
          </div>
        </div>
      </section>
      {/* ---------------- DOCTOR SECTION ---------------- */}
<section className="doctor-section">
  <h2 className="section-title">Meet Our Expert Doctors</h2>

  <div className="doctor-card">
    <div className="doctor-photo">
      <img
        src="https://img.freepik.com/premium-photo/portrait-smiling-young-doctor-with-stethoscope-white-coat-medical-concept_763111-41615.jpg"
        alt="Doctor"
      />
    </div>

    <div className="doctor-info">
      <h3>Dr. Riya Verma</h3>
      <p className="doctor-speciality">BDS, MDS — Senior Dental Surgeon</p>

      <ul className="doctor-details">
        <li>✔ 10+ Years of Experience</li>
        <li>✔ Specialist in Root Canal & Cosmetic Dentistry</li>
        <li>✔ Treated 5000+ Happy Patients</li>
        <li>✔ Certified from Delhi Dental Council</li>
      </ul>

      <p className="doctor-bio">
        Dr. Riya Verma is known for her painless dental treatments and 
        friendly nature with patients. Her expertise in modern dental 
        procedures ensures the best care for your smile.
      </p>

      <Link to="/appointment" className="doctor-btn">
        Book Appointment
      </Link>
    </div>
  </div>
</section>

      {/* ---------------- FEEDBACK SECTION ---------------- */}
      <section className="feedback-section">
        <h2 className="section-title">What Our Patients Say</h2>

        <div className="feedback-slider">

          <div className="feedback-card">
            <p>"My treatment was smooth and painless. Highly experienced team!"</p>
            <h4>- Priya Sharma</h4>
          </div>

          <div className="feedback-card">
            <p>"Best clinic in our area. Very neat and hygienic environment."</p>
            <h4>- Mohit Raj</h4>
          </div>

          <div className="feedback-card">
            <p>"My tooth pain is completely gone. I am very satisfied!"</p>
            <h4>- Kavita Yadav</h4>
          </div>

        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
<footer className="footer">
  <div className="footer-container">

    {/* Left Side: Clinic Info */}
    <div className="footer-about">
      <h3>Dental Care Clinic</h3>
      <p>Your smile is our priority. Expert dental treatments with modern technology and gentle care.</p>
    </div>

    {/* Middle: Contact Info */}
    <div className="footer-contact">
      <h4>Contact Us</h4>
      <p>📞 +91 8287485461 </p>
      <p>📍 Noida , Uttar Pradesh</p>
      <p>⏰ Mon–Sat: 9:00 AM – 8:00 PM</p>
    </div>

    {/* Right: Appointment
    <div className="footer-appointment">
      <h4>Book Appointment</h4>
      <p>Ready to improve your smile? Book your visit today!</p>
      <Link to="/appointment" className="footer-btn">Book Now</Link>
    </div> */}

  </div>

  <div className="footer-bottom">
    <p>© {new Date().getFullYear()} Dental Care Clinic | All Rights Reserved</p>
  </div>
</footer>

    </div>
  );
}

export default Services;
