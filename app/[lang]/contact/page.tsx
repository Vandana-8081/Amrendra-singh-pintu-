import type { Metadata } from 'next';
import { pageMeta } from '../../../lib/meta';
import ContactForms from '../../../components/Forms';
import SectionWave from '../../../components/SectionWave';
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, FB, X, IG, WA, NAME, type Lang } from '../../../lib/site';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'contact');
}

export default async function Contact({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-grid-bg" aria-hidden="true" />
        <div className="contact-hero-glow contact-hero-glow-saffron" aria-hidden="true" />
        <div className="contact-hero-glow contact-hero-glow-green" aria-hidden="true" />

        <div className="contact-container">
          <div className="contact-hero-grid">
            <div className="contact-hero-copy">
              <div className="contact-hero-copy-inner">
                <h1>{t('संपर्क करें', 'Connect')}</h1>
                <p>
                  {t(
                    'जनता से जुड़े मुद्दों, कार्यक्रम आमंत्रण, मीडिया संवाद या अन्य आधिकारिक संपर्क के लिए उपलब्ध माध्यमों का उपयोग करें।',
                    'For public matters, event invitations, media enquiries or other official communication, use the available contact channels.'
                  )}
                </p>
                <a href="#contact-main" className="contact-hero-cta">
                  <span>{t('संदेश भेजें', 'Send a message')}</span>
                  <span className="contact-hero-cta-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14" />
                      <path d="m19 12-7 7-7-7" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            <div className="contact-hero-media">
              <div className="contact-hero-portrait">
                <img src="/assets/img/contact-portrait.png" alt={NAME(lang)} width={856} height={1024} />
              </div>
            </div>
          </div>
        </div>

      </section>

      <SectionWave fromBg="#081621" toBg="#F8F4ED" darkStroke overlay />

      <section id="contact-main" className="contact-main-section">
        <div className="contact-container">
          <div className="contact-main-grid">
            <aside className="contact-sidebar">
              <h2>
                {t('सीधा और', 'Direct and')}
                <br />
                <span>{t('आधिकारिक संपर्क', 'official contact')}</span>
              </h2>
              <p>
                {t(
                  'जनसंपर्क, कार्यक्रमों और औपचारिक संवाद के लिए नीचे दिए गए संपर्क माध्यमों का उपयोग करें।',
                  'Use the contact channels below for public matters, programmes and formal communication.'
                )}
              </p>

              <div className="contact-channels">
                <div className="contact-channel-row">
                  <div className="contact-channel-badge" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div className="contact-channel-body">
                    <small>{t('ईमेल', 'Email')}</small>
                    <a href={`mailto:${EMAIL}`} className="contact-channel-link">
                      <span>{EMAIL}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </a>
                  </div>
                </div>

                <div className="contact-channel-row">
                  <div className="contact-channel-badge" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div className="contact-channel-body">
                    <small>{t('फ़ोन / WhatsApp', 'Phone / WhatsApp')}</small>
                    <a href={`tel:${PHONE_TEL}`} className="contact-channel-link">
                      <span>{PHONE_DISPLAY}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </a>
                  </div>
                </div>

                <div className="contact-channel-row">
                  <div className="contact-channel-badge" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="contact-channel-body">
                    <small>{t('स्थान', 'Location')}</small>
                    <span className="contact-channel-text">{t('अमेठी, उत्तर प्रदेश, भारत', 'Amethi, Uttar Pradesh, India')}</span>
                  </div>
                </div>

                <div className="contact-channel-row">
                  <div className="contact-channel-badge" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                    </svg>
                  </div>
                  <div className="contact-channel-body">
                    <small>{t('सोशल मीडिया', 'Social Channels')}</small>
                    <div className="contact-social-row">
                      <a href={FB} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="contact-social-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.5v3h2.6v8h3.4z" />
                        </svg>
                      </a>
                      <a href={IG} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="contact-social-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                      </a>
                      <a href={X} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="contact-social-btn">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </a>
                      <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="contact-social-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="contact-form-col">
              <ContactForms lang={lang} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
