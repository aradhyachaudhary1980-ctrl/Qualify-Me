// Srishti - assigned component
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="QualifyMe home" onClick={closeMenu}>
        <span className="brand-mark">Q</span>
        <span>Qualify<span className="brand-accent">Me</span></span>
      </Link>
      <button 
        className="menu-toggle" 
        aria-label="Toggle navigation menu" 
        aria-expanded={menuOpen}
        onClick={toggleMenu}
      >
        {menuOpen ? '✕' : '☰'}
      </button>
      <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
        <NavLink 
          to="/" 
          end
          className={({ isActive }) => (isActive ? 'active' : '')}
          onClick={closeMenu}
        >
          Home
        </NavLink>
        <NavLink 
          to="/scholarships" 
          className={({ isActive }) => (isActive ? 'active' : '')}
          onClick={closeMenu}
        >
          Scholarships
        </NavLink>
        <NavLink 
          to="/how-it-works" 
          className={({ isActive }) => (isActive ? 'active' : '')}
          onClick={closeMenu}
        >
          How It Works
        </NavLink>
        <NavLink 
          to="/about" 
          className={({ isActive }) => (isActive ? 'active' : '')}
          onClick={closeMenu}
        >
          About
        </NavLink>
        <NavLink 
          to="/eligibility" 
          className={({ isActive }) => `nav-cta ${isActive ? 'active' : ''}`}
          onClick={closeMenu}
        >
          Check Eligibility
        </NavLink>
      </nav>
    </header>
  );
}
