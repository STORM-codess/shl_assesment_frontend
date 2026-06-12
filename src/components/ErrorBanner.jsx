import React from 'react';

/**
 * Inline error banner with a retry callback.
 * Preserves conversation — never clears messages on error.
 */
export function ErrorBanner({ message, onRetry }) {
  if (!message) return null;

  return (
    <div style={styles.banner} role="alert">
      <div style={styles.left}>
        <span style={styles.icon}>⚠</span>
        <span style={styles.text}>{message}</span>
      </div>
      {onRetry && (
        <button style={styles.btn} onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

const styles = {
  banner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '12px 16px',
    background: '#fff5f5',
    border: '1px solid #fecaca',
    borderRadius: '9999px',
    margin: '0 0 12px',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  icon: {
    fontSize: '14px',
    color: '#d45656',
  },
  text: {
    fontSize: '14px',
    color: '#7f1d1d',
  },
  btn: {
    padding: '4px 14px',
    borderRadius: '9999px',
    border: '1px solid #d45656',
    background: 'transparent',
    color: '#d45656',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
    flexShrink: 0,
  },
};
