import React from 'react';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      company: 'E-Vaidya Pvt Ltd',
      role: 'Software Engineer',
      location: 'Hyderabad, India',
      period: 'Sep 2025 – Present',
      playStore: 'https://play.google.com/store/apps/details?id=com.evaidya.itsplus',
      appStore: 'https://apps.apple.com/in/app/its-plus-app/id6758146507',
      achievements: [
        'Built I.T.S-PLUS healthcare app serving 100K+ users with React-like patterns using Flutter',
        'Implemented real-time data updates using reactive programming with Streams',
        'Integrated event-driven REST APIs with local data persistence (SQLite) for offline-first architecture',
        'Established CI/CD pipelines and wrote comprehensive unit/widget tests',
        'Delivered pixel-perfect UI from Figma designs, optimizing performance and stability',
      ],
      technologies: ['Flutter', 'React Patterns', 'REST APIs', 'SQLite', 'CI/CD', 'Firebase'],
    },
    {
      company: 'Royal Swiss Auto Services',
      role: 'Software Engineer',
      location: 'Dubai, UAE',
      period: 'May 2025 – Aug 2025',
      achievements: [
        'Developed cross-platform mobile apps with Firebase real-time sync using reactive state management',
        'Built Truck Recovery System and E-Signature web apps using HTML, CSS, and JavaScript',
        'Integrated FCM push notifications with background processing',
        'Implemented local caching for offline capabilities and optimized app performance',
      ],
      technologies: ['Flutter', 'Firebase', 'JavaScript', 'HTML/CSS', 'FCM', 'Real-time Sync'],
    },
    {
      company: 'Medimaze Solutions Pvt Ltd',
      role: 'Software Engineer',
      location: 'Pune, India',
      period: 'Mar 2023 – Apr 2025',
      playStore: 'https://play.google.com/store/apps/details?id=krsnaa.patient&pcampaignid=web_share',
      appStore: 'https://apps.apple.com/in/app/krsnaa-diagnostics/id6450496697',
      achievements: [
        'Scaled health-tech apps to 600K+ downloads with reactive patterns and async programming',
        'Integrated REST APIs and SQL databases with local persistence',
        'Reduced crash rate by 40% and APK size by 24% through optimization',
        'Wrote comprehensive unit/widget tests and debugged complex issues',
        'Developed AI-powered chatbot using ChatGPT API for patient report analysis',
      ],
      technologies: ['Flutter', 'React Patterns', 'REST APIs', 'SQL', 'AI Integration', 'Testing'],
    },
  ];

  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <div className="section-header">
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">My professional journey</p>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="experience-card">
                  <div className="experience-header">
                    <div className="experience-title-section">
                      <h3 className="experience-company">{exp.company}</h3>
                      <h4 className="experience-role">{exp.role}</h4>
                    </div>
                    {(exp.playStore || exp.appStore) && (
                      <div className="app-links">
                        {exp.playStore && (
                          <a 
                            href={exp.playStore} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="app-link"
                            title="View on Play Store"
                          >
                            <FaExternalLinkAlt /> Play Store
                          </a>
                        )}
                        {exp.appStore && (
                          <a 
                            href={exp.appStore} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="app-link"
                            title="View on App Store"
                          >
                            <FaExternalLinkAlt /> App Store
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="experience-meta">
                    <span className="meta-item">
                      <FaCalendar /> {exp.period}
                    </span>
                    <span className="meta-item">
                      <FaMapMarkerAlt /> {exp.location}
                    </span>
                  </div>

                  <ul className="experience-achievements">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>

                  <div className="experience-technologies">
                    {exp.technologies.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
