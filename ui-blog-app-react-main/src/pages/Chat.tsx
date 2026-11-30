import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { getToken } from "../auth";
import NavigationBar from "../components/NavigationBar";
import {
  ASK_STRINGS,
  CHAT_STRINGS,
  CHAT_ROLES,
  REQUEST_FIELDS,
  STREAM_PROTOCOL,
  API_URLS,
} from "../constant";
import { isStreamChunk, type ChatMessage } from "../types";

const Chat = () => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const q = question.trim();
    if (!q || loading) return;

    setError("");
    setQuestion("");
    setMessages((prev) => [
      ...prev,
      { role: CHAT_ROLES.USER, content: q },
      { role: CHAT_ROLES.ASSISTANT, content: "" },
    ]);
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch(API_URLS.ASK_STREAM, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ [REQUEST_FIELDS.QUESTION]: q }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        throw new Error(CHAT_STRINGS.STREAM_ERROR);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // SSE events are separated by a blank line.
        const events = buffer.split("\n\n");
        buffer = events.pop() ?? ""; // keep the last, possibly incomplete chunk

        for (const evt of events) {
          const line = evt.trim();
          if (!line.startsWith("data:")) continue;

          const payload = line.slice(5).trim();
          if (payload === "[DONE]") continue;

          const chunk: unknown = JSON.parse(payload);
          if (!isStreamChunk(chunk)) {
            throw new Error(CHAT_STRINGS.MALFORMED_CHUNK_ERROR);
          }
          appendToLastAssistantMessage(chunk.text);
        }
      }
    } catch (err: unknown) {
      if (!(err instanceof Error) || err.name !== STREAM_PROTOCOL.ABORT_ERROR_NAME) {
        setError(CHAT_STRINGS.LOAD_ERROR);
      }
    } finally {
      setLoading(false);
    }
  };

  const appendToLastAssistantMessage = (chunk: string): void => {
    setMessages((prev) => {
      const next = [...prev];
      const lastIndex = next.length - 1;
      const last = next[lastIndex];
      if (!last) return prev;
      next[lastIndex] = { ...last, content: last.content + chunk };
      return next;
    });
  };

  return (
    <div>
      <NavigationBar />
      <div className="page chat-page">
        <h1>{ASK_STRINGS.TITLE}</h1>

        <div className="chat-window">
          {messages.length === 0 && (
            <p className="empty-state">{CHAT_STRINGS.EMPTY}</p>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.role}`}>
              {m.content || (m.role === CHAT_ROLES.ASSISTANT && loading && i === messages.length - 1 ? CHAT_STRINGS.STREAMING_MARKER : "")}
            </div>
          ))}
        </div>

        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleSubmit} className="chat-input-row">
          <input
            className="search-box"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={ASK_STRINGS.QUESTION_PLACEHOLDER}
            disabled={loading}
          />
          <button className="btn" type="submit" disabled={loading}>
            {loading ? ASK_STRINGS.SUBMITTING : ASK_STRINGS.SUBMIT}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;