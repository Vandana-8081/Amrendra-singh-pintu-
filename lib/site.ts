export type Lang = 'hi' | 'en';
export type LocalizedPair = readonly [string, string];
export type PageKey =
  | 'index'
  | 'about'
  | 'vision'
  | 'seva'
  | 'ideals'
  | 'gallery'
  | 'news'
  | 'updates'
  | 'blogs'
  | 'greetings'
  | 'contact';

export interface NewsItem {
  src: LocalizedPair;
  date: LocalizedPair;
  title: LocalizedPair;
  text: LocalizedPair;
  url: string;
}

export interface TimelineItem {
  date: LocalizedPair;
  title: LocalizedPair;
  text: LocalizedPair;
  url: string | null;
}

export interface MeetingItem {
  id: string;
  img: string;
  width: number;
  height: number;
  alt: LocalizedPair;
  title: LocalizedPair;
  text: LocalizedPair;
}

export interface IdealItem {
  id: string;
  cat: 'bjp' | 'rss' | 'nation';
  img: string;
  years: LocalizedPair;
  name: LocalizedPair;
  role: LocalizedPair;
  isQuote: boolean;
  text: LocalizedPair;
}

export interface VideoItem {
  id: string;
  src: string;
  poster: string;
  date: LocalizedPair;
  place: LocalizedPair;
  tag: LocalizedPair;
  title: LocalizedPair;
  text: LocalizedPair;
}

export type GalleryItem = readonly [
  id: string,
  width: number,
  height: number,
  category: 'leaders' | 'org' | 'seva' | 'prog',
  captionHi: string,
  captionEn: string
];

export type VisionItem = readonly [
  icon: string,
  title: LocalizedPair,
  description: LocalizedPair
];

// All site content lives here. Edit this file to change text, gallery order/captions, news and timeline.
export const SITE_URL = 'https://amrendrasingh.in'; // CONFIRM the real domain
export const EMAIL = '45pintusingh@yahoo.com';
export const FB = 'https://www.facebook.com/45pintusingh';
export const X = 'https://x.com/45pintusingh';
export const IG = 'https://www.instagram.com/45pintusingh';
export const LANGS: readonly Lang[] = ['hi', 'en'];
export const PAGES: readonly PageKey[] = ['index', 'about', 'vision', 'seva', 'ideals', 'gallery', 'updates', 'blogs', 'news', 'greetings', 'contact'];

export const NAV: Record<PageKey, LocalizedPair> = {
  index: ['होम', 'Home'],
  about: ['परिचय', 'About'],
  vision: ['', ''],
  seva: ['जनजीवन', 'Public Life'],
  ideals: ['आदर्श', 'Ideals'],
  gallery: ['गैलरी', 'Gallery'],
  updates: ['अपडेट्स', 'Updates'],
  blogs: ['विचार एवं ब्लॉग', 'Blogs'],
  news: ['', ''],
  greetings: ['शुभकामनाएँ', 'e-Card'],
  contact: ['संपर्क', 'Connect'],
};

export const TITLE: Record<PageKey, LocalizedPair> = {
  index: [
    'अमरेन्द्र सिंह पिन्टू अमेठी – भाजपा नेता एवं जनसेवा',
    'Amrendra Singh Pintu Amethi – BJP Leader & Public Service',
  ],
  about: [
    'अमरेन्द्र सिंह पिन्टू जीवन परिचय एवं राजनीतिक सफर',
    'Amrendra Singh Pintu Biography & Political Profile',
  ],
  vision: [
    'अमेठी ग्रामीण विकास एवं जनकल्याण विज़न',
    'Vision for Rural Development & Public Welfare in Amethi',
  ],
  seva: [
    'अमेठी में जनसेवा, स्वास्थ्य शिविर व सामाजिक कार्य',
    'Amrendra Singh Pintu Social Work & Public Service in Amethi',
  ],
  ideals: [
    'आदर्श, राष्ट्रवाद व अंत्योदय प्रेरणा',
    'Ideals, Nationalism & Antyodaya Inspiration',
  ],
  gallery: [
    'अमरेन्द्र सिंह पिन्टू फोटो गैलरी एवं कार्यक्रम',
    'Amrendra Singh Pintu Photos, Events & Gallery',
  ],
  updates: [
    'अमेठी जनसंपर्क, ताज़ा अपडेट्स व गतिविधियाँ',
    'Amrendra Singh Pintu BJP Activities & Amethi Updates',
  ],
  blogs: [
    'अमेठी सामाजिक विकास, विचार एवं ब्लॉग',
    'Amethi Social Development, Thoughts & Blogs',
  ],
  news: [
    'अमरेन्द्र सिंह पिन्टू समाचार एवं मीडिया कवरेज',
    'Amrendra Singh Pintu News & Press Coverage',
  ],
  greetings: [
    'शुभकामना ई-कार्ड बनाएँ',
    'Create Greeting e-Card',
  ],
  contact: [
    'अमरेन्द्र सिंह पिन्टू संपर्क एवं कार्यालय',
    'Amrendra Singh Pintu Contact & Office Amethi',
  ],
};

export const DESC: Record<PageKey, LocalizedPair> = {
  index: [
    "अमरेन्द्र सिंह 'पिन्टू' की आधिकारिक वेबसाइट – भाजपा, 186 विधानसभा अमेठी (उत्तर प्रदेश)। जीवन परिचय, जनसेवा, कंबल वितरण, स्वास्थ्य शिविर, नारी सम्मान और मतदाता जागरूकता अभियान।",
    "Official website of Amrendra Singh 'Pintu' – BJP leader and social worker in Amethi, Uttar Pradesh. Explore his biography, public service, free medical camps, women empowerment and voter awareness initiatives.",
  ],
  about: [
    "अमरेन्द्र सिंह 'पिन्टू' का जीवन परिचय, शिक्षा, पारिवारिक पृष्ठभूमि और अमेठी में राजनीतिक सफर – जिला पंचायत सदस्य (2005–2010), पूर्व ब्लॉक प्रमुख अमेठी (2012) एवं भाजपा संगठन कार्य।",
    "Read the biography, education, family background and political journey of Amrendra Singh 'Pintu' in Amethi – former District Panchayat Member, former Block Pramukh Amethi and BJP leader.",
  ],
  vision: [
    "अमेठी (186) में ग्रामीण विकास, जनसेवा, महिला सशक्तिकरण, युवा मतदाता जागरूकता और सरकारी जनकल्याणकारी योजनाओं के लिए अमरेन्द्र सिंह 'पिन्टू' की प्रमुख प्राथमिकताएँ।",
    "Amrendra Singh 'Pintu's priorities for Amethi Assembly (186): rural development, social welfare, women empowerment, booth-level voter awareness and government scheme outreach.",
  ],
  seva: [
    'अमेठी में सामाजिक सहायता और जनसेवा कार्य: कोरोना काल में निःशुल्क राशन वितरण, ग्रामीण स्वास्थ्य शिविर, कंबल वितरण, गरीब कन्याओं के विवाह में सहायता और मातृशक्ति सम्मान।',
    'Amrendra Singh Pintu social work in Amethi: free ration distribution, free medical camps, winter blanket distribution, marriage assistance for poor families, women empowerment and rural utilities.',
  ],
  ideals: [
    "राष्ट्र प्रथम, अंत्योदय और मज़बूत संगठन – अमरेन्द्र सिंह 'पिन्टू' के आदर्श और प्रेरणास्रोत।",
    "Nation first, Antyodaya and strong organisation – ideals and thinkers inspiring Amrendra Singh 'Pintu' in public life.",
  ],
  gallery: [
    "अमरेन्द्र सिंह 'पिन्टू' की फोटो गैलरी – अमेठी जनसभा, सौजन्य भेंट, जनसेवा अभियान, कंबल वितरण और संगठन गतिविधियों की तस्वीरें।",
    "Explore Amrendra Singh 'Pintu' photos from Amethi public meetings, social welfare drives, blanket distribution, women honour programmes and BJP organisational events.",
  ],
  updates: [
    "अमेठी में अमरेन्द्र सिंह 'पिन्टू' के ताज़ा जनसंपर्क, जनसंवाद, भाजपा सदस्यता अभियान, आंगनवाड़ी व आशा कार्यकर्ता सम्मान और ग्रामीण विकास अपडेट्स।",
    "Latest updates on Amrendra Singh Pintu BJP activities in Amethi: Jan Sampark, public meetings, voter registration awareness, women health drives and rural outreach.",
  ],
  blogs: [
    'अमेठी सामाजिक विकास, प्रधानमंत्री आवास योजना (PMAY-U 2.0), ग्रामीण विकास, मतदाता जागरूकता और महिला सशक्तिकरण पर विचार एवं लेख।',
    'Read articles on Amethi social development, PM Awas Yojana (PMAY-U 2.0), rural infrastructure, women welfare and youth voter awareness.',
  ],
  news: [
    "अमरेन्द्र सिंह 'पिन्टू' से जुड़े प्रमुख समाचार, प्रेस कतरनें और अमेठी जनसेवा मीडिया कवरेज।",
    "News reports, newspaper clippings and media coverage of Amrendra Singh 'Pintu's public service in Amethi.",
  ],
  greetings: [
    "अमरेन्द्र सिंह 'पिन्टू' की ओर से समर्थक कार्ड, पर्व और जन्मदिन शुभकामना ई-कार्ड बनाएँ और डाउनलोड करें।",
    "Create and download personalised supporter, festival and birthday greeting e-cards for Amrendra Singh 'Pintu'.",
  ],
  contact: [
    "अमेठी (रामगढ़) एवं लखनऊ में अमरेन्द्र सिंह 'पिन्टू' से संपर्क करें, जनसमस्याओं के समाधान या जनसेवा अभियान से जुड़ें।",
    "Contact Amrendra Singh 'Pintu' in Amethi (Ramgarh) or Lucknow for public grievance assistance, meetings or community initiatives.",
  ],
};

// Gallery ORDER MATTERS: featured photo first, then leaders/guests, then programmes, then the rest.
// [id, width, height, category, caption_hi, caption_en]  – captions only describe what is visible. Add names when confirmed.
export const G: readonly GalleryItem[] = [
  ['g01', 1600, 1065, 'leaders', 'सौजन्य भेंट', 'Courtesy meeting'],
  ['g002', 1448, 1086, 'leaders', 'स्वागत-सम्मान एवं भेंट', 'Welcome & courtesy meeting'],
  ['g33', 1024, 953, 'leaders', 'सौजन्य भेंट एवं सम्मान', 'Courtesy meeting & honour'],
  ['g003', 691, 525, 'leaders', 'सौजन्य भेंट एवं स्वागत', 'Courtesy meeting & welcome'],
  ['g02', 589, 613, 'leaders', 'स्वागत-सम्मान', 'Welcome & honour'],
  ['g03', 1043, 1095, 'leaders', 'सौजन्य भेंट', 'Courtesy meeting'],
  ['g04', 914, 1280, 'leaders', 'स्वागत-सम्मान', 'Welcome & honour'],
  ['g002 (2)', 1086, 1219, 'org', 'संगठन के साथियों के साथ', 'With party colleagues'],
  ['g05', 1278, 1600, 'org', 'संगठन के साथियों के साथ', 'With party colleagues'],
  ['g06', 336, 639, 'leaders', 'स्वागत-सम्मान', 'Welcome & honour'],
  ['g07', 870, 718, 'leaders', 'माल्यार्पण से स्वागत', 'Garland welcome'],
  ['g08', 1280, 960, 'leaders', 'स्वागत-सम्मान', 'Welcome & honour'],
  ['g09', 1280, 960, 'org', 'साथियों के साथ', 'With colleagues'],
  ['g10', 1040, 780, 'seva', 'रक्षाबंधन नारी सम्मान समारोह, सेमरा (भेंटुआ)', 'Raksha Bandhan Nari Samman Samaroh, Semra (Bhentua)'],
  ['g11', 1280, 960, 'seva', 'रक्षाबंधन नारी सम्मान समारोह', 'Raksha Bandhan Nari Samman Samaroh'],
  ['g12', 1280, 960, 'seva', 'कंबल वितरण', 'Blanket distribution'],
  ['g13', 1280, 960, 'seva', 'कंबल वितरण', 'Blanket distribution'],
  ['g14', 1600, 900, 'org', 'संगठन बैठक', 'Organisation meeting'],
  ['g15', 1280, 960, 'prog', 'जनसभा / कार्यक्रम', 'Public gathering'],
  ['g16', 1600, 1200, 'prog', 'स्वागत सम्मान कार्यक्रम, भादर (अमेठी)', 'Swagat Samman Karyakram, Bhadar (Amethi)'],
  ['g17', 1600, 1200, 'prog', 'स्वागत सम्मान कार्यक्रम, भादर (अमेठी)', 'Swagat Samman Karyakram, Bhadar (Amethi)'],
  ['g18', 1280, 960, 'prog', 'बुज़ुर्गों के बीच', 'Among the elders'],
  ['g19', 1040, 780, 'seva', 'जनसंपर्क', 'Public outreach'],
  ['g20', 780, 1040, 'org', 'साथियों के साथ', 'With colleagues'],
  ['g21', 720, 1280, 'org', 'साथियों के साथ', 'With colleagues'],
  ['g22', 618, 383, 'prog', 'पूजन-कार्यक्रम', 'Puja programme'],
  ['g23', 802, 713, 'prog', 'स्वागत-सम्मान', 'Welcome & honour'],
  ['g24', 1600, 1200, 'prog', 'सम्मान समारोह', 'Felicitation programme'],
  ['g25', 1600, 1200, 'prog', 'सम्मान समारोह', 'Felicitation programme'],
  ['g26', 1200, 1600, 'prog', 'सम्मान समारोह', 'Felicitation programme'],
  ['g27', 1200, 1600, 'prog', 'सम्मान समारोह', 'Felicitation programme'],
  ['g28', 1600, 900, 'prog', 'श्रद्धांजलि', 'Tribute'],
  ['g29', 1280, 720, 'org', 'साथियों के साथ', 'With colleagues'],
  ['g30', 780, 553, 'seva', 'जनसेवा एवं तीर्थयात्रा प्रस्थान', 'Public service & community journey'],
  ['g31', 768, 1024, 'seva', 'वरिष्ठ नागरिक सम्मान', 'Senior citizen felicitation'],
  ['g32', 1024, 768, 'seva', 'बुज़ुर्गों का सम्मान समारोह', 'Honouring Elders ceremony'],
];

export const VISION: readonly VisionItem[] = [
  ['🤝', ['जनसेवा', 'Public service'], ['ठंड में कंबल-शॉल से लेकर ज़रूरतमंदों तक सीधी मदद। सेवा ही संगठन का मूल उद्देश्य।', 'From blankets and shawls in winter to direct help for the needy. Service is the core purpose.']],
  ['👩', ['नारी सम्मान', 'Respect for women'], ['रक्षाबंधन नारी सम्मान समारोह जैसे कार्यक्रम, जहाँ बहनों-माताओं का सम्मान और संवाद होता है।', 'Programmes like the Raksha Bandhan Nari Samman Samaroh that honour mothers and sisters.']],
  ['🗳️', ['मतदाता जागरूकता', 'Voter awareness'], ["'मतदाता जोड़ो विशेष अभियान': बूथ-बूथ जाकर छूटे हुए पात्र नागरिकों का पंजीकरण।", "The 'Matdata Jodo' drive: reaching booth by booth to register eligible citizens left out of the roll."]],
  ['🏛️', ['मज़बूत संगठन', 'Strong organisation'], ['गाँव और बूथ स्तर तक कार्यकर्ताओं का नेटवर्क, ताकि हर क्षेत्र की आवाज़ पहुँचे।', 'A network of workers down to village and booth level so every area is heard.']],
  ['🛤️', ['विकास सब तक', 'Development for all'], ['केंद्र और राज्य की योजनाओं का लाभ अंतिम व्यक्ति तक पहुँचे, यही प्रयास।', 'Making sure central and state schemes reach the last person in line.']],
  ['🕉️', ['संस्कृति और एकता', 'Culture & unity'], ["आस्था, सामाजिक एकता और आत्मनिर्भरता पर संवाद, जैसे 'मन की बात' का सामूहिक श्रवण।", "Dialogue on faith, social unity and self-reliance, such as community listening of 'Mann Ki Baat'."]],
];

export const NEWS: readonly NewsItem[] = [
  { src: ['पंजाब केसरी', 'Punjab Kesari'], date: ['25 जनवरी 2026', '25 Jan 2026'],
    title: ['जनसेवा अभियान: अयोध्या नगर (भादर ब्लॉक) में 5 हज़ार लोगों को कंबल और शॉल', 'Janseva drive at Ayodhya Nagar (Bhadar block): blankets and shawls for 5,000 people'],
    text: ["कार्यक्रम की शुरुआत 'मन की बात' के सामूहिक प्रसारण से हुई। भाजपा के कई पदाधिकारी मौजूद रहे और अमरेंद्र सिंह पिन्टू ने ज़रूरतमंदों की मदद को कर्तव्य बताया।", "The event began with a community broadcast of 'Mann Ki Baat'. Several BJP office-bearers attended, and Pintu described helping the needy as a duty."],
    url: 'https://www.punjabkesari.com/top-news/amethi-news-2/' },
  { src: ['तरुण मित्र', 'Tarun Mitra'], date: ['8 अप्रैल 2024', '8 Apr 2024'],
    title: ["भादर ब्लॉक के 32 स्थानों पर जनसंपर्क: 'अमेठी में विकास की आंधी'", 'Outreach at 32 places in Bhadar block ahead of the 2024 Lok Sabha polling'],
    text: ['लोकसभा चुनाव 2024 से पहले पिन्टू सिंह ने भादर ब्लॉक में जनसंपर्क की जानकारी दी और संगठन की तैयारी पर बात की।', "Before the 2024 Lok Sabha election, Pintu Singh spoke about outreach across Bhadar block and the party's organisational readiness."],
    url: 'https://www.tarunmitra.in/article/34320/in-amethi-only-double-engine-government-and-smriti-irani-are' },
];

export const TIMELINE: readonly TimelineItem[] = [
  { date: ['2005–2010', '2005–2010'], title: ['जिला पंचायत सदस्य', 'Zila Panchayat Member'], text: ['जिला पंचायत सदस्य के रूप में क्षेत्रीय विकास एवं जनसमस्याओं के समाधान हेतु प्रभावी कार्य।', 'Worked as Zila Panchayat Member on regional development and resolving local public issues.'], url: null },
  { date: ['2012', '2012'], title: ['ब्लॉक प्रमुख, अमेठी', 'Block Pramukh, Amethi'], text: ['ब्लॉक प्रमुख, अमेठी के रूप में नेतृत्व प्रदान करते हुए विकास कार्यों को प्राथमिकता दी।', 'Provided leadership as Block Pramukh, Amethi, prioritising local development works.'], url: null },
  { date: ['2015–2020', '2015–2020'], title: ['ग्राम विकास एवं जनकल्याण', 'Village development & welfare'], text: ['पत्नी श्रीमती शशी सिंह के ग्राम प्रधान कार्यकाल में ग्राम विकास एवं जनकल्याणकारी योजनाओं के सफल क्रियान्वयन में सक्रिय सहयोग।', 'Actively supported village development and welfare scheme implementation during wife Smt. Shashi Singh’s tenure as Gram Pradhan.'], url: null },
  { date: ['अप्रैल 2024', 'Apr 2024'], title: ['भादर ब्लॉक में जनसंपर्क', 'Outreach across Bhadar block'], text: ['लोकसभा चुनाव 2024 से पहले ब्लॉक के 32 स्थानों पर जनसंपर्क और संगठन की तैयारी।', 'Outreach at 32 locations in Bhadar block ahead of the 2024 Lok Sabha polls.'], url: NEWS[1].url },
  { date: ['जनवरी 2026', 'Jan 2026'], title: ['जनसेवा अभियान', 'Janseva drive'], text: ['अयोध्या नगर (भादर) में लगभग 5,000 ज़रूरतमंदों को कंबल और शॉल वितरण।', 'Blankets and shawls distributed to about 5,000 needy people at Ayodhya Nagar (Bhadar).'], url: NEWS[0].url },
  { date: ['27 अगस्त 2026', '27 Aug 2026'], title: ['रक्षाबंधन नारी सम्मान समारोह', 'Raksha Bandhan Nari Samman Samaroh'], text: ['ग्राम पंचायत सेमरा, ब्लॉक भेंटुआ (अमेठी) में मुख्य अतिथि के रूप में सहभागिता।', 'Participated as chief guest at Gram Panchayat Semra, Bhentua block, Amethi.'], url: null },
  { date: ['24 नवंबर 2026', '24 Nov 2026'], title: ['मतदाता जोड़ो विशेष अभियान', 'Matdata Jodo special drive'], text: ['भेंटुआ मंडल के कुड़वा ग्राम सभा, बूथ 28 और 29 पर छूटे हुए पात्र नागरिकों का पंजीकरण।', 'Voter registration for eligible citizens at Kudwa gram sabha (booths 28 & 29), Bhentua mandal.'], url: X },
];

export const MEETINGS: readonly MeetingItem[] = [
  {
    id: 'm1',
    img: '/assets/img/g/g01.jpg',
    width: 1600,
    height: 1065,
    alt: ["माननीय रक्षा मंत्री श्री राजनाथ सिंह जी के साथ भेंट के दौरान अमरेंद्र सिंह 'पिन्टू'", "Amarendra Singh 'Pintu' during a meeting with Hon'ble Defence Minister Shri Rajnath Singh Ji"],
    title: ['माननीय रक्षा मंत्री श्री राजनाथ सिंह जी से भेंट', "Meeting with Hon'ble Defence Minister Shri Rajnath Singh Ji"],
    text: [
      'माननीय रक्षा मंत्री श्री राजनाथ सिंह जी से सौजन्य भेंट कर अमेठी क्षेत्र के विकास, जनहित से जुड़े विषयों एवं स्थानीय आवश्यकताओं पर सार्थक चर्चा की। इस दौरान क्षेत्र की जनता से जुड़े विभिन्न विषयों को प्रमुखता से रखते हुए उनके समाधान तथा विकास कार्यों को लेकर विचार-विमर्श किया। जनहित से जुड़े विषयों को प्रभावी ढंग से आगे बढ़ाने और क्षेत्र के सर्वांगीण विकास के लिए आवश्यक प्रयासों पर भी चर्चा हुई।',
      "Paid a courtesy visit to Hon'ble Defence Minister Shri Rajnath Singh Ji and held a meaningful discussion on the development of Amethi, public welfare matters and local priorities. Key issues concerning the people of the constituency and ways to advance development work effectively were discussed in detail.",
    ],
  },
  {
    id: 'm3',
    img: '/assets/img/smriti-irani-meeting.jpg',
    width: 1024,
    height: 768,
    alt: ["पूर्व केंद्रीय मंत्री श्रीमती स्मृति ईरानी जी को प्रभु श्री रामलला का चित्र भेंट करते हुए अमरेंद्र सिंह 'पिन्टू'", "Amarendra Singh 'Pintu' presenting a framed portrait of Prabhu Shri Ram Lalla to former Union Minister Smt. Smriti Irani Ji"],
    title: ['श्रीमती स्मृति ईरानी जी से भेंट एवं संवाद', 'Meeting and Dialogue with Smt. Smriti Irani Ji'],
    text: [
      'पूर्व केंद्रीय मंत्री एवं अमेठी की पूर्व सांसद श्रीमती स्मृति ईरानी जी से सौजन्य भेंट कर उन्हें मर्यादा पुरुषोत्तम प्रभु श्री रामलला का पावन चित्र भेंट किया। इस अवसर पर संगठनात्मक कार्यों, अमेठी क्षेत्र में जनसेवा से जुड़े अभियानों तथा क्षेत्रीय विकास को निरंतर आगे बढ़ाने के विषयों पर सार्थक संवाद हुआ।',
      'Paid a courtesy visit to former Union Minister and former Amethi MP Smt. Smriti Irani Ji and presented her with a sacred portrait of Prabhu Shri Ram Lalla. Meaningful discussions took place on organisational activities, public service initiatives in Amethi and continuing regional development efforts.',
    ],
  },
  {
    id: 'm2',
    img: '/assets/img/dharampal-singh-meeting.jpg',
    width: 768,
    height: 1024,
    alt: ["कैबिनेट मंत्री श्री धर्मपाल सिंह जी के साथ भेंट के दौरान अमरेंद्र सिंह 'पिन्टू'", "Amarendra Singh 'Pintu' during a meeting with Cabinet Minister Shri Dharampal Singh Ji"],
    title: ['कैबिनेट मंत्री श्री धर्मपाल सिंह जी से सौजन्य भेंट', "Courtesy Meeting with Cabinet Minister Shri Dharampal Singh Ji"],
    text: [
      'कैबिनेट मंत्री माननीय श्री धर्मपाल सिंह जी से सौजन्य भेंट कर अमेठी क्षेत्र एवं जनहित से जुड़े विभिन्न विषयों पर चर्चा की। इस अवसर पर संगठनात्मक विषयों, क्षेत्र के विकास तथा जनता से जुड़े महत्वपूर्ण मुद्दों पर सार्थक संवाद हुआ। जनसेवा से जुड़े विषयों को प्रभावी रूप से आगे बढ़ाने तथा क्षेत्र की आवश्यकताओं को उचित मंच तक पहुँचाने को लेकर विचार-विमर्श किया गया।',
      "Held a courtesy meeting with Hon'ble Cabinet Minister Shri Dharampal Singh Ji to discuss matters concerning Amethi and public welfare. Productive dialogue took place on organisational priorities, regional development and taking local public needs forward effectively.",
    ],
  },
];

export const IDEALS: readonly IdealItem[] = [
  {
    id: 'atal-vajpayee',
    cat: 'bjp',
    img: '/assets/img/ideals/atal-bihari-vajpayee.jpg',
    years: ['1924–2018', '1924–2018'],
    name: ['भारत रत्न अटल बिहारी वाजपेयी', 'Bharat Ratna Atal Bihari Vajpayee'],
    role: ['भाजपा के संस्थापक अध्यक्ष, पूर्व प्रधानमंत्री', 'Founding president of the BJP, former Prime Minister'],
    isQuote: true,
    text: ['छोटे मन से कोई बड़ा नहीं होता, टूटे मन से कोई खड़ा नहीं होता।', 'No one becomes great with a small mind, and no one stands tall with a broken spirit.'],
  },
  {
    id: 'modi',
    cat: 'bjp',
    img: '/assets/img/ideals/narendra-modi.jpg',
    years: ['जन्म 1950', 'Born 1950'],
    name: ['श्री नरेन्द्र मोदी', 'Shri Narendra Modi'],
    role: ['भारत के प्रधानमंत्री', 'Prime Minister of India'],
    isQuote: true,
    text: ['सबका साथ, सबका विकास, सबका विश्वास, सबका प्रयास।', 'Sabka Saath, Sabka Vikas, Sabka Vishwas, Sabka Prayas.'],
  },
  {
    id: 'kalam',
    cat: 'nation',
    img: '/assets/img/ideals/apj-abdul-kalam.jpg',
    years: ['1931–2015', '1931–2015'],
    name: ['भारत रत्न डॉ. ए. पी. जे. अब्दुल कलाम', 'Bharat Ratna Dr. A. P. J. Abdul Kalam'],
    role: ["'मिसाइल मैन', भारत के 11वें राष्ट्रपति", '‘Missile Man’, 11th President of India'],
    isQuote: false,
    text: ["‘मिसाइल मैन’ के रूप में प्रसिद्ध वैज्ञानिक, जिन्होंने भारत के ग्यारहवें राष्ट्रपति के रूप में देश की सेवा की।", 'A scientist known as the ‘Missile Man’, who went on to serve as the eleventh President of India.'],
  },
  {
    id: 'yogi',
    cat: 'bjp',
    img: '/assets/img/ideals/yogi-adityanath.jpg',
    years: ['जन्म 1972', 'Born 1972'],
    name: ['श्री योगी आदित्यनाथ', 'Shri Yogi Adityanath'],
    role: ['उत्तर प्रदेश के मुख्यमंत्री', 'Chief Minister of Uttar Pradesh'],
    isQuote: false,
    text: ['सुशासन, सुरक्षा और विकास के संकल्प के साथ उत्तर प्रदेश का नेतृत्व कर रहे हैं।', 'Leads Uttar Pradesh with a stated commitment to good governance, security and development.'],
  },
  {
    id: 'mukherjee',
    cat: 'bjp',
    img: '/assets/img/ideals/syama-prasad-mukherjee.jpg',
    years: ['1901–1953', '1901–1953'],
    name: ['डॉ. श्यामा प्रसाद मुखर्जी', 'Dr. Syama Prasad Mukherjee'],
    role: ['संस्थापक, भारतीय जनसंघ', 'Founder, Bharatiya Jana Sangh'],
    isQuote: true,
    text: ['एक देश में दो विधान, दो प्रधान और दो निशान नहीं चलेंगे।', 'One country cannot have two constitutions, two heads of state and two flags.'],
  },
  {
    id: 'upadhyaya',
    cat: 'bjp',
    img: '/assets/img/ideals/deendayal-upadhyaya.jpg',
    years: ['1916–1968', '1916–1968'],
    name: ['पंडित दीनदयाल उपाध्याय', 'Pandit Deendayal Upadhyaya'],
    role: ['एकात्म मानववाद के प्रणेता, जनसंघ नेता', 'Originator of Integral Humanism, leader of the Bharatiya Jana Sangh'],
    isQuote: false,
    text: ['देश को एकात्म मानववाद और अंत्योदय का विचार दिया कि विकास की कसौटी समाज के अंतिम व्यक्ति का उत्थान है।', 'Gave the country the idea of Integral Humanism and of Antyodaya: that development is measured by the uplift of the last person in society.'],
  },
  {
    id: 'hedgewar',
    cat: 'rss',
    img: '/assets/img/ideals/hedgewar.jpg',
    years: ['1889–1940', '1889–1940'],
    name: ['डॉ. केशव बलिराम हेडगेवार', 'Dr. Keshav Baliram Hedgewar'],
    role: ['संस्थापक, राष्ट्रीय स्वयंसेवक संघ', 'Founder, Rashtriya Swayamsevak Sangh'],
    isQuote: false,
    text: ['1925 में विजयादशमी पर नागपुर में संघ की स्थापना की और चरित्रवान, अनुशासित व्यक्ति निर्माण के लिए शाखा का मार्ग दिया।', 'Founded the Sangh in Nagpur on Vijayadashami in 1925 and offered the shakha as a way of building disciplined people of good character.'],
  },
  {
    id: 'golwalkar',
    cat: 'rss',
    img: '/assets/img/ideals/golwalkar.jpg',
    years: ['1906–1973', '1906–1973'],
    name: ["माधव सदाशिव गोलवलकर 'श्री गुरुजी'", "Madhav Sadashiv Golwalkar ‘Shri Guruji’"],
    role: ['संघ के द्वितीय सरसंघचालक (1940–1973)', 'Second Sarsanghchalak of the Sangh (1940–1973)'],
    isQuote: false,
    text: ['33 वर्षों तक संघ का नेतृत्व किया, कार्य को देश के कोने-कोने तक पहुँचाया और सेवा व संगठन के अनेक प्रयासों को प्रेरित किया।', 'Led the Sangh for 33 years, took its work to every part of the country and inspired many efforts in service and organisation.'],
  },
  {
    id: 'nanaji',
    cat: 'rss',
    img: '/assets/img/ideals/nanaji-deshmukh.jpg',
    years: ['1916–2010', '1916–2010'],
    name: ['भारत रत्न नानाजी देशमुख', 'Bharat Ratna Nanaji Deshmukh'],
    role: ['ग्रामीण विकास के अग्रदूत, चित्रकूट', 'Pioneer of rural development, Chitrakoot'],
    isQuote: true,
    text: ['मैं अपने लिए नहीं, अपनों के लिए जीता हूँ और मेरे अपने वे हैं जो सदियों से पीड़ित और उपेक्षित रहे हैं।', 'I live not for myself but for my own people, and my own are those who have suffered and been neglected for centuries.'],
  },
  {
    id: 'vivekananda',
    cat: 'nation',
    img: '/assets/img/ideals/swami-vivekananda.jpg',
    years: ['1863–1902', '1863–1902'],
    name: ['स्वामी विवेकानंद', 'Swami Vivekananda'],
    role: ['युवाओं के प्रेरणास्रोत, वेदांत के स्वर', 'Inspiration for the young, voice of Vedanta'],
    isQuote: true,
    text: ['उठो, जागो और तब तक मत रुको जब तक लक्ष्य की प्राप्ति न हो जाए।', 'Arise, awake, and stop not until the goal is reached.'],
  },
];

export const VIDEOS: readonly VideoItem[] = [
  {
    id: 'vid1',
    src: '/assets/img/video/vid1.mp4',
    poster: '/assets/img/t/g15.jpg',
    date: ['2026', '2026'],
    place: ['अमेठी', 'Amethi'],
    tag: ['जनसंपर्क', 'Public outreach'],
    title: ['अमेठी की जनता के बीच जनसंपर्क और संवाद', 'Public outreach and dialogue among the people of Amethi'],
    text: ['क्षेत्र में लोगों से सीधे संवाद, समस्याओं की सुनवाई और जनसेवा अभियान की झलक।', 'A glimpse of direct dialogue with residents, listening to local issues and public service outreach in the area.'],
  },
  {
    id: 'vid2',
    src: '/assets/img/video/AQOcdbLJ1urP8jHYxIPjinw9A9yzX_GX9pNk2IxwfMcipc79umyp6eEibhD79934U1zAxyX68-O8lIJA8uZE9V8JRSOJwFr-pfcYLcBMIJli4A.mp4',
    poster: '/assets/img/t/g12.jpg',
    date: ['जनवरी 2026', 'Jan 2026'],
    place: ['भादर, अमेठी', 'Bhadar, Amethi'],
    tag: ['जनसेवा', 'Service'],
    title: ['जनसेवा अभियान एवं कंबल-शॉल वितरण कार्यक्रम', 'Janseva drive and blanket-shawl distribution programme'],
    text: ['भादर ब्लॉक में ज़रूरतमंदों के बीच कंबल और शॉल वितरण तथा कार्यकर्ताओं के साथ सेवा कार्य।', 'Distribution of blankets and shawls among the needy in Bhadar block along with party workers.'],
  },
  {
    id: 'vid3',
    src: '/assets/img/video/AQOz6P1TfQFD3CYWZSqEpI-0Gl8xGeYgGJF_3s-UAO4D7YskSfUOx4xBJbuNrmFzxuS4gEEgdLN_JmBh2CSyzooFRyKguhjqER8qIRY4ikekOQ.mp4',
    poster: '/assets/img/t/g16.jpg',
    date: ['2026', '2026'],
    place: ['अमेठी (186)', 'Amethi (186)'],
    tag: ['कार्यक्रम', 'Programme'],
    title: ['स्वागत सम्मान एवं संगठन बैठक की झलक', 'Highlights from welcome ceremony and organisation meeting'],
    text: ['अमेठी विधानसभा क्षेत्र में कार्यकर्ताओं और स्थानीय नागरिकों के साथ कार्यक्रम की झलक।', 'Highlights from a programme with party workers and local citizens in Amethi Assembly.'],
  },
];

export interface UpdateItem {
  slug: string;
  featured?: boolean;
  photoCount: number;
  img: string;
  images?: readonly string[];
  videos?: readonly string[];
  dateISO: string;
  date: LocalizedPair;
  place: LocalizedPair;
  tag: LocalizedPair;
  title: LocalizedPair;
  summary: LocalizedPair;
  details: readonly LocalizedPair[];
}

export const UPDATES: readonly UpdateItem[] = [
  {
    slug: 'mann-ki-baat-radio-bhentua',
    featured: true,
    photoCount: 3,
    img: '/assets/img/updates/radio.jpg',
    images: [
      '/assets/img/updates/radio.jpg',
      '/assets/img/updates/radio1.jpg',
      '/assets/img/updates/radio2.jpg',
    ],
    dateISO: '2026-10-25',
    date: ['अक्टूबर 2026', 'October 2026'],
    place: ['भेंटुआ मंडल, अमेठी', 'Bhentua Mandal, Amethi'],
    tag: ['संगठन', 'Organisation'],
    title: [
      'भेंटुआ मंडल के शक्ति केंद्र संयोजकों को ‘मन की बात’ रेडियो वितरण',
      "‘Mann Ki Baat’ radio distribution to Shakti Kendra coordinators in Bhentua Mandal",
    ],
    summary: [
      'प्रधानमंत्री श्री नरेन्द्र मोदी जी के ‘मन की बात’ कार्यक्रम को बूथ स्तर तक पहुँचाने हेतु मंडल अध्यक्ष निमिषा त्रिपाठी जी के साथ रेडियो वितरित किए गए।',
      'Distributed radios with Mandal President Nimisha Tripathi Ji to Shakti Kendra coordinators to take PM Shri Narendra Modi Ji’s ‘Mann Ki Baat’ to every booth.',
    ],
    details: [
      [
        'माननीय प्रधानमंत्री आदरणीय श्री नरेन्द्र मोदी जी के लोकप्रिय मासिक रेडियो कार्यक्रम ‘मन की बात’ को शक्ति केंद्रों एवं बूथ स्तर पर जन-जन तक पहुँचाने के उद्देश्य से भेंटुआ मंडल अध्यक्ष बहन निमिषा त्रिपाठी जी के साथ शक्ति केंद्र संयोजकों को रेडियो वितरित किए गए।',
        'To ensure Hon’ble Prime Minister Shri Narendra Modi Ji’s monthly radio programme ‘Mann Ki Baat’ reaches citizens at every Shakti Kendra and booth, radios were distributed to Shakti Kendra coordinators alongside Bhentua Mandal President Nimisha Tripathi Ji.',
      ],
      [
        'इस दौरान शक्ति केंद्र संयोजकों एवं कार्यकर्ताओं से आत्मीय संवाद कर संगठनात्मक गतिविधियों एवं ‘मन की बात’ कार्यक्रम को प्रत्येक बूथ तक पहुँचाने के संबंध में विस्तृत चर्चा की गई।',
        'During the interaction, heartfelt discussions were held with Shakti Kendra coordinators and party workers on organisational activities and booth-level outreach.',
      ],
      [
        '‘मन की बात’ राष्ट्र निर्माण, सामाजिक चेतना, जनभागीदारी एवं सकारात्मक परिवर्तन की प्रेरणा देने वाला एक सशक्त माध्यम है, जिसके ज़रिए हर वर्ग तक जनकल्याणकारी विचारों को पहुँचाया जा रहा है।',
        '‘Mann Ki Baat’ serves as a strong medium for nation-building, social awareness, public participation and positive change across every section of society.',
      ],
      [
        'भेंटुआ मंडल के सभी बूथों पर सामूहिक श्रवण और निरंतर जनसंपर्क के माध्यम से संगठन को और अधिक सशक्त बनाने का सामूहिक संकल्प लिया गया।',
        'Workers across Bhentua Mandal resolved to strengthen booth-level outreach through regular community listening and direct engagement with local families.',
      ],
    ],
  },
  {
    slug: 'gauriganj-vriddhashram-seva',
    featured: false,
    photoCount: 3,
    img: '/assets/img/updates/bridh.jpg',
    images: [
      '/assets/img/updates/bridh.jpg',
      '/assets/img/updates/bridh1.jpg',
      '/assets/img/updates/bridh2.jpg',
    ],
    dateISO: '2026-09-03',
    date: ['03 सितम्बर 2026', '3 September 2026'],
    place: ['वृद्धजन आवास, गौरीगंज', 'Vriddhashram, Gauriganj'],
    tag: ['जनसेवा', 'Service'],
    title: [
      'जन्मदिन पर गौरीगंज वृद्धजन आवास में बुजुर्गों को सप्रेम भोजन व अंगवस्त्र भेंट',
      'Birthday outreach at Gauriganj old-age home with meal service and angavastra',
    ],
    summary: [
      'अपने जन्मदिवस के अवसर पर गौरीगंज स्थित वृद्धजन आवास पहुँचकर बुजुर्ग माता-पिताओं का कुशलक्षेम जाना, सप्रेम भोजन कराया और आशीर्वाद प्राप्त किया।',
      'On his birthday, visited the Gauriganj Vriddhashram to meet elderly residents, enquire about their well-being, serve meals and seek their blessings.',
    ],
    details: [
      [
        'अपने जन्मदिवस के अवसर पर गौरीगंज स्थित वृद्धजन आवास (वृद्धाश्रम) पहुँचकर पूजनीय बुजुर्ग माताओं-पिताओं से आत्मीय भेंट की, उनका कुशलक्षेम जाना एवं सभी सम्मानित वृद्धजनों को सप्रेम भोजन करवाया तथा अंगवस्त्र व उपयोगी सामग्री भेंट कर उनका आशीर्वाद प्राप्त किया।',
        'On the occasion of his birthday, visited the Gauriganj Vridhajan Awas (Vriddhashram) to meet the elderly residents personally, check on their well-being, serve them a warm meal and present angavastra and useful items while seeking their blessings.',
      ],
      [
        'आवास में रह रहे प्रत्येक बुजुर्ग के साथ बैठकर उनके स्वास्थ्य, दैनिक आवश्यकताओं और जीवन के अनुभवों पर स्नेहपूर्वक संवाद किया गया, ताकि उन्हें अपनेपन और परिवार जैसे माहौल का अहसास हो सके।',
        'Spent personal time sitting beside the elders, listening to their experiences and enquiring about their health and daily comfort so they feel the warmth of family care.',
      ],
      [
        'बुजुर्गों के चेहरे पर आई मुस्कान, उनकी आँखों में दिखता अपनापन और उनके हाथों से मिला आशीर्वाद मेरे जन्मदिवस का सबसे बड़ा उत्सव और जीवन की सबसे अनमोल पूंजी है।',
        'The smiles on the elders’ faces, the affection in their eyes and the blessings from their hands are the greatest celebration and most precious wealth of life.',
      ],
      [
        'इस अवसर पर सभी शुभचिंतकों, कार्यकर्ताओं एवं क्षेत्रवासियों के स्नेह, प्रेम और शुभकामनाओं के लिए हृदय से आभार व्यक्त करते हुए वरिष्ठ नागरिकों के सम्मान व सेवा का संकल्प दोहराया गया।',
        'Expressed heartfelt gratitude to all well-wishers and residents for their warm wishes, reaffirming the commitment to always stand with senior citizens in dignity and service.',
      ],
    ],
  },
  {
    slug: 'sewa-sankalp-anganwadi-samman',
    featured: false,
    photoCount: 3,
    img: '/assets/img/updates/aasha.jpg',
    images: [
      '/assets/img/updates/aasha.jpg',
      '/assets/img/updates/aasha2.jpg',
      '/assets/img/updates/aasha3.jpg',
    ],
    dateISO: '2026-09-30',
    date: ['30 सितम्बर 2026', '30 September 2026'],
    place: ['हिम्मतगढ़–विशेश्वरगंज, अमेठी', 'Himmatgarh–Bishesharganj, Amethi'],
    tag: ['सेवा संकल्प', 'Sewa Sankalp'],
    title: [
      '‘आंगन मिलन सेवा कार्यक्रम’ में आंगनबाड़ी कार्यकत्रियों एवं आशा बहनों का सम्मान',
      'Honouring Anganwadi workers, helpers and ASHA sisters under Sewa Sankalp Abhiyan',
    ],
    summary: [
      'हिम्मतगढ़–विशेश्वरगंज स्थित आंगनबाड़ी केंद्र पर पहुँचकर आंगनबाड़ी कार्यकत्रियों, सहायिकाओं एवं आशा बहनों को सम्मानित कर कृतज्ञता व्यक्त की गई।',
      'Visited the Himmatgarh–Bishesharganj Anganwadi centre to honour Anganwadi workers, helpers and ASHA sisters for their grassroots service.',
    ],
    details: [
      [
        'माननीय प्रधानमंत्री श्री नरेन्द्र मोदी जी की जनसेवा, सुशासन एवं समर्पण के 25 वर्ष पूर्ण होने के अवसर पर चल रहे “सेवा संकल्प अभियान” के अंतर्गत आयोजित “आंगन मिलन सेवा कार्यक्रम” में हिम्मतगढ़–विशेश्वरगंज स्थित आंगनबाड़ी केंद्र पहुँचकर आंगनबाड़ी कार्यकत्रियों, सहायिकाओं एवं आशा बहनों को सम्मानित किया गया।',
        'Under the “Sewa Sankalp Abhiyan” marking 25 years of PM Shri Narendra Modi Ji’s public service and governance, attended the “Aangan Milan Sewa Karyakram” at Himmatgarh–Bishesharganj Anganwadi centre and honoured Anganwadi workers, helpers and ASHA sisters.',
      ],
      [
        'समाज के अंतिम पायदान पर खड़े व्यक्ति तक स्वास्थ्य, पोषण, मातृ-शिशु देखभाल और जनकल्याणकारी सेवाओं को पहुँचाने में इन बहनों की भूमिका अत्यंत सराहनीय है।',
        'Their dedication in delivering healthcare, nutrition and maternal-child welfare services to the last household in every village is truly commendable.',
      ],
      [
        'गाँव-गाँव और घर-घर तक पहुँचकर सेवा का जो दायित्व आंगनबाड़ी एवं आशा बहनें समर्पण के साथ निभाती हैं, वह पूरे समाज के लिए प्रेरणादायक और सम्मान के योग्य है।',
        'The commitment with which Anganwadi and ASHA sisters reach every home across villages is deeply inspiring and deserving of public gratitude.',
      ],
      [
        'कार्यक्रम के दौरान केंद्र के बच्चों, माताओं एवं उपस्थित कार्यकर्ताओं के साथ संवाद कर सभी आंगनबाड़ी व आशा बहनों को हृदय से धन्यवाद एवं शुभकामनाएँ दी गईं।',
        'Interacted with children, mothers and local staff at the centre and extended warm thanks and best wishes to all frontline service sisters.',
      ],
    ],
  },
  {
    slug: 'samrath-singh-punyatithi-kambal',
    featured: false,
    photoCount: 3,
    img: '/assets/img/updates/kambal1.jpg',
    images: [
      '/assets/img/updates/kambal1.jpg',
      '/assets/img/updates/kambal2.jpg',
      '/assets/img/updates/kambal3.jpg',
    ],
    dateISO: '2026-10-13',
    date: ['13 अक्टूबर 2026', '13 October 2026'],
    place: ['ग्राम रामगढ़, अमेठी', 'Village Ramgarh, Amethi'],
    tag: ['राहत एवं सेवा', 'Relief'],
    title: [
      'स्वर्गीय समरथ सिंह जी की पुण्यतिथि पर ज़रूरतमंदों को कंबल वितरण',
      'Blanket distribution to needy families on the 1st Punyatithi of Late Samrath Singh Ji',
    ],
    summary: [
      'ग्राम रामगढ़, अमेठी में स्वर्गीय समरथ सिंह जी (लेखपाल) की प्रथम पुण्यतिथि पर श्रद्धांजलि अर्पित कर असहाय परिवारों को कंबल वितरित किए गए।',
      'Paid floral tribute at Village Ramgarh, Amethi on the 1st death anniversary of Late Samrath Singh Ji (Lekhpal) and distributed blankets to needy families.',
    ],
    details: [
      [
        'निज ग्राम रामगढ़, अमेठी निवासी पारिवारिक अभिभावक स्वरूप स्वर्गीय समरथ सिंह जी (लेखपाल) की प्रथम पुण्यतिथि के अवसर पर आयोजित कंबल वितरण कार्यक्रम में सम्मिलित होकर उनके चित्र पर पुष्पांजलि अर्पित कर नमन किया।',
        'Attended the blanket distribution programme held at Village Ramgarh, Amethi on the first death anniversary of Late Samrath Singh Ji (Lekhpal) and offered floral tributes.',
      ],
      [
        'इस पवित्र और पुण्य स्मरण के अवसर पर उनके परिवार की ओर से क्षेत्र के ज़रूरतमंद एवं असहाय परिवारों के बीच कंबल वितरित कर सेवा कार्य किया गया।',
        'On this solemn occasion, blankets were distributed to needy and vulnerable families across the village alongside his family.',
      ],
      [
        'कार्यक्रम में बड़ी संख्या में ग्रामवासी, बुजुर्ग, माताएँ एवं क्षेत्रीय साथी उपस्थित रहे, जिन्होंने स्वर्गीय समरथ सिंह जी के सरल स्वभाव और सामाजिक योगदान को श्रद्धापूर्वक स्मरण किया।',
        'A large gathering of villagers, elders, mothers and local colleagues attended, fondly remembering Late Samrath Singh Ji’s humility and service to the community.',
      ],
      [
        'असहाय और ज़रूरतमंद लोगों की सहायता के माध्यम से अपने बुजुर्गों की स्मृति को जीवंत रखना ही सच्ची श्रद्धांजलि है।',
        'Honouring the memory of respected elders through direct help and compassion for the needy remains the finest form of tribute.',
      ],
    ],
  },
  {
    slug: 'kunda-bhagwat-katha-pratapgarh',
    featured: false,
    photoCount: 3,
    img: '/assets/img/updates/dheerendra.jpg',
    images: [
      '/assets/img/updates/dheerendra.jpg',
      '/assets/img/updates/dhirendra1.jpg',
      '/assets/img/updates/dhirendra2.jpg',
    ],
    dateISO: '2026-11-12',
    date: ['नवंबर 2026', 'November 2026'],
    place: ['कुंडा, प्रतापगढ़', 'Kunda, Pratapgarh'],
    tag: ['संस्कृति एवं आस्था', 'Culture & Faith'],
    title: [
      'कुंडा में श्रीमद् भागवत कथा में सहभागिता व पूज्य धीरेंद्र कृष्ण शास्त्री जी का आशीर्वाद',
      'Participation in Shrimad Bhagwat Katha at Kunda & blessings of Pt. Dhirendra Krishna Shastri Ji',
    ],
    summary: [
      'कुंडा विधायक श्री रघुराज प्रताप सिंह ‘राजा भैया’ जी द्वारा आयोजित श्रीमद् भागवत कथा में सम्मिलित होकर संतों व श्रद्धालुओं से आत्मीय भेंट की।',
      'Attended the Shrimad Bhagwat Katha organised by Kunda MLA Shri Raghuraj Pratap Singh “Raja Bhaiya” Ji and sought blessings from Pt. Dhirendra Krishna Shastri Ji.',
    ],
    details: [
      [
        'कुंडा, प्रतापगढ़ में माननीय विधायक आदरणीय श्री रघुराज प्रताप सिंह “राजा भैया” जी द्वारा आयोजित पावन श्रीमद् भागवत कथा के भव्य अनुष्ठान में सम्मिलित होकर कथा का अमृत रसपान किया तथा व्यास पीठ पर विराजमान श्री बागेश्वर धाम सरकार के पीठाधीश्वर पूज्य पंडित धीरेंद्र कृष्ण शास्त्री जी का आशीर्वाद प्राप्त किया।',
        'Participated in the Shrimad Bhagwat Katha organised by Kunda MLA Shri Raghuraj Pratap Singh “Raja Bhaiya” Ji in Kunda, Pratapgarh, and received blessings from Pt. Dhirendra Krishna Shastri Ji of Bageshwar Dham Sarkar.',
      ],
      [
        'इस अवसर पर श्री रघुराज प्रताप सिंह ‘राजा भैया’ जी तथा कथा पंडाल में उपस्थित संतों, श्रद्धालुओं एवं गणमान्य नागरिकों से आत्मीय भेंट हुई।',
        'Held warm interactions with Shri Raghuraj Pratap Singh ‘Raja Bhaiya’ Ji as well as saints, devotees and prominent citizens present at the pandal.',
      ],
      [
        'श्रीमद् भागवत कथा जैसे आध्यात्मिक आयोजन समाज को धर्म, मर्यादा, सेवा और सद्भाव के मार्ग पर आगे बढ़ने की प्रेरणा देते हैं।',
        'Such sacred spiritual gatherings inspire society to walk the path of dharma, service, harmony and shared cultural values.',
      ],
      [
        'परमपिता परमेश्वर से प्रार्थना की गई कि इस पावन अनुष्ठान से समस्त जनमानस के जीवन में सुख, शांति, समृद्धि और कल्याण का संचार हो।',
        'Prayed for peace, happiness, prosperity and overall well-being across every household in the region.',
      ],
    ],
  },
  {
    slug: 'kunda-benti-devotees-bus',
    featured: false,
    photoCount: 2,
    img: '/assets/img/updates/bus.jpg',
    images: [
      '/assets/img/updates/bus.jpg',
      '/assets/img/updates/bus1.jpg',
    ],
    dateISO: '2026-11-14',
    date: ['नवंबर 2026', 'November 2026'],
    place: ['खसरगंज–विशेश्वरगंज से कुंडा, बेंती', 'Khasarganj–Visheshwarganj to Kunda, Benti'],
    tag: ['जनसहभागिता', 'Community'],
    title: [
      'श्रीमद् भागवत कथा समापन दिवस पर बस द्वारा श्रद्धालुओं के जत्थे की रवानगी',
      'Sending off devotees by bus to Kunda, Benti for the Shrimad Bhagwat Katha conclusion',
    ],
    summary: [
      'खसरगंज व विशेश्वरगंज क्षेत्र से कुंडा, बेंती (प्रतापगढ़) में आयोजित पावन श्रीमद् भागवत कथा के श्रवण हेतु श्रद्धालुओं के दूसरे जत्थे को बस द्वारा रवाना किया गया।',
      'Flagged off the second group of devotees by bus from Khasarganj and Visheshwarganj (Amethi) to attend the concluding day of the Shrimad Bhagwat Katha in Kunda, Benti.',
    ],
    details: [
      [
        'कुंडा, बेंती (प्रतापगढ़) में श्रीमद् भागवत कथा के समापन दिवस पर अपने गृह बाजार खसरगंज व विशेश्वरगंज से श्रद्धालुओं के दूसरे जत्थे को बस द्वारा रवाना किया गया।',
        'On the concluding day of the Shrimad Bhagwat Katha at Kunda, Benti (Pratapgarh), sent off the second group of devotees by bus from Khasarganj and Visheshwarganj.',
      ],
      [
        'क्षेत्र की माताओं-बहनों एवं वरिष्ठ नागरिकों के लिए सुरक्षित और सुगम यात्रा की व्यवस्था की गई ताकि सभी श्रद्धालु पूज्य पंडित धीरेंद्र कृष्ण शास्त्री जी के श्रीमुख से कथा का श्रवण कर सकें।',
        'Safe and comfortable travel arrangements were made for local elders, mothers and families so they could attend Pt. Dhirendra Krishna Shastri Ji’s sacred discourse together.',
      ],
      [
        'इस आध्यात्मिक आयोजन में खसरगंज सहित समस्त अमेठी क्षेत्र के श्रद्धालुओं की निरंतर सहभागिता सनातन धर्म, संस्कृति और सामाजिक एकता के प्रति अटूट आस्था का प्रतीक है।',
        'The enthusiastic participation of devotees from Khasarganj and across Amethi reflects deep devotion to Sanatan culture and community spirit.',
      ],
      [
        'सभी श्रद्धालुओं की मंगलमय यात्रा एवं क्षेत्रवासियों के जीवन में सुख, शांति व समृद्धि की कामना की गई।',
        'Wished all devotees a blessed journey and prayed for happiness, peace and auspiciousness for every family in the constituency.',
      ],
    ],
  },
];

// helpers
export const idx = (lang: Lang | string): 0 | 1 => (lang === 'hi' ? 0 : 1);
export const tr = (lang: Lang | string, pair: LocalizedPair): string => pair[idx(lang)];
export const path = (lang: Lang | string, p: PageKey | 'meetings' | 'public-life' | string): string => {
  const slug = p === 'index' ? '' : `/${p}`;
  return lang === 'hi' ? slug || '/' : `/en${slug}`;
};
export const otherLang = (lang: Lang | string): Lang => (lang === 'hi' ? 'en' : 'hi');
export const NAME = (lang: Lang | string): string => (lang === 'hi' ? "अमरेंद्र सिंह 'पिन्टू'" : "Amarendra Singh 'Pintu'");
