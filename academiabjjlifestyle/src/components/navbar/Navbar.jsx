import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../data/Data';
import './Navbar.css';



const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(prevState => !prevState);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
      <nav className="navbar"  aria-label="Main navigation">
        <div className='navbar-logo'>
            <NavLink to="/" onClick={closeMenu}>
              <p>Academia BJJ Lifestyle</p>
            </NavLink>
        </div>
        
              {/* Navigation Menu */}
              <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}
                role="menuitem"
                aria-hidden={!isMenuOpen}>
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <NavLink 
                      to={item.path} 
                      className={({ isActive }) => isActive ? 'new-btn active' : 'new-btn'}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            
            {/* Hamburger Menu Button */}
            <button 
              className={`hamburger ${isMenuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
      </nav>
  );
};

export default Navbar;
