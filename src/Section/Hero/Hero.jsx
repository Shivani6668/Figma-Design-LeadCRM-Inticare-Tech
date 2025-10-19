import React from "react";
import "../../css/Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="badge">🚀 Thousands of Professionals using LeadCRM</div>
      <h1>
        LinkedIn CRM Integration<br />
        Capture, Sync and Enrich in <span>Both Ways</span>
      </h1>
      <p>
        Automatically sync LinkedIn prospects to your CRM and overlay existing CRM contacts 
        on LinkedIn profiles. Complete bi-directional integration with HubSpot, Salesforce, and Pipedrive.
      </p>

      <div className="integrations">
        <div className="integration-box">
          Works with
          <div className="logos">
            <img
              src="https://tse4.mm.bing.net/th/id/OIP.LI2mDsag3EqGXgjEPMAXuAHaHa?cb=12ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Hubspot"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/906/906343.png"
              alt="Pipedrive"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg"
              alt="Salesforce"
            />
          </div>
        </div>
      </div>

      <div className="actions">
        <div className="rating">⭐⭐⭐⭐⭐ <strong>5/5</strong></div>
        <div className="rating">⭐⭐⭐⭐⭐ <strong>5/5</strong></div>
      </div>

      <div className="actions">
        <a href="#" className="chrome-badge">Available in Chrome Web Store</a>
        <a href="#" className="trial-btn">Get a Free Trial Now!</a>
      </div>
    </section>
  );
};

export default Hero;
