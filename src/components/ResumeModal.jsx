import React, { useEffect } from 'react';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '820px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">Chaithanya K B — Resume</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
              B.E. AI & ML • 8.41 CGPA
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button className="btn btn-primary btn-sm" onClick={handlePrint}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 6 2 18 2 18 9"></polyline>
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                <rect x="6" y="14" width="12" height="8"></rect>
              </svg>
              <span>Print / Save PDF</span>
            </button>

            <button className="modal-close-btn" onClick={onClose} aria-label="Close resume modal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <div className="modal-body" style={{ background: '#ffffff', color: '#0f172a', padding: '2.5rem', lineHeight: '1.65' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', borderBottom: '2px solid #0f172a', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '0.3rem', color: '#0f172a' }}>
              CHAITHANYA K B
            </h1>
            <p style={{ fontSize: '0.9rem', color: '#475569' }}>
              chaithanyagowda56@gmail.com &nbsp;|&nbsp; 
              <a href="https://github.com/chaithanyakb" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}>GitHub</a> &nbsp;|&nbsp; 
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}>LinkedIn</a> &nbsp;|&nbsp; 
              <a href="https://leetcode.com/u/Chaithanyakb/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}>LeetCode</a>
            </p>
          </div>

          {/* Professional Summary */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', color: '#0f172a', letterSpacing: '0.04em', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.3rem', marginBottom: '0.5rem', fontWeight: '700' }}>
              Professional Summary
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#334155' }}>
              Software Engineering student specializing in Artificial Intelligence and Machine Learning, skilled in Python, Java, SQL, React, Generative AI with hands-on experience in developing AI-powered applications. Passionate about solving real-world problems through innovative technology and building intelligent software solutions.
            </p>
          </div>

          {/* Education */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', color: '#0f172a', letterSpacing: '0.04em', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.3rem', marginBottom: '0.75rem', fontWeight: '700' }}>
              Education
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <strong style={{ color: '#0f172a', fontSize: '0.95rem' }}>Canara Engineering College</strong>
                  <div style={{ fontSize: '0.88rem', color: '#475569' }}>B.E. Artificial Intelligence & Machine Learning (<strong>8.41 CGPA</strong>)</div>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.85rem', color: '#475569' }}>
                  <div>Mangalore, India</div>
                  <div style={{ fontWeight: '600' }}>2023 — 2027</div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <strong style={{ color: '#0f172a', fontSize: '0.95rem' }}>Shree Subrahmanyeshwara Pre-University College</strong>
                  <div style={{ fontSize: '0.88rem', color: '#475569' }}>Pre-university course-PCMB (<strong>87.16%</strong>)</div>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.85rem', color: '#475569' }}>
                  <div>Subrahmanya, Karnataka</div>
                  <div style={{ fontWeight: '600' }}>2021 — 2023</div>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', color: '#0f172a', letterSpacing: '0.04em', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.3rem', marginBottom: '0.75rem', fontWeight: '700' }}>
              Technical Skills
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem', color: '#334155' }}>
              <div><strong style={{ color: '#0f172a' }}>Languages:</strong> Python, Java, JavaScript, SQL</div>
              <div><strong style={{ color: '#0f172a' }}>Frontend:</strong> HTML, CSS, React</div>
              <div><strong style={{ color: '#0f172a' }}>Databases:</strong> SQL, MySQL, Supabase, PostgreSQL</div>
              <div><strong style={{ color: '#0f172a' }}>Tools:</strong> Git, GitHub, Jupyter Notebook, PowerBI, FastAPI, Django</div>
              <div><strong style={{ color: '#0f172a' }}>Soft Skills:</strong> Teamwork, Communication</div>
              <div><strong style={{ color: '#0f172a' }}>Core Concepts:</strong> Object-Oriented Programming (OOP), Database Management System (DBMS)</div>
            </div>
          </div>

          {/* Projects */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', color: '#0f172a', letterSpacing: '0.04em', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.3rem', marginBottom: '0.75rem', fontWeight: '700' }}>
              Projects
            </h3>

            <div style={{ marginBottom: '1.15rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.3rem' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.95rem' }}>AI Skill Graph Platform</strong>
                <span style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)' }}>
                  FastAPI • React • PostgreSQL • LLM
                </span>
              </div>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.86rem', color: '#334155', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <li>Building a role-based AI platform connecting students, colleges, recruiters and alumni for verified skill assessment and talent discovery.</li>
                <li>Providing personalized career guidance through adaptive assessments, skill gap analysis and structured learning roadmaps.</li>
                <li>Enabling AI-powered recruitment with project-based skill verification, AI interviews, candidate matching and analytics dashboards.</li>
              </ul>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.3rem' }}>
                <strong style={{ color: '#0f172a', fontSize: '0.95rem' }}>AI ClinicFlow</strong>
                <span style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-primary)' }}>
                  Django • AI Voice Agent • NLP • React
                </span>
              </div>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.86rem', color: '#334155', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <li>Developed an AI-powered clinic management platform featuring voice-assisted appointment booking, live queue tracking, automated medication reminders, and secure patient record management.</li>
                <li>Implemented regression-based waiting time prediction and NLP-powered medical history summarization to improve appointment scheduling and clinical workflow efficiency.</li>
              </ul>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', color: '#0f172a', letterSpacing: '0.04em', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.3rem', marginBottom: '0.75rem', fontWeight: '700' }}>
              Certifications & Hackathons
            </h3>
            <ul style={{ paddingLeft: '1.25rem', fontSize: '0.86rem', color: '#334155', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <li><strong>Udemy:</strong> Python Programming</li>
              <li><strong>Git Test:</strong> Spoken Tutorial — IIT Bombay</li>
              <li><strong>HTML/CSS Development:</strong> Spoken Tutorial — IIT Bombay</li>
              <li><strong>HackerRank:</strong> SQL (Basic)</li>
              <li><strong>NPTEL:</strong> Database Management Systems (Elite)</li>
              <li><strong>Shrinithon 2.0 Hackathon</strong></li>
              <li><strong>Participated in Smart India Hackathon</strong></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
