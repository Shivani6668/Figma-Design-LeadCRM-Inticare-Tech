import React from "react";

const LeadCRMIntegration = () => {
  return (
    <section style={styles.container}>
      {/* Heading */}
      <h2 style={styles.heading}>
        Your CRM, Now the Single Source of Truth.
      </h2>

      {/* Subheading/paragraph */}
      <p style={styles.paragraph}>
        Sync complete LinkedIn profiles and use our flexible field mapping to ensure
        every detail, from job history to contact info, populates exactly where you
        need it, creating a perfectly organized CRM automatically.
      </p>

      {/* Hero image */}
      <div style={styles.imageWrapper}>
        <img
          src="//img.leadcrm.io/wp-content/uploads/2025/07/11082644/leadcrm-supported-1536x636.png"
          alt="LeadCRM Supported"
          style={styles.heroImage}
        />
      </div>

      {/* Button */}
      <a
        href="https://dash.leadcrm.io/signup?utm=homepage"
        target="_blank"
        rel="noopener noreferrer"
        style={styles.button}
      >
        Try LeadCRM Now
      </a>

      {/* Optional decorative image */}
      <img
        src="//img.leadcrm.io/wp-content/uploads/2025/07/11124853/comment-icon.webp"
        alt="Comment Icon"
        style={styles.decorativeIcon}
      />
    </section>
  );
};

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    padding: "50px 20px",
    position: "relative",
    background: "#fff",
  },
  heading: {
    color: "#1B1B5A",
    fontSize: "2rem",
    marginBottom: "20px",
  },
  paragraph: {
    color: "#555",
    maxWidth: "700px",
    margin: "0 auto 40px auto",
    lineHeight: "1.6",
  },
  imageWrapper: {
    marginBottom: "40px",
  },
  heroImage: {
    width: "100%",
    maxWidth: "1200px",
    height: "auto",
    borderRadius: "10px",
  },
  button: {
    display: "inline-block",
    backgroundColor: "#A8FF32",
    color: "#000",
    fontWeight: "bold",
    padding: "15px 30px",
    borderRadius: "8px",
    textDecoration: "none",
    transition: "transform 0.2s",
  },
  decorativeIcon: {
    position: "absolute",
    top: "20px",
    left: "20px",
    width: "80px",
    height: "auto",
  },
};

export default LeadCRMIntegration;


