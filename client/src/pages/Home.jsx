import "../styles/home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="hero">

        <div className="hero-left">

          <h1>Your Smile, Our Priority</h1>

          <p>
            Professional dental care with modern equipment and experienced doctors.
            Bringing comfort and confidence to your smile every day.
          </p>

          <div className="hero-buttons">

            <Link to="/appointment">
              <button className="btn-primary">Book Appointment</button>
            </Link>

            <Link to="/ContactUs">
              <button className="btn-outline">Contact Us</button>
            </Link>

          </div>

        </div>

        <div className="hero-right">
          <img
            src="https://img.freepik.com/premium-photo/smile-dentistry-dentist-dental-smiling-blue-child-tooth-hygiene-care-generative-ai_163305-189657.jpg"
            alt="Dental Care"
            className="hero-image"
          />
        </div>

      </section>

      {/* ---------------- SERVICES SECTION ---------------- */}
      <section className="services">

        <h2>Our Dental Services</h2>

        <div className="service-cards">

          <div className="card">
            <Link to="/services" className="cards-text">
              <img src="https://tse2.mm.bing.net/th/id/OIP.ptrN1MZwXbTuSaWBZZ9UTAHaE7?pid=Api&P=0&h=180" alt="Cleaning" />
              <h3>Teeth Cleaning</h3>
              <p>Professional cleaning for a healthy and bright smile.</p>
            </Link>
          </div>

          <div className="card">
            <Link to="/services" className="cards-text">
              <img src="https://tse2.mm.bing.net/th/id/OIP.unjWnR7ATPVwQm-C2aWLWAHaE8?pid=Api&P=0&h=180" alt="Whitening" />
              <h3>Teeth Whitening</h3>
              <p>Make your smile shine with our safe whitening treatment.</p>
            </Link>
          </div>

          <div className="card">
            <Link to="/services" className="cards-text">
              <img src="https://tse4.mm.bing.net/th/id/OIP.bxQRqo4r-qu7InQjSHiGzgHaE8?pid=Api&P=0&h=180" alt="Braces" />
              <h3>Braces & Alignment</h3>
              <p>Perfect alignment solutions for kids and adults.</p>
            </Link>
          </div>

        </div>

      </section>

      {/* ---------------- WHY US ---------------- */}
      <section className="why-us">

        <h2>Why Choose SmilyDay?</h2>

        <div className="why-list">
          <div className="why-box">✔ Experienced Doctors</div>
          <div className="why-box">✔ Modern Technology</div>
          <div className="why-box">✔ Affordable Treatment</div>
          <div className="why-box">✔ Friendly Staff</div>
        </div>

      </section>

      {/* ---------------- STATS SECTION ---------------- */}
      <section className="stats">

        <div className="stat-box">
          <h3>10,000+</h3>
          <p>Happy Patients</p>
        </div>

        <div className="stat-box">
          <h3>25+</h3>
          <p>Years Experience</p>
        </div>

        <div className="stat-box">
          <h3>100+</h3>
          <p>Dental Procedures</p>
        </div>

      </section>

      {/* ---------------- CTA SECTION ---------------- */}
      <section className="cta">

        <h2>Ready for a Perfect Smile?</h2>

        <p>
          Book your appointment today and experience premium dental care.
        </p>
{/* 
        <Link to="/appointment" className="btn-primary cta-btn">
          Make Appointment
        </Link> */}

      </section>

    </div>
  );
}

export default Home;