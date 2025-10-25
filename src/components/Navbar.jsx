import React, { useState } from "react";
import "./Navbar.css";
import { FaMugHot, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <FaMugHot className="logo-icon" />
        <span className="logo-text">चाय</span>
      </div>

      <div className="nav-desktop-wrapper">
        <ul className="nav-links">
          <li>Home</li>
          <li>Menu</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
        <button className="cta-btn">Order Now</button>
      </div>

      <div className="menu-icon" onClick={toggleMobileMenu}>
        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={isMobileMenuOpen ? "nav-links-mobile active" : "nav-links-mobile"}>
        <li>Home</li>
        <li>Menu</li>
        <li>About</li>
        <li>Contact</li>
        <li><button className="cta-btn">Order Now</button></li>
      </ul>
    </nav>
  );
};

export default Navbar;