'use client';
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../lib/site';

interface CounterItem {
  target: number;
  suffix: string;
  title: string;
  desc: string;
}

export default function RecordCounterBand({ lang }: { lang: Lang }) {
  const hi = lang === 'hi';
  const t = (a: string, b: string): string => (hi ? a : b);

  const items: readonly CounterItem[] = [
    {
      target: 5000,
      suffix: '+',
      title: t('कोरोना काल में जनसेवा', 'COVID-19 Humanitarian Relief'),
      desc: t(
        'कोरोना काल में परिवार सहित राशन, दवा एवं भोजन वितरण।',
        'Ration, medicine and meal distribution with family during COVID-19.'
      ),
    },
    {
      target: 2500,
      suffix: '+',
      title: t('गरीब, बीमार व असहाय लोगों की मदद', 'Medical Camps & Aid for the Needy'),
      desc: t(
        'निःशुल्क स्वास्थ्य शिविरों द्वारा उपचार एवं निरंतर सहायता।',
        'Free health camps and continuous medical support for the needy.'
      ),
    },
    {
      target: 50,
      suffix: '+',
      title: t('कन्या विवाह में सहयोग', 'Kanya Vivah Support'),
      desc: t(
        'गरीब परिवारों की कन्याओं के विवाह में आर्थिक एवं सामाजिक सहयोग।',
        'Financial and social support for daughters’ marriages.'
      ),
    },
  ];

  const sectionRef = useRef<HTMLElement | null>(null);
  const [counts, setCounts] = useState<number[]>(() => items.map(() => 0));
  const rafRef = useRef<number | null>(null);
  const activeRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const targets = [5000, 2500, 50];
    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const stopAnimation = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const runAnimation = () => {
      stopAnimation();
      if (reduce) {
        setCounts(targets);
        return;
      }

      const duration = 1600;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const raw = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - raw, 3);
        setCounts(targets.map((val) => Math.round(val * eased)));
        if (raw < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          setCounts(targets);
          rafRef.current = null;
        }
      };

      setCounts([0, 0, 0]);
      rafRef.current = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible && !activeRef.current) {
          activeRef.current = true;
          runAnimation();
        } else if (!isVisible && activeRef.current) {
          activeRef.current = false;
          stopAnimation();
          setCounts([0, 0, 0]);
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => {
      stopAnimation();
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="record-band" aria-labelledby="record-band-title">
      <div className="wrap">
        <div className="record-head">
          <h2 id="record-band-title">{t('आँकड़ों में जनसेवा', 'Service in Figures')}</h2>
        </div>

        <div className="record-grid record-grid-3">
          {items.map((item, idx) => (
            <div key={item.title} className="record-item">
              <strong>
                {counts[idx].toLocaleString('en-IN')}
                {item.suffix}
              </strong>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
