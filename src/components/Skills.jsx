import React from 'react';
import { 
  FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaAws, 
  FaHtml5, FaCss3Alt, FaJs, FaPython 
} from 'react-icons/fa';
import { 
  SiMongodb, SiExpress, SiRedux, SiTailwindcss, 
  SiFirebase, SiPostgresql, SiMysql, SiGraphql,
  SiTypescript, SiVite, SiWebpack
} from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React', icon: <FaReact />, level: 95, color: '#61DAFB' },
        { name: 'JavaScript', icon: <FaJs />, level: 90, color: '#F7DF1E' },
        { name: 'TypeScript', icon: <SiTypescript />, level: 85, color: '#3178C6' },
        { name: 'Redux', icon: <SiRedux />, level: 88, color: '#764ABC' },
        { name: 'HTML5', icon: <FaHtml5 />, level: 95, color: '#E34F26' },
        { name: 'CSS3', icon: <FaCss3Alt />, level: 90, color: '#1572B6' },
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 92, color: '#06B6D4' },
        { name: 'Vite', icon: <SiVite />, level: 85, color: '#646CFF' },
      ],
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs />, level: 90, color: '#339933' },
        { name: 'Express.js', icon: <SiExpress />, level: 88, color: '#000000' },
        { name: 'MongoDB', icon: <SiMongodb />, level: 85, color: '#47A248' },
        { name: 'PostgreSQL', icon: <SiPostgresql />, level: 80, color: '#4169E1' },
        { name: 'MySQL', icon: <SiMysql />, level: 82, color: '#4479A1' },
        { name: 'GraphQL', icon: <SiGraphql />, level: 75, color: '#E10098' },
        { name: 'REST APIs', icon: <FaDatabase />, level: 92, color: '#6366F1' },
        { name: 'Firebase', icon: <SiFirebase />, level: 85, color: '#FFCA28' },
      ],
    },
    {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git', icon: <FaGitAlt />, level: 90, color: '#F05032' },
        { name: 'AWS', icon: <FaAws />, level: 75, color: '#FF9900' },
        { name: 'Python', icon: <FaPython />, level: 70, color: '#3776AB' },
        { name: 'CI/CD', icon: <FaDatabase />, level: 80, color: '#6366F1' },
      ],
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <div className="section-header">
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">Technologies I work with</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex} 
                    className="skill-item"
                    style={{ '--skill-color': skill.color }}
                  >
                    <div className="skill-header">
                      <div className="skill-info">
                        <span className="skill-icon">{skill.icon}</span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{ 
                          width: `${skill.level}%`,
                          background: skill.color 
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-summary">
          <div className="summary-card">
            <h4>Full Stack Expertise</h4>
            <p>
              Specialized in building modern web applications using the MERN stack 
              (MongoDB, Express.js, React, Node.js) with focus on scalability, 
              performance, and user experience.
            </p>
          </div>
          <div className="summary-card">
            <h4>Best Practices</h4>
            <p>
              Strong emphasis on clean code, component reusability, state management, 
              RESTful API design, database optimization, and implementing CI/CD pipelines.
            </p>
          </div>
          <div className="summary-card">
            <h4>Continuous Learning</h4>
            <p>
              Always exploring new technologies and frameworks. Currently diving deeper 
              into TypeScript, GraphQL, and cloud services (AWS) to build better solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
