'use client';
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../lib/site';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export default function AssistantWidget({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  const welcomeText = t(
    "नमस्ते! मैं अमरेंद्र सिंह 'पिन्टू' की वेबसाइट और जनसेवा से जुड़ी आधिकारिक जानकारी खोजने में आपकी मदद कर सकता हूँ।",
    "Hello! I can help you explore Amarendra Singh 'Pintu's website and public information."
  );

  const suggestions = [
    t("अमरेंद्र सिंह 'पिन्टू' के बारे में बताएं", "Tell me about Amarendra Singh 'Pintu'"),
    t('जनसेवा और विकास कार्य देखें', 'Explore public service & seva work'),
    t('कार्यालय से संपर्क कैसे करें?', 'How can I contact the office?'),
  ];

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'assistant', text: welcomeText },
  ]);

  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome'
        ? [{ id: 'welcome', role: 'assistant', text: welcomeText }]
        : prev
    );
  }, [welcomeText]);

  useEffect(() => {
    if (!open) return;
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 140);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  async function sendQuestion(rawText: string) {
    const q = rawText.trim();
    if (!q || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: q,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          lang,
          messages: [...messages.filter((m) => m.id !== 'welcome').map(({ role, text }) => ({ role, text })), { role: 'user', text: q }].slice(-10),
        }),
      });
      const data = (await res.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text:
            data.reply ||
            t('जानकारी उपलब्ध नहीं हो सकी। कृपया पुनः प्रयास करें।', 'Could not fetch a reply right now. Please try again.'),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: t('नेटवर्क त्रुटि हुई। कृपया कुछ क्षण बाद पुनः प्रयास करें।', 'Network error. Please try again in a moment.'),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const showSuggestions = messages.length === 1 && !loading;

  return (
    <>
      {!open && (
        <button
          type="button"
          className="ai-fab"
          onClick={() => setOpen(true)}
          aria-label={t('सहायक से पूछें', 'Ask Assistant')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          <span className="ai-fab-label">{t('\u0938\u0939\u093e\u092f\u0915 \u0938\u0947 \u092a\u0942\u091b\u0947\u0902', 'Ask assistant')}</span>
        </button>
      )}

      {open && (
        <div
          className="ai-panel"
          role="dialog"
          aria-label={t('अमरेंद्र सहायक', 'Amrendra Assistant')}
        >
          <header className="ai-head">
            <div className="ai-head-brand">
              <span className="ai-head-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" />
                  <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
                </svg>
              </span>
              <div>
                <h2 className="ai-head-title">{t('अमरेंद्र सहायक', 'Amrendra Assistant')}</h2>
                <p className="ai-head-sub">{t('हिंदी या अंग्रेज़ी में पूछें', 'Ask in Hindi or English')}</p>
              </div>
            </div>
            <button
              type="button"
              className="ai-close"
              onClick={() => setOpen(false)}
              aria-label={t('बंद करें', 'Close assistant')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </header>

          <div ref={bodyRef} className="ai-body" data-lenis-prevent>
            {messages.map((m) => (
              <div key={m.id} className={`ai-msg-row ${m.role === 'user' ? 'is-user' : 'is-bot'}`}>
                <div className={`ai-msg ${m.role === 'user' ? 'is-user' : 'is-bot'}`}>
                  {m.text.split('\n').map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              </div>
            ))}

            {showSuggestions && (
              <div className="ai-chips">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="ai-chip"
                    onClick={() => void sendQuestion(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="ai-msg-row is-bot">
                <div className="ai-msg is-bot ai-typing" aria-label={t('जवाब लिख रहे हैं', 'Typing')}>
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          <form
            className="ai-foot"
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              className="ai-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('अपना प्रश्न लिखें...', 'Type your question...')}
              aria-label={t('अपना प्रश्न लिखें', 'Type your question')}
            />
            <button
              type="submit"
              className="ai-send"
              disabled={!input.trim() || loading}
              aria-label={t('भेजें', 'Send')}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
