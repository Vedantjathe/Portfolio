import React from 'react';
import { FaAward, FaCode, FaUsers, FaRocket } from 'react-icons/fa';
import './About.css';

const About = () => {
  const stats = [
    { icon: <FaCode />, value: '3+', label: 'Years Experience' },
    { icon: <FaRocket />, value: '600K+', label: 'App Downloads' },
    { icon: <FaAward />, value: '10+', label: 'Projects Completed' },
    { icon: <FaUsers />, value: '100K+', label: 'Users Served' },
  ];

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know me better</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3 className="about-heading">Full Stack Developer with a Passion for React</h3>
            <p className="about-paragraph">
              I'm a Full Stack Developer with <strong>3+ years of experience</strong> building 
              scalable web and mobile applications. My expertise lies in creating modern, 
              responsive web applications using <strong>React</strong>, <strong>Node.js</strong>, 
              and <strong>MongoDB</strong>.
            </p>
            <p className="about-paragraph">
              I've successfully shipped production applications with over <strong>600K+ downloads</strong>, 
              demonstrating my ability to build user-centric solutions that scale. My experience 
              includes working with <strong>REST APIs</strong>, <strong>state management</strong> 
              (Redux, Provider), <strong>real-time features</strong>, and implementing 
              <strong> CI/CD pipelines</strong>.
            </p>
            <p className="about-paragraph">
              Currently, I'm focused on building full-stack web applications using the 
              <strong> MERN stack</strong> (MongoDB, Express.js, React, Node.js) and exploring 
              modern web technologies. I'm passionate about writing clean, maintainable code 
              and following best practices in software development.
            </p>
            <p className="about-paragraph">
              I hold an <strong>AWS Certified Cloud Practitioner</strong> certification and have 
              solved <strong>300+ coding problems</strong>, demonstrating strong problem-solving 
              skills and algorithmic thinking.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🎓</div>
                <div>
                  <h4>Education</h4>
                  <p>B.Tech in Electronics & Telecommunication</p>
                  <p className="highlight-detail">Vishwakarma Institute Of Technology, Pune</p>
                  <p className="highlight-detail">CGPA: 8.01 (2019-2023)</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">💼</div>
                <div>
                  <h4>Current Role</h4>
                  <p>Software Engineer at E-Vaidya Pvt Ltd</p>
                  <p className="highlight-detail">Building healthcare solutions for 100K+ users</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
