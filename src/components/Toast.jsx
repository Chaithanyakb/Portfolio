import React from 'react';

export default function Toast({ message, visible }) {
  if (!visible) return null;

  return (
    <div className="toast-container">
      <div className="toast show">
        <span className="toast-icon">✨</span>
        <span>{message}</span>
      </div>
    </div>
  );
}
