import React from 'react';

export default function About() {
  const competencies = [
    {
      title: 'Artificial Intelligence & Generative AI',
      desc: 'Hands-on development of LLM prompt architectures, NLP summarization models, and conversational voice assistants.'
    },
    {
      title: 'Full-Stack Web Engineering',
      desc: 'Building responsive React interfaces connected to robust asynchronous backends using FastAPI and Django.'
    },
    {
      title: 'Database Architecture & SQL',
      desc: 'Elite certified in DBMS (NPTEL) with practical expertise in PostgreSQL, MySQL, Supabase, and relational modeling.'
    },
    {
      title: 'Software Design & Teamwork',
      desc: 'Strong grounding in Object-Oriented Programming (OOP), Git version control (IIT Bombay certified), and hackathon collaboration.'
    }
  ];

  return (
    <section id="about" className="section alt-bg">
      <div className="container">
        <div className="section-header">
          <span className="badge-tag">About Me</span>
          <h2 className="section-title">
            Background & Engineering Focus
          </h2>
          <p className="section-desc">
            Combining academic excellence with practical, project-based AI and software development.
          </p>
        </div>

        <div className="about-grid">
          <div>
            <p className="about-p">
              I am an undergraduate software engineering student specializing in <strong>Artificial Intelligence & Machine Learning</strong> at <strong>Canara Engineering College</strong>, Mangalore, maintaining a cumulative <strong>8.41 CGPA</strong>.
            </p>

            <p className="about-p">
              My technical work centers on building practical, reliable applications powered by modern AI—including role-based skill assessment platforms and automated healthcare workflow solutions. I take pride in writing clean, modular code and designing well-structured database systems.
            </p>

            <p className="about-p">
              Having participated in the <strong>Smart India Hackathon</strong> and <strong>Shrinithon 2.0</strong>, I thrive in collaborative environments where rapid problem solving, agile execution, and clear communication are essential.
            </p>
          </div>

          <div className="competencies-list">
            {competencies.map((comp, idx) => (
              <div key={idx} className="comp-item">
                <h4>{comp.title}</h4>
                <p>{comp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
