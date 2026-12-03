import React from 'react';

export default function Certifications() {
  const certifications = [
    {
      title: 'Database Management Systems (Elite)',
      issuer: 'NPTEL • IIT Kharagpur',
      category: 'Certification'
    },
    {
      title: 'Smart India Hackathon (SIH)',
      issuer: 'Govt. of India & AICTE',
      category: 'National Hackathon'
    },
    {
      title: 'Shrinithon 2.0 Hackathon',
      issuer: 'Srinivas Institute of Technology',
      category: 'Hackathon Participant'
    },
    {
      title: 'SQL (Basic) Certified',
      issuer: 'HackerRank',
      category: 'Certification'
    },
    {
      title: 'Git Version Control Test',
      issuer: 'Spoken Tutorial • IIT Bombay',
      category: 'Certification'
    },
    {
      title: 'HTML/CSS Development',
      issuer: 'Spoken Tutorial • IIT Bombay',
      category: 'Certification'
    },
    {
      title: 'Python Programming',
      issuer: 'Udemy',
      category: 'Certification'
    }
  ];

  return (
    <section id="certifications" className="section alt-bg">
      <div className="container">
        <div className="section-header">
          <span className="badge-tag">Credentials</span>
          <h2 className="section-title">
            Certifications & Hackathons
          </h2>
          <p className="section-desc">
            Verified technical assessments and competitive hackathon participations.
          </p>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, idx) => (
            <div key={idx} className="cert-card">
              <div>
                <h4 className="cert-title">{cert.title}</h4>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>

              <span className="cert-badge">
                <span className="status-dot"></span>
                <span>{cert.category}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
