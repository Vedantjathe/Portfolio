import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-greeting">
              <span className="wave">👋</span> Hi, I'm
            </div>
            <h1 className="hero-name">
              Vedant Jathe
            </h1>
            <h2 className="hero-title">
              Full Stack Developer
            </h2>
            <p className="hero-description">
              Specializing in <span className="highlight">React</span>, <span className="highlight">Node.js</span>, and <span className="highlight">MongoDB</span>. 
              Building scalable web applications with modern technologies and best practices. 
              3+ years of experience shipping production apps with <span className="highlight">600K+ downloads</span>.
            </p>
            
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary">
                Get In Touch
              </a>
              <a href="#projects" className="btn btn-secondary">
                View Projects
              </a>
            </div>

            <div className="hero-social">
              <a 
                href="https://github.com/vedantjathe" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a 
                href="https://www.linkedin.com/in/vedant-jathe-a80343197/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a 
                href="mailto:vedant.jathe7@gmail.com"
                className="social-link"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-wrapper">
              <div className="image-glow"></div>
              <div className="code-snippet">
                <div className="code-line">
                  <span className="code-keyword">const</span>{' '}
                  <span className="code-variable">developer</span> = {'{'}
                </div>
                <div className="code-line indent">
                  <span className="code-property">name</span>:{' '}
                  <span className="code-string">'Vedant Jathe'</span>,
                </div>
                <div className="code-line indent">
                  <span className="code-property">skills</span>: [
                  <span className="code-string">'React'</span>,{' '}
                  <span className="code-string">'Node.js'</span>],
                </div>
                <div className="code-line indent">
                  <span className="code-property">passion</span>:{' '}
                  <span className="code-string">'Building Amazing Apps'</span>
                </div>
                <div className="code-line">{'};'}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span>Scroll Down</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
