import type { Metadata } from 'next';
import Link from 'next/link';
import { G, NAME, path, idx, tr, UPDATES, FB, IG, EMAIL, type Lang } from '../../lib/site';
import { pageMeta } from '../../lib/meta';
import { MeetingsSection } from '../../components/Blocks';
import HomeJourneyTimeline from '../../components/HomeJourneyTimeline';
import RecordCounterBand from '../../components/RecordCounterBand';
import SectionWave from '../../components/SectionWave';
import HomeHeroSlider from '../../components/HomeHeroSlider';
import PublicPresenceSlider from '../../components/PublicPresenceSlider';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'index');
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  const publicPhotos = [
    {
      id: 'presence-1',
      src: '/assets/img/presence/slide-1.jpg',
      caption: t('ग्राम सभा एवं जनसंपर्क कार्यक्रम में माताओं-बहनों से आत्मीय स्वागत व आशीर्वाद', 'Warm welcome and blessings from community women during a village outreach programme'),
      width: 1024,
      height: 768,
    },
    {
      id: 'presence-2',
      src: '/assets/img/presence/slide-2.jpg',
      caption: t('नारी शक्ति समारोह एवं विधानसभा स्तरीय कार्यक्रम, जनपद अमेठी', 'Nari Shakti Samaroh and assembly-level programme in Amethi'),
      width: 1024,
      height: 768,
    },
    {
      id: 'presence-3',
      src: '/assets/img/presence/slide-3.jpg',
      caption: t('तिरंगा यात्रा एवं जनसंपर्क के दौरान क्षेत्रवासियों के साथ पदयात्रा', 'Padayatra and public outreach march with citizens during Tiranga Yatra'),
      width: 1024,
      height: 683,
    },
    {
      id: 'presence-4',
      src: '/assets/img/presence/slide-4.jpg',
      caption: t('अस्पताल में उपचाराधीन बुज़ुर्ग से भेंट कर कुशलक्षेम और स्वास्थ्य सहायता', 'Visiting an elderly resident in hospital to check on recovery and extend support'),
      width: 1024,
      height: 576,
    },
    {
      id: 'presence-5',
      src: '/assets/img/presence/slide-5.jpg',
      caption: t('रक्षाबंधन एवं नारी सम्मान समारोह में बहनों को उपहार भेंट', 'Distributing gifts to sisters at a Raksha Bandhan and Nari Samman gathering'),
      width: 1024,
      height: 576,
    },
    {
      id: 'presence-6',
      src: '/assets/img/presence/slide-6.jpg',
      caption: t('गाँव की चौपाल में क्षेत्रवासियों से सीधा जनसंवाद और समस्या-समाधान', 'Direct public dialogue with villagers at a local chaupal'),
      width: 1024,
      height: 576,
    },
    {
      id: 'presence-7',
      src: '/assets/img/presence/slide-7.jpg',
      caption: t('ग्राम भ्रमण के दौरान कार्यकर्ताओं व स्थानीय नागरिकों से आत्मीय भेंट', 'Warm interaction with local residents and workers during a village visit'),
      width: 1024,
      height: 768,
    },
    {
      id: 'presence-8',
      src: '/assets/img/presence/slide-8.jpg',
      caption: t('ग्रामवासियों व वरिष्ठ नागरिकों के बीच अनौपचारिक संवाद', 'Informal conversation with village elders and residents'),
      width: 1024,
      height: 768,
    },
    {
      id: 'presence-9',
      src: '/assets/img/presence/slide-9.jpg',
      caption: t('बुज़ुर्ग सम्मान एवं सामुदायिक कार्यक्रम में वरिष्ठजनों का अभिनंदन', 'Felicitating senior citizens at a community elders’ honour programme'),
      width: 1024,
      height: 768,
    },
    {
      id: 'presence-10',
      src: '/assets/img/presence/slide-10.jpg',
      caption: t('सामाजिक आयोजन में क्षेत्रवासियों व सहयोगियों के साथ सामूहिक उपस्थिति', 'With community members and associates at a social gathering'),
      width: 1024,
      height: 768,
    },
  ];
  return (
    <>
      <HomeHeroSlider name={NAME(lang)} lang={lang} />


      <section className="lead-profile" aria-labelledby="lead-profile-title">
        <div className="wrap lead-profile-grid">
          <div className="lead-profile-copy">
            <h2 id="lead-profile-title" className="lead-profile-title rv">
              {hi ? 'जनसेवा, संगठन और जनसंवाद' : <>Public service, organisation<br />and outreach</>}
            </h2>
            <div className="lead-profile-body">
              <p className="rv d1">
                {t(
                  'अमरेन्द्र सिंह ‘पिंटू’ भारतीय जनता पार्टी से जुड़े हुए हैं और अमेठी विधानसभा (186) में जनसेवा एवं संगठनात्मक गतिविधियों के माध्यम से सक्रिय भूमिका निभाते रहे हैं। क्षेत्र के नागरिकों से निरंतर संवाद स्थापित करते हुए उन्होंने सामाजिक दायित्वों और जनकल्याण से जुड़े अनेक कार्यों में सहभागिता की है।',
                  "Amarendra Singh 'Pintu' is associated with the Bharatiya Janata Party and has remained active in Amethi Assembly (186) through public service and organisational initiatives. Maintaining continuous dialogue with citizens, he has participated in numerous efforts centred on social concern and public welfare."
                )}
              </p>
              <p className="rv d2">
                {t(
                  'जरूरतमंद परिवारों की सहायता, स्वास्थ्य शिविरों का आयोजन, कंबल वितरण, नारी सम्मान कार्यक्रम तथा मतदाता जागरूकता जैसे अभियानों के माध्यम से समाज के विभिन्न वर्गों तक पहुंच बनाने का प्रयास किया गया है।',
                  'Through support for families in need, health camps, blanket distribution, women’s honour programmes and voter awareness drives, sustained efforts have been made to reach all sections of society.'
                )}
              </p>
            </div>
            <div className="lead-profile-cta-wrap rv d3">
              <Link className="lead-profile-cta" href={path(lang, 'about')}>
                <span>{t('पूरा सफर पढ़ें', 'Read the full journey')}</span>
                <span className="lead-profile-cta-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="lead-profile-media rv">
            <div className="lead-profile-frame">
              <img src="/assets/img/pintu-profile-green.png" alt={NAME(lang)} loading="lazy" width={760} height={960} />
            </div>
          </div>
        </div>
      </section>

      <SectionWave fromBg="#FAF7F2" toBg="#fbfaf7" />

      <section id="political-journey" aria-labelledby="home-journey-title" className="about-milestones">
        <div className="wrap">
          <div className="sec-head" style={{ marginBottom: 44 }}>
            <div>
              <h2 id="home-journey-title">{t('राजनीतिक यात्रा', 'Political journey')}</h2>
              <p className="lead">
                {t(
                  'अमेठी विधानसभा क्षेत्र में जनप्रतिनिधित्व, संगठनात्मक दायित्व और भारतीय जनता पार्टी के अभियानों का सफ़र।',
                  'Public representation, organisational responsibilities and Bharatiya Janata Party initiatives across Amethi Assembly.'
                )}
              </p>
            </div>
            <Link className="btn btn-ghost btn-sm" href={`${path(lang, 'about')}#journey`}>
              {t('पूरा विवरण देखें', 'View full journey')} →
            </Link>
          </div>

          <HomeJourneyTimeline
            items={[
              {
                year: '2005–2010',
                label: t('जनप्रतिनिधित्व', 'Representation'),
                title: t('जिला पंचायत सदस्य', 'Zila Panchayat Member'),
                text: t('जिला पंचायत सदस्य के रूप में क्षेत्रीय विकास एवं जनसमस्याओं के समाधान हेतु प्रभावी कार्य।', 'Worked as Zila Panchayat Member on regional development and resolving local civic issues.'),
              },
              {
                year: '2012',
                label: t('जनप्रतिनिधित्व', 'Representation'),
                title: t('ब्लॉक प्रमुख, अमेठी', 'Block Pramukh, Amethi'),
                text: t('ब्लॉक प्रमुख, अमेठी के रूप में सफल नेतृत्व प्रदान करते हुए विकास कार्यों को प्राथमिकता दी।', 'Led local development initiatives as Block Pramukh, Amethi.'),
              },
              {
                year: '2015–2020',
                label: t('ग्राम विकास', 'Village Development'),
                title: t('ग्राम प्रधान कार्यकाल में सक्रिय सहयोग', 'Active support in Gram Pradhan tenure'),
                text: t('पत्नी श्रीमती शशी सिंह के ग्राम प्रधान कार्यकाल में ग्राम विकास व जनकल्याणकारी योजनाओं में सक्रिय सहयोग।', 'Actively supported village development and welfare schemes during Smt. Shashi Singh’s Gram Pradhan tenure.'),
              },
              {
                year: t('चुनावी अभियान', 'Outreach'),
                label: t('संगठन एवं जनसंपर्क', 'Organisation & Outreach'),
                title: t('विधान परिषद चुनावी जनसंपर्क', 'MLC Election Outreach'),
                text: t('अमेठी–सुल्तानपुर विधान परिषद चुनाव में भाजपा प्रत्याशी श्री शैलेन्द्र प्रताप सिंह जी के साथ चुनावी सभाओं एवं जनसंपर्क में सक्रिय भूमिका।', 'Active role in rallies and outreach with BJP MLC candidate Shri Shailendra Pratap Singh Ji in Amethi–Sultanpur.'),
              },
            ]}
          />
        </div>
      </section>

      <SectionWave fromBg="#fbfaf7" toBg="#F5EFE4" flip />

      <section className="public-presence" aria-labelledby="public-presence-title">
        <div className="wrap public-presence-grid">
          <div className="public-presence-copy rv">
            <h2 id="public-presence-title">
              {t('लोगों के बीच मौजूदगी ही सार्वजनिक पहचान', 'Presence among the people is the real ground')}
            </h2>
            <p className="lead">
              {t(
                'ग्रामसभाओं, सामाजिक कार्यक्रमों, जनसंवाद, स्थानीय बैठकों और ज़रूरतमंद परिवारों से मुलाकातों की तस्वीरें इस यात्रा का सबसे सजीव दस्तावेज़ हैं।',
                'Photographs from gram sabhas, social programmes, public outreach, local meetings and visits with families in need form the most vivid record of this journey.'
              )}
            </p>
            <p className="lead" style={{ marginTop: 14, fontSize: '0.98rem' }}>
              {t(
                'रक्षाबंधन नारी सम्मान समारोह, बुज़ुर्गों का सम्मान, कंबल वितरण और तीर्थयात्रा प्रस्थान जैसे आयोजनों में क्षेत्रवासियों के साथ सीधी सहभागिता और आत्मीय संवाद निरंतर जारी रहा है। हर गाँव और बूथ पर जनता के सुख-दुःख में साथ खड़े रहना ही इस जुड़ाव की असली ताकत है।',
                'Direct participation and heartfelt dialogue with residents across Raksha Bandhan Nari Samman programmes, elders’ felicitation ceremonies, blanket distribution drives and community journeys continue to anchor this bond in every village and booth.'
              )}
            </p>
            <Link className="public-presence-btn" href={`${path(lang, 'gallery')}#photos`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
              </svg>
              <span>{t('मीडिया', 'Media')}</span>
            </Link>
          </div>

          <PublicPresenceSlider photos={publicPhotos} lang={lang} />
        </div>
      </section>

      <SectionWave fromBg="#F5EFE4" toBg="#ffffff" />

      <MeetingsSection lang={lang} />

      <SectionWave fromBg="#ffffff" toBg="#FAF7F2" />

      <section className="ev-section ev-home" aria-labelledby="home-updates-title">
        <div className="wrap">
          <div className="sec-head" style={{ marginBottom: 34 }}>
            <div>
              <h2 id="home-updates-title">{t('क्षेत्र से ताज़ा अपडेट्स', 'Latest from the field')}</h2>
              <p className="lead">
                {t(
                  'जनसंवाद, सेवा संकल्प अभियान, वृद्धजन सेवा और सामाजिक कार्यक्रमों की झलक।',
                  'Highlights from public outreach, Sewa Sankalp drives, elderly care and community programmes.'
                )}
              </p>
            </div>
            <Link className="btn btn-ghost btn-sm" href={path(lang, 'updates')}>
              {t('सभी अपडेट्स देखें', 'View all updates')} →
            </Link>
          </div>
          <div className="home-upd-grid">
            {UPDATES.slice(0, 2).map((u) => (
              <Link key={u.slug} className="home-upd-card" href={`${path(lang, 'updates')}/${u.slug}`}>
                <div className="home-upd-media">
                  <img src={u.img} alt={tr(lang, u.title)} loading="lazy" />
                  <span className="home-upd-badge">{tr(lang, u.tag)}</span>
                </div>
                <div className="home-upd-body">
                  <h3>{tr(lang, u.title)}</h3>
                  <p className="home-upd-summary">{tr(lang, u.summary)}</p>
                  <span className="home-upd-more">
                    {t('आगे पढ़ें', 'Read more')} →
                  </span>
                </div>
                <div className="home-upd-foot">
                  <time dateTime={u.dateISO}>{tr(lang, u.date)}</time>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionWave fromBg="#FAF7F2" toBg="#14213d" />

      <RecordCounterBand lang={lang} />

      <SectionWave fromBg="#14213d" toBg="#f8f6f1" flip darkStroke />

      <section className="ecard-promo-section"><div className="wrap grid2 ecard-promo-grid">
        <div className="ecard-promo rv">
          <div className="ecard-promo-stage">
            <div className="ecard-mock-back" aria-hidden="true" />
            <div className="ecard-mock-front">
              <div className="ecard-mock-left">
                <strong>{t('शुभकामनाएँ', 'Greetings')}</strong>
                <div className="ecard-mock-line" />
                <div className="ecard-mock-user">
                  <span className="ecard-mock-avatar" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <circle cx="9" cy="9" r="2" />
                      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                    </svg>
                  </span>
                  <span>
                    <b>{t('आपका नाम', 'Your Name')}</b>
                    <small>{t('आपका गाँव', 'Your Village')}</small>
                  </span>
                </div>
              </div>
              <div className="ecard-mock-portrait">
                <img src="/assets/img/ecard-portrait.png" alt={NAME(lang)} loading="lazy" />
              </div>
            </div>
            <div className="ecard-promo-badge" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="14" x="2" y="5" rx="2" />
                <circle cx="8" cy="12" r="2" />
                <path d="M14 10h4" />
                <path d="M14 14h4" />
              </svg>
            </div>
          </div>

          <div className="ecard-promo-body">
            <h3>{t('आपके नाम से शुभकामना', 'Greetings with your name')}</h3>
            <p>
              {t(
                'त्योहार या अवसर चुनें, अपना नाम और फोटो जोड़ें, और कार्ड अपने परिवार व गाँव के साथ साझा करें।',
                'Choose a festival or occasion, add your name and photo, and share the card with your family and village.'
              )}
            </p>
            <div className="ecard-promo-steps">
              <span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
                {t('अवसर चुनें', 'Choose occasion')}
              </span>
              <span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                </svg>
                {t('नाम व फोटो जोड़ें', 'Add name & photo')}
              </span>
              <span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
                {t('डाउनलोड या साझा करें', 'Download or share')}
              </span>
            </div>
            <Link className="ecard-promo-cta" href={path(lang, 'greetings')}>
              <span>{t('शुभकामनाएँ', 'Make e-Card')}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="connect-promo rv d1">
          <div className="connect-promo-stage">
            <div className="connect-mock-back" aria-hidden="true" />
            <div className="connect-mock-front">
              <div className="connect-mock-top">
                <span>{t('186 विधानसभा अमेठी · जनसंपर्क', 'Amethi Assembly 186 · Connect')}</span>
                <i aria-hidden="true" />
              </div>
              <div className="connect-mock-rows">
                <div>
                  <small>{t('ईमेल', 'Email')}</small>
                  <b>{EMAIL}</b>
                </div>
                <div>
                  <small>{t('क्षेत्र', 'Constituency')}</small>
                  <b>{t('186 विधानसभा अमेठी', '186 Amethi Assembly')}</b>
                </div>
                <div>
                  <small>{t('स्थान', 'Location')}</small>
                  <b>{t('ग्राम व पोस्ट रामगढ़, अमेठी, उत्तर प्रदेश', 'Ramgarh, Amethi, Uttar Pradesh')}</b>
                </div>
              </div>
            </div>
            <div className="connect-promo-badge" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
          </div>

          <div className="ecard-promo-body">
            <h3>{t('सीधा संवाद एवं संपर्क', 'Direct Connect & Contact')}</h3>
            <p>
              {t(
                'जनसमस्या, कार्यक्रम आमंत्रण या अभियान से जुड़ने के लिए अपने गाँव व क्षेत्र की जानकारी सीधे टीम तक पहुँचाएँ।',
                'Share local issues, event invitations or your village details directly with the team to connect and collaborate.'
              )}
            </p>
            <div className="connect-promo-steps">
              <span>{t('✉️ संदेश भेजें', '✉️ Send message')}</span>
              <span>{t('🤝 अभियान से जुड़ें', '🤝 Join campaign')}</span>
              <span>{t('📍 अमेठी कार्यालय', '📍 Amethi Office')}</span>
            </div>
            <div className="connect-promo-actions">
              <Link className="connect-promo-cta" href={path(lang, 'contact')}>
                <span>{t('संपर्क करें', 'Connect now')}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div></section>

      <SectionWave fromBg="#f8f6f1" toBg="#F2ECE1" flip />

      <section className="social-updates alt" aria-labelledby="social-updates-title">
        <div className="wrap">
          <h2 id="social-updates-title">{t('सोशल मीडिया से नवीनतम अपडेट', 'Latest from social media')}</h2>
          <p className="social-updates-intro">{t('आधिकारिक फेसबुक और इंस्टाग्राम खातों से जनसंपर्क गतिविधियाँ, तस्वीरें और वीडियो देखें।', 'See public updates, community activities, photos and videos from the official Facebook and Instagram accounts.')}</p>
          <div className="social-updates-grid">
            <article className="social-feed-card">
              <header className="social-feed-head">
                <span className="social-brand-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.3Z" fill="currentColor" /></svg></span>
                <h3>{t('फेसबुक अपडेट', 'Facebook updates')}</h3>
                <a href={FB} target="_blank" rel="noopener noreferrer">{t('फेसबुक पेज खोलें ↗', 'Open Facebook ↗')}</a>
              </header>
              <iframe title={t('फेसबुक पेज अपडेट', 'Facebook page updates')} src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(FB)}&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`} loading="lazy" scrolling="no" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" className="social-facebook-frame" />
            </article>
            <article className="social-feed-card">
              <header className="social-feed-head">
                <span className="social-brand-icon instagram-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2.4"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2.4"/><circle cx="17.6" cy="6.6" r="1.3" fill="currentColor"/></svg></span>
                <h3>{t('इंस्टाग्राम अपडेट', 'Instagram updates')}</h3>
                <a href={IG} target="_blank" rel="noopener noreferrer">{t('इंस्टाग्राम प्रोफ़ाइल खोलें ↗', 'Open Instagram ↗')}</a>
              </header>
              <a className="social-instagram-profile" href={IG} target="_blank" rel="noopener noreferrer">
                <img src="/assets/img/portrait-formal.jpg" alt="" loading="lazy" />
                <span><strong>@45pintusingh</strong><small>{t('आधिकारिक इंस्टाग्राम प्रोफ़ाइल', 'Official Instagram profile')}</small></span>
                <span className="social-instagram-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2.2"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2.2"/><circle cx="17.6" cy="6.6" r="1.2" fill="currentColor"/></svg></span>
              </a>
              <div className="social-instagram-grid">
                {G.filter((g) => ['g10', 'g11', 'g12', 'g13', 'g16', 'g17'].includes(g[0])).map((g) => (
                  <a href={IG} target="_blank" rel="noopener noreferrer" key={g[0]} aria-label={`${t('इंस्टाग्राम पर देखें:', 'View on Instagram:')} ${g[4 + idx(lang)]}`}>
                    <img src={`/assets/img/t/${g[0]}.jpg`} alt={g[4 + idx(lang)] as string} loading="lazy" />
                  </a>
                ))}
              </div>
              <a className="social-instagram-follow" href={IG} target="_blank" rel="noopener noreferrer">{t('इंस्टाग्राम पर सभी अपडेट देखें ↗', 'View all updates on Instagram ↗')}</a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
