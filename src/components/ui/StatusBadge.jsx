import React from 'react';

/**
 * Pill badge following Design.md badge system.
 * variant: 'success' | 'new' | 'beta' | 'stage' | 'neutral'
 */
export function StatusBadge({ children, variant = 'neutral', className = '' }) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '3px 10px',
    borderRadius: '9999px',
    fontSize: '12px',
    fontWeight: 600,
    lineHeight: 1.5,
    letterSpacing: '0.01em',
    whiteSpace: 'nowrap',
  };

  const variants = {
    success: { background: '#dcfce7', color: '#166534' },
    new: { background: '#e8402a', color: '#ffffff' },
    beta: { background: '#dbeafe', color: '#1a3fc4' },
    stage: { background: '#f5f5f5', color: '#555555', border: '1px solid #e5e5e5' },
    neutral: { background: '#f5f5f5', color: '#555555' },
  };

  return (
    <span className={className} style={{ ...base, ...variants[variant] }}>
      {children}
    </span>
  );
}
