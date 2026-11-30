'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Lang } from '../lib/site';

interface MilestoneItem {
  year: string;
  cat: 'rep' | 'org';
  catLabel: string;
  title: string;
  text: string;
}

interface CurveData {
  width: number;
  height: number;
  d: string;
  dotYs: number[];
}

export default function AboutMilestones({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);
  const [filter, setFilter] = useState<'all' | 'rep' | 'org'>('all');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const dotRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const [curve, setCurve] = useState<CurveData>({ width: 0, height: 0, d: '', dotYs: [] });
  const [pathLength, setPathLength] = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const items: MilestoneItem[] = [
    {
      year: '2005–2010',
      cat: 'rep',
      catLabel: t('जनप्रतिनिधित्व', 'Representation'),
      title: t('जिला पंचायत सदस्य', 'Zila Panchayat Member'),
      text: t(
        'वर्ष 2005 से 2010 तक जिला पंचायत सदस्य के रूप में क्षेत्रीय विकास एवं जनसमस्याओं के समाधान हेतु प्रभावी कार्य किए।',
        'Served as Zila Panchayat Member from 2005 to 2010, working on regional development and resolving local civic issues.'
      ),
    },
    {
      year: '2012',
      cat: 'rep',
      catLabel: t('जनप्रतिनिधित्व', 'Representation'),
      title: t('ब्लॉक प्रमुख, अमेठी', 'Block Pramukh, Amethi'),
      text: t(
        'वर्ष 2012 में ब्लॉक प्रमुख, अमेठी के रूप में सफल नेतृत्व प्रदान करते हुए विकास कार्यों को प्राथमिकता दी।',
        'Provided leadership as Block Pramukh of Amethi in 2012, prioritising local development works.'
      ),
    },
    {
      year: '2015–2020',
      cat: 'rep',
      catLabel: t('ग्राम विकास', 'Village Development'),
      title: t('ग्राम प्रधान कार्यकाल में सक्रिय सहयोग', 'Active support in Gram Pradhan tenure'),
      text: t(
        'पत्नी श्रीमती शशी सिंह के ग्राम प्रधान कार्यकाल में ग्राम विकास एवं जनकल्याणकारी योजनाओं के सफल क्रियान्वयन में सक्रिय सहयोग।',
        'Actively supported village development and welfare scheme implementation during wife Smt. Shashi Singh’s tenure as Gram Pradhan.'
      ),
    },
    {
      year: t('अप्रैल 2024', 'Apr 2024'),
      cat: 'org',
      catLabel: t('संगठन एवं जनसंपर्क', 'Organisation & Outreach'),
      title: t('भादर ब्लॉक के 32 स्थानों पर जनसंपर्क', 'Outreach at 32 locations in Bhadar block'),
      text: t(
        'लोकसभा चुनाव 2024 से पहले भादर ब्लॉक में व्यापक जनसंपर्क और संगठन की तैयारी।',
        'Conducted wide public outreach across 32 places in Bhadar block ahead of the 2024 Lok Sabha elections.'
      ),
    },
    {
      year: t('जनवरी 2026', 'Jan 2026'),
      cat: 'org',
      catLabel: t('जनसेवा', 'Public Service'),
      title: t('जनसेवा अभियान — 5,000+ कंबल एवं शॉल वितरण', 'Janseva drive — 5,000+ blankets & shawls'),
      text: t(
        'अयोध्या नगर (भादर ब्लॉक) में लगभग 5,000 ज़रूरतमंदों को कंबल और शॉल वितरण।',
        'Distributed blankets and shawls to approximately 5,000 needy residents at Ayodhya Nagar (Bhadar block).'
      ),
    },
    {
      year: t('अगस्त 2026', 'Aug 2026'),
      cat: 'org',
      catLabel: t('जनसेवा', 'Public Service'),
      title: t('रक्षाबंधन नारी सम्मान समारोह', 'Raksha Bandhan Nari Samman Samaroh'),
      text: t(
        'ग्राम पंचायत सेमरा, ब्लॉक भेंटुआ (अमेठी) में मुख्य अतिथि के रूप में सहभागिता।',
        'Participated as chief guest at Gram Panchayat Semra, Bhentua block, Amethi.'
      ),
    },
    {
      year: t('नवंबर 2026', 'Nov 2026'),
      cat: 'org',
      catLabel: t('संगठन एवं जनसेवा', 'Organisation & Service'),
      title: t('मतदाता जोड़ो विशेष अभियान', 'Matdata Jodo special drive'),
      text: t(
        'भेंटुआ मंडल के कुड़वा ग्राम सभा, बूथ 28 और 29 पर छूटे हुए पात्र नागरिकों का मतदाता पंजीकरण।',
        'Facilitated voter registration for eligible citizens at Kudwa gram sabha (booths 28 & 29), Bhentua mandal.'
      ),
    },
  ];

  const buttons: ReadonlyArray<{ key: 'all' | 'rep' | 'org'; label: string }> = [
    { key: 'all', label: t('सभी', 'All') },
    { key: 'rep', label: t('जनप्रतिनिधित्व', 'Representation') },
    { key: 'org', label: t('संगठन एवं जनसेवा', 'Organisation & Service') },
  ];

  const visible = filter === 'all' ? items : items.filter((it) => it.cat === filter);

  const measureCurve = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const stageRect = stage.getBoundingClientRect();
    const pts: Array<{ x: number; y: number }> = [];

    for (let i = 0; i < visible.length; i++) {
      const dot = dotRefs.current[i];
      if (!dot) continue;
      const r = dot.getBoundingClientRect();
      pts.push({
        x: r.left - stageRect.left + r.width / 2,
        y: r.top - stageRect.top + r.height / 2,
      });
    }

    if (pts.length === 0) {
      setCurve({ width: stageRect.width, height: stageRect.height, d: '', dotYs: [] });
      return;
    }

    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const dy = p2.y - p1.y;
      const cy1 = p1.y + dy * 0.48;
      const cy2 = p2.y - dy * 0.48;
      d += ` C ${p1.x.toFixed(1)} ${cy1.toFixed(1)}, ${p2.x.toFixed(1)} ${cy2.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }

    setCurve({
      width: stageRect.width,
      height: stageRect.height,
      d,
      dotYs: pts.map((p) => p.y),
    });
  }, [visible.length]);

  useEffect(() => {
    dotRefs.current = dotRefs.current.slice(0, visible.length);
    const id = requestAnimationFrame(measureCurve);
    const stage = stageRef.current;
    const ro = stage ? new ResizeObserver(() => measureCurve()) : null;
    if (stage && ro) ro.observe(stage);
    window.addEventListener('resize', measureCurve);
    return () => {
      cancelAnimationFrame(id);
      ro?.disconnect();
      window.removeEventListener('resize', measureCurve);
    };
  }, [measureCurve, visible.length, filter]);

  useEffect(() => {
    if (pathRef.current && curve.d) {
      try {
        setPathLength(pathRef.current.getTotalLength());
      } catch {
        setPathLength(0);
      }
    }
  }, [curve.d]);

  useEffect(() => {
    const updateScroll = () => {
      const stage = stageRef.current;
      if (!stage || curve.dotYs.length === 0) return;
      const stageRect = stage.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.56 - stageRect.top;

      const firstY = curve.dotYs[0];
      const lastY = curve.dotYs[curve.dotYs.length - 1];
      const span = Math.max(1, lastY - firstY);
      const raw = (triggerY - firstY) / span;
      setProgress(Math.max(0, Math.min(1, raw)));

      let reached = 0;
      for (let i = 0; i < curve.dotYs.length; i++) {
        if (triggerY >= curve.dotYs[i] - 24) {
          reached = i;
        }
      }
      setActiveIndex(reached);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [curve.dotYs]);

  const dashOffset = pathLength > 0 ? pathLength * (1 - progress) : 0;

  return (
    <section id="milestones" aria-labelledby="milestones-title" className="about-milestones">
      <div className="wrap">
        <div className="about-ms-head">
          <h2 id="milestones-title">{t('प्रमुख पड़ाव', 'Appointments and milestones')}</h2>
          <p className="lead">
            {t(
              'सार्वजनिक जीवन, जनप्रतिनिधित्व और जनसेवा के प्रमुख चरण।',
              'Key stages of public life, representation and community service.'
            )}
          </p>
        </div>

        <div role="group" aria-label={t('समय-रेखा छानें', 'Filter timeline')} className="about-ms-filters">
          {buttons.map((b) => (
            <button
              key={b.key}
              type="button"
              aria-pressed={filter === b.key}
              className={`about-ms-btn${filter === b.key ? ' is-active' : ''}`}
              onClick={() => setFilter(b.key)}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div ref={stageRef} className="about-ms-stage">
          {curve.d ? (
            <svg
              className="about-ms-svg"
              width={curve.width}
              height={curve.height}
              viewBox={`0 0 ${curve.width} ${curve.height}`}
              aria-hidden="true"
            >
              <path
                d={curve.d}
                fill="none"
                stroke="#ecdcc6"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                ref={pathRef}
                d={curve.d}
                fill="none"
                stroke="#f26b1d"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={pathLength || undefined}
                strokeDashoffset={pathLength ? dashOffset : undefined}
              />
            </svg>
          ) : null}

          <ol className="about-ms-curve-list">
            {visible.map((m, idx) => {
              const side = idx % 2 === 0 ? 'left' : 'right';
              const isReached = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <li
                  key={`${filter}-${m.title}`}
                  className={`about-ms-curve-item is-${side}${isReached ? ' is-reached' : ''}${isCurrent ? ' is-current' : ''}`}
                >
                  <div className="about-ms-card">
                    <div className="about-ms-year-row">
                      <span className="ms-mask ms-mask-d1">
                        <span className="ms-mask-inner">
                          <p className="about-ms-year">{m.year}</p>
                        </span>
                      </span>
                      <span className="about-ms-tick" aria-hidden="true" />
                    </div>
                    <span className="ms-mask ms-mask-d3">
                      <span className="ms-mask-inner">
                        <h3>{m.title}</h3>
                      </span>
                    </span>
                    <span className="ms-mask ms-mask-d4">
                      <span className="ms-mask-inner">
                        <p>{m.text}</p>
                      </span>
                    </span>
                  </div>

                  <div className="about-ms-rail" aria-hidden="true">
                    <span
                      ref={(el) => {
                        dotRefs.current[idx] = el;
                      }}
                      className="about-ms-curve-dot"
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
