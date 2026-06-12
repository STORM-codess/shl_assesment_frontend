import React from 'react';
import { StatusBadge } from './ui/StatusBadge';

/**
 * Single assessment recommendation card.
 * Props mirror the Recommendation schema: name, url, test_type, description,
 * duration, job_levels, remote, adaptive.
 */
export function RecommendationCard({ rec, index, onRefine, onCompare }) {
  const { name, url, test_type, description, duration, job_levels, remote, adaptive } = rec;

  return (
    <div style={styles.card}>
      {/* Index indicator */}
      <div style={styles.indexDot}>{index + 1}</div>

      <div style={styles.body}>
        {/* Header */}
        <div style={styles.header}>
          <a href={url} target="_blank" rel="noopener noreferrer" style={styles.title}>
            {name}
          </a>
          <div style={styles.chips}>
            {test_type && (
              <StatusBadge variant="beta">{test_type}</StatusBadge>
            )}
            {duration && (
              <span style={styles.chip}>{duration}</span>
            )}
          </div>
        </div>

        {/* Description */}
        {description && (
          <p style={styles.description}>{description}</p>
        )}

        {/* Metadata chips row */}
        <div style={styles.metaRow}>
          {job_levels?.length > 0 && job_levels.map((jl) => (
            <span key={jl} style={styles.chip}>{jl}</span>
          ))}
          {remote && (
            <span style={{ ...styles.chip, ...styles.chipGreen }}>Remote</span>
          )}
          {adaptive && (
            <span style={{ ...styles.chip, ...styles.chipBlue }}>Adaptive</span>
          )}
        </div>

        {/* Actions */}
        <div style={styles.actions}>
          <button style={styles.btnSecondary} onClick={() => onRefine?.(rec)}>
            Refine
          </button>
          <button style={styles.btnGhost} onClick={() => onCompare?.(rec)}>
            Compare
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: 'flex',
    gap: '16px',
    background: '#ffffff',
    border: '1px solid #e5e5e5',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: 'rgba(0,0,0,0.04) 0px 1px 2px 0px',
    transition: 'box-shadow 150ms ease',
  },
  indexDot: {
    flexShrink: 0,
    width: '28px',
    height: '28px',
    borderRadius: '9999px',
    background: '#0a0a0a',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 600,
    marginTop: '2px',
  },
  body: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '8px',
  },
  title: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#111111',
    textDecoration: 'none',
    lineHeight: 1.4,
  },
  chips: {
    display: 'flex',
    gap: '6px',
    flexWrap: 'wrap',
  },
  description: {
    fontSize: '14px',
    color: '#555555',
    lineHeight: 1.6,
    margin: 0,
  },
  metaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  chip: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '2px 10px',
    borderRadius: '9999px',
    fontSize: '12px',
    fontWeight: 400,
    background: '#f5f5f5',
    color: '#555555',
    border: '1px solid #e5e5e5',
  },
  chipGreen: {
    background: '#dcfce7',
    color: '#166534',
    border: '1px solid #bbf7d0',
  },
  chipBlue: {
    background: '#dbeafe',
    color: '#1a3fc4',
    border: '1px solid #bfdbfe',
  },
  actions: {
    display: 'flex',
    gap: '8px',
    marginTop: '4px',
  },
  btnSecondary: {
    padding: '6px 16px',
    borderRadius: '9999px',
    border: '1px solid #0a0a0a',
    background: 'transparent',
    color: '#111111',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  btnGhost: {
    padding: '6px 16px',
    borderRadius: '9999px',
    border: '1px solid #e5e5e5',
    background: 'transparent',
    color: '#555555',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
};
