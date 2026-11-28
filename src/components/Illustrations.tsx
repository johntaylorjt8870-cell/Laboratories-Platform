type SvgProps = { className?: string };

/** ذرّة بمدارات إلكترونية متحركة — للفيزياء */
export function AtomIllustration({ className = "" }: SvgProps) {
  const orbit = "M -92 0 a 92 34 0 1 0 184 0 a 92 34 0 1 0 -184 0";
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="atom-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#6ee7b7" stopOpacity="0.55" />
          <stop offset="1" stopColor="#6ee7b7" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="atom-nuc" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ecfccb" />
          <stop offset="0.5" stopColor="#34d399" />
          <stop offset="1" stopColor="#047857" />
        </radialGradient>
        <radialGradient id="atom-elec" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ccfbf1" />
          <stop offset="1" stopColor="#0d9488" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="116" fill="url(#atom-glow)" />
      {[0, 60, 120].map((deg, i) => (
        <g key={deg} transform={`translate(120 120) rotate(${deg})`}>
          <path d={orbit} fill="none" stroke="#0f766e" strokeOpacity="0.5" strokeWidth="1.6" strokeDasharray="2 5" strokeLinecap="round" />
          <circle r="7.5" fill="url(#atom-elec)" stroke="#fff" strokeWidth="1.5">
            <animateMotion dur={`${5 + i * 1.7}s`} repeatCount="indefinite" path={orbit} />
          </circle>
        </g>
      ))}
      <g>
        <circle cx="114" cy="116" r="11" fill="url(#atom-nuc)" />
        <circle cx="127" cy="118" r="11" fill="url(#atom-nuc)" />
        <circle cx="120" cy="128" r="11" fill="url(#atom-nuc)" />
        <circle cx="121" cy="112" r="10" fill="url(#atom-nuc)" />
        <circle cx="117" cy="112" r="3" fill="#fff" opacity="0.6" />
      </g>
    </svg>
  );
}

/** دورق إرلنماير بسائل فقّاعات — للكيمياء */
export function FlaskIllustration({ className = "" }: SvgProps) {
  const body =
    "M100 34 H140 V94 L198 186 Q208 208 184 208 H56 Q32 208 42 186 L100 94 Z";
  const wave =
    "M-40 142 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V230 H-40 Z";
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
      <defs>
        <clipPath id="flask-clip">
          <path d={body} />
        </clipPath>
        <linearGradient id="flask-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bef264" />
          <stop offset="0.55" stopColor="#4ade80" />
          <stop offset="1" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="flask-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#d1fae5" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="214" rx="82" ry="9" fill="#064e3b" opacity="0.13" />
      <path d={body} fill="url(#flask-glass)" />
      <g clipPath="url(#flask-clip)">
        <g className="wave-move">
          <path d={wave} fill="url(#flask-liquid)" opacity="0.95" />
        </g>
        {[
          [92, 0],
          [118, 1.1],
          [146, 0.5],
          [105, 1.9],
          [132, 2.4],
        ].map(([x, d], i) => (
          <circle
            key={i}
            className="bubble"
            cx={x}
            cy={188 - (i % 2) * 14}
            r={3 + (i % 3)}
            fill="#fff"
            fillOpacity="0.8"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </g>
      <path d={body} fill="none" stroke="#047857" strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="92" y="26" width="56" height="12" rx="6" fill="#ecfdf5" stroke="#047857" strokeWidth="3.5" />
      <path d="M108 98 L62 176" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
      {[130, 150, 170].map((y, i) => (
        <path key={y} d={`M${180 - i * 7} ${y} h${i % 2 ? 10 : 16}`} stroke="#065f46" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" transform="translate(-14 14)" />
      ))}
    </svg>
  );
}

/** مهد نيوتن — للحركة والطاقة */
export function CradleIllustration({ className = "" }: SvgProps) {
  const xs = [70, 95, 120, 145, 170];
  const pivotY = 38;
  const len = 104;
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="cradle-ball" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#f0fdfa" />
          <stop offset="0.5" stopColor="#5eead4" />
          <stop offset="1" stopColor="#0f766e" />
        </radialGradient>
      </defs>
      <rect x="40" y="28" width="160" height="9" rx="4.5" fill="#065f46" />
      <rect x="40" y="168" width="160" height="10" rx="5" fill="#064e3b" opacity="0.85" />
      <rect x="44" y="28" width="7" height="146" rx="3" fill="#047857" />
      <rect x="189" y="28" width="7" height="146" rx="3" fill="#047857" />
      {xs.map((x, i) => {
        const cls = i === 0 ? "cradle-l" : i === 4 ? "cradle-r" : "";
        return (
          <g key={x} className={cls} style={{ transformOrigin: `${x}px ${pivotY}px` }}>
            <line x1={x} y1={pivotY} x2={x} y2={pivotY + len} stroke="#0f172a" strokeOpacity="0.45" strokeWidth="1.4" />
            <circle cx={x} cy={pivotY + len + 11} r="12.5" fill="url(#cradle-ball)" stroke="#0f766e" strokeWidth="1.2" />
            <circle cx={x - 4} cy={pivotY + len + 7} r="3.2" fill="#fff" opacity="0.75" />
          </g>
        );
      })}
    </svg>
  );
}

/** أنابيب اختبار على حامل */
export function TestTubesIllustration({ className = "" }: SvgProps) {
  const tubes = [
    { x: 46, fill: "#a3e635", level: 62 },
    { x: 96, fill: "#2dd4bf", level: 48 },
    { x: 146, fill: "#4ade80", level: 72 },
  ];
  const tube = "M0 0 V96 a15 15 0 0 0 30 0 V0";
  return (
    <svg viewBox="0 0 240 190" className={className} aria-hidden="true">
      <defs>
        <clipPath id="tt-clip">
          <path d={tube} />
        </clipPath>
      </defs>
      <ellipse cx="120" cy="176" rx="100" ry="8" fill="#064e3b" opacity="0.12" />
      {tubes.map((t, i) => (
        <g key={t.x} transform={`translate(${t.x} ${24 + (i === 1 ? 10 : 0)})`}>
          <path d={tube} fill="#ecfdf5" fillOpacity="0.7" />
          <g clipPath="url(#tt-clip)">
            <rect x="-2" y={t.level} width="34" height="120" fill={t.fill} />
            <ellipse cx="15" cy={t.level} rx="15" ry="3" fill="#fff" opacity="0.4" />
            <circle className="bubble" cx="10" cy="104" r="3" fill="#fff" fillOpacity="0.8" style={{ animationDelay: `${i * 0.7}s` }} />
            <circle className="bubble" cx="20" cy="108" r="2.4" fill="#fff" fillOpacity="0.8" style={{ animationDelay: `${i * 0.7 + 1.3}s` }} />
          </g>
          <path d={tube} fill="none" stroke="#047857" strokeWidth="3" strokeLinecap="round" />
          <path d="M6 10 V80" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </g>
      ))}
      <rect x="28" y="70" width="184" height="12" rx="6" fill="#065f46" />
      <rect x="40" y="82" width="10" height="86" rx="4" fill="#047857" />
      <rect x="190" y="82" width="10" height="86" rx="4" fill="#047857" />
      <rect x="28" y="164" width="184" height="10" rx="5" fill="#064e3b" />
    </svg>
  );
}

/** موجة جيبية متحركة — زخرفة */
export function WaveBand({ className = "" }: SvgProps) {
  return (
    <svg viewBox="0 0 400 60" preserveAspectRatio="none" className={className} aria-hidden="true">
      <g className="wave-move">
        <path
          d="M0 30 q25 -28 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** شعار المنصة: دورق داخل مدار ذرّي */
export function BrandMark({ className = "" }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="brand-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#10b981" />
          <stop offset="1" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#brand-bg)" />
      <ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(-28 24 24)" fill="none" stroke="#d9f99d" strokeWidth="1.6" strokeOpacity="0.9" />
      <path d="M20.5 11 h7 v9 l7 11.5 q1.6 3 -1.6 3 h-15.8 q-3.2 0 -1.6 -3 l7 -11.5 Z" fill="#ecfdf5" />
      <path d="M17.2 27.5 h13.6 l4 6.5 q1.2 2 -1.4 2 h-18.8 q-2.6 0 -1.4 -2 Z" fill="#34d399" />
      <circle cx="22" cy="31" r="1.3" fill="#fff" />
      <circle cx="27" cy="29.6" r="1" fill="#fff" />
      <circle cx="41.2" cy="14.6" r="2.6" fill="#d9f99d" />
    </svg>
  );
}
