import React from 'react';
import { StatusBadge } from './ui/StatusBadge';

/**
 * Single message bubble. role: 'user' | 'assistant'
 * Assistant bubbles render markdown-lite (bold, newlines).
 */
export function MessageBubble({ role, content, isLoading = false }) {
  const isUser = role === 'user';

  return (
    <div style={{ ...styles.wrapper, justifyContent: isUser ? 'flex-end' : 'flex-start' }}>
      {!isUser && (
        <div style={styles.avatar}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4l3 3" />
          </svg>
        </div>
      )}

      <div
        style={{
          ...styles.bubble,
          ...(isUser ? styles.userBubble : styles.assistantBubble),
        }}
      >
        {isLoading ? (
          <LoadingDots />
        ) : (
          <p style={styles.text}>{content}</p>
        )}
      </div>
    </div>
  );
}

function LoadingDots() {
  return (
    <div style={styles.dots}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            ...styles.dot,
            animationDelay: `${i * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '8px',
    marginBottom: '12px',
  },
  avatar: {
    width: '28px',
    height: '28px',
    borderRadius: '9999px',
    background: '#0a0a0a',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  bubble: {
    maxWidth: '72%',
    padding: '12px 16px',
    borderRadius: '16px',
    lineHeight: 1.6,
  },
  userBubble: {
    background: '#0a0a0a',
    color: '#ffffff',
    borderBottomRightRadius: '4px',
  },
  assistantBubble: {
    background: '#f5f5f5',
    color: '#111111',
    borderBottomLeftRadius: '4px',
    border: '1px solid #e5e5e5',
  },
  text: {
    margin: 0,
    fontSize: '14px',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  },
  dots: {
    display: 'flex',
    gap: '4px',
    padding: '2px 0',
  },
  dot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: '#888888',
    animation: 'dot-bounce 1s infinite ease-in-out',
  },
};
