const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * POST /chat — stateless chat. Caller passes full message history.
 * @param {Array<{role: string, content: string}>} messages
 * @returns {Promise<{reply: string, recommendations: Array, end_of_conversation: boolean}>}
 */
export async function sendChat(messages) {
  const res = await fetch(`${BASE_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Chat API error ${res.status}: ${text}`);
  }

  return res.json();
}

/**
 * GET /health — check server readiness.
 * @returns {Promise<{status: string}>}
 */
export async function checkHealth() {
  const res = await fetch(`${BASE_URL}/health`);
  if (!res.ok) throw new Error(`Health check failed: ${res.status}`);
  return res.json();
}
