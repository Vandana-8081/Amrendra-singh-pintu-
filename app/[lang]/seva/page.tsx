import type { Metadata } from 'next';
import Link from 'next/link';
import { G, path, type Lang } from '../../../lib/site';
import { pageMeta } from '../../../lib/meta';
import { PhotoCard } from '../../../components/Blocks';
import SectionWave from '../../../components/SectionWave';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta(lang === 'en' ? 'en' : 'hi', 'seva');
}

export default async function Seva({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang: Lang = rawLang === 'en' ? 'en' : 'hi';
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  const metrics = [
    {
      num: '5,000+',
      text: t('अयोध्या नगर (भादर ब्लॉक) में कंबल एवं शॉल वितरण से लाभान्वित नागरिक।', 'People reached with blankets and shawls at Ayodhya Nagar (Bhadar block).'),
    },
    {
      num: '12,000+',
      text: t('अमेठी विधानसभा क्षेत्र में भाजपा सदस्यता महाअभियान से जुड़े सदस्य।', 'Members enrolled in the BJP membership drive across Amethi Assembly.'),
    },
    {
      num: '9',
      text: t('सामाजिक सहायता, स्वास्थ्य, गौसेवा व ग्राम विकास के प्रमुख सेवा क्षेत्र।', 'Major areas of social welfare, healthcare, gau-seva and rural development.'),
    },
    {
      num: '2005–12',
      text: t('जिला पंचायत सदस्य (2005–10) तथा ब्लॉक प्रमुख, अमेठी (2012) के रूप में जनसेवा।', 'Public representation as Zila Panchayat Member (2005–10) and Block Pramukh, Amethi (2012).'),
    },
  ];

  const areas = [
    {
      cls: 'jsv-area-lg',
      img: '/assets/img/seva-health.jpg',
      title: t('कोरोना सेवा एवं निःशुल्क स्वास्थ्य शिविर', 'Pandemic Relief & Free Health Camps'),
      text: t(
        'कोरोना महामारी में परिवार सहित राशन, दवा व भोजन वितरण तथा गरीब, बीमार व असहाय लोगों के उपचार हेतु निःशुल्क स्वास्थ्य शिविरों का आयोजन।',
        'Led ration, medicine and meal distribution with family during COVID-19, alongside free health camps for the sick and needy.'
      ),
    },
    {
      cls: 'jsv-area-sm',
      img: '/assets/img/seva-vivah.jpg',
      title: t('कन्या विवाह सहायता एवं पारिवारिक सहयोग', 'Kanya Vivah Assistance & Family Support'),
      text: t(
        'आर्थिक रूप से कमजोर परिवारों की कन्याओं के विवाह में आर्थिक एवं सामाजिक सहयोग तथा नवदंपति को आशीर्वाद एवं संबल।',
        'Financial and social support for marriages of daughters from economically weaker families, standing beside them with blessings and care.'
      ),
    },
    {
      cls: 'jsv-area-sm',
      img: '/assets/img/t/g10.jpg',
      title: t('रक्षाबंधन नारी सम्मान समारोह', 'Raksha Bandhan Nari Samman Samaroh'),
      text: t(
        'ग्राम पंचायत सेमरा (ब्लॉक भेंटुआ, अमेठी) में मातृशक्ति व बहनों का सम्मान, रक्षाबंधन पर्व पर आत्मीय संवाद एवं उपहार भेंट।',
        'Honouring mothers and sisters at Gram Panchayat Semra (Bhentua block, Amethi) with Raksha Bandhan celebrations, warm dialogue and gifts.'
      ),
    },
    {
      cls: 'jsv-area-md',
      img: '/assets/img/t/g32.jpg',
      title: t('वरिष्ठ नागरिक सेवा एवं सम्मानजनक देखभाल', 'Senior Citizen Care & Dignified Support'),
      text: t(
        'बुज़ुर्गों के लिए सुरक्षित, स्नेहपूर्ण और सम्मानजनक वातावरण के साथ उचित भोजन, आश्रय, स्वास्थ्य सेवा, भावनात्मक सहयोग और शांतिपूर्ण व सम्मानपूर्ण जीवन के अवसर उपलब्ध कराना।',
        'Providing a safe, caring, and dignified environment for elderly people, along with proper food, shelter, healthcare, emotional support, and opportunities for a peaceful and respectful life.'
      ),
    },
    {
      cls: 'jsv-area-md',
      img: '/assets/img/t/g16.jpg',
      title: t('लोहिया समग्र ग्राम विकास, हैंडपंप एवं सौर ऊर्जा', 'Village Development, Water & Solar Utilities'),
      text: t(
        'अमेठी की पिछड़ी ग्रामसभाओं को डॉ. राम मनोहर लोहिया समग्र ग्राम विकास योजना में चयनित कराने तथा सार्वजनिक स्थलों पर हैंडपंप व सौर ऊर्जा सुविधाएँ स्थापित कराने का कार्य।',
        'Worked to include backward gram sabhas under Dr. Ram Manohar Lohia Samagra Gram Vikas Yojana and installed handpumps and solar utilities at public places.'
      ),
    },
  ];

  const visualPhotos = G.filter((g) => ['seva', 'prog'].includes(g[3])).slice(0, 8);

  return (
    <div className="jsv-page">
      <section className="jsv-hero">
        <img src="/assets/img/g/g25.jpg" alt={t('जनसेवा अभियान', 'Janseva Drive')} fetchPriority="high" />
        <div className="jsv-hero-overlay" aria-hidden="true" />
        <div className="wrap jsv-hero-inner">
          <div className="jsv-hero-copy">
            <h1>{t('जनसेवा एवं जनजीवन', 'Janseva')}</h1>
            <p>
              {t(
                'संकट के समय सहायता, स्वास्थ्य शिविर, कन्या विवाह, पेंशन, आवास, गौसेवा और ग्राम विकास — ज़रूरत पड़ने पर जनमानस के साथ खड़े रहने का निरंतर सफ़र।',
                'A continuing journey of standing with people when support is needed—spanning relief, healthcare, welfare schemes and village development.'
              )}
            </p>
          </div>
        </div>
      </section>

      <SectionWave fromBg="#081621" toBg="#fbfaf7" darkStroke overlay />

      <section id="scale" className="jsv-scale">
        <div className="wrap jsv-scale-grid">
          <div className="jsv-scale-photo rv">
            <img src="/assets/img/t/g13.jpg" alt={t('कंबल वितरण एवं जनसेवा', 'Blanket distribution and Janseva')} loading="lazy" />
            <div className="jsv-scale-photo-shade" aria-hidden="true" />
          </div>

          <div className="jsv-scale-copy rv d1">
            <h2>
              {t('सेवा का संकल्प', 'The capacity to serve')}{' '}
              <span>{t('जनसहभागिता के साथ बढ़ा', 'grew with public trust')}</span>
            </h2>
            <p className="jsv-scale-intro">
              {t(
                'कोरोना काल में परिवार सहित राशन, दवा और भोजन वितरण से लेकर कन्या विवाह, निःशुल्क स्वास्थ्य शिविर, पेंशन-आवास सहायता और ग्राम विकास तक सेवा का दायरा निरंतर विस्तृत हुआ।',
                'From ration, medicine and food distribution with family during the pandemic to health camps, housing assistance and village development, public support expanded steadily.'
              )}
            </p>

            <p className="jsv-scale-sub">{t('सेवा का विस्तार', 'Reach of assistance')}</p>
            <div className="jsv-metrics">
              {metrics.map((m) => (
                <div key={m.num} className="jsv-metric-card">
                  <strong>{m.num}</strong>
                  <p>{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="areas" className="jsv-areas">
        <div className="wrap">
          <div className="jsv-areas-head rv">
            <h2>
              {t('जनसेवा के', 'The main areas of')}{' '}
              <span>{t('प्रमुख क्षेत्र', 'community service')}</span>
            </h2>
            <p>
              {t(
                'सहायता का स्वरूप कभी एक ढाँचे तक सीमित नहीं रहा। हर परिवार और ग्रामसभा की वास्तविक आवश्यकता के अनुसार सेवा कार्यों ने रूप लिया।',
                'Support has never followed a single format. Its form has changed according to the real needs of each family and situation.'
              )}
            </p>
          </div>

          <div className="jsv-bento">
            {areas.map((a) => (
              <article key={a.title} className={`jsv-bento-card ${a.cls} rv`}>
                <img src={a.img} alt={a.title} loading="lazy" />
                <div className="jsv-bento-shade" aria-hidden="true" />
                <div className="jsv-bento-body">
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="jsv-spotlight">
        <img src="/assets/img/t/g10.jpg" alt={t('नारी सम्मान एवं सामुदायिक संवाद', "Women's honour and community outreach")} loading="lazy" />
        <div className="jsv-spotlight-overlay" aria-hidden="true" />
        <div className="wrap jsv-spotlight-inner">
          <div className="jsv-spotlight-copy rv">
            <h2>
              {t('मातृशक्ति, परिवारों और', 'Among women, families and')}{' '}
              <span>{t('स्थानीय समाज के बीच', 'local communities')}</span>
            </h2>
            <p>
              {t(
                'विधवा महिलाओं, वरिष्ठ नागरिकों और आर्थिक रूप से कमजोर परिवारों को पेंशन एवं आवासीय योजनाओं का लाभ दिलाना तथा रक्षाबंधन नारी सम्मान समारोह जैसे कार्यक्रम इस सेवा-कार्य का प्रमुख हिस्सा रहे हैं।',
                'Connecting widowed women, senior citizens and economically weaker families with pension and housing schemes, alongside events like the Nari Samman Samaroh, has been central to this work.'
              )}
            </p>
            <p>
              {t(
                'सामाजिक सहायता केवल आयोजनों तक सीमित नहीं रही। घर, स्वास्थ्य शिविर, गौशाला, ग्रामसभा बैठकें और जनसंपर्क — हर स्थान पर आवश्यकता के अनुसार सहयोग पहुँचाया गया।',
                'Social assistance has not been limited to formal events. Homes, health camps, gaushalas, village meetings and public gatherings have all become settings where help adapted to the need.'
              )}
            </p>
            <div className="jsv-spotlight-pills">
              <span>{t('मातृशक्ति', 'Women')}</span>
              <span>{t('परिवार', 'Families')}</span>
              <span>{t('ग्रामसभा', 'Villages')}</span>
            </div>
          </div>
        </div>
      </section>

      <SectionWave fromBg="#081621" toBg="#f0e9de" flip darkStroke overlay />

      <section id="visuals" className="jsv-visuals">
        <div className="wrap slider">
          <div className="jsv-visuals-head rv">
            <div>
              <h2>
                {t('सेवा की तस्वीरें', 'Photographs of service')}{' '}
                <span>{t('शब्दों से अधिक कहती हैं', 'often say more than words')}</span>
              </h2>
              <p>
                {t(
                  'जनसंपर्क, सेवा और प्रत्यक्ष सहभागिता के ये क्षण इस यात्रा का सबसे जीवंत प्रमाण हैं।',
                  'Moments of presence, assistance and direct engagement form the most vivid record of this journey.'
                )}
              </p>
            </div>
            <div className="jsv-visuals-actions">
              <div className="nav-btns">
                <button data-prev aria-label={t('पिछला', 'Previous')}>←</button>
                <button data-next aria-label={t('अगला', 'Next')}>→</button>
              </div>
              <Link className="meetings-all-link" href={`${path(lang, 'gallery')}#photos`}>
                {t('पूरी गैलरी', 'Full gallery')} →
              </Link>
            </div>
          </div>
          <div className="rail">
            {visualPhotos.map((g) => (
              <PhotoCard key={g[0]} g={g} lang={lang} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
