import React from 'react';

export default function Education() {
  const education = [
    {
      institution: 'Canara Engineering College',
      location: 'Mangalore, India',
      degree: 'B.E. Artificial Intelligence & Machine Learning',
      period: '2023 — 2027',
      score: '8.41 CGPA',
      desc: 'Focusing on Machine Learning algorithms, Deep Learning, Database Management Systems, Object-Oriented Programming, and Data Structures.'
    },
    {
      institution: 'Shree Subrahmanyeshwara Pre-University College',
      location: 'Subrahmanya, Karnataka',
      degree: 'Pre-University Course — PCMB (Physics, Chemistry, Mathematics, Biology)',
      period: '2021 — 2023',
      score: '87.16%',
      desc: 'Completed higher secondary education with distinction in Mathematics and Science subjects.'
    }
  ];

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="badge-tag">Academic Journey</span>
          <h2 className="section-title">
            Education
          </h2>
          <p className="section-desc">
            Academic qualifications and performance milestones.
          </p>
        </div>

        <div className="timeline">
          {education.map((item, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-item-header">
                <div>
                  <h3 className="timeline-degree">{item.degree}</h3>
                  <div className="timeline-institution">{item.institution} • {item.location}</div>
                </div>

                <span className="timeline-period">{item.period}</span>
              </div>

              <div className="timeline-score-badge">
                <span>Score:</span>
                <strong>{item.score}</strong>
              </div>

              <p className="timeline-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
