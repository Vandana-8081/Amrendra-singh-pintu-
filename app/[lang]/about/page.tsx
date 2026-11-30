import type { Metadata } from 'next';
import Link from 'next/link';
import { NAME, path, type Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import AboutMilestones from '../../../components/AboutMilestones';
import JourneySteps from '../../../components/JourneySteps';
import SectionWave from '../../../components/SectionWave';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'about');
}

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  const sidebarFacts: ReadonlyArray<readonly [string, string]> = [
    [t('निवास', 'Residence'), t('ग्राम व पोस्ट रामगढ़, अमेठी, उत्तर प्रदेश', 'Village & Post Ramgarh, Amethi, Uttar Pradesh')],
    [t('अस्थायी निवास', 'Present Address'), t('विकास खण्ड, गोमती नगर, लखनऊ', 'Vikas Khand, Gomti Nagar, Lucknow')],
    [t('पिता का नाम', "Father's Name"), t('स्व. श्री लाल बहादुर सिंह', 'Late Shri Lal Bahadur Singh')],
    [t('जन्म तिथि', 'Date of Birth'), t('03 सितम्बर 1975', '3 September 1975')],
    [t('शिक्षा', 'Education'), t('स्नातक', 'Graduate')],
    [t('दल', 'Party'), t('भारतीय जनता पार्टी', 'Bharatiya Janata Party')],
  ];

  const orgContributions = [
    {
      amount: '₹11,00,000/-',
      title: t('राष्ट्रीय स्वयंसेवक संघ कार्यालय निर्माण', 'RSS Office Construction, Amethi'),
      text: t(
        'जनपद अमेठी में राष्ट्रीय स्वयंसेवक संघ के कार्यालय निर्माण में व्यक्तिगत रूप से ग्यारह लाख रुपये का आर्थिक सहयोग।',
        'Contributed ₹11,00,000/- personally toward the construction of the RSS office in Amethi district.'
      ),
    },
    {
      amount: '₹5,00,000/-',
      title: t('पार्टी फंड में योगदान', 'Party Fund Contribution'),
      text: t(
        'माननीय प्रधानमंत्री श्री नरेन्द्र मोदी जी के आह्वान पर पार्टी फंड में पाँच लाख रुपये का दान।',
        'Contributed ₹5,00,000/- to the party fund on the call of Hon’ble PM Shri Narendra Modi Ji.'
      ),
    },
    {
      amount: '12,000+',
      title: t('भाजपा सदस्यता महाअभियान', 'BJP Membership Drive'),
      text: t(
        'अमेठी विधानसभा क्षेत्र से बारह हजार से अधिक सदस्यों को भारतीय जनता पार्टी से जोड़ने का कार्य।',
        'Enrolled over 12,000 new members into the Bharatiya Janata Party from Amethi Assembly.'
      ),
    },
  ];

  return (
    <div className="about-ref-page">
      <header className="about-ref-header">
        <div className="wrap">
          <nav aria-label={t('ब्रेडक्रम्ब', 'Breadcrumb')} className="about-crumbs">
            <ol>
              <li>
                <Link href={path(lang, 'index')}>{t('मुख्य पृष्ठ', 'Home')}</Link>
                <span aria-hidden="true">›</span>
              </li>
              <li>
                <span aria-current="page">{t('परिचय एवं यात्रा', 'About & Journey')}</span>
              </li>
            </ol>
          </nav>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <h1>{NAME(lang)}</h1>
              <p className="about-hero-lead">
                {t(
                  "अमरेन्द्र सिंह ‘पिंटू’ जनपद अमेठी के ग्राम रामगढ़ के निवासी हैं तथा जनसेवा, ग्राम विकास और संगठनात्मक कार्यों के माध्यम से क्षेत्र में सक्रिय हैं।",
                  "Amarendra Singh 'Pintu' hails from Village Ramgarh in Amethi district and is active across the region through public service, village development and organisational work."
                )}
              </p>
              <p className="about-hero-loc">{t('ग्राम व पोस्ट रामगढ़, अमेठी, उत्तर प्रदेश', 'Ramgarh, Amethi, Uttar Pradesh')}</p>
            </div>

            <div className="about-hero-media">
              <div className="about-hero-portrait-box">
                <img src="/assets/img/about-portrait.png" alt={NAME(lang)} width={1024} height={1024} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <SectionWave fromBg="#fbfaf7" toBg="#ffffff" />

      <div id="biography" className="wrap about-bio-grid">
        <div className="about-bio-main">
          <section id="profile" aria-labelledby="profile-title" className="about-bio-sec">
            <h2 id="profile-title">{t('व्यक्तिगत परिचय', 'Personal profile')}</h2>
            <div className="about-prose">
              <p>
                {t(
                  "अमरेन्द्र सिंह ‘पिंटू’ का जन्म 03 सितम्बर 1975 को हुआ। उनके पिता स्व. श्री लाल बहादुर सिंह थे। वे अमेठी जनपद के ग्राम व पोस्ट रामगढ़ के स्थायी निवासी हैं तथा लखनऊ के गोमती नगर (विकास खण्ड) में भी उनका निवास है।",
                  "Amarendra Singh 'Pintu' was born on 3 September 1975 to Late Shri Lal Bahadur Singh. He is a permanent resident of Village & Post Ramgarh, Amethi, and also resides at Vikas Khand, Gomti Nagar, Lucknow."
                )}
              </p>
              <p>
                {t(
                  'उन्होंने स्नातक की शिक्षा प्राप्त की है और हिंदी व अंग्रेज़ी दोनों भाषाओं में संवाद करते हैं। प्रारंभ से ही वे ग्रामीण विकास, जनसमस्याओं के समाधान और सामाजिक कार्यों से जुड़े रहे हैं।',
                  'He holds a graduate degree and communicates in both Hindi and English. From early on, he has been engaged in rural development, resolving local civic issues and community initiatives.'
                )}
              </p>
            </div>
          </section>

          <section id="representation" aria-labelledby="rep-title" className="about-bio-sec">
            <h2 id="rep-title">{t('जनप्रतिनिधित्व एवं ग्राम विकास', 'Public representation & village development')}</h2>
            <div className="about-prose">
              <p>
                {t(
                  'वर्ष 2005 से 2010 तक उन्होंने जिला पंचायत सदस्य के रूप में क्षेत्रीय विकास एवं जनसमस्याओं के समाधान हेतु प्रभावी कार्य किया। इसके पश्चात वर्ष 2012 में वे ब्लॉक प्रमुख, अमेठी रहे और विकास कार्यों को प्राथमिकता दी।',
                  'From 2005 to 2010, he served as a Zila Panchayat Member, working on regional development and public grievances. In 2012, he served as Block Pramukh of Amethi, prioritising local infrastructure and development.'
                )}
              </p>
              <p>
                {t(
                  'वर्ष 2015 से 2020 तक पत्नी श्रीमती शशी सिंह के ग्राम प्रधान कार्यकाल में उन्होंने ग्राम विकास और जनकल्याणकारी योजनाओं के सफल क्रियान्वयन में सक्रिय सहयोग प्रदान किया।',
                  'Between 2015 and 2020, he actively supported village development and welfare scheme implementation during his wife Smt. Shashi Singh’s tenure as Gram Pradhan.'
                )}
              </p>
            </div>
          </section>

          <section id="public-engagement" aria-labelledby="engage-title" className="about-bio-sec">
            <h2 id="engage-title">{t('जनसंपर्क और सामाजिक कार्य', 'Public engagement & social work')}</h2>
            <div className="about-prose">
              <p>
                {t(
                  'सामाजिक कार्यों के माध्यम से वे क्षेत्र की जनता से सीधे जुड़े रहे हैं और भारतीय जनता पार्टी में सक्रिय हैं। कोरोना महामारी के समय परिवार सहित राशन, दवा व भोजन वितरण से लेकर निःशुल्क स्वास्थ्य शिविरों, कन्या विवाह सहयोग, गौसेवा और प्रत्येक मकर संक्रांति पर कंबल वितरण तक वे निरंतर सेवा में जुटे रहे हैं।',
                  'Through sustained social work, he remains directly connected with citizens and is active in the Bharatiya Janata Party—spanning COVID-19 relief, free health camps, daughter marriage support, gau-seva and annual winter blanket distribution.'
                )}
              </p>
            </div>
          </section>
        </div>

        <aside className="about-bio-aside" aria-label={t('जीवन परिचय', 'Biographical summary')}>
          <div className="about-aside-sticky">
            <dl className="about-aside-dl">
              {sidebarFacts.map(([label, val]) => (
                <div key={label} className="about-aside-row">
                  <dt>{label}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      <SectionWave fromBg="#ffffff" toBg="#f6f3ec" />

      <section id="journey" aria-labelledby="journey-title" className="about-journey-band">
        <div className="wrap">
          <div className="about-journey-head">
            <h2 id="journey-title">{t('राजनीतिक यात्रा', 'Political journey')}</h2>
            <p className="lead">
              {t(
                'अमरेन्द्र सिंह ‘पिंटू’ भारतीय जनता पार्टी के संगठनात्मक अभियानों, सदस्यता विस्तार और जनप्रतिनिधित्व के माध्यम से अमेठी में सक्रिय हैं।',
                "Amarendra Singh 'Pintu' is active in Amethi through Bharatiya Janata Party organisational campaigns, membership expansion and public representation."
              )}
            </p>
          </div>

          <div className="about-journey-grid">
            <div className="about-journey-left">
              <span className="about-j-label">{NAME(lang)}</span>
              <h3>{t('सार्वजनिक जीवन और भारतीय जनता पार्टी में', 'In public life and the Bharatiya Janata Party')}</h3>
              <ul className="about-j-table">
                <li>
                  <strong>{t('दल', 'Party')}</strong>
                  <span>{t('भारतीय जनता पार्टी में सक्रिय तथा विभिन्न अभियानों एवं कार्यक्रमों में सहभागिता।', 'Active in the Bharatiya Janata Party and key party programmes.')}</span>
                </li>
                <li>
                  <strong>{t('चुनावी अभियान', 'Election outreach')}</strong>
                  <span>{t('अमेठी–सुल्तानपुर स्थानीय प्राधिकरण विधान परिषद चुनाव में भाजपा प्रत्याशी श्री शैलेन्द्र प्रताप सिंह जी के साथ चुनावी सभाओं एवं जनसंपर्क अभियानों में सक्रिय भूमिका।', 'Active role in rallies and outreach with BJP MLC candidate Shri Shailendra Pratap Singh Ji in Amethi–Sultanpur.')}</span>
                </li>
                <li>
                  <strong>{t('पर्यावरण एवं सेवा', 'Environment & service')}</strong>
                  <span>{t('“एक पेड़ माँ के नाम” अभियान के तहत वृहद स्तर पर वृक्षारोपण तथा पिछड़ी ग्रामसभाओं के विकास हेतु सरकारी योजनाओं का समन्वय।', 'Led large-scale plantation under “Ek Ped Maa Ke Naam” and coordinated welfare & rural development schemes.')}</span>
                </li>
              </ul>
            </div>

            <div className="about-journey-card">
              <span className="about-j-label">{t('संगठनात्मक योगदान', 'Organisational Contributions')}</span>
              <h3>{t('संघ एवं पार्टी के प्रति समर्पण', 'Commitment to Sangh & Party')}</h3>
              <p className="about-j-card-note">
                {t('अमेठी में संगठन को सशक्त बनाने हेतु प्रमुख आर्थिक एवं संगठनात्मक योगदान।', 'Key organisational and financial contributions toward strengthening the movement in Amethi.')}
              </p>

              <JourneySteps items={orgContributions} />
            </div>
          </div>
        </div>
      </section>

      <SectionWave fromBg="#f6f3ec" toBg="#fbfaf7" flip />

      <AboutMilestones lang={lang} />

      <section className="about-explore">
        <div className="wrap">
          <div className="ed-nav-cards">
            <Link href={path(lang, 'seva')} className="ed-nav-card">
              <small>{t('आगे पढ़ें', 'Explore')}</small>
              <h3>{t('जनजीवन एवं जनसेवा', 'Public Life')} →</h3>
            </Link>
            <Link href={path(lang, 'meetings')} className="ed-nav-card">
              <small>{t('आगे पढ़ें', 'Explore')}</small>
              <h3>{t('भेंट एवं संवाद', 'Meetings & Dialogue')} →</h3>
            </Link>
            <Link href={path(lang, 'gallery')} className="ed-nav-card">
              <small>{t('आगे पढ़ें', 'Explore')}</small>
              <h3>{t('तस्वीरें एवं वीडियो', 'Photos & Videos')} →</h3>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
