'use client';

import React from 'react';

interface NavbarProps {
  name: string;
  isMenuOpen: boolean;
  toggleMenu: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ name, isMenuOpen, toggleMenu }) => {
  const initials = name.split(' ').map(n => n[0]).join('');

  return (
    <header className="header-container">
      <div className="header-content">
        <div className="logo-section">
          <h1 className="logo-text">{initials}</h1>
          <div className="logo-divider"></div>
          <a href="#" aria-label="Home">
            <img src="/assets/images/img_subtract.svg" alt="Logo icon" className="logo-icon" />
          </a>
        </div>
        
        <button className="hamburger" aria-label="Menu" onClick={toggleMenu}>☰</button>
        
        <nav className="nav-menu" role="menubar" style={{ display: isMenuOpen ? 'flex' : '' }}>
          <button role="menuitem">Home</button>
          <button role="menuitem">Work</button>
          <button role="menuitem">About</button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;