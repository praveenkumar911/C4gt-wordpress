import React, { useState, useEffect } from 'react';
import './Navbar.css';

const navItems = [
  { label: 'Home', href: '/' },
  {
    label: 'Initiatives',
    href: '#',
    submenu: [
      {
        label: 'Dedicated Mentoring Program',
        href: '/dedicated-mentoring-program/',
        submenu: [
          { label: 'DMP 2025 – Impact Report', href: '/dedicated-mentoring-program-2025-impact-report/' },
          { label: 'DMP 2024 – Impact Report', href: '/dedicated-mentoring-program-2024-impact-report/' }
        ]
      },
      { label: 'C4GT Hub', href: '/c4gt-hubs/' },
      {
        label: 'Open Community',
        href: '/community-program-projects/',
        submenu: [
          { label: 'Workshops', href: '/workshops/' }
        ]
      },
      { label: 'Campus Leaders Program', href: '/campus-leaders-program/' }
    ]
  },
  {
    label: 'Community',
    href: '#',
    submenu: [
      {
        label: 'Organisations',
        href: '#',
        submenu: [
          { label: 'How to Join', href: '/how-to-join/' }
        ]
      },
      { label: 'Contributors', href: '/contributors/' },
      { label: 'Angel Mentors', href: '/angel-mentors/' }
    ]
  },
  {
    label: 'Knowledge Assets',
    href: '/knowledge-assets/',
    submenu: [
      { label: 'Product Directory', href: '/product-directory/' },
      { label: 'DPG SCoRe 2025', href: '/dpg_score2025/' }
    ]
  },
  {
    label: 'Connect',
    href: '#',
    submenu: [
      { label: 'Events', href: '/events/' },
      { label: 'Blogs', href: '/blog/' },
      { label: 'Contact Us', href: '/contact-us/' }
    ]
  }
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);

  // Handle sticky header on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleMobileDropdown = (index) => {
    if (activeMobileDropdown === index) {
      setActiveMobileDropdown(null);
    } else {
      setActiveMobileDropdown(index);
    }
  };

  const renderNavLinks = (items, isMobile = false, level = 0) => {
    return (
      <ul className={`nav-menu ${isMobile ? 'mobile-menu' : ''} level-${level}`}>
        {items.map((item, index) => (
          <li key={index} className={`nav-item ${item.submenu ? 'has-dropdown' : ''}`}>
            <div className="nav-link-wrapper">
              <a href={item.href} className="nav-link">
                {item.label}
              </a>
              {item.submenu && isMobile && (
                <button
                  className="mobile-dropdown-toggle"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMobileDropdown(`${level}-${index}`);
                  }}
                >
                  {activeMobileDropdown === `${level}-${index}` ? '−' : '+'}
                </button>
              )}
            </div>

            {/* Desktop & Mobile Submenu Rendering */}
            {item.submenu && (
              <div className={`dropdown-container ${activeMobileDropdown === `${level}-${index}` ? 'open' : ''}`}>
                {renderNavLinks(item.submenu, isMobile, level + 1)}
              </div>
            )}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <>
      <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">

          {/* Logo */}
          <div className="navbar-logo">
            <a href="https://codeforgoodtech.in/">
              <img
                src="http://codeforgoodtech.in/wp-content/uploads/2026/01/cropped-new-header-logo.png"
                alt="Code for Good Tech Logo"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="navbar-desktop-nav">
            {renderNavLinks(navItems)}
          </nav>

          {/* CTA Button & Hamburger */}
          <div className="navbar-actions">
            <a href="https://pl-app.iiit.ac.in/c4gt/signup" target="_blank" rel="noreferrer" className="navbar-btn">
              Join the Community
            </a>

            <button
              className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
              onClick={toggleMobileMenu}
              aria-label="Toggle Menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-nav-overlay ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-sidebar">
          <div className="mobile-nav-header">
            <img
              src="http://codeforgoodtech.in/wp-content/uploads/2026/01/cropped-new-header-logo.png"
              alt="Logo"
              className="mobile-logo"
            />
            <button className="close-btn" onClick={toggleMobileMenu}>✕</button>
          </div>
          <nav className="mobile-nav-links">
            {renderNavLinks(navItems, true)}
          </nav>
        </div>
        <div className="mobile-nav-backdrop" onClick={toggleMobileMenu}></div>
      </div>
    </>
  );
};

export default Navbar;