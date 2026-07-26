import React from 'react'
import './footer.css';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

const Footer = () => {
  return (
      <footer className='footer-container'>
          <div className="footer-grid">
            <div className="footer-details">
              <h3>Contact Details</h3>
              <p>+44 7549 966379</p>
              <p> academiabjjlifestyle@outlook.com</p>
            </div>
            <div className="footer-details">
              <h3>Quick Links</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/classes">Classes</Link></li>
                <li><Link to="/affiliations">Affiliations</Link></li>
              </ul>
            </div>
            <div className="footer-details">
              <h3>Location</h3>
              <p>Unit 3 Bennet Street</p>
              <p>Ardwick, Manchester, M12 5AQ</p>
            </div>
          </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Academia BJJ Lifestyle. All rights reserved.</p>
        </div>
        <div className="footer-designer">
          <p>Web Designed by <a href="#">Gan_Gumi</a></p> 
        </div>
      </footer>
  )
}

export default Footer