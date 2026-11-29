import { useState, type ReactNode } from "react";
import { Badge, Card } from "./ui";

export type DeepSection = { icon: string; title: string; body: ReactNode };

/** Accordion of detailed explanation sections */
export function DeepDive({ title = "الشرح المفصّل", sections }: { title?: string; sections: DeepSection[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Card title={title} icon="📚" badge={<Badge tone="enrich">شرح مستفيض من المنصة</Badge>} tone="enrich">
      <div className="divide-y divide-emerald-100 overflow-hidden rounded-2xl border border-emerald-200 bg-white">
        {sections.map((s, i) => {
          const isOpen = open === i;
          return (
            <div key={i}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-start transition ${isOpen ? "bg-emerald-50" : "hover:bg-emerald-50/50"}`}
                aria-expanded={isOpen}
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-lg">{s.icon}</span>
                  <span className="font-bold text-moss-900">{s.title}</span>
                </span>
                <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 text-moss-600 transition-transform ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {isOpen && <div className="animate-fade-in px-4 pb-4 pt-1 text-sm leading-[1.9] text-moss-900">{s.body}</div>}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/** Misconception vs. correct understanding */
export function Misconceptions({ items }: { items: { wrong: ReactNode; right: ReactNode }[] }) {
  return (
    <Card title="أخطاء شائعة… والصواب" icon="🚫" badge={<Badge tone="warn">انتبه</Badge>} tone="warn">
      <div className="space-y-3">
        {items.map((it, i) => (
          <div key={i} className="grid gap-2 md:grid-cols-2">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">
              <p className="mb-1 text-xs font-bold text-rose-700">❌ الخطأ الشائع</p>
              {it.wrong}
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
              <p className="mb-1 text-xs font-bold text-emerald-700">✅ الصواب</p>
              {it.right}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/** Key takeaways strip */
export function KeyIdeas({ items }: { items: ReactNode[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it, i) => (
        <div key={i} className="relative overflow-hidden rounded-2xl border border-moss-200 bg-white p-4 text-sm leading-relaxed text-moss-900 shadow-sm">
          <span className="absolute -end-2 -top-3 text-5xl font-black text-moss-100" aria-hidden="true">
            <bdi dir="ltr">{i + 1}</bdi>
          </span>
          <p className="relative">{it}</p>
        </div>
      ))}
    </div>
  );
}
