import React from "react";
import "../css/Footer.css";
import logo from "../assets/LeadCRM.webp";
import { FaFacebook,FaLinkedin ,FaInstagram,FaEnvelope ,FaPhone ,FaQuestionCircle ,FaChrome  } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-row">
        {/* Left Section - Logo & Social */}
        <div className="footer-column logo-column">
          <div className="logo-wrap">
            <img src={logo} alt="LeadCRM Logo" className="logo-img" />
          </div>
          <p>LeadCRM is LinkedIn integration tool for your CRM.</p>

          <div className="social-icons">
            <a href="#"><FaFacebook/></a>
            <a href="#"><BsTwitterX /></a>
            <a href="#"><FaLinkedin /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>

        {/* Integrations */}
        <div className="footer-column">
          <h3>Integrations</h3>
          <ul>
            <li>HubSpot</li>
            <li>Salesforce</li>
            <li>Pipedrive</li>
            <li>
              Close.io <span className="coming-soon">Coming Soon</span>
            </li>
            <li>
              Insightly <span className="coming-soon">Coming Soon</span>
            </li>
          </ul>
        </div>

        {/* Alternative */}
        <div className="footer-column">
          <h3>Alternative</h3>
          <ul>
            <li>Surfe VS LeadCRM</li>
            <li>Linkmatch Alternative</li>
          </ul>
        </div>

        {/* Legal */}
        <div className="footer-column">
          <h3>Legal</h3>
          <ul>
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-column contact-column">
          <h3>Contact Us</h3>
          <p><FaEnvelope /> support@leadcrm.io</p>
          <p><FaPhone /> +1 231-538-7466</p>
          <p><FaQuestionCircle /> Help Center</p>

          <div className="chrome-badge">
            <p>Available in</p>
            <div className="chrome-btn">
              <FaChrome className="chrome-icon" />
              <span>Chrome</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="disclaimer">
          Disclaimer: LeadCRM is not endorsed or certified by LinkedIn. All LinkedIn™ logos and trademarks displayed on this tool are property of LinkedIn. LeadCRM is distributed AS IS. Your use of LeadCRM is at your own risk.
        </p>
        <hr />
        <p className="copyright">
          Copyright © 2025 LeadCRM. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
