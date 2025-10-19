
import React from "react";
import "../../css/Navbar.css";
import logo from "../../assets/LeadCRM.webp"; 
const Navbar = () => {
 return (
    <header className="navbar">
      <div className="logo">
        <img src={logo} alt="LeadCRM Logo" className="logo-img" />
      </div>

      <nav>
        <ul>
          <li><a href="#">Product ▾</a></li>
          <li><a href="#">Pricing</a></li>
          <li><a href="#">Resources ▾</a></li>
          <li><a href="#">Company ▾</a></li>
        </ul>
      </nav>

      <div className="nav-buttons">
        <button className="btn">Get Your Free Account</button>
        <button className="login-btn">Login</button>
      </div>
    </header>
  );
};

export default Navbar;
