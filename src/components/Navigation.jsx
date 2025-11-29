import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <span className="logo-icon">⚡</span>
          ContentFlow Lite
        </Link>

        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/')}`} onClick={closeMenu}>
            Home
          </Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`} onClick={closeMenu}>
            About
          </Link>
          <Link to="/features" className={`nav-link ${isActive('/features')}`} onClick={closeMenu}>
            Features
          </Link>
          <Link to="/pages" className={`nav-link ${isActive('/pages')}`} onClick={closeMenu}>
            Pages
          </Link>
          <Link to="/contact" className={`nav-link ${isActive('/contact')}`} onClick={closeMenu}>
            Contact
          </Link>
          <Link to="/faq" className={`nav-link ${isActive('/faq')}`} onClick={closeMenu}>
            FAQ
          </Link>
        </div>

        <div className="nav-toggle" onClick={toggleMenu}>
          <span className={`toggle-icon ${isMenuOpen ? 'open' : ''}`}>
            {isMenuOpen ? '✕' : '☰'}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

