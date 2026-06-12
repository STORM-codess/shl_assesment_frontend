import React, { useState } from 'react';
import { useChat } from './hooks/useChat';
import { ChatWidget } from './components/ChatWidget';
import { ComparisonPanel } from './components/ComparisonPanel';

/**
 * Root layout:
 * - Left sidebar: branding, context coverage, active constraints
 * - Right main: ChatWidget (full height)
 * - Comparison drawer: slides up when lastQueryType === 'comparison'
 */
export default function App() {
  const chat = useChat();
  const [comparisonItems, setComparisonItems] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  // Trigger comparison from a recommendation card
  const handleCompare = (rec) => {
    setComparisonItems((prev) => {
      const next = prev.find((r) => r.name === rec.name) ? prev : [...prev, rec].slice(-2);
      return next;
    });
    setShowComparison(true);
  };

  // Send a refinement from the card refine button as a new user message
  const handleRefine = (rec) => {
    chat.sendMessage(`Refine: I'd like to include assessments similar to "${rec.name}" but with updated constraints.`);
  };

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; }
        html, body, #root { margin: 0; padding: 0; height: 100%; }
        body {
          font-family: 'DM Sans', Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif;
          background: #f5f5f5;
          color: #111111;
          -webkit-font-smoothing: antialiased;
        }
        /* Animated loading dots */
        @keyframes dot-bounce {
          0%, 80%, 100% { transform: scale(0.7); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #e5e5e5; border-radius: 4px; }
      `}</style>

      <div style={styles.shell}>
        {/* Promo banner */}
        <div style={styles.promoBanner}>
          Assessment Advisor — AI-powered SHL test advisor
        </div>

        <div style={styles.main}>
          {/* Sidebar */}
          <aside style={styles.sidebar}>
            <div style={styles.logoMark}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>

            <div style={styles.sideSection}>
              <p style={styles.sideLabel}>Scope</p>
              <p style={styles.sideMeta}>Find the right SHL assessment for any role — just describe who you're hiring.</p>
            </div>

            <div style={styles.divider} />

            {/* Context coverage indicators */}
            <div style={styles.sideSection}>
              <p style={styles.sideLabel}>Context coverage</p>
              <CoverageDot label="Audience" filled={chat.turnCount > 0} />
              <CoverageDot label="Purpose" filled={chat.recommendations.length > 0} />
              <CoverageDot label="Focus area" filled={chat.conversationStage === 'recommendation'} />
            </div>

            <div style={styles.divider} />

            {/* Active constraints extracted from conversation */}
            <div style={styles.sideSection}>
              <p style={styles.sideLabel}>Session</p>
              <div style={styles.stagePill}>
                {STAGE_ICON[chat.conversationStage]}
                <span style={styles.stageText}>
                  {STAGE_LABEL[chat.conversationStage] ?? 'Discovery'}
                </span>
              </div>
            </div>

            {/* Comparison toggle */}
            {comparisonItems.length > 0 && (
              <>
                <div style={styles.divider} />
                <div style={styles.sideSection}>
                  <p style={styles.sideLabel}>Comparison</p>
                  <button
                    style={styles.compareToggle}
                    onClick={() => setShowComparison((v) => !v)}
                  >
                    {showComparison ? 'Hide' : 'Show'} comparison
                    <span style={styles.compareBadge}>{comparisonItems.length}</span>
                  </button>
                  <button
                    style={styles.clearCompare}
                    onClick={() => { setComparisonItems([]); setShowComparison(false); }}
                  >
                    Clear
                  </button>
                </div>
              </>
            )}

            <div style={styles.sideFooter}>
              <p style={styles.footerMicro}>Stateless · 8-turn limit · 30s timeout</p>
            </div>
          </aside>

          {/* Chat area */}
          <div style={styles.chatColumn}>
            {showComparison && comparisonItems.length > 0 && (
              <div style={styles.comparisonDrawer}>
                <ComparisonPanel items={comparisonItems} />
              </div>
            )}

            <ChatWidget
              messages={chat.messages}
              recommendations={chat.recommendations}
              conversationStage={chat.conversationStage}
              lastQueryType={chat.lastQueryType}
              endOfConversation={chat.endOfConversation}
              isLoading={chat.isLoading}
              error={chat.error}
              turnCount={chat.turnCount}
              atTurnLimit={chat.atTurnLimit}
              onSend={chat.sendMessage}
              onReset={chat.reset}
              onRefine={handleRefine}
              onCompare={handleCompare}
            />
          </div>
        </div>
      </div>
    </>
  );
}

function CoverageDot({ label, filled }) {
  return (
    <div style={dotStyles.row}>
      <div style={{ ...dotStyles.dot, ...(filled ? dotStyles.dotFilled : {}) }} />
      <span style={{ ...dotStyles.label, ...(filled ? dotStyles.labelFilled : {}) }}>{label}</span>
    </div>
  );
}

const dotStyles = {
  row: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' },
  dot: { width: '8px', height: '8px', borderRadius: '9999px', background: '#e5e5e5', flexShrink: 0 },
  dotFilled: { background: '#166534' },
  label: { fontSize: '13px', color: '#888888' },
  labelFilled: { color: '#166534', fontWeight: 500 },
};

const STAGE_LABEL = {
  discovery: 'Discovery',
  clarification: 'Clarifying',
  recommendation: 'Recommending',
  refinement: 'Refining',
};

const STAGE_ICON = {
  discovery: '◦ ',
  clarification: '? ',
  recommendation: '✓ ',
  refinement: '↻ ',
};

const styles = {
  shell: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    background: '#f5f5f5',
  },
  promoBanner: {
    background: '#0a0a0a',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 500,
    textAlign: 'center',
    padding: '10px 24px',
    letterSpacing: '0.01em',
    flexShrink: 0,
  },
  main: {
    flex: 1,
    display: 'flex',
    overflow: 'hidden',
    maxWidth: '1280px',
    margin: '0 auto',
    width: '100%',
    padding: '24px',
    gap: '20px',
  },
  sidebar: {
    width: '220px',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0',
  },
  logoMark: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    background: '#0a0a0a',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  sideSection: {
    padding: '12px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  sideLabel: {
    margin: '0 0 8px',
    fontSize: '11px',
    fontWeight: 600,
    color: '#aaaaaa',
    letterSpacing: '0.07em',
    textTransform: 'uppercase',
  },
  sideMeta: {
    margin: 0,
    fontSize: '13px',
    color: '#555555',
    lineHeight: 1.5,
  },
  divider: {
    height: '1px',
    background: '#e5e5e5',
  },
  stagePill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '5px 12px',
    borderRadius: '9999px',
    background: '#f5f5f5',
    border: '1px solid #e5e5e5',
    width: 'fit-content',
  },
  stageText: {
    fontSize: '13px',
    fontWeight: 500,
    color: '#333333',
  },
  compareToggle: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '9999px',
    border: '1px solid #0a0a0a',
    background: 'transparent',
    color: '#111111',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
    width: 'fit-content',
  },
  compareBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '18px',
    height: '18px',
    borderRadius: '9999px',
    background: '#0a0a0a',
    color: '#ffffff',
    fontSize: '11px',
    fontWeight: 600,
  },
  clearCompare: {
    padding: '4px 0',
    border: 'none',
    background: 'transparent',
    color: '#888888',
    fontSize: '12px',
    cursor: 'pointer',
    fontFamily: 'inherit',
    textAlign: 'left',
  },
  sideFooter: {
    marginTop: 'auto',
    paddingTop: '16px',
  },
  footerMicro: {
    margin: 0,
    fontSize: '11px',
    color: '#aaaaaa',
    lineHeight: 1.5,
  },
  chatColumn: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    minHeight: 0,
  },
  comparisonDrawer: {
    flexShrink: 0,
    maxHeight: '320px',
    overflowY: 'auto',
    borderRadius: '16px',
    border: '1px solid #e5e5e5',
    boxShadow: 'rgba(0,0,0,0.08) 0px 4px 6px 0px',
  },
};
