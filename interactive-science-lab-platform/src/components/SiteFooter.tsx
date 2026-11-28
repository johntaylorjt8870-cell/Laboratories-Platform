import { WaveBand } from "./Illustrations";
import { Tex } from "./Tex";
import { WhatsAppCta } from "./WhatsApp";

const FORMULAS = [
  { tex: "F=m\\,a", pos: "top-6 right-[8%]", d: "0s" },
  { tex: "v=\\dfrac{d}{t}", pos: "top-24 left-[6%]", d: "1.2s" },
  { tex: "pH=-\\log[H^+]", pos: "bottom-6 right-[14%]", d: "2.1s" },
  { tex: "NaCl", pos: "bottom-10 left-[22%]", d: "0.6s" },
  { tex: "V=I\\,R", pos: "top-10 left-[38%]", d: "1.7s" },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white">
      <WaveBand className="absolute inset-x-0 top-0 h-10 w-full text-lime-300/30" />
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="pointer-events-none absolute -bottom-24 right-10 size-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -top-16 left-10 size-64 rounded-full bg-lime-300/15 blur-3xl" />

      {FORMULAS.map((f) => (
        <span
          key={f.tex}
          className={`anim-float-slow pointer-events-none absolute hidden select-none rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-lg text-emerald-100/70 backdrop-blur-sm md:block ${f.pos}`}
          style={{ animationDelay: f.d }}
        >
          <Tex tex={f.tex} />
        </span>
      ))}

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-7 px-6 py-16 text-center">
        <span className="rounded-full border border-lime-200/30 bg-lime-200/10 px-4 py-1 text-xs font-medium text-lime-100">
          هل لديك سؤال أو اقتراح؟
        </span>
        <div>
          <p className="text-sm font-light text-emerald-100/80">تواصل مباشرة مع</p>
          <h2 className="mt-1 text-3xl font-bold sm:text-4xl">المهندس سومر شاهين</h2>
        </div>
        <WhatsAppCta />
        <p className="max-w-md text-sm leading-7 text-emerald-100/70">
          اضغط على الرقم لفتح محادثة واتساب مباشرة.
        </p>
        <div className="mt-2 flex w-full max-w-md items-center gap-3 text-xs text-emerald-100/50">
          <span className="h-px flex-1 bg-gradient-to-l from-white/30 to-transparent" />
          <span>مخبرنا التفاعلي — الفيزياء والكيمياء</span>
          <span className="h-px flex-1 bg-gradient-to-r from-white/30 to-transparent" />
        </div>
      </div>
    </footer>
  );
}
