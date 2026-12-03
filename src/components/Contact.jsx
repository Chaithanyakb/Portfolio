import React, { useState } from 'react';

export default function Contact({ onShowToast }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    const email = 'chaithanyagowda56@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      onShowToast(`Copied ${email} to clipboard!`);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center', margin: '0 auto 2.5rem auto' }}>
          <span className="badge-tag">Contact</span>
          <h2 className="section-title">
            Get In Touch
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Open to software engineering internships, AI/ML roles, and collaborative opportunities.
          </p>
        </div>

        <div className="contact-simple-container">
          <div className="contact-simple-card">
            <div className="contact-methods-grid">
              {/* Email */}
              <div className="contact-method-box">
                <div className="contact-box-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="contact-box-content">
                  <div className="contact-box-label">Email</div>
                  <a href="mailto:chaithanyagowda56@gmail.com" className="contact-box-val">
                    chaithanyagowda56@gmail.com
                  </a>
                </div>
                <button onClick={copyEmail} className="btn btn-outline btn-sm">
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Location */}
              <div className="contact-method-box">
                <div className="contact-box-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div className="contact-box-content">
                  <div className="contact-box-label">Location</div>
                  <div className="contact-box-val">Mangalore, Karnataka, India</div>
                </div>
                <span className="status-pill" style={{ marginLeft: 'auto' }}>
                  Open for Relocation & Remote
                </span>
              </div>
            </div>

            {/* Social Profile Buttons */}
            <div className="contact-profiles-row">
              <a
                href="https://github.com/chaithanyakb"
                target="_blank"
                rel="noopener noreferrer"
                className="profile-link-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span>GitHub (chaithanyakb)</span>
              </a>

              <a
                href="https://leetcode.com/u/Chaithanyakb/"
                target="_blank"
                rel="noopener noreferrer"
                className="profile-link-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 4.864 3.54c.451.026.904.01 1.353-.049l11.455-1.428a1.373 1.373 0 0 0 1.207-1.536 1.375 1.375 0 0 0-1.535-1.207l-11.455 1.428a3.197 3.197 0 0 1-2.616-1.906 3.018 3.018 0 0 1-.034-1.272 2.793 2.793 0 0 1 .65-1.134L8.91 10.87l4.57-4.896a1.374 1.374 0 0 0-.997-2.344v-.001z"/>
                </svg>
                <span>LeetCode (Chaithanyakb)</span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="profile-link-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
