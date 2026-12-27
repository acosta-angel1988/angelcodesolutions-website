import { memo } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaEnvelope,
  FaMapMarkerAlt
} from "react-icons/fa";

import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-section">
          <h2>AngelCode Solutions</h2>

          <p>
            Delivering innovative websites, custom applications,
            and reliable software solutions designed to help
            businesses grow.
          </p>

          <div className="social-icons">

            <a href="https://github.com/acosta-angel1988" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>

            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebook />
            </a>

            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>

          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/documents/services.pdf" target="_blank" rel="noopener noreferrer">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact Us</a>

        </div>

        {/* Services */}
        <div className="footer-section">
          <h3>Our Services</h3>

          <p>Web Development</p>
          <p>Custom Software Development</p>
          <p>Mobile Applications</p>
          <p>Website Maintenance</p>
          <p>API Integration</p>
        </div>

        {/* Contact Information */}
        <div className="footer-section">
          <h3>Contact Us</h3>

          <p>
            <FaMapMarkerAlt />
            San Antonio, Texas
          </p>

          <a href="mailto:angel.acost88@gmail.com">
            <FaEnvelope />
            angel.acost88@gmail.com
          </a>

          <p>Let's build something great together.</p>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} AngelCode Solutions.
          All rights reserved.
        </p>
      </div>

    </footer>
  );
};

export default memo(Footer);