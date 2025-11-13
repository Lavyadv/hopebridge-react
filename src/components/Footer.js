import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-brand">HopeBridge</h3>
          <p>Every child deserves a chance. Join us in supporting education, nutrition, and care for children in need.</p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="LinkedIn">💼</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/programmes">Programmes</Link></li>
            <li><Link to="/donate">Donate</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Get Involved</h4>
          <ul className="footer-links">
            <li><Link to="/volunteer">Volunteer</Link></li>
            <li><Link to="/campaign">Start Campaign</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>📧 info@hopebridge.org</li>
            <li>📞 +1 (555) 123-4567</li>
            <li>📍 123 Hope Street, Care City</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© HopeBridge {new Date().getFullYear()} • All rights reserved</p>
        <p className="footer-tagline">Making a difference, one child at a time</p>
      </div>
    </footer>
  );
}

export default Footer;
