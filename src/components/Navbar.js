import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Projects', to: 'projects' },
    { name: 'Contact', to: 'contact' }
  ];

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">
        {/* Logo */}
        <motion.div
          className="logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="logo-text">SD</span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="nav-links">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.to}
              spy
              smooth
              offset={-80}
              duration={500}
              className="nav-link"
              activeClass="active"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Resume Button */}
        <a href="/Shyara_Dharm_Resume.pdf" download>
          <motion.button
            className="btn-glass_resume-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download Resume
          </motion.button>
        </a>

        {/* Mobile Menu Toggle */}
        <div
          className="mobile-menu-icon"
          onClick={() => setMobileMenu(true)}
        >
          <FaBars />
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`mobile-menu ${mobileMenu ? 'active' : ''}`}
        initial={{ opacity: 0, x: '100%' }}
        animate={{ opacity: mobileMenu ? 1 : 0, x: mobileMenu ? 0 : '100%' }}
        transition={{ duration: 0.3 }}
      >
        {/* Close Button */}
        <div
          className="mobile-menu-close"
          onClick={() => setMobileMenu(false)}
        >
          <FaTimes />
        </div>

        {navLinks.map((link, index) => (
          <Link
            key={index}
            to={link.to}
            spy
            smooth
            offset={-80}
            duration={500}
            className="mobile-nav-link"
            onClick={() => setMobileMenu(false)}
          >
            {link.name}
          </Link>
        ))}

        {/* Mobile Resume Button (same style as desktop) */}
        <a href="/Shyara_Dharm_Resume.pdf" download>
          <button className="btn-glass_resume-btn mobile-resume-btn">
            Download Resume
          </button>
        </a>
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;
