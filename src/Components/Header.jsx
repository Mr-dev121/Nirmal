import React, { useState } from 'react';
import logoIcon from '../favicon.png';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-container">
        {/* Left Side: Icon + Brand Text */}
        <a href="#home" className="logo" onClick={closeMenu}>
          <img
            src={logoIcon}
            alt="MyBrand icon"
            className="logo-img"
          />
          <span>
            <span className="logo-accent">Xy</span>.Pvt
          </span>
        </a>

        {/* Mobile Hamburger Button */}
        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
        

        {/* Navigation Links */}
        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li><a href="#home" onClick={closeMenu}>Home</a></li>
            <li><a href="#features" onClick={closeMenu}>Features</a></li>
            <li><a href="#about" onClick={closeMenu}>About</a></li>
            <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
          </ul>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Get Started
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;