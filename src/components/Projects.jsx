import React from 'react';

export default function Projects({ onOpenProjectModal }) {
  const projects = [
    {
      id: 'skill-graph',
      title: 'AI Skill Graph Platform',
      techString: 'FastAPI • React • PostgreSQL • LLM',
      githubLink: 'https://github.com/chaithanyakb',
      summary: 'A role-based AI platform connecting students, colleges, recruiters, and alumni for verified skill assessment and talent discovery.',
      bullets: [
        'Building a role-based AI platform connecting students, colleges, recruiters and alumni for verified skill assessment and talent discovery.',
        'Providing personalized career guidance through adaptive assessments, skill gap analysis and structured learning roadmaps.',
        'Enabling AI-powered recruitment with project-based skill verification, AI interviews, candidate matching and analytics dashboards.'
      ],
      tags: ['FastAPI', 'React', 'PostgreSQL', 'LLM', 'Adaptive Testing', 'Candidate Matching']
    },
    {
      id: 'clinic-flow',
      title: 'AI ClinicFlow',
      techString: 'Django • AI Voice Agent • NLP • React',
      githubLink: 'https://github.com/chaithanyakb',
      summary: 'An intelligent clinic management system streamlining outpatient operations with voice triage, dynamic queue prediction, and automated clinical summaries.',
      bullets: [
        'Developed an AI-powered clinic management platform featuring voice-assisted appointment booking, live queue tracking, automated medication reminders, and secure patient record management.',
        'Implemented regression-based waiting time prediction and NLP-powered medical history summarization to improve appointment scheduling and clinical workflow efficiency.'
      ],
      tags: ['Django', 'AI Voice Agent', 'NLP', 'React', 'Regression Modeling', 'Healthcare']
    }
  ];

  return (
    <section id="projects" className="section alt-bg">
      <div className="container">
        <div className="section-header">
          <span className="badge-tag">Projects</span>
          <h2 className="section-title">
            Featured Projects
          </h2>
          <p className="section-desc">
            Full-stack and AI-powered applications solving practical problems in talent assessment and healthcare management.
          </p>
        </div>

        <div className="projects-clean-grid">
          {projects.map((proj) => (
            <div key={proj.id} className="clean-project-card">
              <div className="project-card-top">
                <div>
                  <h3 className="project-title">{proj.title}</h3>
                  <div className="project-stack-text">{proj.techString}</div>
                </div>

                <div className="project-actions">
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => onOpenProjectModal(proj.id)}
                  >
                    <span>Architecture</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>

                  <a
                    href={proj.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <div className="project-bullets">
                {proj.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="project-bullet">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="project-tags">
                {proj.tags.map((t, tIdx) => (
                  <span key={tIdx} className="project-tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
