import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="logo-accent">Xy</span>.Pvt
            </a>
          </div>

          {/* Company Links */}
          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="footer-links">
            <h4>Solutions</h4>
            <ul>
              <li><a href="#home">Web Engineering</a></li>
              <li><a href="#about">Interface Design</a></li>
              <li><a href="#contact">Custom Builds</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-links">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:hello@mybrand.com">hello@mybrand.com</a></li>
              <li><a href="tel:+15552345678">+1 (555) 234-5678</a></li>
              <li>100 Innovation Drive, Suite 400</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} MyBrand Inc. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#home">Privacy Policy</a>
            <a href="#home">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;