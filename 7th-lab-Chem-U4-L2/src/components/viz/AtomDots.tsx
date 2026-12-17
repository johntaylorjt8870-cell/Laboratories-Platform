import { AtomBall } from "@/components/ui/AtomDefs";
import { EL } from "@/data/elements";

/** صور مصغّرة للذرّات مجمّعة حسب العنصر — للمقارنة السريعة بين الأعداد */
export function AtomDots({ counts, r = 9, max = 14 }: { counts: Record<string, number>; r?: number; max?: number }) {
  const rows = Object.entries(counts);
  return (
    <div className="flex flex-col gap-1.5" dir="ltr">
      {rows.map(([s, n]) => {
        const shown = Math.min(n, max);
        const rr = r * (0.8 + (EL.get(s)?.rBall ?? 0.5) * 0.45);
        const w = shown * (rr * 2 + 3) + 4;
        return (
          <div key={s} className="flex items-center gap-2">
            <svg width={Math.max(w, 24)} height={rr * 2 + 4} aria-hidden="true">
              {Array.from({ length: shown }).map((_, i) => (
                <AtomBall key={i} cx={rr + 2 + i * (rr * 2 + 3)} cy={rr + 2} r={rr} sym={s} />
              ))}
            </svg>
            {n > max && <span className="num text-xs font-bold text-forest-600">+{n - max}</span>}
          </div>
        );
      })}
    </div>
  );
}
