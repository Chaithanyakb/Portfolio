import React from 'react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', tag: 'Primary' },
        { name: 'Java', tag: 'Proficient' },
        { name: 'JavaScript (ES6+)', tag: 'Proficient' },
        { name: 'SQL', tag: 'Advanced' }
      ]
    },
    {
      title: 'AI, GenAI & Machine Learning',
      skills: [
        { name: 'Large Language Models (LLM)', tag: 'Hands-on' },
        { name: 'Generative AI Applications', tag: 'Core' },
        { name: 'Natural Language Processing (NLP)', tag: 'Applied' },
        { name: 'AI Voice Agents', tag: 'Implemented' },
        { name: 'Regression Modeling', tag: 'Applied' }
      ]
    },
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React', tag: 'Component Architecture' },
        { name: 'HTML5', tag: 'Semantic Web' },
        { name: 'CSS3', tag: 'Responsive Design' }
      ]
    },
    {
      title: 'Databases & Backend Frameworks',
      skills: [
        { name: 'PostgreSQL', tag: 'Relational' },
        { name: 'MySQL', tag: 'Relational' },
        { name: 'Supabase', tag: 'Cloud DB' },
        { name: 'FastAPI', tag: 'REST APIs' },
        { name: 'Django', tag: 'Full-Stack' }
      ]
    },
    {
      title: 'Tools & Development Environments',
      skills: [
        { name: 'Git', tag: 'IIT Bombay Certified' },
        { name: 'GitHub', tag: 'Version Control' },
        { name: 'Jupyter Notebook', tag: 'Analysis' },
        { name: 'PowerBI', tag: 'Data Viz' },
        { name: 'VS Code', tag: 'IDE' }
      ]
    },
    {
      title: 'Core Computer Science & Soft Skills',
      skills: [
        { name: 'Object-Oriented Programming (OOP)', tag: 'Core' },
        { name: 'Database Management Systems (DBMS)', tag: 'NPTEL Elite' },
        { name: 'Teamwork & Collaboration', tag: 'Hackathons' },
        { name: 'Technical Communication', tag: 'Effective' }
      ]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="badge-tag">Technical Skills</span>
          <h2 className="section-title">
            Skills & Competencies
          </h2>
          <p className="section-desc">
            Technical foundation and practical development skills acquired through academic coursework and hands-on projects.
          </p>
        </div>

        <div className="skills-container">
          {skillCategories.map((group, idx) => (
            <div key={idx} className="skill-category-group">
              <h3 className="category-title">
                <span>{group.title}</span>
              </h3>

              <div className="skills-pill-grid">
                {group.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-pill">
                    <span>{skill.name}</span>
                    <span className="skill-pill-tag">{skill.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
