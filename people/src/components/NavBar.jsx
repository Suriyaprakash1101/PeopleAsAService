import React, { useState } from 'react';
// 💡 IMPORTANT: Import Link from react-router-dom
import { Link } from 'react-router-dom';
import img from '../assets/passLogo-removebg-preview.png';
import '../styles/navStyle.css';

// Icon imports (assuming you've installed react-icons)
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { FaUserCircle } from 'react-icons/fa';

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', link: '/' },
    { name: 'My Service', link: '/myService' },
    { name: 'Get Service', link: '/getService' },
  ];

  // Helper function to toggle the mobile menu state
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    // The main header/navbar container (Navy: #1E3A8A)
    <header className="navbar-container">
      {/* Logo/Branding Part */}
      <div className="logo-part">
        <Link to="/"> 
          <img src={img} alt="Logo" className="logo" />
        </Link>
      </div>

      {/* Navigation Links Part */}
      <nav className={`nav-link-part ${isOpen ? 'open' : ''}`}>
        <ul className="nav-list">
          {navItems.map((item) => (
            // Swapped <a> with <Link>
            <li key={item.name} className="nav-item">
              <Link to={item.link} className="nav-link">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Profile Icon, CTA, and Mobile Menu Button */}
      <div className="utility-section">
        
        {/* Amber CTA Button: "Book Service" (#F59E0B) */}
        <Link to="/book-service" className="cta-button">
          Book Service
        </Link>

        {/* Profile Icon (Primary Blue: #2563EB) */}
        <button className="profile-btn" aria-label="User Profile">
          <FaUserCircle size={24} style={{ color: '#2563EB' }} /> 
        </button>

        {/* Mobile Menu Toggle Button (Primary Blue: #2563EB) */}
        <button className="menu-toggle-btn" onClick={toggleMenu} aria-expanded={isOpen} aria-label="Toggle Navigation Menu">
          {isOpen ? (
            <HiOutlineX size={24} style={{ color: '#2563EB' }} /> // Close Icon
          ) : (
            <HiOutlineMenu size={24} style={{ color: '#2563EB' }} /> // Menu Icon
          )}
        </button>
      </div>

      {/* Optional: Overlay for when the mobile menu is open */}
      {isOpen && <div className="menu-overlay" onClick={toggleMenu}></div>}
    </header>
  );
};

export default NavBar;