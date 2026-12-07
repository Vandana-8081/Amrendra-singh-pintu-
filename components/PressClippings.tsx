'use client';
import { useEffect, useState } from 'react';
import type { Lang } from '../lib/site';
import DownloadLink from './DownloadLink';

interface PressItem {
  img: string;
  sourceHi: string;
  sourceEn: string;
  placeHi: string;
  placeEn: string;
  titleHi: string;
  titleEn: string;
  descHi: string;
  descEn: string;
}

const PRESS_ITEMS: readonly PressItem[] = [
  {
    img: '/assets/img/news/1.jpg',
    sourceHi: 'प्रेस रिपोर्ट',
    sourceEn: 'Press Report',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'मोदी जी के नेतृत्व में हुआ देश के महापुरुषों का सम्मान — पिन्टू',
    titleEn: 'Honouring national icons under PM Modi’s leadership — Pintu',
    descHi: 'सरदार वल्लभभाई पटेल की 150वीं जयंती पर आयोजित ‘रन फॉर यूनिटी’ कार्यक्रम में सहभागिता एवं जनसंवाद।',
    descEn: 'Participation in the Run for Unity programme on Sardar Vallabhbhai Patel’s 150th birth anniversary.',
  },
  {
    img: '/assets/img/news/2.jpg',
    sourceHi: 'दैनिक जागरण',
    sourceEn: 'Dainik Jagran',
    placeHi: 'भादर, अमेठी',
    placeEn: 'Bhadar, Amethi',
    titleHi: 'जनसेवा अभियान: 5,000 ज़रूरतमंदों को कंबल व शॉल वितरण',
    titleEn: 'Janseva drive: blankets and shawls distributed to 5,000 residents',
    descHi: 'अयोध्या नगर में ‘मन की बात’ श्रवण के उपरांत कंबल-शॉल वितरण कर ज़रूरतमंदों की सेवा का संकल्प दोहराया।',
    descEn: 'Following Mann Ki Baat listening, blankets and shawls were distributed to needy families in Ayodhya Nagar.',
  },
  {
    img: '/assets/img/news/3.jpg',
    sourceHi: 'अमर उजाला',
    sourceEn: 'Amar Ujala',
    placeHi: 'भेंटुआ, अमेठी',
    placeEn: 'Bhentua, Amethi',
    titleHi: 'भादर ब्लॉक के 32 स्थानों पर जनसंपर्क एवं संगठनात्मक संवाद',
    titleEn: 'Outreach across 32 locations in Bhadar block and booth dialogue',
    descHi: 'ग्रामीण क्षेत्रों में घर-घर संपर्क कर केंद्र व प्रदेश की जनकल्याणकारी योजनाओं की जानकारी साझा की।',
    descEn: 'Door-to-door outreach sharing central and state welfare schemes across rural gram sabhas.',
  },
  {
    img: '/assets/img/news/728984467_947474234985056_503269969463677903_n.jpg',
    sourceHi: 'समाचार पत्र',
    sourceEn: 'Press Coverage',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'ग्रामीण विकास और जनसमस्याओं के समाधान पर प्रमुख कवरेज',
    titleEn: 'Coverage on rural development and resolving local civic issues',
    descHi: 'क्षेत्रीय विकास, सड़क-बिजली व जल आपूर्ति से जुड़े जनहित के मुद्दों को प्राथमिकता से उठाया गया।',
    descEn: 'Local newspapers highlighted efforts on rural infrastructure, water, and public grievance redressal.',
  },
  {
    img: '/assets/img/news/756699792_1794303598208351_4427094177419186723_n.jpg',
    sourceHi: 'हिन्दुस्तान',
    sourceEn: 'Hindustan',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'नारी सम्मान एवं सामाजिक समरसता कार्यक्रम की रिपोर्ट',
    titleEn: 'Report on Women’s Honour and social harmony programme',
    descHi: 'ग्राम पंचायत स्तर पर मातृशक्ति सम्मान व बहनों के साथ रक्षाबंधन उत्सव की प्रमुख खबरें।',
    descEn: 'Prominent press coverage of Raksha Bandhan Nari Samman programmes at gram panchayat level.',
  },
  {
    img: '/assets/img/news/767793951_1849837773067445_416861719529810702_n.jpg',
    sourceHi: 'दैनिक जागरण',
    sourceEn: 'Dainik Jagran',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'मतदाता जागरूकता एवं बूथ सशक्तिकरण अभियान',
    titleEn: 'Voter awareness and booth strengthening campaign',
    descHi: 'युवाओं और नए पात्र नागरिकों को मतदाता सूची में जोड़ने हेतु बूथ-बूथ चलाए गए विशेष अभियान की रिपोर्ट।',
    descEn: 'Coverage of booth-level drives helping youth and eligible citizens enrol on the voter list.',
  },
  {
    img: '/assets/img/news/782637980_3285448581639707_809119002487255448_n.jpg',
    sourceHi: 'अमर उजाला',
    sourceEn: 'Amar Ujala',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'निःशुल्क स्वास्थ्य शिविर एवं ज़रूरतमंदों को चिकित्सा सहायता',
    titleEn: 'Free health camps and medical aid for needy families',
    descHi: 'ग्रामीण क्षेत्रों में लगाए गए स्वास्थ्य परीक्षण व दवा वितरण शिविरों का क्षेत्रीय समाचार-पत्रों में प्रकाशन।',
    descEn: 'Regional press coverage of free health check-up and medicine distribution camps in rural areas.',
  },
  {
    img: '/assets/img/news/785762634_1068726762765234_3132553114734465759_n.jpg',
    sourceHi: 'प्रेस रिपोर्ट',
    sourceEn: 'Press Report',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'संगठनात्मक बैठक और कार्यकर्ताओं के साथ जनसंवाद',
    titleEn: 'Organisational meeting and dialogue with party workers',
    descHi: 'शक्ति केंद्र व मंडल स्तर की बैठकों में जनकल्याण योजनाओं को अंतिम व्यक्ति तक पहुँचाने का आह्वान।',
    descEn: 'Discussions at Shakti Kendra and mandal meetings on delivering welfare schemes to the last mile.',
  },
  {
    img: '/assets/img/news/787701808_1061868356585603_932857694670993727_n.jpg',
    sourceHi: 'समाचार पत्र',
    sourceEn: 'Press Coverage',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'कन्या विवाह सहयोग एवं सामाजिक सहभागिता',
    titleEn: 'Kanya Vivah assistance and community participation',
    descHi: 'ज़रूरतमंद परिवारों की कन्याओं के विवाह में आर्थिक व सामाजिक सहयोग की सराहना।',
    descEn: 'Press report highlighting financial and social support extended to underprivileged families.',
  },
  {
    img: '/assets/img/news/788261072_905980358874625_5432535005882958638_n.jpg',
    sourceHi: 'पंजाब केसरी',
    sourceEn: 'Punjab Kesari',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'कोरोना काल में राशन, दवा एवं भोजन वितरण सेवा',
    titleEn: 'Ration, medicine and meal relief during COVID-19',
    descHi: 'महामारी के कठिन समय में परिवार सहित किए गए राहत एवं सेवा कार्यों की प्रेस रिपोर्ट।',
    descEn: 'Media coverage of humanitarian ration, medicine and meal support during the pandemic.',
  },
  {
    img: '/assets/img/news/798798500_1054333737210920_8018968315081715001_n.jpg',
    sourceHi: 'दैनिक जागरण',
    sourceEn: 'Dainik Jagran',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'वृद्धाश्रम सेवा एवं वरिष्ठ नागरिक सम्मान कार्यक्रम',
    titleEn: 'Old-age home service and senior citizen felicitation',
    descHi: 'गौरीगंज वृद्धाश्रम में बुज़ुर्गों की सेवा, भोजन व वस्त्र वितरण से जुड़ी खबर।',
    descEn: 'Report on serving meals, essentials and warmth to senior residents at Gauriganj.',
  },
  {
    img: '/assets/img/news/799149820_1783640259754562_8141955664208155638_n.jpg',
    sourceHi: 'अमर उजाला',
    sourceEn: 'Amar Ujala',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: '‘एक पेड़ माँ के नाम’ वृक्षारोपण महाअभियान',
    titleEn: '‘Ek Ped Maa Ke Naam’ plantation drive coverage',
    descHi: 'पर्यावरण संरक्षण के लिए ग्रामसभाओं में किए गए व्यापक वृक्षारोपण की मीडिया रिपोर्ट।',
    descEn: 'Press coverage of large-scale tree plantation drives across gram sabhas.',
  },
  {
    img: '/assets/img/news/815920321_1844431396726859_8167177889815069662_n.jpg',
    sourceHi: 'प्रेस रिपोर्ट',
    sourceEn: 'Press Report',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'चौपाल में सुनीं ग्रामीणों की समस्याएँ, त्वरित समाधान की पहल',
    titleEn: 'Village chaupal dialogue to address citizens’ grievances',
    descHi: 'गाँव-गाँव चौपाल लगाकर किसानों व स्थानीय निवासियों से सीधा संवाद।',
    descEn: 'Direct dialogue with farmers and villagers at local chaupals for prompt resolution.',
  },
  {
    img: '/assets/img/news/823153458_1412728927663260_3103857454214790318_n.jpg',
    sourceHi: 'हिन्दुस्तान',
    sourceEn: 'Hindustan',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'भाजपा सदस्यता महाअभियान में 12,000+ नए सदस्य जुड़े',
    titleEn: 'Over 12,000 new members enrolled in BJP membership drive',
    descHi: 'अमेठी विधानसभा में संगठन विस्तार और सदस्यता अभियान की सफलता पर समाचार।',
    descEn: 'Press coverage on organisational expansion and enrolment across Amethi Assembly.',
  },
  {
    img: '/assets/img/news/825239268_1159510553074062_3074112300678386326_n.jpg',
    sourceHi: 'समाचार पत्र',
    sourceEn: 'Press Coverage',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'तीर्थयात्रा प्रस्थान एवं सांस्कृतिक कार्यक्रम में सहभागिता',
    titleEn: 'Pilgrimage send-off and cultural gathering coverage',
    descHi: 'क्षेत्रवासियों के धार्मिक व सांस्कृतिक आयोजनों में आत्मीय सहभागिता की रिपोर्ट।',
    descEn: 'Coverage of community send-off ceremonies and cultural participation.',
  },
  {
    img: '/assets/img/news/825935511_1659837285816747_410207650845420895_n.jpg',
    sourceHi: 'तरुण मित्र',
    sourceEn: 'Tarun Mitra',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'पिछड़ी ग्रामसभाओं में पेयजल, हैंडपंप व सौर ऊर्जा सुविधाएँ',
    titleEn: 'Handpumps, drinking water and solar utilities in villages',
    descHi: 'ग्रामीण बुनियादी ढाँचे और जनसुविधाओं के विस्तार पर प्रकाशित खबर।',
    descEn: 'Report on expanding rural water and solar infrastructure across villages.',
  },
  {
    img: '/assets/img/news/828471247_3432538593584818_7903966868789164538_n.jpg',
    sourceHi: 'दैनिक जागरण',
    sourceEn: 'Dainik Jagran',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'आँगनवाड़ी कार्यकत्रियों एवं सेवा कर्मियों का सम्मान',
    titleEn: 'Felicitation of Anganwadi workers and community volunteers',
    descHi: 'सेवा संकल्प के अंतर्गत समाज सेवा से जुड़ी बहनों के सम्मान समारोह की खबर।',
    descEn: 'Media report on honouring grassroots Anganwadi workers under Sewa Sankalp.',
  },
  {
    img: '/assets/img/news/830540660_1627702925435063_4371218476873010646_n.jpg',
    sourceHi: 'अमर उजाला',
    sourceEn: 'Amar Ujala',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'सामुदायिक ‘मन की बात’ कार्यक्रम एवं जनसंवाद',
    titleEn: 'Community ‘Mann Ki Baat’ listening & public dialogue',
    descHi: 'बूथ स्तर पर नागरिकों के साथ सामूहिक श्रवण एवं सकारात्मक चर्चा की रिपोर्ट।',
    descEn: 'Report on collective Mann Ki Baat listening sessions at local booths.',
  },
  {
    img: '/assets/img/news/833785009_1899622601018572_8129270417435389177_n.jpg',
    sourceHi: 'प्रेस रिपोर्ट',
    sourceEn: 'Press Report',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'जनसुनवाई एवं स्थानीय विकास कार्यों की समीक्षा',
    titleEn: 'Public hearing and review of local development works',
    descHi: 'नागरिकों की समस्याओं के त्वरित निस्तारण हेतु किए जा रहे प्रयासों का प्रकाशन।',
    descEn: 'Coverage of public grievance hearings and follow-up on local works.',
  },
  {
    img: '/assets/img/news/871316179_3418424721860381_8510569584209938441_n.jpg',
    sourceHi: 'समाचार पत्र',
    sourceEn: 'Press Coverage',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'वरिष्ठ नेतृत्व के साथ संगठनात्मक एवं विकास चर्चा',
    titleEn: 'Organisational and regional development discussions',
    descHi: 'क्षेत्रीय आवश्यकताओं को उचित मंच तक पहुँचाने और जनसेवा कार्यों पर रिपोर्ट।',
    descEn: 'Press report on coordinating regional priorities with senior leadership.',
  },
  {
    img: '/assets/img/news/886376475_1609148240486356_8166680302846913445_n.jpg',
    sourceHi: 'हिन्दुस्तान',
    sourceEn: 'Hindustan',
    placeHi: 'अमेठी',
    placeEn: 'Amethi',
    titleHi: 'क्षेत्रीय दौरों एवं जनसंपर्क अभियानों की प्रमुख झलक',
    titleEn: 'Highlights from field visits and public outreach drives',
    descHi: 'अमेठी विधानसभा के विभिन्न ग्रामों में सतत जनसंपर्क व संवाद की मीडिया कवरेज।',
    descEn: 'Media highlights from continuous public outreach across Amethi Assembly.',
  },
];

export default function PressClippings({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  const [showAll, setShowAll] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const visibleItems = showAll ? PRESS_ITEMS : PRESS_ITEMS.slice(0, 6);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowLeft') setActiveIdx((c) => (c === null ? 0 : (c + PRESS_ITEMS.length - 1) % PRESS_ITEMS.length));
      if (e.key === 'ArrowRight') setActiveIdx((c) => (c === null ? 0 : (c + 1) % PRESS_ITEMS.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx]);

  const activeItem = activeIdx !== null ? PRESS_ITEMS[activeIdx] : null;

  return (
    <section id="press" aria-labelledby="press-title" className="press-section">
      <div className="wrap">
        <div className="press-head">
          <h2 id="press-title">{t('समाचार', 'News')}</h2>
          <div className="press-accent" aria-hidden="true" />
          <p className="press-sub">
            {t('प्रमुख समाचार-पत्रों में प्रकाशित खबरें एवं रिपोर्ट।', 'Reports and news coverage.')}
          </p>
        </div>

        <div className="press-grid">
          {visibleItems.map((item, idx) => (
            <article key={item.img} className="press-card" onClick={() => setActiveIdx(idx)}>
              <div className="press-media">
                <img src={item.img} alt={hi ? item.titleHi : item.titleEn} loading="lazy" />
              </div>
              <div className="press-body">
                <div className="press-meta">
                  <span className="press-pill">{hi ? item.sourceHi : item.sourceEn}</span>
                  <span className="press-loc">{hi ? item.placeHi : item.placeEn}</span>
                </div>
                <h3 className="press-title">{hi ? item.titleHi : item.titleEn}</h3>
                <p className="press-desc">{hi ? item.descHi : item.descEn}</p>
                <button
                  type="button"
                  className="press-more"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx(idx);
                  }}
                >
                  <span>{t('खबर देखें', 'View news')}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {PRESS_ITEMS.length > 6 && (
          <div className="press-toggle-wrap">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? t('कम समाचार दिखाएँ', 'Show fewer news')
                : t(`सभी समाचार देखें (${PRESS_ITEMS.length})`, `View all news (${PRESS_ITEMS.length})`)}
            </button>
          </div>
        )}
      </div>

      {activeItem && (
        <div
          className="lb on"
          role="dialog"
          aria-modal="true"
          aria-label={hi ? activeItem.titleHi : activeItem.titleEn}
          onClick={() => setActiveIdx(null)}
        >
          <button
            className="x"
            type="button"
            aria-label={t('बंद करें', 'Close')}
            onClick={() => setActiveIdx(null)}
          >
            ×
          </button>
          <button
            className="pv"
            type="button"
            aria-label={t('पिछला समाचार', 'Previous news')}
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((c) => (c === null ? 0 : (c + PRESS_ITEMS.length - 1) % PRESS_ITEMS.length));
            }}
          >
            ‹
          </button>
          <img
            src={activeItem.img}
            alt={hi ? activeItem.titleHi : activeItem.titleEn}
            onClick={(e) => e.stopPropagation()}
          />
          <p>
            {hi ? activeItem.sourceHi : activeItem.sourceEn} · {hi ? activeItem.titleHi : activeItem.titleEn}
          </p>
          <DownloadLink
            href={activeItem.img}
            filename={`news-clipping-${(activeIdx ?? 0) + 1}.jpg`}
            label={t('समाचार डाउनलोड करें', 'Download news clipping')}
            overlay
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="nx"
            type="button"
            aria-label={t('अगला समाचार', 'Next news')}
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((c) => (c === null ? 0 : (c + 1) % PRESS_ITEMS.length));
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
