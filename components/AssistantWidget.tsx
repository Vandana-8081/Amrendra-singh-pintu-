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
          id="ai-assistant-launcher"
          className="ai-fab"
          onClick={() => setOpen(true)}
          aria-label={t('सहायक से पूछें', 'Ask Assistant')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <line x1="8" y1="9" x2="16" y2="9" />
            <line x1="8" y1="13" x2="13" y2="13" />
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
