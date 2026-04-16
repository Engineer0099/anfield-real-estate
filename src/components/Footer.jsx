import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-icon">A</span>
            <span className="logo-text">Anfield Real Estate</span>
          </div>
          <p className="footer-tagline">
            Connecting landlords and tenants in a secure, professional, and seamless environment.
          </p>
        </div>
        
        <div className="footer-links-grid">
          <div className="footer-column">
            <h4>Platform</h4>
            <a href="#">Browse Rentals</a>
            <a href="#">List a Property</a>
            <a href="#">Pricing</a>
          </div>
          <div className="footer-column">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Contact</a>
            <a href="#">Careers</a>
          </div>
          <div className="footer-column">
            <h4>Legal</h4>
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Anfield Real Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
