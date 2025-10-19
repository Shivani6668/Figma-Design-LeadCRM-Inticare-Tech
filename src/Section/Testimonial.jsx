import React from "react";
import "../css/Testimonials.css";

const testimonialsData = [
  {
    quote:
      "Reliable Data Sync! I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
    name: "David Fincher",
    platform: "On Capterra",
    image: "https://i.pravatar.cc/40?img=12",
    rating: 5,
  },
  {
    quote:
      "My experience with LeadCRM has been excellent. It streamlined my workflow, improved lead tracking, and made follow-ups more efficient. Highly recommend it for reliable lead management!",
    name: "Lillian Williams",
    platform: "On Capterra",
    image: "https://i.pravatar.cc/40?img=5",
    rating: 5,
  },
  {
    quote:
      "Reliable Data Sync! I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
    name: "Michael",
    platform: "On Capterra",
    image: "https://i.pravatar.cc/40?img=9",
    rating: 5,
  },
];

const Testimonial= () => {
  return (
    <section className="testimonials-section">
      <h2>What people are saying about LeadCRM</h2>
      <div className="testimonials-container">
        {testimonialsData.map((item, index) => (
          <div key={index} className="testimonial-card">
            <p className="quote">“{item.quote}”</p>
            <div className="rating">
              {Array.from({ length: item.rating }).map((_, i) => (
                <span key={i}>⭐</span>
              ))}
            </div>
            <div className="user">
              <img src={item.image} alt={item.name} />
              <div className="user-info">
                <strong>{item.name}</strong>
                <small>{item.platform}</small>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="nav-buttons">
        <button>&larr;</button>
        <button>&rarr;</button>
      </div>
    </section>
  );
};

export default Testimonial;
