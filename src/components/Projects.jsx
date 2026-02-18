import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaDatabase } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiRedux, SiTailwindcss, SiFlutter } from 'react-icons/si';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'StudyNotion - EdTech Platform',
      description: 'A comprehensive full-stack MERN learning platform with course management, video streaming, payment integration, and role-based dashboards for students and instructors.',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=500&fit=crop',
      technologies: [
        { name: 'React', icon: <FaReact /> },
        { name: 'Redux', icon: <SiRedux /> },
        { name: 'Node.js', icon: <FaNodeJs /> },
        { name: 'MongoDB', icon: <SiMongodb /> },
        { name: 'Express', icon: <SiExpress /> },
        { name: 'Tailwind', icon: <SiTailwindcss /> },
      ],
      features: [
        'JWT authentication with OTP verification and password reset',
        'Course CRUD operations with Cloudinary media uploads',
        'Razorpay payment integration with enrollment system',
        'Instructor and Student dashboards with analytics',
        'Progress tracking, course reviews, and ratings',
        'Responsive design with modern UI/UX',
      ],
      liveLink: 'https://study-notion-ed-tech-one.vercel.app/',
      githubLink: '#',
      featured: true,
    },
    {
      title: 'Amazon Clone - E-commerce App',
      description: 'Full-stack e-commerce application with product management, shopping cart, secure checkout, order tracking, and admin dashboard with sales analytics.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop',
      technologies: [
        { name: 'Flutter', icon: <SiFlutter /> },
        { name: 'Node.js', icon: <FaNodeJs /> },
        { name: 'MongoDB', icon: <SiMongodb /> },
        { name: 'Express', icon: <SiExpress /> },
      ],
      features: [
        'Product search and filtering functionality',
        'Shopping cart with real-time updates',
        'Secure checkout with Google Pay and Apple Pay',
        'Order tracking and history',
        'Admin dashboard for product and order management',
        'Sales insights and analytics',
      ],
      githubLink: '#',
      featured: true,
    },
    {
      title: 'Real-time Chat Application',
      description: 'A modern real-time chat application with WebSocket integration, user authentication, private messaging, and group chat functionality.',
      image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&h=500&fit=crop',
      technologies: [
        { name: 'React', icon: <FaReact /> },
        { name: 'Node.js', icon: <FaNodeJs /> },
        { name: 'MongoDB', icon: <SiMongodb /> },
        { name: 'WebSocket', icon: <FaDatabase /> },
      ],
      features: [
        'Real-time messaging with WebSocket',
        'User authentication and authorization',
        'Private and group chat functionality',
        'Message history and search',
        'Online/offline status indicators',
        'File sharing capabilities',
      ],
      githubLink: '#',
      featured: false,
    },
    {
      title: 'Task Management Dashboard',
      description: 'A comprehensive task management system with drag-and-drop functionality, team collaboration, project tracking, and deadline management.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop',
      technologies: [
        { name: 'React', icon: <FaReact /> },
        { name: 'Redux', icon: <SiRedux /> },
        { name: 'Node.js', icon: <FaNodeJs /> },
        { name: 'MongoDB', icon: <SiMongodb /> },
      ],
      features: [
        'Drag-and-drop task organization',
        'Team collaboration and assignments',
        'Project and milestone tracking',
        'Deadline notifications and reminders',
        'Progress visualization with charts',
        'Export reports in multiple formats',
      ],
      githubLink: '#',
      featured: false,
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Some of my recent work</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`project-card ${project.featured ? 'featured' : ''}`}
            >
              {project.featured && <div className="featured-badge">Featured</div>}
              
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    {project.liveLink && (
                      <a 
                        href={project.liveLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                        title="View Live"
                      >
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                    )}
                    {project.githubLink && (
                      <a 
                        href={project.githubLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                        title="View Code"
                      >
                        <FaGithub /> Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-icon" title={tech.name}>
                      {tech.icon}
                    </span>
                  ))}
                </div>

                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.slice(0, 4).map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <p>Want to see more of my work?</p>
          <a 
            href="https://github.com/vedantjathe" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <FaGithub /> Visit My GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
