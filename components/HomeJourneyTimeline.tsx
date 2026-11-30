'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface HomeJourneyItem {
  year: string;
  label: string;
  title: string;
  text: string;
}

interface CurveData {
  width: number;
  height: number;
  d: string;
  dotYs: number[];
}

export default function HomeJourneyTimeline({ items }: { items: readonly HomeJourneyItem[] }) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const dotRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const [curve, setCurve] = useState<CurveData>({ width: 0, height: 0, d: '', dotYs: [] });
  const [pathLength, setPathLength] = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const measureCurve = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const stageRect = stage.getBoundingClientRect();
    const pts: Array<{ x: number; y: number }> = [];

    for (let i = 0; i < items.length; i++) {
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
  }, [items.length]);

  useEffect(() => {
    dotRefs.current = dotRefs.current.slice(0, items.length);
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
  }, [measureCurve, items.length]);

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
        {items.map((m, idx) => {
          const side = idx % 2 === 0 ? 'left' : 'right';
          const isReached = idx <= activeIndex;
          const isCurrent = idx === activeIndex;
          return (
            <li
              key={m.title}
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
  );
}
