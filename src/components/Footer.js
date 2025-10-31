import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <i className="fas fa-taxi"></i>
              <span>Book A Taxi</span>
            </div>
            <p>Your trusted transportation partner providing safe, reliable, and comfortable rides.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li><Link to="/services">City Rides</Link></li>
              <li><Link to="/services">Airport Transfer</Link></li>
              <li><Link to="/services">Corporate Travel</Link></li>
              <li><Link to="/services">Long Distance</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-info">
              <p>
                <i className="fas fa-phone"></i> 
                <a href="tel:+15551234567">+1 (555) 123-4567</a>
              </p>
              <p>
                <i className="fas fa-envelope"></i> 
                <a href="mailto:info@bookatasi.com">info@bookatasi.com</a>
              </p>
              <p>
                <i className="fas fa-map-marker-alt"></i> 
                123 Transportation St, City, State 12345
              </p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Book A Taxi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;