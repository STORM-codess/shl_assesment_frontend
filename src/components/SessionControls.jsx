import React from 'react';

const MAX_TURNS = 8;

/**
 * Turn counter and session reset control.
 * Shows pill progress indicator and "Start new search" CTA.
 */
export function SessionControls({ turnCount, onReset, endOfConversation }) {
  const remaining = MAX_TURNS - turnCount;
  const nearLimit = remaining <= 2 && remaining > 0;
  const atLimit = remaining <= 0;

  return (
    <div style={styles.bar}>
      <div style={styles.left}>
        {endOfConversation ? (
          <span style={styles.doneLabel}>Search complete</span>
        ) : atLimit ? (
          <span style={{ ...styles.counter, ...styles.counterAlert }}>Turn limit reached</span>
        ) : (
          <span style={{ ...styles.counter, ...(nearLimit ? styles.counterWarn : {}) }}>
            {remaining} of {MAX_TURNS} turns left
          </span>
        )}

        {/* Progress pips */}
        <div style={styles.pips}>
          {Array.from({ length: MAX_TURNS }).map((_, i) => (
            <div
              key={i}
              style={{
                ...styles.pip,
                ...(i < turnCount ? styles.pipFilled : {}),
              }}
            />
          ))}
        </div>
      </div>

      <button style={styles.resetBtn} onClick={onReset}>
        Start new search
      </button>
    </div>
  );
}

const styles = {
  bar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '10px 16px',
    background: '#fafafa',
    borderBottom: '1px solid #f0f0f0',
    borderRadius: '20px 20px 0 0',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  counter: {
    fontSize: '12px',
    fontWeight: 500,
    color: '#888888',
    whiteSpace: 'nowrap',
  },
  counterWarn: {
    color: '#d97706',
  },
  counterAlert: {
    color: '#d45656',
  },
  doneLabel: {
    fontSize: '12px',
    fontWeight: 600,
    color: '#166534',
  },
  pips: {
    display: 'flex',
    gap: '3px',
  },
  pip: {
    width: '6px',
    height: '6px',
    borderRadius: '9999px',
    background: '#e5e5e5',
  },
  pipFilled: {
    background: '#0a0a0a',
  },
  resetBtn: {
    padding: '6px 14px',
    borderRadius: '9999px',
    border: '1px solid #e5e5e5',
    background: '#ffffff',
    color: '#333333',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
};
