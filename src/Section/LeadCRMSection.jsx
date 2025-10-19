import React from "react";
import "../css/LeadCRMSection.css";
import crmImage from "../assets/crmsection.png"; // adjust path as needed

const LeadCRMSection = () => {
  return (
    <section className="leadcrm-section">
      <div className="leadcrm-container">
        <h2 className="leadcrm-subtitle">
          Join Thousands of Professionals Using LeadCRM
        </h2>
     

       

        <div className="leadcrm-image-container">
          <img src={crmImage} alt="LeadCRM Dashboard" className="leadcrm-image" />
        </div>

        <button className="leadcrm-btn">Get Started Today →</button>
      </div>
    </section>
  );
};

export default LeadCRMSection;
