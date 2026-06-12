import React, { useState, useRef, useEffect } from 'react';

/**
 * Chat input bar. Sends on Enter (Shift+Enter for newline).
 * Disabled when loading, at turn limit, or conversation ended.
 */
export function ChatInput({ onSend, isLoading, disabled, placeholder }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  // Auto-grow textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || isLoading || disabled) return;
    onSend(trimmed);
    setValue('');
  };

  const isDisabled = isLoading || disabled;

  return (
    <div style={styles.wrapper}>
      <div style={{ ...styles.inputRow, ...(isDisabled ? styles.inputRowDisabled : {}) }}>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder ?? 'Describe the role you are hiring for…'}
          disabled={isDisabled}
          rows={1}
          style={styles.textarea}
        />
        <button
          onClick={submit}
          disabled={isDisabled || !value.trim()}
          style={{
            ...styles.sendBtn,
            ...(isDisabled || !value.trim() ? styles.sendBtnDisabled : {}),
          }}
          aria-label="Send message"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
      <p style={styles.hint}>Press Enter to send · Shift+Enter for a new line</p>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    padding: '12px 16px 14px',
    borderTop: '1px solid #e5e5e5',
  },
  inputRow: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '8px',
    border: '1px solid #e5e5e5',
    borderRadius: '14px',
    padding: '8px 8px 8px 14px',
    background: '#ffffff',
    transition: 'border-color 150ms ease',
  },
  inputRowDisabled: {
    background: '#fafafa',
    opacity: 0.7,
  },
  textarea: {
    flex: 1,
    border: 'none',
    outline: 'none',
    resize: 'none',
    fontSize: '14px',
    color: '#111111',
    background: 'transparent',
    fontFamily: 'DM Sans, Inter, Helvetica Neue, sans-serif',
    lineHeight: 1.5,
    minHeight: '24px',
    maxHeight: '160px',
    overflowY: 'auto',
  },
  sendBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '9999px',
    border: 'none',
    background: '#0a0a0a',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    transition: 'opacity 150ms ease',
  },
  sendBtnDisabled: {
    background: '#e5e5e5',
    cursor: 'not-allowed',
  },
  hint: {
    margin: 0,
    fontSize: '11px',
    color: '#bbbbbb',
    textAlign: 'center',
  },
};
