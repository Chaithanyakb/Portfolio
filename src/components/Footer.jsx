import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>Chaithanya K B</h3>
            <p>B.E. in Artificial Intelligence & Machine Learning • Canara Engineering College</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <button onClick={scrollToTop} className="btn btn-outline btn-sm">
              <span>Back to Top</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Chaithanya K B. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <a href="https://github.com/chaithanyakb" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://leetcode.com/u/Chaithanyakb/" target="_blank" rel="noopener noreferrer">LeetCode</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:chaithanyagowda56@gmail.com" style={{ color: 'var(--accent-primary)', fontWeight: '500' }}>chaithanyagowda56@gmail.com</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
