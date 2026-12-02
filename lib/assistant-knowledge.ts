import {
  EMAIL,
  FB,
  G,
  IDEALS,
  IG,
  MEETINGS,
  NAME,
  NEWS,
  TIMELINE,
  UPDATES,
  VIDEOS,
  VISION,
  X,
  tr,
  type Lang,
} from './site';
import { getAllPublicBlogs } from './blog-store';

interface KnowledgeDocument {
  title: string;
  text: string;
}

function cleanHtml(value: string): string {
  return value
    .replace(/<\/(p|h[1-6]|li|div|blockquote)>/gi, '\n')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function terms(value: string): string[] {
  return [...new Set(value.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) || [])]
    .filter((word) => word.length > 2);
}

export async function getAssistantKnowledge(question: string, lang: Lang): Promise<string> {
  const t = (pair: readonly [string, string]) => tr(lang, pair);
  const documents: KnowledgeDocument[] = [
    {
      title: 'Official website profile and contact',
      text: `${NAME(lang)} is a public servant and Bharatiya Janata Party (BJP) worker from Ramgarh, Amethi, Uttar Pradesh. Website biography: born 3 September 1975; father Late Shri Lal Bahadur Singh; graduate; permanent residence Village and Post Ramgarh, Amethi, with a present address in Gomti Nagar, Lucknow. He served as Zila Panchayat Member from 2005 to 2010 and Block Pramukh of Amethi in 2012. His wife Smt. Shashi Singh was Gram Pradhan from 2015 to 2020, during which he supported village development and welfare schemes. The site describes work including COVID relief, health camps, Kanya Vivah support, gau-seva, blanket distribution, BJP organisational campaigns, 12,000+ BJP memberships, an RSS office contribution of ₹11,00,000, and a party fund contribution of ₹5,00,000. Official website contact details: email ${EMAIL}, Facebook ${FB}, X ${X}, Instagram ${IG}.`,
    },
    {
      title: 'Public service and seva work',
      text: 'The website describes nine major areas of service. COVID-19 relief included ration, medicines, and meals distributed with family; more than 2,500 people received help through free health camps and healthcare support; financial and social support was provided for 50+ Kanya Vivah marriages. Other work includes blankets and shawls for around 5,000 people at Ayodhya Nagar, Bhadar block; pension and housing scheme assistance for widowed women, senior citizens and economically weaker families; Nari Samman events; gau-seva; senior citizen care; village development; handpumps and solar utilities at public places; and help connecting residents with government welfare schemes.',
    },
    {
      title: 'Political and public life milestones',
      text: 'Website milestones: Zila Panchayat Member from 2005 to 2010; Block Pramukh of Amethi in 2012; active support for village development during the 2015 to 2020 Gram Pradhan tenure of his wife Smt. Shashi Singh; public outreach at 32 locations in Bhadar block ahead of the 2024 Lok Sabha election; a Jan 2026 blanket and shawl distribution drive reaching about 5,000 people in Ayodhya Nagar; participation as chief guest at the Raksha Bandhan Nari Samman event in Semra, Bhentua in Aug 2026; voter registration support at booths 28 and 29 in Kudwa, Bhentua in Nov 2026.',
    },
    ...VISION.map((item) => ({ title: t(item[1]), text: `${t(item[1])}. ${t(item[2])}` })),
    ...TIMELINE.map((item) => ({ title: `${t(item.date)} — ${t(item.title)}`, text: `${t(item.title)}. ${t(item.text)}` })),
    ...NEWS.map((item) => ({ title: `${t(item.src)} — ${t(item.title)}`, text: `${t(item.date)}. ${t(item.title)}. ${t(item.text)}` })),
    ...MEETINGS.map((item) => ({ title: t(item.title), text: `${t(item.title)}. ${t(item.text)}` })),
    ...IDEALS.map((item) => ({ title: `${t(item.name)} — ${t(item.role)}`, text: `${t(item.name)}. ${t(item.role)}. ${t(item.years)}. ${t(item.text)}` })),
    ...VIDEOS.map((item) => ({ title: t(item.title), text: `${t(item.date)}. ${t(item.place)}. ${t(item.tag)}. ${t(item.title)}. ${t(item.text)}` })),
    ...UPDATES.map((item) => ({ title: t(item.title), text: `${t(item.date)}. ${t(item.place)}. ${t(item.tag)}. ${t(item.title)}. ${t(item.summary)} ${item.details.map(t).join(' ')}` })),
    ...G.map((item) => ({ title: lang === 'hi' ? item[4] : item[5], text: `${lang === 'hi' ? item[4] : item[5]} (${item[3]})` })),
  ];

  const blogs = await getAllPublicBlogs();
  documents.push(...blogs.map((post) => {
    const title = lang === 'en' ? post.titleEn || post.title : post.title;
    const excerpt = lang === 'en' ? post.excerptEn || post.excerpt : post.excerpt;
    const content = lang === 'en' ? post.contentEn || post.content : post.content;
    const category = post.category;
    return {
      title: `Public blog: ${title}`,
      text: `${title}. ${category}. ${post.locationEn && lang === 'en' ? post.locationEn : post.location}. ${excerpt}. ${cleanHtml(content)}`,
    };
  }));

  const queryTerms = terms(question);
  const profile = documents[0];
  const ranked = documents
    .map((doc, order) => {
      const titleTerms = new Set(terms(doc.title));
      const bodyTerms = new Set(terms(doc.text));
      const score = queryTerms.reduce((total, term) => total + (titleTerms.has(term) ? 4 : bodyTerms.has(term) ? 1 : 0), 0);
      return { doc, score, order };
    })
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, 8);

  let remaining = 12500;
  const selected = [profile, ...ranked.map(({ doc }) => doc).filter((doc) => doc !== profile)].flatMap((doc) => {
    if (remaining <= 0) return [];
    const chunk = `${doc.title}: ${doc.text}`.slice(0, Math.min(2600, remaining));
    remaining -= chunk.length;
    return [chunk];
  });
  return selected.join('\n\n');
}
