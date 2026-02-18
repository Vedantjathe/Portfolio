import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      href: 'https://github.com/vedantjathe',
      label: 'GitHub',
    },
    {
      icon: <FaLinkedin />,
      href: 'https://www.linkedin.com/in/vedant-jathe-a80343197/',
      label: 'LinkedIn',
    },
    {
      icon: <FaEnvelope />,
      href: 'mailto:vedant.jathe7@gmail.com',
      label: 'Email',
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-text">Vedant</span>
              <span className="logo-dot">.</span>
            </div>
            <p className="footer-description">
              Full Stack Developer passionate about building amazing web applications 
              with React, Node.js, and modern technologies.
            </p>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Contact Info</h4>
            <ul className="footer-contact">
              <li>
                <strong>Email:</strong>
                <a href="mailto:vedant.jathe7@gmail.com">vedant.jathe7@gmail.com</a>
              </li>
              <li>
                <strong>Phone:</strong>
                <a href="tel:+918329933925">+91 8329933925</a>
              </li>
              <li>
                <strong>Location:</strong>
                <span>Hyderabad, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Vedant Jathe. All rights reserved.
          </p>
          <p className="footer-made-with">
            Made with <FaHeart className="heart-icon" /> using React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
