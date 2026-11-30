'use client';
// e-Card maker: canvas, runs fully in the browser; uploaded photos never leave the device.
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { SITE_URL, type Lang, type LocalizedPair } from '../lib/site';

interface Occasion {
  id: string;
  c1: string;
  c2: string;
  colors: readonly [string, string];
  accent: string;
  motif: 'diyas' | 'sun' | 'splash' | 'tricolor' | 'stars';
  label: LocalizedPair;
  heading: LocalizedPair;
  msg: LocalizedPair;
  sub: LocalizedPair;
}

const OCCASIONS: readonly Occasion[] = [
  {
    id: 'dev-deepawali',
    c1: '#FFC24D',
    c2: '#2B1259',
    colors: ['#1B0B3E', '#4F1B68'],
    accent: '#FFC24D',
    motif: 'diyas',
    label: ['देव दीपावली', 'Dev Deepawali'],
    heading: ['देव दीपावली', 'Dev Deepawali'],
    msg: ['अनंत दीपों का यह पावन पर्व आपके जीवन में उजाला लाए।', 'May the sacred festival of lights fill your life with joy.'],
    sub: ['आपको एवं आपके परिवार को सुख, शांति और समृद्धि की शुभकामनाएँ।', 'Wishing you and your family prosperity and happiness.'],
  },
  {
    id: 'deepawali',
    c1: '#FFC24D',
    c2: '#B3350A',
    colors: ['#A63409', '#5A1604'],
    accent: '#FFC24D',
    motif: 'diyas',
    label: ['दीपावली', 'Deepawali'],
    heading: ['शुभ दीपावली', 'Happy Deepawali'],
    msg: ['दीपों का प्रकाश आपके जीवन को खुशियों से भर दे।', 'May the light of diyas fill your life with joy.'],
    sub: ['आपको एवं आपके परिवार को सुख, समृद्धि और आनंद की शुभकामनाएँ।', 'Wishing you and your family prosperity and happiness.'],
  },
  {
    id: 'chhath',
    c1: '#FFD36B',
    c2: '#C2570B',
    colors: ['#9B3B08', '#4A1804'],
    accent: '#FFD36B',
    motif: 'sun',
    label: ['छठ पूजा', 'Chhath Puja'],
    heading: ['छठ महापर्व', 'Happy Chhath Puja'],
    msg: ['सूर्य उपासना और लोकआस्था का यह महापर्व मंगलमय हो।', 'May the sacred worship of the Sun God bless everyone.'],
    sub: ['सभी के जीवन में उत्तम स्वास्थ्य, सुख और सद्भाव की कामना।', 'Wishing health, harmony and peace to every family.'],
  },
  {
    id: 'holi',
    c1: '#FFE066',
    c2: '#7B1FA2',
    colors: ['#6B1A8E', '#2C0D4A'],
    accent: '#FFE066',
    motif: 'splash',
    label: ['होली', 'Holi'],
    heading: ['शुभ होली', 'Happy Holi'],
    msg: ['रंगों और सद्भाव का यह त्योहार खुशियों के रंग भर दे।', 'May the colours of Holi fill your life with joy.'],
    sub: ['प्रेम, एकता और उल्लास के इस पर्व की हार्दिक शुभकामनाएँ।', 'Wishing you harmony, warmth and togetherness.'],
  },
  {
    id: 'navratri',
    c1: '#FFC24D',
    c2: '#A3122B',
    colors: ['#8E1026', '#3A0814'],
    accent: '#FFC24D',
    motif: 'diyas',
    label: ['नवरात्रि / विजयादशमी', 'Navratri / Vijayadashami'],
    heading: ['शुभ नवरात्रि एवं विजयादशमी', 'Navratri & Vijayadashami'],
    msg: ['माँ दुर्गा की कृपा से जीवन में शक्ति और मंगल का वास हो।', 'May Maa Durga’s blessings bring strength and peace.'],
    sub: ['सत्य, धर्म और विजय के पावन पर्व की हार्दिक शुभकामनाएँ।', 'Wishing triumph of truth and happiness to your family.'],
  },
  {
    id: 'mahashivratri',
    c1: '#FFD36B',
    c2: '#27307A',
    colors: ['#27307A', '#10153B'],
    accent: '#FFD36B',
    motif: 'stars',
    label: ['महाशिवरात्रि', 'Mahashivratri'],
    heading: ['शुभ महाशिवरात्रि', 'Happy Mahashivratri'],
    msg: ['देवाधिदेव महादेव की कृपा से सबका जीवन कल्याणकारी हो।', 'May the blessings of Lord Shiva bring peace to all.'],
    sub: ['आपके परिवार के उत्तम स्वास्थ्य और सुख की मंगलकामना।', 'Wishing strength, devotion and well-being to your home.'],
  },
  {
    id: 'rakhi',
    c1: '#FFD36B',
    c2: '#9C1F52',
    colors: ['#8A1A48', '#3B0B20'],
    accent: '#FFD36B',
    motif: 'stars',
    label: ['रक्षाबंधन', 'Raksha Bandhan'],
    heading: ['शुभ रक्षाबंधन', 'Happy Raksha Bandhan'],
    msg: ['भाई-बहन के पवित्र स्नेह और विश्वास का पर्व मंगलमय हो।', 'Warm wishes on the sacred bond of love and trust.'],
    sub: ['स्नेह, सम्मान और सुरक्षा के इस पावन बंधन की शुभकामनाएँ।', 'Wishing lifelong care, joy and togetherness.'],
  },
  {
    id: 'sankranti',
    c1: '#FFF1B8',
    c2: '#E58A00',
    colors: ['#B85A00', '#472104'],
    accent: '#FFE08A',
    motif: 'sun',
    label: ['मकर संक्रांति', 'Makar Sankranti'],
    heading: ['शुभ मकर संक्रांति', 'Happy Makar Sankranti'],
    msg: ['सूर्य के उत्तरायण होने का यह पर्व नई ऊर्जा लाए।', 'May this auspicious harvest festival bring new energy.'],
    sub: ['आपके जीवन में सुख, समृद्धि और शुभता की कामना।', 'Wishing good fortune and warmth to your family.'],
  },
  {
    id: 'ramnavami',
    c1: '#FFD36B',
    c2: '#C2570B',
    colors: ['#A64408', '#3E1505'],
    accent: '#FFD36B',
    motif: 'sun',
    label: ['राम नवमी', 'Ram Navami'],
    heading: ['शुभ राम नवमी', 'Happy Ram Navami'],
    msg: ['श्री राम का आदर्श हमें सत्य, सेवा और कर्तव्य की प्रेरणा दे।', 'May Lord Shri Ram inspire truth, service and righteousness.'],
    sub: ['मर्यादा पुरुषोत्तम के जन्मोत्सव की हार्दिक शुभकामनाएँ।', 'Wishing peace, dharma and joy to every household.'],
  },
  {
    id: 'janmashtami',
    c1: '#FFD36B',
    c2: '#1B5FA8',
    colors: ['#1B5FA8', '#0C2344'],
    accent: '#FFD36B',
    motif: 'stars',
    label: ['जन्माष्टमी', 'Janmashtami'],
    heading: ['शुभ कृष्ण जन्माष्टमी', 'Happy Janmashtami'],
    msg: ['श्री कृष्ण की कृपा से घर-आँगन में आनंद का वास हो।', 'May Lord Krishna’s blessings fill your home with joy.'],
    sub: ['प्रेम, सद्भाव और भक्ति के इस पावन पर्व की शुभकामनाएँ।', 'Wishing love, peace and happiness to your family.'],
  },
  {
    id: 'eid',
    c1: '#FFE9A8',
    c2: '#157A52',
    colors: ['#157A52', '#093524'],
    accent: '#FFE9A8',
    motif: 'stars',
    label: ['ईद', 'Eid'],
    heading: ['ईद मुबारक', 'Eid Mubarak'],
    msg: ['ईद का यह पर्व समाज में प्रेम और भाईचारा लेकर आए।', 'May Eid bring peace and brotherhood to every home.'],
    sub: ['आप सभी को खुशियों, अमन और सद्भाव की मुबारकबाद।', 'Wishing joy, harmony and togetherness to your family.'],
  },
  {
    id: 'christmas',
    c1: '#FFE08A',
    c2: '#B71C1C',
    colors: ['#9E1818', '#470B0B'],
    accent: '#FFE08A',
    motif: 'stars',
    label: ['क्रिसमस', 'Christmas'],
    heading: ['शुभ क्रिसमस', 'Merry Christmas'],
    msg: ['प्रेम, सद्भाव और आनंद का यह पर्व खुशियों से भरा हो।', 'Wishing you and your family a joyful Christmas.'],
    sub: ['शांति, करुणा और सुख-समृद्धि की हार्दिक शुभकामनाएँ।', 'May peace, warmth and blessings fill your home.'],
  },
  {
    id: 'independence',
    c1: '#FFB04D',
    c2: '#12306B',
    colors: ['#163D85', '#0A1B3D'],
    accent: '#FFB04D',
    motif: 'tricolor',
    label: ['स्वतंत्रता दिवस', 'Independence Day'],
    heading: ['स्वतंत्रता दिवस', 'Independence Day'],
    msg: ['तिरंगे की शान और अमर बलिदानियों को कोटि-कोटि नमन।', 'Salutations to our Tricolour and freedom fighters.'],
    sub: ['राष्ट्र की एकता, अखंडता और प्रगति का संकल्प लें।', 'Let us renew our resolve for unity and progress.'],
  },
  {
    id: 'republic',
    c1: '#FFB04D',
    c2: '#0E4A2C',
    colors: ['#115935', '#082818'],
    accent: '#FFB04D',
    motif: 'tricolor',
    label: ['गणतंत्र दिवस', 'Republic Day'],
    heading: ['गणतंत्र दिवस', 'Republic Day'],
    msg: ['संविधान के मूल्यों और राष्ट्र निर्माण का संकल्प मज़बूत करें।', 'Let us strengthen our constitutional values and unity.'],
    sub: ['समस्त देश एवं क्षेत्रवासियों को गणतंत्र दिवस की शुभकामनाएँ।', 'Warm greetings on Republic Day to every citizen.'],
  },
  {
    id: 'newyear',
    c1: '#FFD166',
    c2: '#2A1366',
    colors: ['#371B82', '#15093A'],
    accent: '#FFD166',
    motif: 'stars',
    label: ['नववर्ष', 'New Year'],
    heading: ['शुभ नववर्ष', 'Happy New Year'],
    msg: ['नया वर्ष आपके जीवन में सुख, स्वास्थ्य और सफलता लाए।', 'Wishing you a healthy and prosperous New Year.'],
    sub: ['आपको और आपके परिवार को नववर्ष की मंगलमय शुभकामनाएँ।', 'May the coming year bring new hope and joy.'],
  },
  {
    id: 'birthday',
    c1: '#FFE08A',
    c2: '#D4510A',
    colors: ['#B84208', '#4A1904'],
    accent: '#FFE08A',
    motif: 'stars',
    label: ['जन्मदिन शुभकामना', 'Birthday wishes'],
    heading: ['जन्मदिन की शुभकामनाएँ', 'Happy Birthday'],
    msg: ['ईश्वर से प्रार्थना है कि आप सदैव स्वस्थ और यशस्वी रहें।', 'Wishing you good health, happiness and success.'],
    sub: ['दीर्घायु, उत्तम स्वास्थ्य और उज्ज्वल भविष्य की मंगलकामना।', 'May the year ahead bring joy and fulfilment.'],
  },
];

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string): void {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let k = 0; k < 8; k += 1) {
    const rad = k % 2 === 0 ? r : r * 0.36;
    const ang = (k * Math.PI) / 4;
    const px = cx + rad * Math.cos(ang);
    const py = cy + rad * Math.sin(ang);
    if (k === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function radialGlow(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, c0: string, c1: string): void {
  const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
  g.addColorStop(0, c0);
  g.addColorStop(1, c1);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1080, 1350);
}

function drawDiyasMotif(ctx: CanvasRenderingContext2D, accent: string): void {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,214,140,0.38)';
  ctx.lineWidth = 2;
  [308, 318, 328].forEach((y, idx) => {
    ctx.beginPath();
    ctx.moveTo(150 + idx * 30, y);
    ctx.lineTo(930 - idx * 30, y);
    ctx.stroke();
  });

  const count = 9;
  for (let k = 0; k < count; k += 1) {
    const x = 148 + k * 98;
    const y = 294;
    const glow = ctx.createRadialGradient(x, y - 22, 4, x, y - 22, 62);
    glow.addColorStop(0, 'rgba(255,220,130,0.52)');
    glow.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y - 22, 62, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#D99B38';
    ctx.beginPath();
    ctx.moveTo(x - 24, y);
    ctx.quadraticCurveTo(x, y + 18, x + 24, y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(x, y - 34);
    ctx.quadraticCurveTo(x + 11, y - 14, x, y - 2);
    ctx.quadraticCurveTo(x - 11, y - 14, x, y - 34);
    ctx.fill();

    ctx.fillStyle = '#FFF9E2';
    ctx.beginPath();
    ctx.moveTo(x, y - 24);
    ctx.quadraticCurveTo(x + 5, y - 12, x, y - 4);
    ctx.quadraticCurveTo(x - 5, y - 12, x, y - 24);
    ctx.fill();
  }
  ctx.restore();
}

function drawSunMotif(ctx: CanvasRenderingContext2D, accent: string): void {
  ctx.save();
  radialGlow(ctx, 540, 235, 220, 'rgba(255,214,120,0.45)', 'rgba(255,214,120,0)');
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let k = 0; k < 18; k += 1) {
    const a = (2 * Math.PI * k) / 18;
    ctx.beginPath();
    ctx.moveTo(540 + 78 * Math.cos(a), 235 + 78 * Math.sin(a));
    ctx.lineTo(540 + (k % 2 ? 105 : 118) * Math.cos(a), 235 + (k % 2 ? 105 : 118) * Math.sin(a));
    ctx.stroke();
  }
  const g = ctx.createRadialGradient(540, 235, 4, 540, 235, 68);
  g.addColorStop(0, '#FFF5C0');
  g.addColorStop(1, '#FF9F1C');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(540, 235, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSplashMotif(ctx: CanvasRenderingContext2D): void {
  ctx.save();
  const blobs: ReadonlyArray<readonly [number, number, number, string]> = [
    [220, 230, 56, '#FF2D87'],
    [360, 195, 44, '#FFD400'],
    [540, 240, 62, '#25C1FF'],
    [720, 200, 48, '#7CFF3A'],
    [850, 235, 54, '#FF7A1A'],
  ];
  blobs.forEach(([x, y, r, col]) => {
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawTricolorMotif(ctx: CanvasRenderingContext2D): void {
  ctx.save();
  const w = 440;
  const x = (1080 - w) / 2;
  ['#FF9933', '#FFFFFF', '#138808'].forEach((col, k) => {
    ctx.fillStyle = col;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.roundRect(x, 200 + k * 28, w, 20, 10);
    ctx.fill();
  });
  ctx.restore();
}

function drawStarsMotif(ctx: CanvasRenderingContext2D, accent: string): void {
  ctx.save();
  const pts: ReadonlyArray<readonly [number, number, number]> = [
    [240, 240, 16],
    [390, 210, 11],
    [540, 230, 22],
    [690, 210, 11],
    [840, 240, 16],
  ];
  pts.forEach(([x, y, r]) => {
    radialGlow(ctx, x, y, r * 4.5, 'rgba(255,224,138,0.28)', 'rgba(255,224,138,0)');
    drawStar(ctx, x, y, r, accent);
  });
  ctx.restore();
}

export default function ECard({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const i = en ? 1 : 0;
  const t = (a: string, b: string): string => (en ? b : a);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [occId, setOccId] = useState(OCCASIONS[1].id);
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [status, setStatus] = useState('');
  const [hasPhoto, setHasPhoto] = useState(false);
  const photoRef = useRef<HTMLImageElement | null>(null);
  const imgs = useRef<Record<string, HTMLImageElement>>({});
  const [tick, setTick] = useState(0);

  const occ = OCCASIONS.find((o) => o.id === occId) || OCCASIONS[1];

  useEffect(() => {
    let alive = true;
    ['portrait:/assets/img/ecard-portrait.png'].forEach((s) => {
      const [k, src] = s.split(':');
      const im = new Image();
      im.onload = () => {
        imgs.current[k] = im;
        if (alive) setTick((n) => n + 1);
      };
      im.src = src;
    });
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('700 60px "Tiro Devanagari Hindi"'),
        document.fonts.load('600 30px Mukta'),
        document.fonts.load('700 30px Mukta'),
      ]).then(
        () => alive && setTick((n) => n + 1),
        () => {}
      );
    }
    return () => {
      alive = false;
    };
  }, []);

  function onPhoto(e: ChangeEvent<HTMLInputElement>): void {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const im = new Image();
    im.onload = () => {
      photoRef.current = im;
      setHasPhoto(true);
      setTick((n) => n + 1);
    };
    im.src = URL.createObjectURL(file);
  }

  function clearPhoto(): void {
    photoRef.current = null;
    setHasPhoto(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setTick((n) => n + 1);
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imgs.current;
    if (!canvas || !img.portrait) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1080;
    const H = 1350;
    const LEADER = en ? "Amarendra Singh 'Pintu'" : "अमरेन्द्र सिंह 'पिंटू'";
    const SUB = en ? 'Bharatiya Janata Party · 186 Assembly Amethi' : 'भारतीय जनता पार्टी · 186 विधानसभा अमेठी';
    const SITE = SITE_URL.replace('https://', '');
    const F_DISP = en ? 'Bodoni Moda, Georgia, serif' : 'Tiro Devanagari Hindi, Mukta, serif';
    const F_BODY = 'Mukta, sans-serif';
    const accent = occ.accent;

    ctx.clearRect(0, 0, W, H);
    ctx.textBaseline = 'alphabetic';

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, occ.colors[0]);
    bg.addColorStop(1, occ.colors[1]);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    radialGlow(ctx, 540, 620, 580, 'rgba(255,190,120,0.14)', 'rgba(255,190,120,0)');

    ctx.fillStyle = 'rgba(255,220,160,0.12)';
    for (let k = 0; k < 44; k += 1) {
      ctx.beginPath();
      ctx.arc((337 * k) % W, (211 * k) % H, 1.5 + (k % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 34px ${F_BODY}`;
    ctx.fillText(LEADER, 78, 92, 760);
    ctx.fillStyle = accent;
    ctx.font = `600 21px ${F_BODY}`;
    ctx.fillText(SUB, 78, 126, 760);

    if (occ.motif === 'diyas') drawDiyasMotif(ctx, accent);
    else if (occ.motif === 'sun') drawSunMotif(ctx, accent);
    else if (occ.motif === 'splash') drawSplashMotif(ctx);
    else if (occ.motif === 'tricolor') drawTricolorMotif(ctx);
    else drawStarsMotif(ctx, accent);

    ctx.textAlign = 'center';
    const pillText = en ? 'WARM WISHES' : 'हार्दिक शुभकामनाएँ';
    ctx.font = `700 20px ${F_BODY}`;
    const pillW = Math.max(220, ctx.measureText(pillText).width + 64);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect((W - pillW) / 2, 366, pillW, 40, 20);
    ctx.fill();
    ctx.fillStyle = '#3A1700';
    ctx.fillText(pillText, 540, 393);

    ctx.save();
    ctx.fillStyle = '#FFE9B8';
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    let titleSize = en ? 92 : 84;
    const titleStr = occ.heading[i];
    ctx.font = `700 ${titleSize}px ${F_DISP}`;
    while (ctx.measureText(titleStr).width > 900 && titleSize > 50) {
      titleSize -= 4;
      ctx.font = `700 ${titleSize}px ${F_DISP}`;
    }
    ctx.fillText(titleStr, 540, 502, 900);
    ctx.restore();

    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(350, 540);
    ctx.lineTo(518, 540);
    ctx.moveTo(562, 540);
    ctx.lineTo(730, 540);
    ctx.stroke();
    drawStar(ctx, 540, 540, 8, accent);

    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(96, 586, 888, 142, 18);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 32px ${F_BODY}`;
    ctx.fillText(occ.msg[i], 540, 648, 840);
    ctx.fillStyle = accent;
    ctx.font = `500 22px ${F_BODY}`;
    ctx.fillText(occ.sub[i], 540, 694, 840);

    const leftX = 290;
    const cy = 955;
    const r = 122;
    const up = photoRef.current;

    ctx.save();
    ctx.beginPath();
    ctx.arc(leftX, cy, r + 6, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(leftX, cy, r, 0, Math.PI * 2);
    ctx.clip();
    if (up) {
      const s = Math.max((r * 2) / up.width, (r * 2) / up.height);
      const w = up.width * s;
      const h = up.height * s;
      ctx.drawImage(up, leftX - w / 2, cy - h / 2, w, h);
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(leftX - r, cy - r, r * 2, r * 2);
      ctx.fillStyle = accent;
      ctx.font = `700 72px ${F_BODY}`;
      ctx.textAlign = 'center';
      ctx.fillText('+', leftX, cy + 24);
    }
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.font = `500 22px ${F_BODY}`;
    ctx.fillText(t('शुभकामनाओं सहित', 'With best wishes'), leftX, 1134, 420);

    const displayName = name.trim() || t('आपका नाम', 'Your Name');
    ctx.fillStyle = '#FFFFFF';
    let sSize = 42;
    ctx.font = `700 ${sSize}px ${F_BODY}`;
    while (ctx.measureText(displayName).width > 390 && sSize > 24) {
      sSize -= 2;
      ctx.font = `700 ${sSize}px ${F_BODY}`;
    }
    ctx.fillText(displayName, leftX, 1180, 400);

    if (designation.trim()) {
      ctx.fillStyle = accent;
      ctx.font = `500 22px ${F_BODY}`;
      ctx.fillText(designation.trim(), leftX, 1216, 400);
    }

    const p = img.portrait;
    const ph = 540;
    const pw = (ph * p.width) / p.height;
    const rightCenter = 765;
    radialGlow(ctx, rightCenter, 1020, 260, 'rgba(255,220,160,0.28)', 'rgba(255,220,160,0)');
    ctx.drawImage(p, rightCenter - pw / 2, 1314 - ph, pw, ph);

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.38)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = 'rgba(255,255,255,0.97)';
    ctx.beginPath();
    ctx.roundRect(480, 1166, 540, 88, 44);
    ctx.fill();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#151210';
    ctx.font = `700 32px ${F_BODY}`;
    ctx.fillText(LEADER, 750, 1204, 490);
    ctx.fillStyle = '#5A4E44';
    ctx.font = `500 18px ${F_BODY}`;
    ctx.fillText(SUB, 750, 1232, 490);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(26, 26, 1028, 1298, 20);
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha = 0.4;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(40, 40, 1000, 1270, 14);
    ctx.stroke();
    ctx.restore();

    const corners: ReadonlyArray<readonly [number, number]> = [
      [26, 26],
      [1054, 26],
      [26, 1324],
      [1054, 1324],
    ];
    corners.forEach(([sx, sy]) => drawStar(ctx, sx, sy, 12, accent));

    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = `500 19px ${F_BODY}`;
    ctx.fillText(SITE, 540, 1304);

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(26, 1314, 1028, 10, 5);
    ctx.clip();
    ['#FF9933', '#FFFFFF', '#138808'].forEach((col, idxBar) => {
      ctx.fillStyle = col;
      ctx.fillRect(26 + (1028 / 3) * idxBar, 1314, 1028 / 3 + 1, 10);
    });
    ctx.restore();
  }, [occ, name, designation, tick, en, i, hasPhoto]);

  const blob = (cb: BlobCallback): void => {
    if (canvasRef.current) canvasRef.current.toBlob(cb, 'image/png');
  };

  const download = (): void => {
    blob((b) => {
      if (!b) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = `amarendra-singh-pintu-${occ.id}.png`;
      a.click();
      setStatus(t('कार्ड डाउनलोड हो गया है।', 'Card downloaded.'));
    });
  };

  const share = (): void => {
    const text = `${occ.heading[i]} — ${en ? "Amarendra Singh 'Pintu'" : "अमरेन्द्र सिंह 'पिंटू'"} (${SITE_URL.replace('https://', '')})`;
    blob((b) => {
      if (!b) return;
      const file = new File([b], 'ecard.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text }).catch(() => {});
        setStatus(t('शेयर विकल्प खोला गया।', 'Share sheet opened.'));
      } else {
        window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
        setStatus(t('WhatsApp खुल गया है। डाउनलोड किया गया कार्ड वहाँ जोड़कर भेजें।', 'WhatsApp opened. Attach the downloaded card to send.'));
      }
    });
  };

  return (
    <div className="ecard-grid">
      <form className="ecard-form" noValidate onSubmit={(e) => e.preventDefault()}>
        <fieldset className="ecard-fieldset">
          <legend>{t('अवसर चुनें', 'Occasion')}</legend>
          <p className="ecard-sublabel">{t('त्योहार एवं राष्ट्रीय दिवस', 'Festivals and national days')}</p>
          <div className="ecard-pills" role="radiogroup" aria-label={t('त्योहार एवं राष्ट्रीय दिवस', 'Festivals and national days')}>
            {OCCASIONS.map((o) => {
              const active = occId === o.id;
              return (
                <button
                  key={o.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`ecard-pill${active ? ' is-active' : ''}`}
                  onClick={() => setOccId(o.id)}
                >
                  <span
                    className="ecard-swatch"
                    aria-hidden="true"
                    style={{ background: `linear-gradient(135deg, ${o.c1}, ${o.c2})` }}
                  />
                  <span>{o.label[i]}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="ecard-inputs">
          <div className="ecard-input-group">
            <label htmlFor="ecard-name">
              {t('आपका नाम', 'Your name')} <span className="ecard-req">*</span>
            </label>
            <input
              id="ecard-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              required
              autoComplete="name"
              placeholder={t('उदा. रमेश यादव', 'e.g. Ramesh Yadav')}
            />
          </div>

          <div className="ecard-input-group">
            <label htmlFor="ecard-designation">{t('गाँव / पद (वैकल्पिक)', 'Village / designation (optional)')}</label>
            <input
              id="ecard-designation"
              type="text"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              maxLength={50}
              placeholder={t('उदा. बूथ अध्यक्ष, भादर', 'e.g. Booth President, Bhadar')}
            />
          </div>
        </div>

        <div className="ecard-photo-field">
          <span className="ecard-photo-label">{t('आपकी फ़ोटो (वैकल्पिक)', 'Your photo (optional)')}</span>
          <div className="ecard-photo-actions">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              aria-label={t('फ़ोटो चुनें', 'Choose photo')}
              onChange={onPhoto}
            />
            <button
              type="button"
              className="ecard-upload-btn"
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" x2="12" y1="3" y2="15" />
              </svg>
              <span>{t('फ़ोटो चुनें', 'Choose photo')}</span>
            </button>
            {hasPhoto ? (
              <button type="button" className="ecard-clear-btn" onClick={clearPhoto}>
                {t('हटाएँ', 'Remove')}
              </button>
            ) : null}
          </div>
          <p className="ecard-photo-note">{t('यह आपके फ़ोन/कंप्यूटर में ही रहती है; कहीं अपलोड नहीं होती।', 'Stays on your phone; it is not uploaded.')}</p>
        </div>

        <div className="ecard-actions">
          <button type="button" className="ecard-btn-primary" onClick={share}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>{t('WhatsApp पर भेजें', 'Share on WhatsApp')}</span>
          </button>

          <button type="button" className="ecard-btn-secondary" onClick={download}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
            <span>{t('कार्ड डाउनलोड करें', 'Download card')}</span>
          </button>
        </div>

        <p role="status" aria-live="polite" className="ecard-status">
          {status}
        </p>
      </form>

      <div className="ecard-preview-col">
        <div className="ecard-preview-box">
          <canvas ref={canvasRef} width={1080} height={1350} role="img" aria-label={occ.label[i]} />
        </div>
      </div>
    </div>
  );
}
