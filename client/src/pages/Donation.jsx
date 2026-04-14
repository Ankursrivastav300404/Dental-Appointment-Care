import React, { useState } from "react";
import "../styles/Donation.css";
import QR from "../Pic/My-QR.jpg";

function Donation() {

  const [selectedAmount, setSelectedAmount] = useState(null);
  const [showQR, setShowQR] = useState(false);

  const amounts = [100, 500, 1000, 2000];

  const handleDonate = (amt) => {
    setSelectedAmount(amt);
    setShowQR(true);
  };

  return (
    <div className="donation-page">

      {/* HERO */}
      <section className="donation-hero">
        <h1>Support Someone’s Smile Today</h1>
        <p>Your small contribution can help someone get better dental care.</p>
      </section>

      {/* DONATION */}
      <section className="payment-section">

        <h2>Support With Donation ❤️</h2>
        <p>Select an amount to donate</p>

        <div className="donation-cards">

          {amounts.map((amt, index) => (
            <div className="donation-card" key={index}>
              <h3>₹{amt}</h3>
              <button onClick={() => handleDonate(amt)}>
                Donate
              </button>
            </div>
          ))}

        </div>

        {/* CUSTOM */}
        <div className="custom-donation">

          <input
            type="number"
            placeholder="Enter custom amount"
            onChange={(e) => setSelectedAmount(e.target.value)}
          />

          <button onClick={() => setShowQR(true)}>
            Donate
          </button>

        </div>

      </section>


      {/* ✅ FIXED POPUP */}
      {showQR && (
        <div className="qr-overlay" onClick={() => setShowQR(false)}>

          <div
            className="qr-box"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-btn"
              onClick={() => setShowQR(false)}
            >
              ✕
            </button>

            <h3>Pay ₹{selectedAmount}</h3>

            <img src={QR} alt="QR Code" />

            <p>Scan & Pay using UPI</p>

          </div>

        </div>
      )}

    </div>
  );
}

export default Donation;