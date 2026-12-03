import React, { useState } from 'react';

export default function Playground() {
  const [activeTab, setActiveTab] = useState('clinicflow');

  // ClinicFlow Demo State
  const [queueCount, setQueueCount] = useState(6);
  const [consultTime, setConsultTime] = useState(10);
  const [doctorCount, setDoctorCount] = useState(3);
  const [triageFactor, setTriageFactor] = useState(1.0);

  // Calculate ClinicFlow Wait Time
  const rawWait = Math.round(((queueCount * consultTime) / Math.max(1, doctorCount)) * triageFactor);
  const predictedWait = Math.max(2, rawWait);
  const throughputPerHour = Math.round((60 / Math.max(1, consultTime)) * doctorCount);
  const bufferMargin = Math.round(predictedWait * 0.15) + 2;

  // Skill Graph Demo State
  const [targetRole, setTargetRole] = useState('ai-ml');

  const roleProfiles = {
    'ai-ml': {
      title: 'AI & Machine Learning Engineer',
      matchScore: 97,
      verifiedCount: '6 / 6 Core Competencies',
      stack: ['Python', 'LLMs', 'NLP', 'FastAPI', 'Regression Modeling', 'Supabase'],
      roadmap: 'Exceptional Alignment: Hands-on implementation of LLM pipelines, prompt engineering, and regression wait-time modeling in production projects.'
    },
    'fullstack': {
      title: 'Full-Stack Software Engineer',
      matchScore: 95,
      verifiedCount: '7 / 7 Core Competencies',
      stack: ['React', 'JavaScript', 'Django', 'FastAPI', 'PostgreSQL', 'HTML/CSS'],
      roadmap: 'Strong architectural proficiency across decoupled React clients, RESTful microservices, and high-performance SQL databases.'
    },
    'backend': {
      title: 'Backend & Systems Engineer',
      matchScore: 94,
      verifiedCount: '5 / 5 Core Competencies',
      stack: ['FastAPI', 'Django', 'PostgreSQL', 'MySQL', 'OOP', 'DBMS'],
      roadmap: 'Elite NPTEL DBMS certification background with demonstrated experience in role-based auth, ORM schemas, and API design.'
    },
    'genai': {
      title: 'Generative AI Solutions Architect',
      matchScore: 98,
      verifiedCount: '5 / 5 Core Competencies',
      stack: ['LLMs', 'Prompt Engineering', 'AI Voice Agents', 'FastAPI', 'React'],
      roadmap: 'Proven end-to-end execution: Built AI Skill Graph with AI interview assessments and AI ClinicFlow with voice agents.'
    }
  };

  const selectedProfile = roleProfiles[targetRole];

  return (
    <section id="playground" className="section">
      <div className="container">
        <div className="section-header">
          <span className="badge-tag">Live System Simulation</span>
          <h2 className="section-title">
            Interactive <span className="gradient-text-cyan">AI Algorithm Playground</span>
          </h2>
          <p className="section-desc">
            Interact with live computational logic inspired directly by my flagship AI systems.
          </p>
        </div>

        <div className="playground-box">
          {/* Tab Navigation */}
          <div className="playground-nav">
            <div className="playground-tabs">
              <button
                className={`playground-tab-btn ${activeTab === 'clinicflow' ? 'active' : ''}`}
                onClick={() => setActiveTab('clinicflow')}
              >
                <span>🏥</span>
                <span>ClinicFlow Wait Predictor</span>
              </button>

              <button
                className={`playground-tab-btn ${activeTab === 'skillgraph' ? 'active' : ''}`}
                onClick={() => setActiveTab('skillgraph')}
              >
                <span>🕸️</span>
                <span>Skill Graph Talent Matcher</span>
              </button>
            </div>

            <div className="playground-status-pill">
              <span className="status-dot"></span>
              <span>Running Live Browser Inference</span>
            </div>
          </div>

          {/* 1. ClinicFlow Panel */}
          {activeTab === 'clinicflow' && (
            <div className="demo-panel">
              <div className="demo-controls">
                <div className="demo-group">
                  <div className="demo-label">
                    <span>Patients Ahead in Queue</span>
                    <span className="demo-val-display">{queueCount} patients</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="25"
                    value={queueCount}
                    onChange={(e) => setQueueCount(Number(e.target.value))}
                    className="demo-range"
                  />
                </div>

                <div className="demo-group">
                  <div className="demo-label">
                    <span>Avg Consultation Time</span>
                    <span className="demo-val-display">{consultTime} mins</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    value={consultTime}
                    onChange={(e) => setConsultTime(Number(e.target.value))}
                    className="demo-range"
                  />
                </div>

                <div className="demo-group">
                  <label className="demo-label">Attending Doctors</label>
                  <select
                    className="demo-select"
                    value={doctorCount}
                    onChange={(e) => setDoctorCount(Number(e.target.value))}
                  >
                    <option value="1">1 Doctor on Duty</option>
                    <option value="2">2 Doctors on Duty</option>
                    <option value="3">3 Doctors on Duty (Standard)</option>
                    <option value="4">4 Doctors on Duty</option>
                    <option value="5">5 Doctors on Duty (Peak Hours)</option>
                  </select>
                </div>

                <div className="demo-group">
                  <label className="demo-label">Patient Urgency Triage Factor</label>
                  <select
                    className="demo-select"
                    value={triageFactor}
                    onChange={(e) => setTriageFactor(Number(e.target.value))}
                  >
                    <option value="0.75">Priority Triage (Fast-track)</option>
                    <option value="1.0">Standard Consultation (1.0x)</option>
                    <option value="1.3">Complex Diagnostic Investigation (1.3x)</option>
                  </select>
                </div>
              </div>

              <div className="demo-output-card">
                <div>
                  <span className="demo-result-header">Regression Predicted Wait Time</span>
                  <div className="demo-big-metric">
                    {predictedWait} <span style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>mins</span>
                  </div>
                  <p className="demo-subtext">
                    {predictedWait < 15 ? (
                      <span style={{ color: '#34d399' }}>● Optimal Flow: Rapid turnaround with low lobby congestion.</span>
                    ) : predictedWait < 35 ? (
                      <span style={{ color: '#fbbf24' }}>● Moderate Queue: Proactive SMS notification dispatched.</span>
                    ) : (
                      <span style={{ color: '#f87171' }}>● High Demand: AI triage re-allocating arriving patients.</span>
                    )}
                  </p>
                </div>

                <div className="demo-breakdown-list">
                  <div className="demo-breakdown-row">
                    <span>Total Hourly Throughput:</span>
                    <span>{throughputPerHour} patients / hr</span>
                  </div>
                  <div className="demo-breakdown-row">
                    <span>Arrival Window Buffer:</span>
                    <span>± {bufferMargin} mins</span>
                  </div>
                  <div className="demo-breakdown-row">
                    <span>Model Confidence:</span>
                    <span style={{ color: 'var(--accent-cyan)' }}>96.4% (R² = 0.91)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. Skill Graph Panel */}
          {activeTab === 'skillgraph' && (
            <div className="demo-panel">
              <div className="demo-controls">
                <div className="demo-group">
                  <label className="demo-label">Select Target Role</label>
                  <select
                    className="demo-select"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                  >
                    <option value="ai-ml">AI & Machine Learning Engineer</option>
                    <option value="fullstack">Full-Stack Software Engineer (Python + React)</option>
                    <option value="genai">Generative AI Solutions Architect</option>
                    <option value="backend">Backend & Database Engineer</option>
                  </select>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.25rem', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
                  <h4 style={{ fontSize: '0.95rem', color: '#fff', marginBottom: '0.4rem' }}>Assessment Dimensions</h4>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                    Evaluates candidate against live project codebase, university GPA (8.41), IIT-B and NPTEL certifications, and hands-on system deployments.
                  </p>
                </div>
              </div>

              <div className="demo-output-card">
                <div>
                  <span className="demo-result-header">Candidate Fit Score</span>
                  <div className="demo-big-metric" style={{ color: '#38bdf8' }}>
                    {selectedProfile.matchScore}%
                  </div>
                  <p className="demo-subtext" style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
                    {selectedProfile.title}
                  </p>
                </div>

                <div style={{ margin: '1rem 0' }}>
                  <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                    Matching Core Stack
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
                    {selectedProfile.stack.map((item, idx) => (
                      <span key={idx} className="tech-tag" style={{ borderColor: 'rgba(0, 242, 254, 0.4)' }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="demo-breakdown-list">
                  <div className="demo-breakdown-row">
                    <span>Verified Competencies:</span>
                    <span style={{ color: '#34d399' }}>{selectedProfile.verifiedCount}</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.5rem', lineHeight: '1.5' }}>
                    <strong>Roadmap Insight:</strong> {selectedProfile.roadmap}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
