import React, { useEffect } from 'react';

export default function ProjectModal({ projectId, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!projectId) return null;

  const projectDetails = {
    'skill-graph': {
      title: 'AI Skill Graph Platform',
      badge: 'FastAPI • React • PostgreSQL • LLM',
      objective: 'A role-based AI talent ecosystem connecting students, academic institutions, recruiters, and alumni. Bridges the university-to-industry disconnect via verified skill graphing and adaptive AI evaluations.',
      sections: [
        {
          heading: 'Core Architectural Highlights',
          items: [
            'Graph-Based Skill Representation: Maps prerequisite trees and concept dependencies using a normalized PostgreSQL schema.',
            'LLM-Powered Adaptive Assessments: Dynamically crafts evaluation prompts and interview questions calibrated to the candidate level.',
            'Automated Learning Roadmaps: Pinpoints skill deficiencies and outputs sequential, time-estimated milestone tracks.',
            'Recruiter Verification Suite: Project-based proof-of-work checks and simulated AI interview analytics dashboards.'
          ]
        }
      ],
      stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'LangChain Patterns', 'Docker', 'JWT Auth']
    },
    'clinic-flow': {
      title: 'AI ClinicFlow',
      badge: 'Django • AI Voice Agent • NLP • React',
      objective: 'An intelligent clinic management system streamlining outpatient operations with speech synthesis, natural language processing, and regression modeling to minimize waiting times.',
      sections: [
        {
          heading: 'Core Architectural Highlights',
          items: [
            'Voice-Assisted Appointment Booking: Speech-to-text conversational AI interface for hands-free patient triage and booking.',
            'Regression Waiting-Time Engine: Recalculates expected turn-around based on live queue count, doctor count, and historical consultation durations.',
            'NLP Clinical History Summarizer: Digests verbose patient health records and current symptoms into bulleted clinical notes for attending doctors.',
            'Automated Medication Alerts: Proactive prescription reminders and schedule follow-ups via messaging triggers.'
          ]
        }
      ],
      stack: ['Python', 'Django', 'Speech-to-Text AI', 'NLP Summarization', 'React', 'Regression Modeling', 'WebSockets']
    }
  };

  const project = projectDetails[projectId] || projectDetails['skill-graph'];

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{project.title}</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>
              {project.badge}
            </span>
          </div>

          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ background: 'var(--accent-light)', padding: '1.15rem', borderRadius: '8px', border: '1px solid var(--accent-border)' }}>
            <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.35rem', fontSize: '0.92rem' }}>
              Project Objective
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {project.objective}
            </p>
          </div>

          {project.sections.map((sec, idx) => (
            <div key={idx}>
              <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.65rem' }}>
                {sec.heading}
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {sec.items.map((item, itemIdx) => (
                  <li key={itemIdx} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                    <span style={{ color: 'var(--accent-primary)' }}>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div style={{ background: 'var(--bg-secondary)', padding: '1.15rem', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
            <h4 style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Technologies Used
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {project.stack.map((t, idx) => (
                <span key={idx} className="project-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
