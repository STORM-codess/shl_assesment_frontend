import React from 'react';

const FIELDS = [
  { key: 'description', label: 'Purpose' },
  { key: 'test_type', label: 'Test Type' },
  { key: 'job_levels', label: 'Target Roles', render: (v) => Array.isArray(v) ? v.join(', ') : v },
  { key: 'duration', label: 'Duration' },
  { key: 'remote', label: 'Remote', render: (v) => (v ? 'Yes' : 'No') },
  { key: 'adaptive', label: 'Adaptive', render: (v) => (v ? 'Yes' : 'No') },
  { key: 'language', label: 'Languages', render: (v) => Array.isArray(v) ? v.join(', ') : v },
];

/**
 * Two-column comparison panel for "comparison" query type.
 * Accepts up to two catalog assessment objects.
 */
export function ComparisonPanel({ items = [] }) {
  const [a, b] = items;
  if (!a && !b) return null;

  return (
    <div style={styles.panel}>
      <p style={styles.eyebrow}>Side-by-side comparison</p>

      {/* Column headers */}
      <div style={styles.grid}>
        <div style={styles.labelCol} />
        <div style={styles.valueCol}>
          <a href={a?.url} target="_blank" rel="noopener noreferrer" style={styles.colTitle}>
            {a?.name ?? '—'}
          </a>
        </div>
        {b && (
          <div style={styles.valueCol}>
            <a href={b?.url} target="_blank" rel="noopener noreferrer" style={styles.colTitle}>
              {b?.name ?? '—'}
            </a>
          </div>
        )}
      </div>

      <div style={styles.divider} />

      {/* Rows */}
      {FIELDS.map(({ key, label, render }) => {
        const valA = a?.[key];
        const valB = b?.[key];
        const fmt = render ?? ((v) => (v != null ? String(v) : '—'));

        return (
          <div key={key} style={styles.grid}>
            <div style={styles.labelCol}>
              <span style={styles.label}>{label}</span>
            </div>
            <div style={styles.valueCol}>
              <span style={styles.value}>{fmt(valA) || '—'}</span>
            </div>
            {b && (
              <div style={styles.valueCol}>
                <span style={styles.value}>{fmt(valB) || '—'}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  panel: {
    background: '#ffffff',
    border: '1px solid #e5e5e5',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  eyebrow: {
    margin: 0,
    padding: '12px 20px',
    fontSize: '12px',
    fontWeight: 600,
    color: '#888888',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    background: '#f5f5f5',
    borderBottom: '1px solid #e5e5e5',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '140px 1fr 1fr',
    borderBottom: '1px solid #f0f0f0',
  },
  labelCol: {
    padding: '12px 16px',
    background: '#fafafa',
    borderRight: '1px solid #f0f0f0',
    display: 'flex',
    alignItems: 'flex-start',
  },
  valueCol: {
    padding: '12px 16px',
    borderRight: '1px solid #f0f0f0',
  },
  label: {
    fontSize: '13px',
    fontWeight: 500,
    color: '#888888',
  },
  value: {
    fontSize: '14px',
    color: '#333333',
    lineHeight: 1.5,
  },
  colTitle: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#111111',
    textDecoration: 'none',
  },
  divider: {
    height: '1px',
    background: '#e5e5e5',
  },
};
