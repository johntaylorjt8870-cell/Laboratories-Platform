import { useState } from "react";
import { SvgDefs, Arrow, SvgTag, Person, C } from "../../components/svgKit";

type Hi = "both" | "action" | "reaction";

function Toggle({ v, set }: { v: Hi; set: (h: Hi) => void }) {
  const items: { id: Hi; t: string; c: string }[] = [
    { id: "action", t: "الفعل", c: C.f1 },
    { id: "reaction", t: "ردّ الفعل", c: C.f2 },
    { id: "both", t: "الاثنان", c: "#4e8a50" },
  ];
  return (
    <div className="flex gap-1.5 mt-3 justify-center">
      {items.map((i) => (
        <button
          key={i.id}
          onClick={() => set(i.id)}
          className="rounded-full px-3.5 py-1 text-sm font-semibold border-2 cursor-pointer transition"
          style={{ borderColor: i.c, background: v === i.id ? i.c : "#fff", color: v === i.id ? "#fff" : i.c }}
        >
          {i.t}
        </button>
      ))}
    </div>
  );
}

const op = (hi: Hi, who: "action" | "reaction") => (hi === "both" || hi === who ? 1 : 0.15);

function RocketCard() {
  const [hi, setHi] = useState<Hi>("both");
  return (
    <div className="rounded-2xl border border-leaf-200 bg-white p-4">
      <h4 className="font-bold text-leaf-800 mb-2">الصاروخ</h4>
      <svg viewBox="0 0 400 300" className="w-full rounded-xl bg-gradient-to-b from-[#1b3120] to-[#2f5837]" style={{ direction: "ltr" }}>
        <SvgDefs />
        {Array.from({ length: 22 }).map((_, i) => (
          <circle key={i} cx={(i * 97) % 400} cy={(i * 53) % 300} r={(i % 3) + 0.8} fill="#fff" opacity={0.4 + (i % 4) * 0.12} />
        ))}
        <g>
          <path d="M200,40 Q232,80 232,150 L168,150 Q168,80 200,40Z" fill="#f4f8f2" />
          <circle cx="200" cy="100" r="13" fill="#2f7fb0" stroke="#c7dfc2" strokeWidth="4" />
          <path d="M168,150 L168,185 L140,200 L148,150Z" fill="#c9566b" />
          <path d="M232,150 L232,185 L260,200 L252,150Z" fill="#c9566b" />
          <rect x="178" y="150" width="44" height="14" rx="3" fill="#6b7d70" />
          <path d="M184,164 Q200,230 216,164Z" fill="#ffb347" className="floaty" />
          <path d="M191,164 Q200,205 209,164Z" fill="#fff3b8" />
        </g>
        <g opacity={op(hi, "reaction")}>
          <g transform="rotate(-90 200 110)">
            <Arrow x={200} y={110} len={80} color={C.f2} thick={9} />
          </g>
          <SvgTag x={110} y={40} text="الغاز يدفع الصاروخ للأعلى" color={C.f2} fill="#fff" size={12} w={178} />
        </g>
        <g opacity={op(hi, "action")}>
          <g transform="rotate(90 200 232)">
            <Arrow x={200} y={232} len={50} color={C.f1} thick={9} />
          </g>
          <SvgTag x={300} y={280} text="الصاروخ يدفع الغاز للأسفل" color={C.f1} fill="#fff" size={12} w={170} />
        </g>
      </svg>
      <Toggle v={hi} set={setHi} />
      <p className="text-sm text-leaf-700 mt-3">يدفع الصاروخ غازات الاحتراق إلى الأسفل (الفعل) فتدفعه الغازات إلى الأعلى (ردّ الفعل). لذلك يعمل الصاروخ حتى في الفضاء حيث لا يوجد هواء يستند إليه!</p>
    </div>
  );
}

function WallCard() {
  const [hi, setHi] = useState<Hi>("both");
  return (
    <div className="rounded-2xl border border-leaf-200 bg-white p-4">
      <h4 className="font-bold text-leaf-800 mb-2">السباح يدفع جدار المسبح</h4>
      <svg viewBox="0 0 400 300" className="w-full rounded-xl" style={{ direction: "ltr" }}>
        <SvgDefs />
        <defs>
          <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9fd8e8" />
            <stop offset="1" stopColor="#4aa3c2" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#water)" />
        <rect x="0" y="0" width="52" height="300" fill="#cfd8d2" />
        <rect x="46" y="0" width="8" height="300" fill="#9fb0a6" />
        {[60, 120, 180, 240].map((y) => (
          <path key={y} d={`M60,${y} q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0`} stroke="#fff" strokeOpacity="0.35" fill="none" strokeWidth="2" />
        ))}
        <Person x={170} y={270} dir={-1} lean={0} shirt="#d98324" scale={1.05} />
        <g opacity={op(hi, "action")}>
          <Arrow x={96} y={170} len={-38} color={C.f1} thick={8} />
          <SvgTag x={200} y={118} text="اليد تدفع الجدار" color={C.f1} size={12} w={130} />
        </g>
        <g opacity={op(hi, "reaction")}>
          <Arrow x={96} y={200} len={110} color={C.f2} thick={8} />
          <SvgTag x={300} y={236} text="الجدار يدفع السباح" color={C.f2} size={12} w={140} />
        </g>
      </svg>
      <Toggle v={hi} set={setHi} />
      <p className="text-sm text-leaf-700 mt-3">الجدار ثابت لا يتحرك لأنه مرتبط بالأرض، أمّا السباح فتدفعه قوة ردّ الفعل بعيداً عن الجدار. كلُّ قوة تؤثر في جسم مختلف.</p>
    </div>
  );
}

function WalkCard() {
  const [hi, setHi] = useState<Hi>("both");
  return (
    <div className="rounded-2xl border border-leaf-200 bg-white p-4">
      <h4 className="font-bold text-leaf-800 mb-2">المشي على الأرض</h4>
      <svg viewBox="0 0 400 300" className="w-full rounded-xl" style={{ direction: "ltr" }}>
        <SvgDefs />
        <rect width="400" height="300" fill="url(#sky)" />
        <rect y="212" width="400" height="88" fill="url(#ground)" />
        <rect y="212" width="400" height="5" fill="#6aa46a" />
        <Person x={170} y={214} dir={1} lean={-4} shirt="#3b6f40" scale={1.05} />
        <g opacity={op(hi, "action")}>
          <Arrow x={168} y={248} len={-100} color={C.f1} thick={8} />
          <SvgTag x={110} y={284} text="القدم تدفع الأرض للخلف" color={C.f1} size={12} w={170} />
        </g>
        <g opacity={op(hi, "reaction")}>
          <Arrow x={168} y={228} len={110} color={C.f2} thick={8} />
          <SvgTag x={290} y={180} text="الأرض تدفعنا للأمام" color={C.f2} size={12} w={150} />
        </g>
      </svg>
      <Toggle v={hi} set={setHi} />
      <p className="text-sm text-leaf-700 mt-3">على أرض زلقة (جليد) تنزلق القدم فلا تستطيع دفع الأرض جيداً، فيضعف ردّ الفعل ويصعب المشي!</p>
    </div>
  );
}

export default function Gallery() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <RocketCard />
      <WallCard />
      <WalkCard />
    </div>
  );
}
