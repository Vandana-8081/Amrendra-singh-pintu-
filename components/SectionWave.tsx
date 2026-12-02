interface SectionWaveProps {
  fromBg: string;
  toBg: string;
  flip?: boolean;
  darkStroke?: boolean;
  overlay?: boolean;
}

export default function SectionWave({
  fromBg,
  toBg,
  flip = false,
  darkStroke = false,
  overlay = false,
}: SectionWaveProps) {
  const strokeMain = darkStroke ? 'rgba(242, 107, 29, 0.55)' : 'rgba(200, 80, 12, 0.42)';
  const strokeSub = darkStroke ? 'rgba(255, 255, 255, 0.16)' : 'rgba(242, 107, 29, 0.18)';

  return (
    <div
      className={`sec-wave${flip ? ' is-flip' : ''}${overlay ? ' is-overlay' : ''}`}
      style={{
        background: overlay
          ? 'transparent'
          : `linear-gradient(to bottom, ${fromBg} 0%, ${fromBg} 45%, ${toBg} 55%, ${toBg} 100%)`,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="sec-wave-svg"
      >
        {!overlay && (
          <path
            d="M0,0 L1440,0 L1440,34 C1260,18 1040,68 780,38 C520,8 260,8 0,44 Z"
            fill={fromBg}
          />
        )}
        <path
          d="M0,44 C260,8 520,8 780,38 C1040,68 1260,18 1440,34 L1440,72 L0,72 Z"
          fill={toBg}
        />
        <path
          d="M0,44 C260,8 520,8 780,38 C1040,68 1260,18 1440,34"
          fill="none"
          stroke={strokeMain}
          strokeWidth="1.5"
        />
        <path
          d="M0,49 C260,14 520,14 780,43 C1040,72 1260,24 1440,39"
          fill="none"
          stroke={strokeSub}
          strokeWidth="1.1"
        />
      </svg>
    </div>
  );
}
