import { NextRequest, NextResponse } from 'next/server';
import {
  EMAIL,
  FB,
  IG,
  MEETINGS,
  NEWS,
  PHONE_DISPLAY,
  TIMELINE,
  VISION,
  WA,
  X,
  path,
  type Lang,
} from '../../../lib/site';

interface AssistantLink {
  label: string;
  href: string;
  external?: boolean;
}

interface AssistantReply {
  reply: string;
  links: AssistantLink[];
}

function buildKnowledgeContext(lang: Lang): string {
  const i = lang === 'hi' ? 0 : 1;
  return [
    `Leader: Amarendra Singh 'Pintu' (अमरेंद्र सिंह 'पिन्टू'), Bharatiya Janata Party (BJP), 186 Assembly Constituency Amethi, Uttar Pradesh.`,
    `Contact: Phone ${PHONE_DISPLAY}, WhatsApp https://wa.me/${WA}, Email ${EMAIL}, Facebook ${FB}, X ${X}, Instagram ${IG}.`,
    `Priorities/Vision: ${VISION.map((v) => `${v[1][i]} - ${v[2][i]}`).join(' | ')}`,
    `Key Timeline: ${TIMELINE.map((t) => `${t.date[i]}: ${t.title[i]} (${t.text[i]})`).join(' | ')}`,
    `News: ${NEWS.map((n) => `${n.src[i]} (${n.date[i]}): ${n.title[i]}`).join(' | ')}`,
    `Meetings: ${MEETINGS.map((m) => m.title[i]).join(' | ')}`,
    `Pages: Home (${path(lang, 'index')}), About (${path(lang, 'about')}), Vision (${path(lang, 'vision')}), Service/Seva (${path(lang, 'seva')}), Gallery & Videos (${path(lang, 'gallery')}), News (${path(lang, 'news')}), Greeting e-Card (${path(lang, 'greetings')}), Meetings (${path(lang, 'meetings')}), Contact (${path(lang, 'contact')}).`,
  ].join('\n');
}

function localFallbackReply(rawQuery: string, lang: Lang): AssistantReply {
  const q = rawQuery.toLowerCase();
  const hi = lang === 'hi' || /[\u0900-\u097F]/.test(rawQuery);
  const t = (a: string, b: string): string => (hi ? a : b);

  if (/(contact|phone|call|number|email|whatsapp|address|संपर्क|फ़ोन|नंबर|ईमेल|पता|मदद|शिकायत|समस्या|गृह|मिलना|जुड़)/.test(q)) {
    return {
      reply: t(
        `आप अमरेंद्र सिंह 'पिन्टू' की टीम से सीधे संपर्क कर सकते हैं:\n• फ़ोन / WhatsApp: ${PHONE_DISPLAY}\n• ईमेल: ${EMAIL}\n• स्थान: अमेठी, उत्तर प्रदेश\nआप वेबसाइट के संपर्क फ़ॉर्म के ज़रिए भी अपनी बात या जनसमस्या भेज सकते हैं।`,
        `You can reach Amarendra Singh 'Pintu' and his team directly:\n• Phone / WhatsApp: ${PHONE_DISPLAY}\n• Email: ${EMAIL}\n• Location: Amethi, Uttar Pradesh\nYou can also submit a message or public issue via the Contact page.`
      ),
      links: [
        { label: t('संपर्क पेज खोलें →', 'Open Contact page →'), href: path(lang, 'contact') },
        { label: t('WhatsApp पर बात करें ↗', 'Chat on WhatsApp ↗'), href: `https://wa.me/${WA}`, external: true },
      ],
    };
  }

  if (/(seva|service|blanket|kambal|nari|women|raksha|voter|matdata|सेवा|कंबल|शॉल|नारी|रक्षाबंधन|मतदाता|अभियान|कार्य)/.test(q)) {
    return {
      reply: t(
        `प्रमुख जनसेवा कार्य:\n• जनसेवा अभियान (जनवरी 2026): अयोध्या नगर (भादर ब्लॉक) में लगभग 5,000 ज़रूरतमंदों को कंबल व शॉल वितरण।\n• नारी सम्मान: ग्राम पंचायत सेमरा (भेंटुआ) में रक्षाबंधन नारी सम्मान समारोह।\n• मतदाता जोड़ो अभियान: भेंटुआ मंडल के कुड़वा (बूथ 28-29) सहित बूथ स्तर पर मतदाता पंजीकरण।`,
        `Key public service initiatives:\n• Janseva Drive (Jan 2026): Blankets & shawls distributed to ~5,000 needy residents at Ayodhya Nagar (Bhadar block).\n• Women's Honour: Raksha Bandhan Nari Samman Samaroh at Gram Panchayat Semra (Bhentua).\n• Matdata Jodo Drive: Booth-level voter registration including Kudwa (booths 28 & 29), Bhentua mandal.`
      ),
      links: [{ label: t('सेवा कार्य देखें →', 'View Service work →'), href: path(lang, 'seva') }],
    };
  }

  if (/(meeting|rajnath|dialogue|leader|भेंट|संवाद|राजनाथ|नेता|मुलाकात)/.test(q)) {
    return {
      reply: t(
        `अमरेंद्र सिंह 'पिन्टू' ने माननीय रक्षा मंत्री श्री राजनाथ सिंह जी तथा वरिष्ठ नेतृत्व के साथ अमेठी के विकास, जनहित और संगठनात्मक विषयों पर सौजन्य भेंट व सार्थक संवाद किया है।`,
        `Amarendra Singh 'Pintu' has held courtesy meetings with Hon'ble Defence Minister Shri Rajnath Singh Ji and senior leadership to discuss Amethi's development, public welfare and organisational matters.`
      ),
      links: [{ label: t('भेंट एवं संवाद देखें →', 'View Meetings →'), href: path(lang, 'meetings') }],
    };
  }

  if (/(video|photo|gallery|media|वीडियो|फोटो|तस्वीर|गैलरी)/.test(q)) {
    return {
      reply: t(
        `गैलरी पेज पर आप वरिष्ठ अतिथियों के साथ तस्वीरें, जनसेवा कार्यक्रमों के फ़ोटो और ज़मीन पर जनसंपर्क के वीडियो देख सकते हैं।`,
        `On the Gallery page, you can browse photographs with senior guests, public service drives, and videos from outreach on the ground.`
      ),
      links: [
        { label: t('तस्वीरें देखें →', 'View Photos →'), href: `${path(lang, 'gallery')}#photos` },
        { label: t('वीडियो देखें →', 'Watch Videos →'), href: `${path(lang, 'gallery')}#videos` },
      ],
    };
  }

  if (/(card|ecard|e-card|greeting|birthday|festival|कार्ड|शुभकामना|बधाई|जन्मदिन)/.test(q)) {
    return {
      reply: t(
        `आप अपनी फ़ोटो के साथ समर्थक कार्ड, त्योहार या जन्मदिन की शुभकामना e-Card बना सकते हैं और सीधे WhatsApp पर साझा कर सकते हैं।`,
        `You can create a custom supporter, festival, or birthday greeting e-Card with your photo and share it directly on WhatsApp.`
      ),
      links: [{ label: t('e-Card बनाएँ →', 'Create e-Card →'), href: path(lang, 'greetings') }],
    };
  }

  if (/(vision|priority|development|amethi|विज़न|प्राथमिकता|विकास|अमेठी|उद्देश्य)/.test(q)) {
    return {
      reply: t(
        `अमेठी (186 विधानसभा) के लिए मुख्य प्राथमिकताएँ: जनसेवा, नारी सम्मान, मतदाता जागरूकता, मज़बूत संगठन, अंतिम व्यक्ति तक विकास योजनाओं का लाभ और सांस्कृतिक एकता।`,
        `Key priorities for Amethi (Assembly 186): Public service, respect for women, voter awareness, strong booth-level organisation, last-mile delivery of welfare schemes, and cultural unity.`
      ),
      links: [{ label: t('विज़न पेज देखें →', 'View Vision →'), href: path(lang, 'vision') }],
    };
  }

  if (/(news|media|press|punjab|tarun|समाचार|खबर|मीडिया|अखबार)/.test(q)) {
    return {
      reply: t(
        `प्रमुख समाचार कवरेज:\n• पंजाब केसरी (25 जनवरी 2026): अयोध्या नगर में 5,000 लोगों को कंबल-शॉल वितरण।\n• तरुण मित्र (8 अप्रैल 2024): भादर ब्लॉक के 32 स्थानों पर जनसंपर्क।`,
        `Recent media coverage:\n• Punjab Kesari (25 Jan 2026): Blanket and shawl distribution for 5,000 people in Ayodhya Nagar.\n• Tarun Mitra (8 Apr 2024): Outreach across 32 locations in Bhadar block.`
      ),
      links: [{ label: t('सभी समाचार देखें →', 'View all News →'), href: path(lang, 'news') }],
    };
  }

  if (/(about|who|pintu|amarendra|bjp|परिचय|कौन|अमरेंद्र|पिन्टू|भाजपा)/.test(q)) {
    return {
      reply: t(
        `अमरेंद्र सिंह 'पिन्टू' भारतीय जनता पार्टी से जुड़े हैं और 186 विधानसभा अमेठी में जनसेवा, नारी सम्मान, मतदाता जागरूकता और संगठन के कार्यों में सक्रिय हैं।`,
        `Amarendra Singh 'Pintu' is associated with the Bharatiya Janata Party and is active in Amethi Assembly (186) through public service drives, women's honour events, voter awareness and organisational work.`
      ),
      links: [{ label: t('परिचय पढ़ें →', 'Read About →'), href: path(lang, 'about') }],
    };
  }

  return {
    reply: t(
      `नमस्ते! मैं अमरेंद्र सिंह 'पिन्टू' वेबसाइट का AI सहायक हूँ। आप मुझसे उनके परिचय, जनसेवा कार्यों, भेंट एवं संवाद, समाचार, वीडियो, शुभकामना e-Card या संपर्क करने के बारे में पूछ सकते हैं।`,
      `Hello! I am the AI Assistant for Amarendra Singh 'Pintu'. You can ask me about his public journey, Janseva work, meetings, news, videos, greeting e-Cards, or how to get in touch.`
    ),
    links: [
      { label: t('सेवा कार्य →', 'Service work →'), href: path(lang, 'seva') },
      { label: t('संपर्क करें →', 'Contact →'), href: path(lang, 'contact') },
    ],
  };
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = (await req.json()) as { message?: unknown; lang?: unknown };
    const message = String(body?.message || '').trim().slice(0, 600);
    const lang: Lang = body?.lang === 'en' ? 'en' : 'hi';
    if (!message) {
      return NextResponse.json({ error: 'Empty message' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const context = buildKnowledgeContext(lang);
        const systemPrompt = [
          `You are the polite, helpful, factual AI assistant on the official website of Amarendra Singh 'Pintu' (BJP, 186 Assembly Amethi).`,
          `Reply in the same language as the user's message (Hindi if written in Hindi/Devanagari, Hinglish or English if written in English). Keep replies concise (2-4 sentences), respectful, and strictly grounded in the facts below—never invent dates, numbers, or promises.`,
          `Website facts:\n${context}`,
        ].join('\n\n');

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemPrompt }] },
              contents: [{ role: 'user', parts: [{ text: message }] }],
              generationConfig: { temperature: 0.4, maxOutputTokens: 280 },
            }),
          }
        );

        if (res.ok) {
          const data = (await res.json()) as {
            candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
          };
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (text) {
            const fallback = localFallbackReply(message, lang);
            return NextResponse.json({ reply: text, links: fallback.links });
          }
        }
      } catch {
        // Fall back to deterministic knowledge base below
      }
    }

    return NextResponse.json(localFallbackReply(message, lang));
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
