export type MachineKind = "incline" | "wedge" | "pulley" | "screw" | "lever" | "wheel";

const INK = "#2f5f48";

/** أيقونات توضيحية صغيرة للآلات البسيطة الست */
export function MachineIcon({ kind, className = "" }: { kind: MachineKind; className?: string }) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden>
      {kind === "incline" && (
        <g strokeLinejoin="round">
          <polygon points="8,78 112,78 112,26" fill="#cde3d3" stroke={INK} strokeWidth="2.5" />
          <line x1="112" y1="26" x2="112" y2="78" stroke="#3b7ea6" strokeWidth="3" strokeDasharray="4 3" />
          <g transform="translate(64 51.500) rotate(-25.700)">
            <rect x="-12" y="-24" width="24" height="24" rx="5" fill="#c4553f" stroke="#7a2a1b" strokeWidth="2" />
            <line x1="-12" y1="-12" x2="12" y2="-12" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
          </g>
          <path d="M26 62 L48 51" stroke="#d98a2b" strokeWidth="3.500" strokeLinecap="round" />
          <polygon points="51,49.500 43,47 45,55" fill="#d98a2b" />
        </g>
      )}
      {kind === "wedge" && (
        <g strokeLinejoin="round">
          <rect x="8" y="54" width="46" height="28" rx="3" fill="#d9b27a" stroke="#7a5a2f" strokeWidth="2" />
          <rect x="66" y="54" width="46" height="28" rx="3" fill="#d9b27a" stroke="#7a5a2f" strokeWidth="2" />
          <polygon points="42,8 78,8 63,64 57,64" fill="#a9b6b0" stroke="#44574f" strokeWidth="2.500" />
          <polygon points="48,8 72,8 70,14 50,14" fill="#c4553f" />
          <path d="M60 64 L58 82 M60 64 L62 82" stroke="#7a5a2f" strokeWidth="1.800" />
          <path d="M52 70 L40 70 M68 70 L80 70" stroke="#d98a2b" strokeWidth="3" strokeLinecap="round" />
          <polygon points="36,70 43,66 43,74" fill="#d98a2b" />
          <polygon points="84,70 77,66 77,74" fill="#d98a2b" />
        </g>
      )}
      {kind === "pulley" && (
        <g>
          <rect x="24" y="4" width="72" height="9" rx="3" fill="url(#hatch)" stroke={INK} strokeWidth="2" />
          <line x1="60" y1="13" x2="60" y2="25" stroke={INK} strokeWidth="3" />
          <circle cx="60" cy="38" r="14" fill="#e7edea" stroke="#5d726a" strokeWidth="2.500" />
          <circle cx="60" cy="38" r="3.500" fill={INK} />
          <line x1="46" y1="38" x2="46" y2="68" stroke="#b58f3f" strokeWidth="2.500" />
          <line x1="74" y1="38" x2="74" y2="62" stroke="#b58f3f" strokeWidth="2.500" />
          <rect x="35" y="68" width="22" height="18" rx="4" fill="#c4553f" stroke="#7a2a1b" strokeWidth="2" />
          <polygon points="74,80 68,68 80,68" fill="#d98a2b" transform="translate(0 -6)" />
          <line x1="74" y1="62" x2="74" y2="76" stroke="#d98a2b" strokeWidth="3.500" strokeLinecap="round" />
        </g>
      )}
      {kind === "screw" && (
        <g strokeLinejoin="round">
          <rect x="12" y="46" width="96" height="38" rx="4" fill="#d9b27a" stroke="#7a5a2f" strokeWidth="2" />
          <rect x="38" y="8" width="44" height="11" rx="4" fill="#8fa39a" stroke="#44574f" strokeWidth="2" />
          <line x1="48" y1="13.500" x2="72" y2="13.500" stroke="#44574f" strokeWidth="2" strokeLinecap="round" />
          <polygon points="51,19 69,19 69,66 60,82 51,66" fill="#cfd8d4" stroke="#44574f" strokeWidth="2.500" />
          {[26, 34, 42, 50, 58, 66].map((y) => (
            <line key={y} x1="51" y1={y + 5} x2="69" y2={y - 1} stroke="#44574f" strokeWidth="2.200" strokeLinecap="round" />
          ))}
          <path d="M88 24 q10 14 0 28" fill="none" stroke="#d98a2b" strokeWidth="3" strokeLinecap="round" />
          <polygon points="84,50 92,52 88,57" fill="#d98a2b" transform="translate(-1 -3)" />
        </g>
      )}
      {kind === "lever" && (
        <g strokeLinejoin="round">
          <polygon points="60,56 46,84 74,84" fill="#e0c985" stroke="#8a6a1c" strokeWidth="2" />
          <g transform="rotate(-9 60 56)">
            <rect x="6" y="50" width="108" height="9" rx="4.500" fill="#f4f9f5" stroke={INK} strokeWidth="2" />
            <rect x="14" y="30" width="22" height="20" rx="4" fill="#c4553f" stroke="#7a2a1b" strokeWidth="2" />
            <circle cx="102" cy="42" r="8" fill="#d98a2b" stroke="#8a5412" strokeWidth="2" />
          </g>
          <circle cx="60" cy="56" r="4.500" fill="#1f6b66" stroke="#fff" strokeWidth="1.500" />
        </g>
      )}
      {kind === "wheel" && (
        <g>
          <circle cx="52" cy="42" r="31" fill="#e6f1e9" stroke={INK} strokeWidth="3" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line key={a} x1="52" y1="42" x2={52 + 31 * Math.cos((a * Math.PI) / 180)} y2={42 + 31 * Math.sin((a * Math.PI) / 180)} stroke="#78b08c" strokeWidth="2" />
          ))}
          <circle cx="52" cy="42" r="11" fill="#cfa95c" stroke="#8a6a1c" strokeWidth="2.500" />
          <circle cx="52" cy="42" r="3" fill="#10261c" />
          <line x1="63" y1="42" x2="63" y2="74" stroke="#b58f3f" strokeWidth="2.500" />
          <rect x="54" y="74" width="18" height="13" rx="3" fill="#c4553f" stroke="#7a2a1b" strokeWidth="2" />
          <line x1="21" y1="42" x2="21" y2="70" stroke="#d98a2b" strokeWidth="3.500" strokeLinecap="round" />
          <polygon points="21,78 15,66 27,66" fill="#d98a2b" />
        </g>
      )}
    </svg>
  );
}
