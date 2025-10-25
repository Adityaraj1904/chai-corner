import React from 'react';
import './Footer.css';
import { FaMugHot } from 'react-icons/fa';
import { FaTwitter, FaInstagram, FaFacebook } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <FaMugHot className="logo-icon" />
          <span className="logo-text">चाय</span>
        </div>
        <p className="footer-quote">
          "Every cup tells a story. Steeped in love."
        </p>
        <div className="footer-nav">
          <a href="#">Home</a>
          <a href="#">Menu</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
        <div className="footer-social">
          <a href="#" aria-label="Facebook"><FaFacebook /></a>
          <a href="#" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" aria-label="Twitter"><FaTwitter /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Chai Website. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;