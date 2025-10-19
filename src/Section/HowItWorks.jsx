import React from "react";
import "../css/HowItWorks.css";
import how1 from "../assets/how1.jpg";
import how2 from "../assets/how2.jpg";
import how3 from "../assets/how3.jpg";
import how4 from "../assets/how4.jpg";

const steps = [
  {
    number: 1,
    title: "Install the Extension",
    desc: "Add LeadCRM to Chrome and connect your CRM in 2 minutes—secure and seamless.",
    img: how1,
    alt: "Install Extension",
  },
  {
    number: 2,
    title: "Browse LinkedIn",
    desc: "Use LinkedIn normally, our extension auto-captures data and reveals CRM contacts instantly.",
    img: how2,
    alt: "Browse LinkedIn",
  },
  {
    number: 3,
    title: "Get Enriched Data",
    desc: "Enrich profiles with verified emails, phones, and company data with 95%+ accuracy guaranteed.",
    img: how3,
    alt: "Get Enriched Data",
  },
  {
    number: 4,
    title: "Sync to CRM Instantly",
    desc: "Prospect data syncs to your CRM instantly with history, tracking, and AI-powered insights.",
    img: how4,
    alt: "Sync to CRM",
  },
];

const HowItWorks = () => {
  return (
    <section className="how-it-works">
  
    <h2 className="leadcrm-subtitle">
          Join Thousands of Professionals Using LeadCRM
        </h2>
 <p className="subtitle">
        From setup to success in <strong>4 simple steps</strong>
      </p>
      <div className="steps-row">
        {steps.map((step) => (
          <div className="step-card" key={step.number}>
            <div>
              <div className="step-number">{step.number}</div>
              <div className="step-title">{step.title}</div>
              <div className="step-desc">{step.desc}</div>
            </div>
            <img src={step.img} alt={step.alt} className="step-img" />
          </div>
        ))}
      </div>

      <button className="cta-btn mt-5">Try LeadCRM Now →</button>
    </section>
  );
};

export default HowItWorks;
