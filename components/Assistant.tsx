'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { path, type Lang } from '../lib/site';

interface AssistantLink {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatMessage {
  role: 'bot' | 'user';
  text: string;
  isWelcome?: boolean;
  links?: AssistantLink[];
}

export default function Assistant({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      role: 'bot',
      isWelcome: true,
      text: t('मैं आपकी क्या मदद कर सकता हूँ?', 'How can I help you?'),
    },
  ]);

  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const suggestions = [
    t(`अमरेंद्र सिंह 'पिन्टू' कौन हैं?`, `Who is Amarendra Singh 'Pintu'?`),
    t('उनके जीवन और पृष्ठभूमि के बारे में बताएँ।', 'Tell me about his background.'),
    t('उनकी राजनीतिक यात्रा क्या है?', 'What is his political journey?'),
    t('कौन-कौन से जनसेवा कार्य दर्ज हैं?', 'What public work is documented?'),
    t('ताज़ा अपडेट दिखाएँ।', 'Show latest updates.'),
    t('फ़ोटो गैलरी दिखाएँ।', 'Show photos.'),
  ];

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].isWelcome) {
        return [
          {
            role: 'bot',
            isWelcome: true,
            text: hi ? 'मैं आपकी क्या मदद कर सकता हूँ?' : 'How can I help you?',
          },
        ];
      }
      return prev;
    });
  }, [hi, lang]);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!listRef.current) return;
    if (messages.length > 1 || loading) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    } else {
      listRef.current.scrollTop = 0;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  async function sendQuery(text: string): Promise<void> {
    const q = text.trim();
    if (!q || loading) return;
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q, lang }),
      });
      const data = (await res.json()) as { reply?: string; links?: AssistantLink[] };
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text:
            data?.reply ||
            t('कृपया कुछ देर बाद पुनः प्रयास करें।', 'Please try again in a moment.'),
          links: Array.isArray(data?.links) ? data.links : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: t(
            'नेटवर्क समस्या के कारण उत्तर नहीं मिल सका। आप सीधे संपर्क पेज देख सकते हैं।',
            'Could not reach the assistant right now. You can visit the Contact page directly.'
          ),
          links: [{ label: t('संपर्क पेज →', 'Contact page →'), href: path(lang, 'contact') }],
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const showSuggestions = messages.length === 1 && !loading;

  return (
    <div className="ai-wrap">
      {open ? (
        <section
          className="ai-panel"
          role="dialog"
          aria-label={t('प्रोफ़ाइल सहायक', 'Profile assistant')}
          data-lenis-prevent
        >
          <header className="ai-head">
            <div className="ai-head-info">
              <strong>{t('प्रोफ़ाइल सहायक', 'Profile assistant')}</strong>
              <span>
                {t(
                  'उत्तर केवल इस वेबसाइट की आधिकारिक जानकारी पर आधारित हैं।',
                  'Answers are based only on the official profile on this website.'
                )}
              </span>
            </div>
            <button
              type="button"
              className="ai-close"
              aria-label={t('बंद करें', 'Close')}
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </header>

          <div className="ai-messages" ref={listRef} aria-live="polite" data-lenis-prevent>
            {messages.map((m, idx) => (
              <div key={idx} className={`ai-msg ${m.role === 'user' ? 'ai-msg-user' : 'ai-msg-bot'}`}>
                <p>{m.text}</p>
                {m.links && m.links.length > 0 ? (
                  <div className="ai-msg-links">
                    {m.links.map((lk) =>
                      lk.external ? (
                        <a key={lk.href} href={lk.href} target="_blank" rel="noopener noreferrer">
                          {lk.label}
                        </a>
                      ) : (
                        <Link key={lk.href} href={lk.href} onClick={() => setOpen(false)}>
                          {lk.label}
                        </Link>
                      )
                    )}
                  </div>
                ) : null}
              </div>
            ))}

            {showSuggestions ? (
              <div className="ai-suggestions">
                <p className="ai-sug-title">{t('सुझाए गए प्रश्न', 'Suggested questions')}</p>
                {suggestions.map((s) => (
                  <button key={s} type="button" className="ai-suggestion-pill" onClick={() => sendQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
            ) : null}

            {loading ? (
              <div className="ai-msg ai-msg-bot ai-typing" aria-label={t('सोच रहा है...', 'Thinking...')}>
                <span />
                <span />
                <span />
              </div>
            ) : null}
          </div>

          <form
            className="ai-form"
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('अपना प्रश्न लिखें', 'Type your question')}
              maxLength={400}
            />
            <button type="submit" disabled={!input.trim() || loading} aria-label={t('भेजें', 'Send')}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 2 11 13" />
                <path d="m22 2-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        className={`ai-fab${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-label={open ? t('सहायक बंद करें', 'Close Assistant') : t('पिन्टू सहायक खोलें', 'Open Pintu Assistant')}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <span className="ai-fab-x" aria-hidden="true">×</span>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9L12 3z" />
          </svg>
        )}
      </button>
    </div>
  );
}
