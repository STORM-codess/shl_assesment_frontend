import { useState, useCallback, useRef } from 'react';
import { sendChat } from '../api/chatApi';

const MAX_TURNS = 8;
const REQUEST_TIMEOUT_MS = 30_000;

/**
 * Manages the full conversation lifecycle.
 * Exposes messages, recommendations, loading/error states, and send/reset actions.
 */
export function useChat() {
  const [messages, setMessages] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [conversationStage, setConversationStage] = useState('discovery');
  const [lastQueryType, setLastQueryType] = useState(null);
  const [endOfConversation, setEndOfConversation] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  // Turn count = number of user messages
  const turnCount = messages.filter((m) => m.role === 'user').length;
  const atTurnLimit = turnCount >= MAX_TURNS;

  const sendMessage = useCallback(
    async (content) => {
      if (isLoading || atTurnLimit || endOfConversation) return;

      const userMsg = { role: 'user', content };
      const nextMessages = [...messages, userMsg];

      setMessages(nextMessages);
      setIsLoading(true);
      setError(null);

      // Abort controller for timeout
      const controller = new AbortController();
      abortRef.current = controller;
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      try {
        const data = await sendChat(nextMessages);
        clearTimeout(timer);

        const assistantMsg = { role: 'assistant', content: data.reply };
        setMessages((prev) => [...prev, assistantMsg]);
        setRecommendations(data.recommendations ?? []);
        setEndOfConversation(data.end_of_conversation ?? false);

        // Infer stage heuristics from recommendations + query type
        if (data.recommendations?.length > 0) {
          setConversationStage('recommendation');
        } else if (data.end_of_conversation) {
          setConversationStage('recommendation');
        } else {
          setConversationStage('clarification');
        }

        if (data.last_query_type) setLastQueryType(data.last_query_type);
      } catch (err) {
        clearTimeout(timer);
        if (err.name === 'AbortError') {
          setError('Request timed out. Please try again.');
        } else {
          setError(err.message || 'Something went wrong. Please retry.');
        }
        // Roll back the optimistic user message on error
        setMessages(messages);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading, atTurnLimit, endOfConversation],
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
    setRecommendations([]);
    setConversationStage('discovery');
    setLastQueryType(null);
    setEndOfConversation(false);
    setIsLoading(false);
    setError(null);
  }, []);

  return {
    messages,
    recommendations,
    conversationStage,
    lastQueryType,
    endOfConversation,
    isLoading,
    error,
    turnCount,
    atTurnLimit,
    sendMessage,
    reset,
  };
}
