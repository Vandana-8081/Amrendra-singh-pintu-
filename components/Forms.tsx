'use client';
// Forms open WhatsApp with a pre-filled message. To store them in APIForge instead, set NEXT_PUBLIC_API_URL.
import { useState, type FormEvent } from 'react';
import { WA, type Lang } from '../lib/site';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  panchayat: string;
  enquiryType: string;
  subject: string;
  message: string;
}

export default function ContactForms({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);

  const enquiryOptions: ReadonlyArray<{ value: string; label: string }> = [
    { value: 'general', label: t('सामान्य पूछताछ', 'General Enquiry') },
    { value: 'issue', label: t('जनसमस्या / शिकायत', 'Public Issue') },
    { value: 'media', label: t('मीडिया संपर्क', 'Media Enquiry') },
    { value: 'programme', label: t('कार्यक्रम आमंत्रण', 'Event Invitation') },
    { value: 'meeting', label: t('भेंट अनुरोध', 'Meeting Request') },
    { value: 'other', label: t('अन्य', 'Other') },
  ];

  async function onSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (String(fd.get('website') || '').trim()) return;

    const data: ContactFormData = {
      name: String(fd.get('name') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      panchayat: String(fd.get('panchayat') || '').trim(),
      enquiryType: String(fd.get('enquiryType') || 'general').trim(),
      subject: String(fd.get('subject') || '').trim(),
      message: String(fd.get('message') || '').trim(),
    };

    const selectedType = enquiryOptions.find((o) => o.value === data.enquiryType)?.label || data.enquiryType;
    const api = process.env.NEXT_PUBLIC_API_URL;
    setSending(true);
    try {
      if (api) {
        await fetch(api, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ form: 'contact', data }),
        });
        form.reset();
      } else {
        const lines = [
          t('नया संपर्क संदेश', 'New Contact Message'),
          `${t('नाम', 'Name')}: ${data.name}`,
          `${t('फ़ोन', 'Phone')}: ${data.phone}`,
          data.email ? `${t('ईमेल', 'Email')}: ${data.email}` : null,
          data.panchayat ? `${t('गाँव / पंचायत', 'Village / Panchayat')}: ${data.panchayat}` : null,
          `${t('प्रकार', 'Enquiry Type')}: ${selectedType}`,
          `${t('विषय', 'Subject')}: ${data.subject}`,
          `${t('संदेश', 'Message')}: ${data.message}`,
        ].filter((line): line is string => Boolean(line));
        window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
      }
      setDone(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="contact-card">
      <form onSubmit={onSubmit}>
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-honeypot" name="website" defaultValue="" />

        <div className="contact-card-head">
          <div className="contact-card-badge" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div>
            <h3>{t('संदेश भेजें', 'Send a message')}</h3>
          </div>
        </div>

        <div className="contact-form-fields">
          <div className="contact-row2">
            <label className="contact-field">
              <span className="contact-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                {t('पूरा नाम *', 'Full Name *')}
              </span>
              <input
                type="text"
                name="name"
                required
                maxLength={100}
                autoComplete="name"
                placeholder={t('उदा. राजेश कुमार', 'e.g. Rajesh Kumar')}
              />
            </label>

            <label className="contact-field">
              <span className="contact-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {t('मोबाइल नंबर *', 'Phone Number *')}
              </span>
              <input
                type="tel"
                name="phone"
                required
                maxLength={24}
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
              />
            </label>
          </div>

          <div className="contact-row2">
            <label className="contact-field">
              <span className="contact-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                {t('ईमेल पता (वैकल्पिक)', 'Email Address (Optional)')}
              </span>
              <input
                type="email"
                name="email"
                maxLength={160}
                inputMode="email"
                autoComplete="email"
                placeholder="e.g. name@example.com"
              />
            </label>

            <label className="contact-field">
              <span className="contact-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {t('गाँव / पंचायत', 'Village / Panchayat')}
              </span>
              <input
                type="text"
                name="panchayat"
                maxLength={120}
                placeholder={t('उदा. भादर / अमेठी', 'e.g. Bhadar / Amethi')}
              />
            </label>
          </div>

          <div className="contact-row2">
            <label className="contact-field">
              <span className="contact-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h10" />
                </svg>
                {t('संपर्क का प्रकार *', 'Enquiry Type *')}
              </span>
              <div className="contact-select-wrap">
                <select name="enquiryType" defaultValue="general">
                  {enquiryOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <svg className="contact-select-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </label>

            <label className="contact-field">
              <span className="contact-label">{t('विषय *', 'Subject *')}</span>
              <input
                type="text"
                name="subject"
                required
                maxLength={160}
                placeholder={t('उदा. सड़क मरम्मत / जनसमस्या', 'e.g. Road repair / Public issue')}
              />
            </label>
          </div>

          <label className="contact-field">
            <span className="contact-label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
                <path d="M16 13H8" />
                <path d="M16 17H8" />
                <path d="M10 9H8" />
              </svg>
              {t('संदेश या समस्या का विवरण *', 'Message or Grievance Details *')}
            </span>
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={4000}
              rows={6}
              placeholder={t(
                'कृपया अपनी समस्या, गाँव का स्थान या विषय विस्तार से लिखें...',
                'Please describe the issue, village location, or topic you wish to bring to attention...'
              )}
            />
          </label>
        </div>

        {done ? (
          <div className="contact-success" role="status">
            {process.env.NEXT_PUBLIC_API_URL
              ? t('आपका संदेश सफलतापूर्वक प्राप्त हो गया है। धन्यवाद!', 'Your message has been received. Thank you!')
              : t("WhatsApp खुल गया है। वहाँ 'Send' दबाएँ।", "WhatsApp has opened. Press 'Send' there.")}
          </div>
        ) : null}

        <div className="contact-form-foot">
          <button type="submit" className="contact-submit" disabled={sending}>
            <span>{t('संदेश भेजें', 'Send message')}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
          <div className="contact-form-note">
            {t(
              'कृपया केवल अपने संदेश से संबंधित आवश्यक जानकारी ही साझा करें।',
              'Please share only the information relevant to your message.'
            )}
          </div>
        </div>
      </form>
      <div className="contact-card-tri" aria-hidden="true" />
    </div>
  );
}
