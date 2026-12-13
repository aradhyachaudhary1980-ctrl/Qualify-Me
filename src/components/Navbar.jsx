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

return ( <header className="site-header">
{/* QualifyMe Logo */} <Link
     to="/"
     className="brand"
     aria-label="QualifyMe home"
     onClick={closeMenu}
   > <img
       src="/qualifyme-logo.png"
       alt="QualifyMe"
       className="brand-logo"
     /> </Link>

  {/* Mobile Menu Button */}
  <button
    type="button"
    className="menu-toggle"
    aria-label="Toggle navigation menu"
    aria-expanded={menuOpen}
    onClick={toggleMenu}
  >
    {menuOpen ? '✕' : '☰'}
  </button>

  {/* Navigation Links */}
  <nav
    className={`nav ${menuOpen ? 'open' : ''}`}
    aria-label="Main navigation"
  >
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
      to="/dashboard"
      className={({ isActive }) => (isActive ? 'active' : '')}
      onClick={closeMenu}
    >
      Dashboard
    </NavLink>

    <NavLink
      to="/profile"
      className={({ isActive }) => (isActive ? 'active' : '')}
      onClick={closeMenu}
    >
      Student Profile
    </NavLink>

    <NavLink
      to="/saved"
      className={({ isActive }) => (isActive ? 'active' : '')}
      onClick={closeMenu}
    >
      ❤️ Saved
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
      className={({ isActive }) =>
        `nav-cta ${isActive ? 'active' : ''}`
      }
      onClick={closeMenu}
    >
      Check Eligibility
    </NavLink>
  </nav>
</header>

);
}
