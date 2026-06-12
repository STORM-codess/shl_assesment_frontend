import React, { useEffect, useRef } from 'react';
import { MessageBubble } from './MessageBubble';
import { RecommendationCard } from './RecommendationCard';
import { ComparisonPanel } from './ComparisonPanel';
import { ErrorBanner } from './ErrorBanner';
import { ChatInput } from './ChatInput';
import { SessionControls } from './SessionControls';
import { StatusBadge } from './ui/StatusBadge';
import { STAGE_LABEL } from '../constants/styles';

const WELCOME_MESSAGE = `Hi! I help you find the right SHL assessments for your hiring needs.

Tell me about the role you're hiring for — job title, seniority level, and what skills you want to measure — and I'll recommend the best assessments from the catalog.`;

/**
 * Main chat widget. Receives all state from App via the useChat hook.
 */
export function ChatWidget({
  messages,
  recommendations,
  conversationStage,
  lastQueryType,
  endOfConversation,
  isLoading,
  error,
  turnCount,
  atTurnLimit,
  onSend,
  onReset,
  onRefine,
  onCompare,
}) {
  const bottomRef = useRef(null);
  const isComparison = lastQueryType === 'comparison';
  const isOutOfScope = lastQueryType === 'out_of_scope';

  // Scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const stageLabel = STAGE_LABEL[conversationStage] ?? conversationStage;

  return (
    <div style={styles.widget}>
      {/* Session controls */}
      <SessionControls
        turnCount={turnCount}
        onReset={onReset}
        endOfConversation={endOfConversation}
      />

      {/* Messages pane */}
      <div style={styles.messagesPane}>
        {/* Welcome state */}
        {messages.length === 0 && (
          <div style={styles.welcome}>
            <div style={styles.welcomeIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 12l2 2 4-4" />
                <path d="M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
              </svg>
            </div>
            <p style={styles.welcomeText}>{WELCOME_MESSAGE}</p>
            <div style={styles.quickPrompts}>
              {QUICK_PROMPTS.map((p) => (
                <button key={p} style={styles.quickBtn} onClick={() => onSend(p)}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message history */}
        {messages.map((msg, i) => (
          <MessageBubble key={i} role={msg.role} content={msg.content} />
        ))}

        {/* Loading bubble */}
        {isLoading && <MessageBubble role="assistant" content="" isLoading />}

        {/* Stage indicator */}
        {messages.length > 0 && !isLoading && (
          <div style={styles.stageRow}>
            <StatusBadge variant="stage">{stageLabel}</StatusBadge>
          </div>
        )}

        {/* Out-of-scope refusal card */}
        {isOutOfScope && !isLoading && (
          <div style={styles.refusalCard}>
            <span style={styles.refusalIcon}>↩</span>
            <span style={styles.refusalText}>
              That topic is outside my scope. Try asking about an assessment for a specific role or skill.
            </span>
          </div>
        )}

        {/* Comparison panel */}
        {isComparison && recommendations.length === 0 && !isLoading && (
          <ComparisonPanel items={[]} />
        )}

        {/* Recommendations */}
        {!isComparison && recommendations.length > 0 && (
          <div style={styles.recsSection}>
            <p style={styles.recsLabel}>
              {recommendations.length} assessment{recommendations.length !== 1 ? 's' : ''} recommended
            </p>
            <div style={styles.recsList}>
              {recommendations.map((rec, i) => (
                <RecommendationCard
                  key={rec.name + i}
                  rec={rec}
                  index={i}
                  onRefine={onRefine}
                  onCompare={onCompare}
                />
              ))}
            </div>
          </div>
        )}

        {/* End of conversation CTA */}
        {endOfConversation && (
          <div style={styles.endCta}>
            <p style={styles.endText}>Search complete. Ready to start over?</p>
            <button style={styles.endBtn} onClick={onReset}>
              Start new search
            </button>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Error banner */}
      {error && (
        <div style={styles.errorWrap}>
          <ErrorBanner message={error} onRetry={() => {}} />
        </div>
      )}

      {/* Input */}
      <ChatInput
        onSend={onSend}
        isLoading={isLoading}
        disabled={atTurnLimit || endOfConversation}
        placeholder={
          atTurnLimit
            ? 'Turn limit reached — start a new search'
            : endOfConversation
            ? 'Conversation ended — start a new search'
            : 'Describe the role you are hiring for…'
        }
      />
    </div>
  );
}

const QUICK_PROMPTS = [
  'Hiring a senior Java developer',
  'Entry-level customer service rep',
  'Mid-level data analyst with SQL skills',
];

const styles = {
  widget: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    background: '#ffffff',
    borderRadius: '20px',
    border: '1px solid #e5e5e5',
    overflow: 'hidden',
    boxShadow: 'rgba(0,0,0,0.08) 0px 4px 6px 0px',
  },
  messagesPane: {
    flex: 1,
    overflowY: 'auto',
    padding: '20px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  welcome: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '16px',
    padding: '24px 8px',
  },
  welcomeIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '9999px',
    background: '#f5f5f5',
    border: '1px solid #e5e5e5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#333333',
  },
  welcomeText: {
    margin: 0,
    fontSize: '14px',
    color: '#555555',
    lineHeight: 1.6,
    maxWidth: '400px',
    whiteSpace: 'pre-line',
  },
  quickPrompts: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    justifyContent: 'center',
  },
  quickBtn: {
    padding: '8px 16px',
    borderRadius: '9999px',
    border: '1px solid #e5e5e5',
    background: '#fafafa',
    color: '#333333',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  stageRow: {
    display: 'flex',
    justifyContent: 'center',
    margin: '8px 0',
  },
  refusalCard: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    padding: '14px 16px',
    background: '#fafafa',
    border: '1px solid #e5e5e5',
    borderRadius: '12px',
    margin: '8px 0',
  },
  refusalIcon: {
    fontSize: '16px',
    color: '#888888',
    flexShrink: 0,
  },
  refusalText: {
    fontSize: '14px',
    color: '#555555',
    lineHeight: 1.5,
  },
  recsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginTop: '8px',
  },
  recsLabel: {
    margin: 0,
    fontSize: '12px',
    fontWeight: 600,
    color: '#888888',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  recsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  endCta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '14px 16px',
    background: '#f5f5f5',
    borderRadius: '12px',
    margin: '12px 0',
  },
  endText: {
    margin: 0,
    fontSize: '14px',
    color: '#333333',
    fontWeight: 500,
  },
  endBtn: {
    padding: '8px 20px',
    borderRadius: '9999px',
    border: 'none',
    background: '#0a0a0a',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
    flexShrink: 0,
  },
  errorWrap: {
    padding: '0 16px 8px',
  },
};
